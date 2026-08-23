# Module 3 — AI-Powered Mentor Matching

Drop-in FastAPI module for the existing SkillSwap system.

## Integrate into your project (one change)

Copy the `app/mentor_matching/` folder into your project's `app/` directory
(or wherever your other modules — e.g. skill_gap — live). Then in your
existing `main.py`, add:

```python
from app.mentor_matching.router import router as mentor_match_router
app.include_router(mentor_match_router)
```

That's it — nothing else in your project is touched.

## Files

- `models.py` — `Mentor` dataclass + `MOCK_MENTORS` dev/test dataset
  (clearly marked; swap for a real DB query in `repository.py` if you
  already have a mentor/user model)
- `repository.py` — data-access seam; the ONLY file to change to plug
  in a real mentor database
- `matching_algorithm.py` — pure-Python, dependency-free deterministic
  scoring (skill/career/language/availability/learning-style, weighted
  40/20/15/15/10) — unit tested in isolation
- `ai_explanation.py` — Gemini integration seam (`_call_llm`) with a
  deterministic fallback so the endpoint works with or without an AI key
- `schemas.py` — Pydantic request/response models
- `service.py` — orchestrates repository → algorithm → ranking → AI explanation
- `router.py` — `POST /api/mentor-match/analyze`

`main_standalone.py` and `tests/` are for testing Module 3 on its own —
not part of your production app.

## Wiring up your real Gemini client

Open `ai_explanation.py` and replace the body of `_call_llm()` with your
project's existing Gemini call. Everything else (scoring, ranking,
fallback behavior) stays the same.

## Wiring up a real mentor database

Open `repository.py` and replace `get_available_mentors()` to query your
real model instead of returning `MOCK_MENTORS`. `Mentor` in `models.py`
defines the shape the rest of the module expects — adjust field mapping
as needed.

## Running standalone

```bash
pip install fastapi uvicorn pydantic
uvicorn main_standalone:app --reload
# open http://127.0.0.1:8000/docs
```

## Running tests

```bash
pip install fastapi uvicorn pydantic pytest httpx
pytest tests/ -v
```
