"""
Tests for Module 3 — AI Mentor Matching.

Uses pytest + FastAPI's TestClient. If your project uses a different
test framework/runner, adapt the harness but keep these cases —
they're the ones called out in the module spec.
"""

import pytest
from fastapi.testclient import TestClient

from app.mentor_matching import service as service_module
from app.mentor_matching.matching_algorithm import (
    calculate_compatibility,
    score_availability_match,
    score_career_match,
    score_language_match,
    score_learning_style_match,
    score_skill_match,
)
from app.mentor_matching.models import Mentor
from main_standalone import app

client = TestClient(app)

VALID_PAYLOAD = {
    "current_skills": ["Python", "SQL"],
    "missing_skills": ["Machine Learning", "TensorFlow"],
    "career_goal": "AI Engineer",
    "language": "English",
    "availability": "Evening",
    "learning_style": "Hands-on",
}

MENTOR_ARUN = Mentor(
    mentor_id=1,
    name="Arun",
    skills=["Python", "Machine Learning", "TensorFlow"],
    career_expertise=["AI Engineer"],
    language="English",
    availability="Evening",
    learning_style="Hands-on",
)


# ---------------------------------------------------------------------------
# 1. Skill matching
# ---------------------------------------------------------------------------
def test_skill_matching_case_insensitive():
    score, matched, uncovered = score_skill_match(
        ["machine learning", "TensorFlow", "Deep Learning"],
        ["Python", "Machine Learning", "tensorflow"],
    )
    assert score == 67  # 2 of 3 matched, rounded
    assert set(matched) == {"machine learning", "TensorFlow"}
    assert uncovered == ["Deep Learning"]


def test_skill_matching_full_coverage():
    score, matched, uncovered = score_skill_match(
        ["Machine Learning", "TensorFlow"],
        ["Python", "Machine Learning", "TensorFlow", "Deep Learning"],
    )
    assert score == 100
    assert uncovered == []


# ---------------------------------------------------------------------------
# 2. Career goal matching
# ---------------------------------------------------------------------------
def test_career_exact_match():
    assert score_career_match("AI Engineer", ["AI Engineer"]) == 100


def test_career_related_role_match():
    assert score_career_match("AI Engineer", ["Machine Learning Engineer"]) == 70


def test_career_no_match():
    assert score_career_match("AI Engineer", ["Backend Engineer"]) == 20


# ---------------------------------------------------------------------------
# 3. Language matching
# ---------------------------------------------------------------------------
def test_language_match():
    assert score_language_match("English", "english") == 100


def test_language_mismatch():
    assert score_language_match("English", "Hindi") == 0


# ---------------------------------------------------------------------------
# 4. Availability matching
# ---------------------------------------------------------------------------
def test_availability_match():
    assert score_availability_match("Evening", "Evening") == 100


def test_availability_mismatch():
    assert score_availability_match("Evening", "Morning") == 0


# ---------------------------------------------------------------------------
# 5. Learning style matching
# ---------------------------------------------------------------------------
def test_learning_style_match():
    assert score_learning_style_match("Hands-on", "hands-on") == 100


def test_learning_style_mismatch():
    assert score_learning_style_match("Hands-on", "Visual") == 0


# ---------------------------------------------------------------------------
# 6. Total compatibility score
# ---------------------------------------------------------------------------
def test_total_compatibility_score_perfect_match():
    breakdown = calculate_compatibility(
        current_skills=["Python"],
        missing_skills=["Machine Learning", "TensorFlow"],
        career_goal="AI Engineer",
        language="English",
        availability="Evening",
        learning_style="Hands-on",
        mentor=MENTOR_ARUN,
    )
    assert breakdown.total_score == 100


def test_total_compatibility_score_weighted_partial():
    mentor = Mentor(
        mentor_id=2,
        name="Test",
        skills=["Python", "Machine Learning"],  # covers 1 of 2 missing -> skill 50
        career_expertise=["Backend Engineer"],  # no match -> career 20
        language="Hindi",  # mismatch -> 0
        availability="Morning",  # mismatch -> 0
        learning_style="Visual",  # mismatch -> 0
    )
    breakdown = calculate_compatibility(
        current_skills=["Python"],
        missing_skills=["Machine Learning", "TensorFlow"],
        career_goal="AI Engineer",
        language="English",
        availability="Evening",
        learning_style="Hands-on",
        mentor=mentor,
    )
    # 50*0.4 + 20*0.2 + 0*0.15 + 0*0.15 + 0*0.10 = 20 + 4 = 24
    assert breakdown.total_score == 24


# ---------------------------------------------------------------------------
# 7. Top 5 ranking (endpoint-level, uses the mock dataset of 6 mentors)
# ---------------------------------------------------------------------------
def test_top_5_ranking_via_endpoint():
    response = client.post("/api/mentor-match/analyze", json=VALID_PAYLOAD)
    assert response.status_code == 200
    body = response.json()
    assert len(body["recommendations"]) == 5
    scores = [r["match_score"] for r in body["recommendations"]]
    assert scores == sorted(scores, reverse=True)
    assert body["recommendations"][0]["mentor_name"] == "Arun"


# ---------------------------------------------------------------------------
# 8. Fewer-than-5 mentor scenario
# ---------------------------------------------------------------------------
def test_fewer_than_five_mentors(monkeypatch):
    small_pool = [MENTOR_ARUN]
    monkeypatch.setattr(service_module, "get_available_mentors", lambda: small_pool)
    response = client.post("/api/mentor-match/analyze", json=VALID_PAYLOAD)
    assert response.status_code == 200
    assert len(response.json()["recommendations"]) == 1


# ---------------------------------------------------------------------------
# 9. No mentor scenario
# ---------------------------------------------------------------------------
def test_no_mentors_available(monkeypatch):
    monkeypatch.setattr(service_module, "get_available_mentors", lambda: [])
    response = client.post("/api/mentor-match/analyze", json=VALID_PAYLOAD)
    assert response.status_code == 404
    assert "No mentors" in response.json()["detail"]


# ---------------------------------------------------------------------------
# 10. Gemini failure/fallback scenario
# ---------------------------------------------------------------------------
def test_ai_explanation_fallback_on_llm_failure(monkeypatch):
    from app.mentor_matching import ai_explanation

    def boom(prompt):
        raise RuntimeError("Gemini API unavailable")

    monkeypatch.setattr(ai_explanation, "_call_llm", boom)
    response = client.post("/api/mentor-match/analyze", json=VALID_PAYLOAD)
    assert response.status_code == 200
    body = response.json()
    # Should still return a usable explanation via the deterministic fallback.
    assert all(r["ai_explanation"] for r in body["recommendations"])


# ---------------------------------------------------------------------------
# Validation / error handling
# ---------------------------------------------------------------------------
def test_empty_current_skills_rejected():
    payload = dict(VALID_PAYLOAD, current_skills=[])
    response = client.post("/api/mentor-match/analyze", json=payload)
    assert response.status_code == 422


def test_empty_missing_skills_rejected():
    payload = dict(VALID_PAYLOAD, missing_skills=[])
    response = client.post("/api/mentor-match/analyze", json=payload)
    assert response.status_code == 422


def test_missing_career_goal_rejected():
    payload = dict(VALID_PAYLOAD)
    del payload["career_goal"]
    response = client.post("/api/mentor-match/analyze", json=payload)
    assert response.status_code == 422


def test_blank_career_goal_rejected():
    payload = dict(VALID_PAYLOAD, career_goal="   ")
    response = client.post("/api/mentor-match/analyze", json=payload)
    assert response.status_code == 422
