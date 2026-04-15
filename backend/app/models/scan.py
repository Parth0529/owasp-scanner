from sqlalchemy import Column, Integer, String, Text
from backend.app.db.base import Base
from backend.app.db.session import SessionLocal

class Scan(Base):
    __tablename__ = "scans"

    id = Column(Integer, primary_key=True, index=True)
    target = Column(String, nullable=False)
    result = Column(Text)

    @staticmethod
    def create(db: SessionLocal, target: str, result: dict):
        obj = Scan(target=target, result=str(result))
        db.add(obj)
        db.commit()
        db.refresh(obj)
        return obj
