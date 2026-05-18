from fastapi import APIRouter, File, UploadFile, HTTPException
from apps.api.services.tarball import TarballService
import hashlib

router = APIRouter()

@router.post("/publish")
async def publish_skill(tarball: UploadFile = File(...)):
    contents = await tarball.read()
    if len(contents) > 50 * 1024 * 1024:
        raise HTTPException(status_code=413, detail="Tarball too large (max 50MB)")

    sha256_hash = hashlib.sha256(contents).hexdigest()

    try:
        # Validate tarball and frontmatter
        frontmatter, extracted_files = TarballService.extract_and_validate(contents)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
        
    # TODO: 
    # 1. Verify user can publish to this namespace via auth context
    # 2. Upload `contents` (tarball bytes) to S3/R2 with key `${frontmatter.name}/${frontmatter.version}.tar.gz`
    # 3. Create or update Skill and SkillVersion in Postgres DB
    # 4. Enqueue background task for Syft/Grype scanning

    return {
        "status": "published", 
        "name": frontmatter.name,
        "version": frontmatter.version,
        "hash": sha256_hash
    }
