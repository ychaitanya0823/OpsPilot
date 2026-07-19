from typing import Dict


def analyze_log(log_text: str) -> Dict:
    """
    Analyze uploaded log text and detect common enterprise issues.
    """

    log_lower = log_text.lower()

    severity = "Low"
    root_cause = "No known issue detected."
    recommendation = "Review the log manually."

    if "nullreferenceexception" in log_lower:
        severity = "High"
        root_cause = "Application attempted to access a null object."
        recommendation = (
            "Initialize the object before use and add null checks."
        )

    elif "timeoutexception" in log_lower or "timeout" in log_lower:
        severity = "Medium"
        root_cause = "Service timeout detected."
        recommendation = (
            "Check network latency and increase timeout configuration."
        )

    elif "401" in log_lower:
        severity = "Medium"
        root_cause = "Authentication failure."
        recommendation = (
            "Verify credentials or refresh the authentication token."
        )

    elif "403" in log_lower:
        severity = "Medium"
        root_cause = "Permission denied."
        recommendation = (
            "Verify user roles and application permissions."
        )

    elif "404" in log_lower:
        severity = "Low"
        root_cause = "Requested resource was not found."
        recommendation = (
            "Verify the endpoint or file path."
        )

    elif "500" in log_lower:
        severity = "Critical"
        root_cause = "Internal server error."
        recommendation = (
            "Review server logs and restart the affected service."
        )

    elif "outofmemory" in log_lower:
        severity = "Critical"
        root_cause = "Application exhausted available memory."
        recommendation = (
            "Increase available memory and investigate memory leaks."
        )

    return {
        "severity": severity,
        "root_cause": root_cause,
        "recommendation": recommendation,
    }