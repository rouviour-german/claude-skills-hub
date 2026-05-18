from sqlalchemy import Column, String, Integer, DateTime, ForeignKey, Boolean, JSON, UniqueConstraint
from sqlalchemy.orm import declarative_base, relationship
from datetime import datetime, timezone

Base = declarative_base()

class User(Base):
    __tablename__ = 'users'
    id = Column(Integer, primary_key=True)
    username = Column(String, unique=True, index=True, nullable=False)
    is_verified = Column(Boolean, default=False)
    skills = relationship("Skill", back_populates="author")

class Skill(Base):
    __tablename__ = 'skills'
    id = Column(Integer, primary_key=True)
    name = Column(String, unique=True, index=True, nullable=False)
    author_id = Column(Integer, ForeignKey('users.id'), nullable=False)
    description = Column(String)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))
    is_yanked = Column(Boolean, default=False)
    
    author = relationship("User", back_populates="skills")
    versions = relationship("SkillVersion", back_populates="skill")

class SkillVersion(Base):
    __tablename__ = 'skill_versions'
    id = Column(Integer, primary_key=True)
    skill_id = Column(Integer, ForeignKey('skills.id'), nullable=False)
    version = Column(String, nullable=False) # semver
    tarball_hash = Column(String, nullable=False) # sha256
    frontmatter = Column(JSON, nullable=False)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))
    is_yanked = Column(Boolean, default=False)

    skill = relationship("Skill", back_populates="versions")

    __table_args__ = (
        UniqueConstraint('skill_id', 'version', name='_skill_version_uc'),
    )
