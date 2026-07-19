from fastapi import APIRouter, UploadFile, File
from typing import Optional
from app.agents.coordinator import CoordinatorAgent
from app.agents.log_analysis import analyze_log

import os
import shutil
import uuid

router = APIRouter()

UPLOAD_DIR = "uploads"

os.makedirs(UPLOAD_DIR, exist_ok=True)


@router.post("/analyze")
async def analyze_incident(
    log_file: UploadFile = File(...),
    screenshot: Optional[UploadFile] = File(None),
    api_response: Optional[UploadFile] = File(None)
):

    saved_files = {}

    # -------------------------
    # Save Log File
    # -------------------------
    log_path = os.path.join(UPLOAD_DIR, log_file.filename)

    with open(log_path, "wb") as buffer:
        shutil.copyfileobj(log_file.file, buffer)

    saved_files["log"] = log_file.filename

    # -------------------------
    # Read Log
    # -------------------------
    with open(log_path, "r", encoding="utf-8", errors="ignore") as file:
        log_text = file.read()

    # -------------------------
    # Local AI Analysis
    # -------------------------
    analysis = analyze_log(log_text)

    # -------------------------
    # Save Screenshot
    # -------------------------
    if screenshot:
        image_path = os.path.join(UPLOAD_DIR, screenshot.filename)

        with open(image_path, "wb") as buffer:
            shutil.copyfileobj(screenshot.file, buffer)

        saved_files["screenshot"] = screenshot.filename

    # -------------------------
    # Save API Response
    # -------------------------
    if api_response:
        json_path = os.path.join(UPLOAD_DIR, api_response.filename)

        with open(json_path, "wb") as buffer:
            shutil.copyfileobj(api_response.file, buffer)

        saved_files["api_response"] = api_response.filename

    # -------------------------
    # Generate Incident ID
    # -------------------------
    incident_id = f"INC-{uuid.uuid4().hex[:8].upper()}"

    # -------------------------
    # Coordinator Agent
    # -------------------------
    coordinator = CoordinatorAgent()

    workflow = coordinator.decide_agents(
        has_log=True,
        has_image=screenshot is not None,
        has_api=api_response is not None
    )

    # -------------------------
    # Response
    # -------------------------
    return {
        "status": "success",
        "incident_id": incident_id,
        "message": "Incident analyzed successfully.",
        "workflow": workflow,
        "files": saved_files,

        # Local Analysis Results
        "severity": analysis["severity"],
        "root_cause": analysis["root_cause"],
        "recommendation": analysis["recommendation"]
    }