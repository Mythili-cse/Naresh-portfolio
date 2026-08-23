"""
Pydantic schemas for Module 3 — AI-Powered Mentor Matching.

Follows the same request/response style as the existing
Skill Gap Analysis module (POST /api/skill-gap/analyze):
flat, descriptive field names and a single top-level response
object containing the echoed learner context plus a list of
ranked recommendations.
"""

from typing import List, Optional
from pydantic import BaseModel, Field, field_validator


class MentorMatchRequest(BaseModel):
    """Request body for POST /api/mentor-match/analyze.

    `missing_skills` is expected to be the output of Module 2
    (Skill Gap Analysis) — this module does not recompute it.
    """

    current_skills: List[str] = Field(
        ...,
        min_length=1,
        description="Learner's current skills.",
        examples=[["Python", "SQL"]],
    )
    missing_skills: List[str] = Field(
        ...,
        min_length=1,
        description="Learner's skill gaps, typically produced by the Skill Gap Analysis module.",
        examples=[["Machine Learning", "TensorFlow"]],
    )
    career_goal: str = Field(
        ...,
        min_length=2,
        description="Learner's target career/role.",
        examples=["AI Engineer"],
    )
    language: str = Field(
        ...,
        min_length=2,
        description="Learner's preferred mentoring language.",
        examples=["English"],
    )
    availability: str = Field(
        ...,
        min_length=2,
        description="Learner's preferred availability window.",
        examples=["Evening"],
    )
    learning_style: str = Field(
        ...,
        min_length=2,
        description="Learner's preferred learning style.",
        examples=["Hands-on"],
    )

    @field_validator("current_skills", "missing_skills")
    @classmethod
    def _no_blank_entries(cls, value: List[str]) -> List[str]:
        cleaned = [v.strip() for v in value if v and v.strip()]
        if not cleaned:
            raise ValueError("must contain at least one non-empty value")
        return cleaned

    @field_validator("career_goal", "language", "availability", "learning_style")
    @classmethod
    def _not_blank(cls, value: str) -> str:
        value = value.strip()
        if not value:
            raise ValueError("must not be blank")
        return value

    model_config = {
        "json_schema_extra": {
            "example": {
                "current_skills": ["Python", "SQL"],
                "missing_skills": ["Machine Learning", "TensorFlow"],
                "career_goal": "AI Engineer",
                "language": "English",
                "availability": "Evening",
                "learning_style": "Hands-on",
            }
        }
    }


class MentorRecommendation(BaseModel):
    """A single ranked mentor recommendation."""

    mentor_id: int
    mentor_name: str
    match_score: int = Field(..., ge=0, le=100)
    priority: str = Field(..., description="Very High | High | Medium | Low")
    matched_skills: List[str]
    uncovered_skills: List[str]
    skill_match_score: int = Field(..., ge=0, le=100)
    career_match_score: int = Field(..., ge=0, le=100)
    language_match_score: int = Field(..., ge=0, le=100)
    availability_match_score: int = Field(..., ge=0, le=100)
    learning_style_match_score: int = Field(..., ge=0, le=100)
    ai_explanation: str


class MentorMatchResponse(BaseModel):
    """Response body for POST /api/mentor-match/analyze."""

    career_goal: str
    current_skills: List[str]
    missing_skills: List[str]
    mentors_considered: int
    recommendations: List[MentorRecommendation]

    model_config = {
        "json_schema_extra": {
            "example": {
                "career_goal": "AI Engineer",
                "current_skills": ["Python", "SQL"],
                "missing_skills": ["Machine Learning", "TensorFlow"],
                "mentors_considered": 3,
                "recommendations": [
                    {
                        "mentor_id": 1,
                        "mentor_name": "Arun",
                        "match_score": 94,
                        "priority": "Very High",
                        "matched_skills": ["Machine Learning", "TensorFlow"],
                        "uncovered_skills": [],
                        "skill_match_score": 100,
                        "career_match_score": 100,
                        "language_match_score": 100,
                        "availability_match_score": 100,
                        "learning_style_match_score": 80,
                        "ai_explanation": (
                            "This mentor is a strong match because they can help you "
                            "develop Machine Learning and TensorFlow skills and align "
                            "with your AI Engineer career goal."
                        ),
                    }
                ],
            }
        }
    }
