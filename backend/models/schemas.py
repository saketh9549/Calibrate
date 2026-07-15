from typing import Literal

from pydantic import BaseModel, Field


class JDInput(BaseModel):
    title: str
    jd_text: str


class ScoreRequest(BaseModel):
    resume_id: str
    jd_text: str


class Gap(BaseModel):
    requirement: str
    importance: Literal["required", "preferred"]
    explanation: str


class ScoreResult(BaseModel):
    overall_score: int = Field(ge=0, le=100)
    verdict: str
    skills_matched: int
    skills_total: int
    experience_fit: str
    gaps: list[Gap]
