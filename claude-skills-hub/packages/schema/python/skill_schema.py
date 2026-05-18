from pydantic import BaseModel, Field, constr
from typing import List, Optional

class SkillFrontmatter(BaseModel):
    name: constr(regex=r"^[a-z0-9-]+$") # type: ignore
    version: str
    description: str
    author: str
    license: str
    claude_min_version: str
    triggers: List[str]
    allowed_tools: List[str]
    dependencies: Optional[List[str]] = Field(default_factory=list)
    tags: Optional[List[str]] = Field(default_factory=list)
