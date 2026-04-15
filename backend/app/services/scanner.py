import requests

def run_scan(url: str) -> dict:
    """
    Very basic security scan:
    - checks status code
    - checks security headers
    - checks for server banner exposure
    """
    try:
        r = requests.get(url, timeout=5)
    except Exception as e:
        return {"error": str(e)}

    headers = r.headers

    return {
        "status": r.status_code,
        "server": headers.get("server"),
        "x_frame_options": headers.get("X-Frame-Options"),
        "content_security_policy": headers.get("Content-Security-Policy"),
        "strict_transport_security": headers.get("Strict-Transport-Security"),
    }
