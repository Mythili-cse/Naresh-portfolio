"""
Service layer for Module 3 — orchestrates fetching mentors, scoring,
ranking, and attaching AI explanations. Kept framework-agnostic
(no FastAPI imports) so it's easy to unit test.
"""

from typing import List

from .ai_explanation import generate_explanation
from .matching_algorithm import calculate_compatibility, priority_for_score
from .repository import get_available_mentors
from .schemas import MentorMatchRequest, MentorMatchResponse, MentorRecommendation

TOP_N = 5


class NoMentorsAvailableError(Exception):
    """Raised when there are no mentors to match against."""


def find_matching_mentors(request: MentorMatchRequest) -> MentorMatchResponse:
    mentors = get_available_mentors()

    if not mentors:
        raise NoMentorsAvailableError("No mentors are currently available for matching.")

    scored = []
    for mentor in mentors:
        breakdown = calculate_compatibility(
            current_skills=request.current_skills,
            missing_skills=request.missing_skills,
            career_goal=request.career_goal,
            language=request.language,
            availability=request.availability,
            learning_style=request.learning_style,
            mentor=mentor,
        )
        scored.append((mentor, breakdown))

    # Rank deterministically: highest score first; ties broken by mentor rating,
    # then experience, for stable and sensible ordering.
    scored.sort(
        key=lambda pair: (
            pair[1].total_score,
            pair[0].rating,
            pair[0].experience_years,
        ),
        reverse=True,
    )

    top_matches = scored[:TOP_N]

    recommendations: List[MentorRecommendation] = []
    for mentor, breakdown in top_matches:
        explanation = generate_explanation(
            career_goal=request.career_goal,
            current_skills=request.current_skills,
            missing_skills=request.missing_skills,
            mentor_name=mentor.name,
            mentor_skills=mentor.skills,
            mentor_career_expertise=mentor.career_expertise,
            match_score=breakdown.total_score,
            matched_skills=breakdown.matched_skills,
        )
        recommendations.append(
            MentorRecommendation(
                mentor_id=mentor.mentor_id,
                mentor_name=mentor.name,
                match_score=breakdown.total_score,
                priority=priority_for_score(breakdown.total_score),
                matched_skills=breakdown.matched_skills,
                uncovered_skills=breakdown.uncovered_skills,
                skill_match_score=breakdown.skill_score,
                career_match_score=breakdown.career_score,
                language_match_score=breakdown.language_score,
                availability_match_score=breakdown.availability_score,
                learning_style_match_score=breakdown.learning_style_score,
                ai_explanation=explanation,
            )
        )

    return MentorMatchResponse(
        career_goal=request.career_goal,
        current_skills=request.current_skills,
        missing_skills=request.missing_skills,
        mentors_considered=len(mentors),
        recommendations=recommendations,
    )
