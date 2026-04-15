from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from jose import jwt
from datetime import datetime, timedelta

from backend.app.core.config import settings
from backend.app.db.session import SessionLocal
from backend.app.models.user import User

router = APIRouter()

class LoginIn(BaseModel):
    email: str
    password: str

class TokenOut(BaseModel):
    access_token: str
    token_type: str = "bearer"

def create_access_token(data: dict):
    expire = datetime.utcnow() + timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    data.update({"exp": expire})
    return jwt.encode(data, settings.SECRET_KEY, algorithm="HS256")

@router.post("/signup")
def signup(payload: LoginIn):
    db = SessionLocal()
    if db.query(User).filter(User.email == payload.email).first():
        raise HTTPException(status_code=400, detail="User already exists")

    user = User.create(db, payload.email, payload.password)
    return {"id": user.id, "email": user.email}

@router.post("/token", response_model=TokenOut)
def token(payload: LoginIn):
    db = SessionLocal()
    user = db.query(User).filter(User.email == payload.email).first()

    if not user or not user.verify_password(payload.password):
        raise HTTPException(status_code=401, detail="Invalid credentials")

    token = create_access_token({"sub": str(user.id)})
    return {"access_token": token}
