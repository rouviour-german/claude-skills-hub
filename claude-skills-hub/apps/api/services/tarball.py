import io
import tarfile
import yaml
from packages.schema.python.skill_schema import SkillFrontmatter
from pydantic import ValidationError

class TarballService:
    @staticmethod
    def extract_and_validate(tar_bytes: bytes) -> tuple[SkillFrontmatter, dict[str, bytes]]:
        """
        Validates the tarball and extracts the SKILL.md.
        Returns the parsed frontmatter and a dictionary of extracted files.
        """
        # Load tarball from memory
        fileobj = io.BytesIO(tar_bytes)
        files = {}
        
        try:
            with tarfile.open(fileobj=fileobj, mode="r:gz") as tar:
                for member in tar.getmembers():
                    # Reject overly large individual files (basic protection)
                    if member.size > 10 * 1024 * 1024:
                        raise ValueError(f"File {member.name} exceeds 10MB limit")
                    
                    # Reject suspicious paths
                    if ".." in member.name or member.name.startswith("/"):
                        raise ValueError("Suspicious path detected")
                        
                    ext = member.name.split(".")[-1]
                    if ext in ["so", "dylib", "exe", "dll"]:
                        raise ValueError(f"Binary file detected: {member.name}")
                        
                    f = tar.extractfile(member)
                    if f:
                        files[member.name] = f.read()
        except tarfile.TarError:
            raise ValueError("Invalid gzip tarball")

        # Find SKILL.md
        # SKILL.md should be at the root of the first directory, but let's just find it ending in SKILL.md for now
        skill_md_content = None
        for name, content in files.items():
            if name.endswith("SKILL.md"):
                skill_md_content = content
                break
                
        if not skill_md_content:
            raise ValueError("SKILL.md not found in tarball")
            
        # Parse frontmatter
        try:
            skill_text = skill_md_content.decode('utf-8')
            if not skill_text.startswith("---"):
                raise ValueError("SKILL.md must start with YAML frontmatter")
                
            parts = skill_text.split("---")
            if len(parts) < 3:
                raise ValueError("Malformed SKILL.md frontmatter")
                
            frontmatter_raw = yaml.safe_load(parts[1])
            frontmatter = SkillFrontmatter(**frontmatter_raw)
            return frontmatter, files
        except yaml.YAMLError:
            raise ValueError("Failed to parse YAML frontmatter in SKILL.md")
        except ValidationError as e:
            raise ValueError(f"Invalid SKILL.md frontmatter schema: {e}")
