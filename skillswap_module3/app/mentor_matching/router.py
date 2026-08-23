"""
Router for Module 3 — AI-Powered Mentor Matching.

INTEGRATION: include this router in your existing main.py the same
way the skill-gap router is included, e.g.:

    from app.mentor_matching.router import router as mentor_match_router
    app.include_router(mentor_match_router)

This module only adds a new route; it does not touch any existing
router, schema, or service file.
"""

import logging

from fastapi import APIRouter, HTTPException

from .schemas import MentorMatchRequest, MentorMatchResponse
from .service import NoMentorsAvailableError, find_matching_mentors

logger = logging.getLogger(__name__)

router = APIRouter(prefix="/api/mentor-match", tags=["Mentor Matching"])


@router.post(
    "/analyze",
    response_model=MentorMatchResponse,
    summary="Match a learner with the most suitable mentors",
    description=(
        "Takes a learner's current skills, skill gaps (from Skill Gap Analysis), "
        "career goal, language, availability, and learning style, and returns the "
        "Top 5 most compatible mentors with a deterministic compatibility score "
        "and an AI-generated explanation for each."
    ),
)
def analyze_mentor_match(payload: MentorMatchRequest) -> MentorMatchResponse:
    try:
        return find_matching_mentors(payload)
    except NoMentorsAvailableError as exc:
        raise HTTPException(status_code=404, detail=str(exc)) from exc
    except ValueError as exc:
        # Defensive: schema validation should already catch bad input,
        # but guard here too in case of any downstream logic error.
        raise HTTPException(status_code=422, detail=str(exc)) from exc
    except Exception as exc:  # noqa: BLE001
        logger.exception("Unexpected error in mentor matching")
        raise HTTPException(
            status_code=500,
            detail="An unexpected error occurred while matching mentors. Please try again.",
        ) from exc
