from typing import Optional, Dict, Any
from pydantic import BaseModel, HttpUrl

# === Scan request used when starting a scan ===
class ScanCreate(BaseModel):
    """Payload to create/start a scan."""
    target: str  # keep string to avoid strict URL parsing issues in some cases
    # optional flags for future use
    timeout: Optional[int] = None
    scan_profile: Optional[str] = None

# alias (some modules used ScanRequest name)
class ScanRequest(ScanCreate):
    pass

# === Details returned by the scan engine ===
class ScanResultDetails(BaseModel):
    status: Optional[int] = None
    server: Optional[str] = None
    x_frame_options: Optional[str] = None
    content_security_policy: Optional[str] = None
    strict_transport_security: Optional[str] = None
    # allow any future extra fields without failing validation
    class Config:
        extra = "allow"

# === Full response model ===
class ScanResult(BaseModel):
    scan_id: int
    target: str
    result: Optional[ScanResultDetails] = None

# === (Optional) simple user/auth schemas in case auth imports them ===
class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"

class TokenData(BaseModel):
    username: Optional[str] = None
    scopes: Optional[list] = []

# export names
__all__ = [
    "ScanCreate", "ScanRequest", "ScanResultDetails", "ScanResult",
    "Token", "TokenData"
]
