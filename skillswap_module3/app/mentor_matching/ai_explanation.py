"""
AI explanation generation for Module 3.

Gemini (or whatever LLM the project already uses) is ONLY used to
phrase a human-readable explanation of a recommendation that has
ALREADY been scored and ranked by matching_algorithm.py. It never
computes scores, ranking, or the Top-5 selection.

INTEGRATION NOTE
-----------------
This project's existing Gemini/AI client was not available to inspect
when this module was built, so this file exposes a single seam,
`_call_llm()`, which is where you should plug in your project's real
client (e.g. `google.generativeai`, a wrapped `GeminiClient` service,
etc.). If `_call_llm()` raises, is unset, or returns nothing usable,
`generate_explanation()` automatically falls back to a deterministic,
template-based explanation so the endpoint never fails or blocks on
the AI call.
"""

import logging
from typing import List, Optional

logger = logging.getLogger(__name__)


def _build_prompt(
    *,
    career_goal: str,
    current_skills: List[str],
    missing_skills: List[str],
    mentor_name: str,
    mentor_skills: List[str],
    mentor_career_expertise: List[str],
    match_score: int,
    matched_skills: List[str],
) -> str:
    return (
        "You are helping a learner understand why a mentor was recommended.\n"
        f"Learner career goal: {career_goal}\n"
        f"Learner current skills: {', '.join(current_skills)}\n"
        f"Learner skill gaps: {', '.join(missing_skills)}\n"
        f"Mentor name: {mentor_name}\n"
        f"Mentor skills: {', '.join(mentor_skills)}\n"
        f"Mentor career expertise: {', '.join(mentor_career_expertise)}\n"
        f"Computed compatibility score (already calculated, do not change it): {match_score}%\n"
        f"Skills this mentor can help close: {', '.join(matched_skills) or 'none directly'}\n\n"
        "Write a concise (1-2 sentence) explanation of why this mentor is a good "
        "match for the learner. Do not invent a different score. Do not mention "
        "percentages other than the one given."
    )


def _call_llm(prompt: str) -> Optional[str]:
    """Seam for the project's real Gemini/LLM client.

    Replace this body with the existing project's AI integration, e.g.:

        from app.ai.gemini_client import gemini_model
        response = gemini_model.generate_content(prompt)
        return response.text.strip()

    Return None (or raise) if no client is configured / the call fails —
    generate_explanation() will use the deterministic fallback instead.
    """
    # No Gemini client was available to wire up for this standalone build.
    # Returning None forces the deterministic fallback below.
    return None


def _fallback_explanation(
    *,
    career_goal: str,
    mentor_name: str,
    matched_skills: List[str],
    match_score: int,
) -> str:
    if matched_skills:
        skills_text = ", ".join(matched_skills)
        return (
            f"{mentor_name} is a strong match ({match_score}% compatibility) because "
            f"they can help you develop {skills_text}, directly closing your current "
            f"skill gaps and supporting your goal of becoming a {career_goal}."
        )
    return (
        f"{mentor_name} has a {match_score}% overall compatibility with your profile "
        f"based on career focus, language, availability, and learning style, and can "
        f"offer general guidance toward your goal of becoming a {career_goal}."
    )


def generate_explanation(
    *,
    career_goal: str,
    current_skills: List[str],
    missing_skills: List[str],
    mentor_name: str,
    mentor_skills: List[str],
    mentor_career_expertise: List[str],
    match_score: int,
    matched_skills: List[str],
) -> str:
    """Return a human-readable explanation for a mentor recommendation.

    Tries the configured LLM first; falls back to a deterministic
    template on any failure so this never breaks the endpoint.
    """
    try:
        prompt = _build_prompt(
            career_goal=career_goal,
            current_skills=current_skills,
            missing_skills=missing_skills,
            mentor_name=mentor_name,
            mentor_skills=mentor_skills,
            mentor_career_expertise=mentor_career_expertise,
            match_score=match_score,
            matched_skills=matched_skills,
        )
        result = _call_llm(prompt)
        if result:
            return result.strip()
    except Exception as exc:  # noqa: BLE001 - AI failures must never break the endpoint
        logger.warning("AI explanation generation failed, using fallback: %s", exc)

    return _fallback_explanation(
        career_goal=career_goal,
        mentor_name=mentor_name,
        matched_skills=matched_skills,
        match_score=match_score,
    )
