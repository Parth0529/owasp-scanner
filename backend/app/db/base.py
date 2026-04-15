# backend/app/db/base.py
# Simple forwarding module so other parts of the app can import `Base` from backend.app.db.base
from backend.app.db.session import Base  # re-export Base from session
