from typing import Dict, Any
import requests

def run_security_scan(target: str, timeout: int = 20) -> Dict[str, Any]:
    if not target.startswith("http://") and not target.startswith("https://"):
        target = "http://" + target

    try:
        resp = requests.get(
            target,
            timeout=timeout,
            allow_redirects=True,
            headers={"User-Agent": "OWASP-Scanner/1.0"}
        )
    except Exception as exc:
        return {
            "status": None,
            "error": str(exc),
            "server": None,
            "x_frame_options": None,
            "content_security_policy": None,
            "strict_transport_security": None,
        }

    h = resp.headers.get

    return {
        "status": resp.status_code,
        "server": h("Server"),
        "x_frame_options": h("X-Frame-Options"),
        "content_security_policy": h("Content-Security-Policy"),
        "strict_transport_security": h("Strict-Transport-Security"),
    }
