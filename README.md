# 🚀 OpsPilot – Autonomous Enterprise Incident Resolution Agent

OpsPilot is an AI-powered incident management platform that automates enterprise incident investigation. It analyzes uploaded logs, API responses, and screenshots to identify root causes, determine incident severity, recommend remediation, and generate professional incident reports.

---

## 📌 Problem Statement

Enterprise support teams spend significant time manually analyzing incidents across multiple systems. This slows incident resolution and increases operational costs.

OpsPilot accelerates this process by automatically investigating incidents and providing actionable insights within seconds.

---

## ✨ Features

- 🤖 Multi-Agent Architecture
- 📄 Log File Analysis
- 🖼 Screenshot Upload Support
- 📦 API Response Analysis
- 🚨 Incident Severity Detection
- 🔍 Root Cause Analysis
- 💡 Intelligent Recommendations
- 📊 Interactive Dashboard
- 📄 PDF Incident Report Generation
- ⚡ FastAPI Backend
- 🌐 Next.js Frontend

---

## 🏗 Architecture

```
                User Upload
                     │
                     ▼
              Next.js Frontend
                     │
                     ▼
               FastAPI Backend
                     │
                     ▼
            Coordinator Agent
                     │
      ┌──────────────┼──────────────┐
      ▼              ▼              ▼
 Log Agent      API Agent      Vision Agent
      │              │              │
      └──────────────┼──────────────┘
                     ▼
           Severity Analysis Agent
                     ▼
            Root Cause Detection
                     ▼
        Recommendation Generation
                     ▼
            Incident PDF Report
```

---

## 🛠 Tech Stack

### Frontend
- Next.js
- TypeScript
- Tailwind CSS
- Axios

### Backend
- FastAPI
- Python
- Uvicorn

### AI Engine
- Rule-Based Multi-Agent Analysis
- Modular Agent Architecture

---

## 🚀 Getting Started

### Backend

```bash
cd backend

python -m venv venv

venv\Scripts\activate

pip install -r requirements.txt

uvicorn app.main:app --reload
```

### Frontend

```bash
cd frontend

npm install

npm run dev
```

Frontend:

```
http://localhost:3000
```

Backend:

```
http://127.0.0.1:8000
```

---

## 📊 Workflow

1. Upload Incident Files
2. Coordinator Agent Starts Analysis
3. Log Analysis Agent Detects Errors
4. Severity Analysis
5. Root Cause Identification
6. Recommendation Generation
7. PDF Report Generation

---

## 🔮 Future Enhancements

- Cloud LLM Integration
- Vector Database Support
- Real-Time Monitoring
- Slack & Microsoft Teams Integration
- Kubernetes Deployment
- Predictive Incident Analytics

---

## 👨‍💻 Team

Hackathon Project

Built using Next.js, FastAPI, and a modular AI-inspired multi-agent architecture.

---