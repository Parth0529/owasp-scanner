# backend/app/api/scans.py
from typing import Any, Dict, List, Optional
from fastapi import APIRouter, HTTPException, Query
from pydantic import BaseModel, HttpUrl
from datetime import datetime

router = APIRouter()

# ------------------
# Pydantic models
# ------------------
class StartScanRequest(BaseModel):
    target: HttpUrl


class ScanResult(BaseModel):
    status: int
    server: Optional[str] = None
    x_frame_options: Optional[str] = None
    content_security_policy: Optional[str] = None
    strict_transport_security: Optional[str] = None


class ScanResponse(BaseModel):
    scan_id: int
    target: HttpUrl
    result: ScanResult
    created_at: Optional[datetime] = None


class StatsResponse(BaseModel):
    total_scans: int
    last_30_days: int


# ------------------
# Simple in-memory store for demo
# ------------------
# This is only for local/dev convenience. Replace with real DB queries in production.
_scans_db: List[Dict[str, Any]] = []
_next_id = 1


def _get_next_id() -> int:
    global _next_id
    nid = _next_id
    _next_id += 1
    return nid


def _now() -> datetime:
    return datetime.utcnow()


# ------------------
# Static routes (defined before the dynamic {scan_id} route)
# ------------------
@router.post("/start", response_model=ScanResponse)
def start_scan(req: StartScanRequest) -> Dict[str, Any]:
    """
    Start a new scan. Expects JSON body: { "target": "https://example.com" }
    This demo implementation stores a lightweight result in-memory and returns it.
    Replace this logic with your DB insert + background scan runner when integrating.
    """
    # Example "scan" result (you can replace this with actual scanning logic)
    result_data = {
        "status": 200,
        "server": "demo-server",
        "x_frame_options": "SAMEORIGIN",
        "content_security_policy": None,
        "strict_transport_security": None,
    }

    scan_id = _get_next_id()
    row = {
        "scan_id": scan_id,
        "target": str(req.target),
        "result": result_data,
        "created_at": _now(),
    }
    _scans_db.append(row)

    # Convert to response format (pydantic will validate)
    return {
        "scan_id": scan_id,
        "target": req.target,
        "result": result_data,
        "created_at": row["created_at"],
    }


@router.get("/stats", response_model=StatsResponse)
def stats() -> Dict[str, int]:
    """
    Return basic statistics about scans.
    last_30_days is computed by counting scans with created_at within 30 days.
    """
    total = len(_scans_db)
    cutoff = datetime.utcnow().timestamp() - (30 * 24 * 60 * 60)
    last_30 = sum(1 for r in _scans_db if r.get("created_at") and r["created_at"].timestamp() >= cutoff)
    return {"total_scans": total, "last_30_days": last_30}


@router.get("/latest", response_model=List[ScanResponse])
def latest(limit: int = Query(5, ge=1, le=50)) -> List[Dict[str, Any]]:
    """
    Return the latest scans, newest-first. `limit` is a query parameter (default 5).
    Example: GET /scans/latest?limit=3
    """
    # sort by created_at descending (newest first)
    sorted_rows = sorted(_scans_db, key=lambda r: r.get("created_at", datetime.utcfromtimestamp(0)), reverse=True)
    sliced = sorted_rows[:limit]

    # Convert each row to ScanResponse shape
    out: List[Dict[str, Any]] = []
    for r in sliced:
        out.append(
            {
                "scan_id": r["scan_id"],
                "target": r["target"],
                "result": r["result"],
                "created_at": r.get("created_at"),
            }
        )
    return out


# ------------------
# Dynamic routes (must come last)
# ------------------
@router.get("/{scan_id}", response_model=ScanResponse)
def get_scan(scan_id: int) -> Dict[str, Any]:
    """
    Retrieve a single scan by integer id, e.g. GET /scans/3
    """
    for r in _scans_db:
        if r["scan_id"] == scan_id:
            return {
                "scan_id": r["scan_id"],
                "target": r["target"],
                "result": r["result"],
                "created_at": r.get("created_at"),
            }
    raise HTTPException(status_code=404, detail="Scan not found")
