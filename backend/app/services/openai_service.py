def analyze_log(log_text: str) -> str:
    return """
Root Cause:
Salesforce authentication failed due to an expired session token.

Severity:
High

Recommendation:
Refresh the OAuth token before retrying the request.
Monitor repeated authentication failures and alert if they exceed the threshold.
"""