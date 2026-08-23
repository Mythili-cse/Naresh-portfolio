"""
Mentor representation for Module 3.

INTEGRATION NOTE
-----------------
This project's existing mentor/user database model was not available to
inspect when this module was built. If your project already has a
mentor or user table/model, DO NOT use the mock dataset below —
instead:

  1. Delete or ignore `MOCK_MENTORS`.
  2. Implement `get_available_mentors()` in `repository.py` to query
     your real model/table and map each row into a `Mentor` object
     defined here (or adapt this `Mentor` dataclass's fields to match
     your existing schema).

The rest of Module 3 (matching_algorithm.py, service.py, router.py)
only depends on the `Mentor` shape below — it does not care whether
the data comes from the mock list or a real database, so swapping the
source is a one-file change in `repository.py`.
"""

from dataclasses import dataclass, field
from typing import List


@dataclass
class Mentor:
    mentor_id: int
    name: str
    skills: List[str]
    career_expertise: List[str]  # roles this mentor is suited to mentor for
    language: str
    availability: str
    learning_style: str
    rating: float = 0.0
    experience_years: int = 0
    bio: str = ""


# ---------------------------------------------------------------------------
# MOCK DATA — for development/testing only, until a real mentor DB exists.
# Clearly separated from any production data-access logic (see repository.py).
# ---------------------------------------------------------------------------
MOCK_MENTORS: List[Mentor] = [
    Mentor(
        mentor_id=1,
        name="Arun",
        skills=["Python", "Machine Learning", "TensorFlow"],
        career_expertise=["AI Engineer", "Machine Learning Engineer"],
        language="English",
        availability="Evening",
        learning_style="Hands-on",
        rating=4.8,
        experience_years=6,
        bio="AI engineer specializing in applied ML and TensorFlow pipelines.",
    ),
    Mentor(
        mentor_id=2,
        name="Priya",
        skills=["Python", "SQL", "Data Analysis"],
        career_expertise=["Data Scientist", "Data Analyst"],
        language="English",
        availability="Morning",
        learning_style="Visual",
        rating=4.6,
        experience_years=5,
        bio="Data scientist focused on analytics and visualization.",
    ),
    Mentor(
        mentor_id=3,
        name="Karthik",
        skills=["Deep Learning", "TensorFlow", "Python"],
        career_expertise=["Machine Learning Engineer", "AI Engineer"],
        language="English",
        availability="Evening",
        learning_style="Hands-on",
        rating=4.9,
        experience_years=7,
        bio="ML engineer with deep expertise in neural networks and TensorFlow.",
    ),
    Mentor(
        mentor_id=4,
        name="Meera",
        skills=["Python", "Machine Learning", "Statistics"],
        career_expertise=["Data Scientist", "AI Engineer"],
        language="Hindi",
        availability="Night",
        learning_style="Reading",
        rating=4.4,
        experience_years=4,
        bio="Data scientist with a strong statistics background.",
    ),
    Mentor(
        mentor_id=5,
        name="Sara",
        skills=["Machine Learning", "TensorFlow", "Deep Learning", "PyTorch"],
        career_expertise=["AI Engineer"],
        language="English",
        availability="Afternoon",
        learning_style="Project-based",
        rating=4.7,
        experience_years=8,
        bio="Senior AI engineer mentoring through project-based learning.",
    ),
    Mentor(
        mentor_id=6,
        name="David",
        skills=["Java", "System Design", "Cloud Architecture"],
        career_expertise=["Backend Engineer", "Cloud Architect"],
        language="English",
        availability="Evening",
        learning_style="Discussion",
        rating=4.5,
        experience_years=9,
        bio="Backend and cloud architecture mentor.",
    ),
]
