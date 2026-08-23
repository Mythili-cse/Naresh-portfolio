"""
Standalone runner for testing Module 3 in isolation.

This is NOT meant to replace your project's real main.py.
In your real project, add just these two lines:

    from app.mentor_matching.router import router as mentor_match_router
    app.include_router(mentor_match_router)

Run this standalone file only to sanity-check Module 3 on its own:

    uvicorn main_standalone:app --reload
    open http://127.0.0.1:8000/docs
"""

from fastapi import FastAPI

from app.mentor_matching.router import router as mentor_match_router

app = FastAPI(title="SkillSwap — Module 3 standalone test app")
app.include_router(mentor_match_router)


@app.get("/health")
def health():
    return {"status": "ok"}
