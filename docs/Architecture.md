# OpsPilot Architecture

## Overview

OpsPilot follows a modular multi-agent architecture where each agent performs a dedicated task during incident investigation.

---

## Components

### Frontend

- Upload Dashboard
- Activity Feed
- Incident Result Dashboard
- PDF Report Download

---

### Backend

FastAPI exposes REST endpoints responsible for:

- Receiving uploaded files
- Coordinating agent execution
- Returning structured incident reports

---

## Agents

### Coordinator Agent

Controls the complete workflow.

---

### Log Analysis Agent

Analyzes uploaded log files.

Detects:

- NullReferenceException
- TimeoutException
- HTTP Errors
- OutOfMemoryException

---

### Severity Agent

Determines:

- Critical
- High
- Medium
- Low

---

### Root Cause Agent

Identifies the most probable cause of the incident.

---

### Recommendation Agent

Suggests corrective actions based on the detected issue.

---

## Output

The final response contains:

- Incident ID
- Severity
- Root Cause
- Recommendation
- Agent Workflow