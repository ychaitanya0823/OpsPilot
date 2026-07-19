import { jsPDF } from "jspdf";

type Workflow = {
  agents: string[];
  status: string;
};

type Result = {
  incident_id: string;
  status: string;
  message: string;
  workflow: Workflow;

  severity: string;
  root_cause: string;
  recommendation: string;
};

export function generateIncidentReport(result: Result) {
  const doc = new jsPDF();

  const date = new Date().toLocaleString();

  // ==========================
  // Header
  // ==========================
  doc.setFillColor(30, 41, 59);
  doc.rect(0, 0, 210, 30, "F");

  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.text("OpsPilot", 20, 15);

  doc.setFontSize(11);
  doc.text(
    "Autonomous Enterprise Incident Resolution Agent",
    20,
    23
  );

  // ==========================
  // Reset Text
  // ==========================
  doc.setTextColor(0, 0, 0);

  let y = 45;

  doc.setFontSize(18);
  doc.setFont("helvetica", "bold");
  doc.text("Incident Report", 20, y);

  y += 12;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(12);

  doc.text(`Generated: ${date}`, 20, y);

  y += 12;

  doc.text(`Incident ID: ${result.incident_id}`, 20, y);

  y += 10;

  doc.text(`Status: ${result.workflow.status}`, 20, y);

  y += 10;

  doc.text(`Severity: ${result.severity}`, 20, y);

  y += 18;

  // ==========================
  // Executive Summary
  // ==========================

  doc.setFont("helvetica", "bold");
  doc.setFontSize(15);
  doc.text("Executive Summary", 20, y);

  y += 10;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(12);

  const summary =
    "OpsPilot completed an autonomous incident investigation using specialized analysis agents.";

  doc.text(summary, 20, y, {
    maxWidth: 170,
  });

  y += 25;

  // ==========================
  // Root Cause
  // ==========================

  doc.setFont("helvetica", "bold");
  doc.setFontSize(15);
  doc.text("Root Cause", 20, y);

  y += 10;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(12);

  doc.text(result.root_cause, 20, y, {
    maxWidth: 170,
  });

  y += 25;

  // ==========================
  // Recommendation
  // ==========================

  doc.setFont("helvetica", "bold");
  doc.setFontSize(15);
  doc.text("Recommendation", 20, y);

  y += 10;

  doc.setFont("helvetica", "normal");

  doc.text(result.recommendation, 20, y, {
    maxWidth: 170,
  });

  y += 25;

  // ==========================
  // Agents
  // ==========================

  doc.setFont("helvetica", "bold");
  doc.setFontSize(15);
  doc.text("Agents Executed", 20, y);

  y += 10;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(12);

  result.workflow.agents.forEach((agent) => {
    doc.text(`• ${agent}`, 25, y);
    y += 8;
  });

  // ==========================
  // Footer
  // ==========================

  doc.setDrawColor(180);

  doc.line(20, 270, 190, 270);

  doc.setFontSize(10);

  doc.text(
    "Generated automatically by OpsPilot",
    20,
    280
  );

  doc.text(
    "Hackathon Demo Version",
    140,
    280
  );

  doc.save(`Incident-${result.incident_id}.pdf`);
}