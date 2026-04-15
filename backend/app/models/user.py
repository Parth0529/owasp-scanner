from sqlalchemy import Column, Integer, String
from backend.app.db.base import Base
from backend.app.db.session import SessionLocal
from passlib.context import CryptContext

pwd = CryptContext(schemes=["bcrypt"], deprecated="auto")

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True)
    password_hash = Column(String)

    @staticmethod
    def create(db: SessionLocal, email: str, password: str):
        hashed = pwd.hash(password)
        user = User(email=email, password_hash=hashed)
        db.add(user)
        db.commit()
        db.refresh(user)
        return user

    def verify_password(self, password: str):
        return pwd.verify(password, self.password_hash)
