"""
Data-access layer for mentors.

This is the ONLY file that should need to change when you wire
Module 3 to a real mentor/user database instead of the mock dataset.
"""

from typing import List

from .models import Mentor, MOCK_MENTORS


def get_available_mentors() -> List[Mentor]:
    """Return all mentors available for matching.

    Currently backed by an in-memory mock dataset (see models.py).

    TODO (integration): if this project already has a mentor/user
    database model, replace this implementation with a query against
    it, e.g.:

        def get_available_mentors(db: Session) -> List[Mentor]:
            rows = db.query(MentorORM).filter(MentorORM.is_active == True).all()
            return [
                Mentor(
                    mentor_id=row.id,
                    name=row.name,
                    skills=row.skills,
                    career_expertise=row.career_expertise,
                    language=row.language,
                    availability=row.availability,
                    learning_style=row.learning_style,
                    rating=row.rating,
                    experience_years=row.experience_years,
                    bio=row.bio or "",
                )
                for row in rows
            ]
    """
    return list(MOCK_MENTORS)
