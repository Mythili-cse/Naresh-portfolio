"""
Deterministic compatibility scoring for Module 3.

This file intentionally has NO dependency on FastAPI/Pydantic so the
scoring logic can be unit-tested in complete isolation from the web
framework.

Weights:
    Skill Match          40%
    Career Goal Match    20%
    Language Match       15%
    Availability Match   15%
    Learning Style Match 10%
"""

from dataclasses import dataclass
from typing import List

from .models import Mentor

SKILL_WEIGHT = 0.40
CAREER_WEIGHT = 0.20
LANGUAGE_WEIGHT = 0.15
AVAILABILITY_WEIGHT = 0.15
LEARNING_STYLE_WEIGHT = 0.10

# Related-role groups for career-goal matching. Roles in the same group
# are considered a strong (but not perfect) career match even when the
# strings don't match exactly. Extend this as your platform's taxonomy
# of roles grows.
RELATED_CAREER_GROUPS: List[List[str]] = [
    ["ai engineer", "machine learning engineer", "ml engineer", "deep learning engineer"],
    ["data scientist", "data analyst", "ai engineer"],
    ["backend engineer", "software engineer", "cloud architect"],
    ["embedded systems engineer", "firmware engineer", "iot engineer"],
]

PARTIAL_CAREER_MATCH_SCORE = 70
NO_CAREER_MATCH_SCORE = 20  # small baseline rather than 0 — an unrelated mentor
                             # can still occasionally offer general guidance


def _norm(text: str) -> str:
    return text.strip().lower()


def _norm_set(items: List[str]) -> set:
    return {_norm(i) for i in items if i and i.strip()}


@dataclass
class ScoreBreakdown:
    skill_score: int
    career_score: int
    language_score: int
    availability_score: int
    learning_style_score: int
    total_score: int
    matched_skills: List[str]
    uncovered_skills: List[str]


def score_skill_match(missing_skills: List[str], mentor_skills: List[str]) -> tuple:
    """Score how well a mentor covers the learner's missing skills.

    Case-insensitive. Returns (score_0_to_100, matched_skills, uncovered_skills)
    using the ORIGINAL casing from `missing_skills` for the output lists.
    """
    missing_norm = _norm_set(missing_skills)
    mentor_norm = _norm_set(mentor_skills)

    if not missing_norm:
        return 0, [], []

    matched_norm = missing_norm & mentor_norm
    uncovered_norm = missing_norm - mentor_norm

    # Preserve original casing/order from the learner's missing_skills list.
    matched = [s for s in missing_skills if _norm(s) in matched_norm]
    uncovered = [s for s in missing_skills if _norm(s) in uncovered_norm]

    score = round((len(matched_norm) / len(missing_norm)) * 100)
    return score, matched, uncovered


def score_career_match(career_goal: str, mentor_career_expertise: List[str]) -> int:
    """Score alignment between learner's career goal and mentor's expertise."""
    goal = _norm(career_goal)
    expertise_norm = _norm_set(mentor_career_expertise)

    if not goal or not expertise_norm:
        return NO_CAREER_MATCH_SCORE

    # Exact match against any of the mentor's expertise entries.
    if goal in expertise_norm:
        return 100

    # Related-role group match.
    for group in RELATED_CAREER_GROUPS:
        group_norm = {_norm(g) for g in group}
        if goal in group_norm and expertise_norm & group_norm:
            return PARTIAL_CAREER_MATCH_SCORE

    # Loose substring match (e.g. "AI Engineer" vs "Senior AI Engineer").
    for expertise in expertise_norm:
        if goal in expertise or expertise in goal:
            return PARTIAL_CAREER_MATCH_SCORE

    return NO_CAREER_MATCH_SCORE


def score_language_match(learner_language: str, mentor_language: str) -> int:
    return 100 if _norm(learner_language) == _norm(mentor_language) else 0


def score_availability_match(learner_availability: str, mentor_availability: str) -> int:
    return 100 if _norm(learner_availability) == _norm(mentor_availability) else 0


def score_learning_style_match(learner_style: str, mentor_style: str) -> int:
    return 100 if _norm(learner_style) == _norm(mentor_style) else 0


def calculate_compatibility(
    *,
    current_skills: List[str],
    missing_skills: List[str],
    career_goal: str,
    language: str,
    availability: str,
    learning_style: str,
    mentor: Mentor,
) -> ScoreBreakdown:
    """Calculate the full weighted compatibility score for one mentor.

    `current_skills` is accepted (per the module spec, skill matching
    should consider both current and missing skills) but only
    `missing_skills` drives the numerical skill score, since the goal
    is to find mentors who can close the learner's gaps — a mentor who
    only overlaps with skills the learner already has provides no
    additional teaching value for this match.
    """
    skill_score, matched_skills, uncovered_skills = score_skill_match(
        missing_skills, mentor.skills
    )
    career_score = score_career_match(career_goal, mentor.career_expertise)
    language_score = score_language_match(language, mentor.language)
    availability_score = score_availability_match(availability, mentor.availability)
    learning_style_score = score_learning_style_match(learning_style, mentor.learning_style)

    total = (
        skill_score * SKILL_WEIGHT
        + career_score * CAREER_WEIGHT
        + language_score * LANGUAGE_WEIGHT
        + availability_score * AVAILABILITY_WEIGHT
        + learning_style_score * LEARNING_STYLE_WEIGHT
    )

    return ScoreBreakdown(
        skill_score=skill_score,
        career_score=career_score,
        language_score=language_score,
        availability_score=availability_score,
        learning_style_score=learning_style_score,
        total_score=round(total),
        matched_skills=matched_skills,
        uncovered_skills=uncovered_skills,
    )


def priority_for_score(score: int) -> str:
    if score >= 90:
        return "Very High"
    if score >= 75:
        return "High"
    if score >= 60:
        return "Medium"
    return "Low"
