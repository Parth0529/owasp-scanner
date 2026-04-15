# backend/app/main.py

import sys
import os

# -------------------------------------------------------------------
# Ensure repo root is on sys.path so absolute imports like
# "backend.app.core" resolve correctly.
# -------------------------------------------------------------------
REPO_ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
if REPO_ROOT not in sys.path:
    sys.path.insert(0, REPO_ROOT)

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

# Routers
from backend.app.api import auth, scans

# Database imports
from backend.app.db.session import engine
from backend.app.db.base import Base
from backend.app import models  # Ensures models load so tables generate


# -------------------------------------------------------------------
# FASTAPI APPLICATION
# -------------------------------------------------------------------
app = FastAPI(title="OWASP Scanner API")


# -------------------------------------------------------------------
# CORS MIDDLEWARE
# Allow React/Vite frontend (localhost:5173, 5174)
# -------------------------------------------------------------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:5174",
        "http://127.0.0.1:5174",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# -------------------------------------------------------------------
# DB INITIALIZATION
# Create tables if not existing
# -------------------------------------------------------------------
Base.metadata.create_all(bind=engine)


# -------------------------------------------------------------------
# ROUTER REGISTRATION
# -------------------------------------------------------------------
app.include_router(auth.router, prefix="/auth", tags=["auth"])
app.include_router(scans.router, prefix="/scans", tags=["scans"])


# -------------------------------------------------------------------
# ROOT ENDPOINT
# -------------------------------------------------------------------
@app.get("/")
def root():
    return {"msg": "OWASP Scanner API running"}
