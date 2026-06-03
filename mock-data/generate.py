"""Generate ten mock-data workbooks — one per demo — for the
Modernizing Claims Management agentic site. Each workbook has 100+ rows
of realistic-looking synthetic data shaped to the demo's use case, with
formatted tables and a README sheet.
"""
from __future__ import annotations

import random
from datetime import datetime, timedelta
from pathlib import Path

from openpyxl import Workbook
from openpyxl.styles import Alignment, Font, PatternFill, Border, Side
from openpyxl.utils import get_column_letter
from openpyxl.worksheet.table import Table, TableStyleInfo

random.seed(20260603)

OUT = Path(__file__).parent
ROWS = 120  # minimum rows per workbook (well over the 100 floor)

# ---------------------------------------------------------------------------
# Shared dimensions
# ---------------------------------------------------------------------------
LINES = ["Auto", "Home", "Commercial Property", "Workers Comp", "Travel", "Life", "Health"]
REGIONS = ["US-East", "US-West", "Canada", "EU", "UK", "APAC", "LATAM"]
CHANNELS = ["Mobile App", "Web Portal", "Phone", "Email", "Broker", "IoT/Telematics", "Adjuster Field"]
SEVERITY = ["Low", "Medium", "High", "Catastrophic"]
ADJUSTERS = [
    "Aaron Patel", "Briana Cole", "Carlos Ramirez", "Dara Okafor",
    "Eve Tanaka", "Felipe Mota", "Grace Lin", "Hassan Rahimi",
    "Isabel Reyes", "Jonas Bauer", "Kavya Iyer", "Liam O'Brien",
]
CARRIERS = [
    "Zurich North America", "AXA XL", "AIG", "Chubb", "Travelers",
    "Liberty Mutual", "Allianz", "Munich Re", "Swiss Re", "Lloyd's syndicate",
]

CUSTOMER_NAMES = [
    "Ada Iverson", "Ben Hofstadter", "Camila Ortiz", "Daichi Sato",
    "Elena Petrova", "Farhan Ahmed", "Gloria Onyango", "Hiroko Tanaka",
    "Igor Voronin", "Janelle Kim", "Kasper Lindqvist", "Liu Wei",
    "Maria Rossi", "Naveen Krishnan", "Oscar Ruiz", "Priya Desai",
    "Quentin Marchand", "Rosa Delgado", "Sayid Al-Mansouri", "Tomás Costa",
]

HEADER_FILL = PatternFill("solid", fgColor="0A1F44")
SUBHEAD_FILL = PatternFill("solid", fgColor="F5F8FB")
ACCENT_FILL = PatternFill("solid", fgColor="F7B538")
HEADER_FONT = Font(name="Calibri", color="FFFFFF", bold=True, size=11)
TITLE_FONT = Font(name="Calibri", color="0A1F44", bold=True, size=16)
SUB_FONT = Font(name="Calibri", color="065A82", bold=True, size=11)
BODY_FONT = Font(name="Calibri", size=11)
THIN = Side(style="thin", color="D6DEE8")
BORDER = Border(left=THIN, right=THIN, top=THIN, bottom=THIN)


def claim_id(seq: int) -> str:
    return f"CLM-2026-{(seq // 1000) + 1:02d}-{seq:05d}"


def policy_id(seq: int) -> str:
    return f"POL-{2018 + (seq % 8)}-{(seq * 17) % 100000:05d}"


def random_date(start_days_ago: int = 180, end_days_ago: int = 0) -> str:
    today = datetime(2026, 6, 3)
    delta = random.randint(end_days_ago, start_days_ago)
    return (today - timedelta(days=delta)).strftime("%Y-%m-%d")


def random_time() -> str:
    return f"{random.randint(0, 23):02d}:{random.choice(['00', '15', '30', '45'])}"


def money(low: int, high: int) -> int:
    return random.randint(low, high)


def add_readme(wb: Workbook, demo_num: str, demo_name: str, sheet_descriptions: list):
    ws = wb.create_sheet("README", 0)
    ws.column_dimensions["A"].width = 22
    ws.column_dimensions["B"].width = 90
    ws["A1"] = f"Demo {demo_num} — {demo_name}"
    ws["A1"].font = TITLE_FONT
    ws.merge_cells("A1:B1")
    ws["A3"] = "Purpose"
    ws["A3"].font = SUB_FONT
    ws["B3"] = (
        "Synthetic mock data for the Modernizing Claims Management agentic demo. "
        "All names, claim IDs, amounts, and emails are fabricated. Safe for public demos."
    )
    ws["B3"].alignment = Alignment(wrap_text=True, vertical="top")
    ws.row_dimensions[3].height = 36
    ws["A5"] = "Sheet"
    ws["A5"].font = HEADER_FONT
    ws["A5"].fill = HEADER_FILL
    ws["B5"] = "What it contains"
    ws["B5"].font = HEADER_FONT
    ws["B5"].fill = HEADER_FILL
    for i, (name, desc) in enumerate(sheet_descriptions, start=6):
        ws.cell(i, 1, name).font = BODY_FONT
        c = ws.cell(i, 2, desc)
        c.font = BODY_FONT
        c.alignment = Alignment(wrap_text=True, vertical="top")
        ws.row_dimensions[i].height = 28
    foot = 7 + len(sheet_descriptions)
    ws.cell(foot, 1, "Generated").font = SUB_FONT
    ws.cell(foot, 2, datetime.now().strftime("%Y-%m-%d"))


def write_table(ws, headers, rows, table_name, table_style="TableStyleMedium2"):
    for col_idx, h in enumerate(headers, start=1):
        c = ws.cell(1, col_idx, h)
        c.font = HEADER_FONT
        c.fill = HEADER_FILL
        c.alignment = Alignment(horizontal="left", vertical="center")
    for r_idx, row in enumerate(rows, start=2):
        for c_idx, val in enumerate(row, start=1):
            c = ws.cell(r_idx, c_idx, val)
            c.font = BODY_FONT
            c.alignment = Alignment(vertical="top")
    last_col = get_column_letter(len(headers))
    last_row = len(rows) + 1
    ref = f"A1:{last_col}{last_row}"
    table = Table(displayName=table_name, ref=ref)
    table.tableStyleInfo = TableStyleInfo(
        name=table_style, showFirstColumn=False, showLastColumn=False,
        showRowStripes=True, showColumnStripes=False
    )
    ws.add_table(table)
    for col_idx, h in enumerate(headers, start=1):
        sample = [len(str(r[col_idx - 1])) for r in rows[: min(40, len(rows))]]
        max_len = max([len(str(h))] + sample) if sample else len(str(h))
        ws.column_dimensions[get_column_letter(col_idx)].width = min(max(12, max_len + 2), 50)
    ws.freeze_panes = "A2"


# ---------------------------------------------------------------------------
# Demo 01 — FNOL Intake & Triage
# ---------------------------------------------------------------------------
def demo01():
    wb = Workbook()
    wb.remove(wb.active)
    add_readme(wb, "01", "First Notice of Loss (FNOL) Intake & Triage", [
        ("FNOL_Queue", "Inbound claim notifications across channels, with channel, line, severity, language."),
        ("Triage_Decisions", "Agent recommended path (Auto-fast-track / Adjuster / Investigate) with confidence."),
        ("SLA_KPIs", "Channel volumes, average handle time, abandonment, agent diversion rate."),
    ])
    ws = wb.create_sheet("FNOL_Queue")
    headers = [
        "FNOL_ID", "Received_At", "Channel", "Policy_Line", "Region", "Customer",
        "Reported_Loss", "Severity", "Language", "Customer_Sentiment",
        "Auto_Triage", "Triage_Confidence_%", "Adjuster_Assigned", "SLA_Target_Min", "Status"
    ]
    statuses = ["New", "Triaged", "Routed", "Closed-Fast-Track", "Investigation"]
    sentiments = ["Calm", "Concerned", "Frustrated", "Distressed", "Angry"]
    languages = ["EN", "EN", "EN", "ES", "FR", "DE", "JA"]
    paths = ["Auto-Fast-Track", "Adjuster-Standard", "Investigate", "Catastrophe-Cell", "Vendor-Network"]
    rows = []
    base = datetime(2026, 5, 28, 8, 0)
    for i in range(1, ROWS + 1):
        sev = random.choices(SEVERITY, weights=[0.40, 0.35, 0.18, 0.07])[0]
        loss = {"Low": (500, 8_000), "Medium": (8_000, 50_000),
                "High": (50_000, 250_000), "Catastrophic": (250_000, 2_500_000)}[sev]
        rows.append([
            f"FNOL-{20260000 + i}",
            (base + timedelta(minutes=i * 7)).strftime("%Y-%m-%d %H:%M"),
            random.choice(CHANNELS),
            random.choice(LINES),
            random.choice(REGIONS),
            random.choice(CUSTOMER_NAMES),
            money(*loss),
            sev,
            random.choice(languages),
            random.choice(sentiments),
            random.choice(paths),
            random.randint(72, 99),
            random.choice(ADJUSTERS) if random.random() > 0.18 else "",
            {"Low": 30, "Medium": 60, "High": 120, "Catastrophic": 240}[sev],
            random.choice(statuses),
        ])
    write_table(ws, headers, rows, "FNOLQueue")

    ws2 = wb.create_sheet("Triage_Decisions")
    headers2 = ["FNOL_ID", "Recommended_Path", "Confidence_%", "Top_Reason", "Policy_Match", "Coverage_In_Force", "Escalate_To_Human"]
    reasons = ["Severity below threshold", "Coverage explicitly in force", "No fraud signals",
               "Catastrophe event match", "Prior claim 90d", "Photo evidence sufficient",
               "Customer high-value tier", "Channel mismatch", "Multiple parties involved"]
    rows2 = []
    for i in range(1, ROWS + 1):
        match = random.random() > 0.05
        rows2.append([
            f"FNOL-{20260000 + i}",
            random.choice(paths),
            random.randint(70, 99),
            random.choice(reasons),
            "Yes" if match else "No",
            "Yes" if match and random.random() > 0.10 else "Conditional",
            "Yes" if random.random() < 0.18 else "No",
        ])
    write_table(ws2, headers2, rows2, "TriageDecisions", "TableStyleMedium4")

    ws3 = wb.create_sheet("SLA_KPIs")
    write_table(
        ws3,
        ["Channel", "Volume_30d", "Avg_Handle_Min", "Abandon_%", "Auto_Triaged_%", "Customer_CSAT"],
        [
            ["Mobile App", 12450, 4.2, 1.1, 78, 4.6],
            ["Web Portal", 8910, 5.7, 2.3, 71, 4.4],
            ["Phone", 6380, 11.8, 4.6, 22, 4.1],
            ["Email", 4220, 9.4, 0.4, 66, 4.2],
            ["Broker", 3105, 6.1, 0.0, 81, 4.7],
            ["IoT/Telematics", 1875, 1.9, 0.0, 95, 4.8],
            ["Adjuster Field", 950, 13.4, 0.0, 18, 4.5],
        ],
        "SLAKPIs",
        "TableStyleMedium9",
    )
    return wb


def demo02():
    wb = Workbook()
    wb.remove(wb.active)
    add_readme(wb, "02", "Claim Document Extraction & Validation", [
        ("Documents", "Inbound documents per claim: type, page count, source, extraction confidence."),
        ("Extracted_Fields", "Key fields parsed by Azure AI Document Intelligence + LLM."),
        ("Validation_Issues", "Cross-document inconsistencies flagged for adjuster review."),
    ])
    ws = wb.create_sheet("Documents")
    doc_types = ["Police Report", "Repair Estimate", "Medical Bill", "Photo Set",
                 "Witness Statement", "Invoice", "Receipt", "Adjuster Notes",
                 "Loss Run", "Lease Agreement", "Diagnostic Report"]
    formats = ["PDF", "DOCX", "JPG", "PNG", "Email", "TIFF", "Scanned PDF"]
    headers = ["Doc_ID", "Claim_ID", "Doc_Type", "Format", "Pages",
               "Received_From", "Received_At", "Extraction_Confidence_%",
               "Auto_Validated", "Requires_Review"]
    rows = []
    for i in range(1, ROWS + 1):
        rows.append([
            f"DOC-{40000 + i}",
            claim_id(900 + i),
            random.choice(doc_types),
            random.choice(formats),
            random.randint(1, 48),
            random.choice(["Customer App", "Vendor Portal", "Broker Email",
                          "Police Dept", "Body Shop", "Hospital"]),
            random_date(45, 0),
            random.randint(72, 99),
            "Yes" if random.random() > 0.30 else "No",
            "Yes" if random.random() < 0.22 else "No",
        ])
    write_table(ws, headers, rows, "Documents")

    ws2 = wb.create_sheet("Extracted_Fields")
    headers2 = ["Doc_ID", "Field_Name", "Extracted_Value", "Confidence_%", "Source_Page", "Validated_Against"]
    fields = [
        ("Date of Loss", lambda: random_date(60, 1)),
        ("Loss Location", lambda: f"{random.randint(100,9999)} {random.choice(['Main','Elm','Oak','Maple','5th','7th','King','Queen'])} St"),
        ("Vehicle VIN", lambda: "".join(random.choices("ABCDEFGHJKLMNPRSTUVWXYZ0123456789", k=17))),
        ("Diagnosis Code", lambda: random.choice(["S72.001A", "S52.501A", "M54.2", "T14.90XA", "S22.32XA"])),
        ("Estimated Repair", lambda: f"${money(800, 45000):,}"),
        ("Adjuster Initials", lambda: random.choice(["APT","BRC","CRR","DOK","ETN","FMT","GLN","HRR"])),
        ("Policy Number", lambda: policy_id(random.randint(1, 9999))),
    ]
    rows2 = []
    for i in range(1, ROWS + 1):
        fname, fval = random.choice(fields)
        rows2.append([
            f"DOC-{40000 + (i % ROWS) + 1}",
            fname, fval(),
            random.randint(78, 99),
            random.randint(1, 6),
            random.choice(["FNOL form", "Policy doc", "Adjuster notes", "Cross-doc check", "External DB"])
        ])
    write_table(ws2, headers2, rows2, "ExtractedFields", "TableStyleMedium4")

    ws3 = wb.create_sheet("Validation_Issues")
    issues = [
        ("Date mismatch", "FNOL date differs from police report date"),
        ("Amount mismatch", "Estimate higher than coverage limit"),
        ("VIN mismatch", "VIN on police report differs from policy"),
        ("Missing signature", "Witness statement unsigned"),
        ("Duplicate invoice", "Same invoice submitted twice"),
        ("Coverage in question", "Loss type not in covered perils"),
        ("Out-of-network vendor", "Repair shop not in approved network"),
    ]
    headers3 = ["Issue_ID", "Claim_ID", "Issue", "Description", "Severity", "Assigned_To", "Status"]
    rows3 = []
    for i in range(1, ROWS + 1):
        issue, desc = random.choice(issues)
        rows3.append([
            f"VAL-{50000 + i}",
            claim_id(900 + i),
            issue, desc,
            random.choice(["Info", "Warning", "Blocker"]),
            random.choice(ADJUSTERS),
            random.choice(["Open", "In Review", "Resolved", "Waived"]),
        ])
    write_table(ws3, headers3, rows3, "ValidationIssues", "TableStyleMedium9")
    return wb


def demo03():
    wb = Workbook()
    wb.remove(wb.active)
    add_readme(wb, "03", "Coverage Review with Policy Citations", [
        ("Coverage_Determinations", "Per claim: covered/excluded plus cited policy clause."),
        ("Policy_Clauses", "Clause catalog with version, section, scope, jurisdictions."),
        ("Reviewer_Audit", "Agent decision vs. adjuster final, agreement rate, override notes."),
    ])
    ws = wb.create_sheet("Coverage_Determinations")
    headers = ["Claim_ID", "Policy_Line", "Loss_Type", "Coverage_Outcome", "Cited_Clause",
               "Clause_Confidence_%", "Endorsements_Applied", "Deductible_Applied", "Adjuster"]
    outcomes = ["Covered", "Covered with Limit", "Excluded", "Partially Covered", "Refer to Underwriting"]
    clauses = [
        "HO-3 SecI-A-1 Coverage A Dwelling",
        "HO-3 SecII-E Loss of Use",
        "CA-99-23 Additional Insured (Auto)",
        "CGL SecIII-2-a Bodily Injury",
        "WC-Sec-V Occupational Disease",
        "PA-Part-A Liability Sec1-d",
        "ISO CP-00-10 SecA-5 Business Income",
        "ISO HO-04-90 Earthquake Endorsement",
    ]
    losses = ["Fire", "Water Damage", "Theft", "Collision", "Vandalism", "Wind",
              "Slip-and-Fall", "Hail", "Lightning", "Burglary", "Repetitive Strain"]
    rows = []
    for i in range(1, ROWS + 1):
        rows.append([
            claim_id(i),
            random.choice(LINES),
            random.choice(losses),
            random.choice(outcomes),
            random.choice(clauses),
            random.randint(82, 99),
            random.choice(["Yes", "No", "Pending"]),
            money(0, 5000),
            random.choice(ADJUSTERS),
        ])
    write_table(ws, headers, rows, "Coverage")

    ws2 = wb.create_sheet("Policy_Clauses")
    headers2 = ["Clause_ID", "Policy_Form", "Section", "Description", "Version", "Effective_Date",
                "Jurisdictions", "Last_Updated"]
    rows2 = []
    for i in range(1, ROWS + 1):
        rows2.append([
            f"CLS-{1000 + i}",
            random.choice(["HO-3", "CA-99", "CGL", "WC-Sec", "PA-Part", "ISO CP-00-10"]),
            f"Sec{random.choice(['I','II','III','IV','V'])}-{random.choice('ABCDE')}-{random.randint(1,9)}",
            random.choice(["Coverage definition", "Exclusion", "Limit", "Endorsement",
                          "Deductible", "Condition", "Definition"]),
            f"v{random.randint(1,6)}.{random.randint(0,9)}",
            random_date(2400, 30),
            random.choice(["US-All", "US-East", "EU", "Canada", "UK", "APAC", "Global"]),
            random_date(120, 0),
        ])
    write_table(ws2, headers2, rows2, "Clauses", "TableStyleMedium4")

    ws3 = wb.create_sheet("Reviewer_Audit")
    headers3 = ["Claim_ID", "Agent_Outcome", "Adjuster_Outcome", "Agreement", "Override_Reason", "Time_To_Decision_Min"]
    overrides = ["Customer relationship factor", "Recent endorsement not in index",
                 "Edge-case loss type", "Litigation risk", "Regulator preference", ""]
    rows3 = []
    for i in range(1, ROWS + 1):
        agent = random.choice(outcomes)
        agree = random.random() > 0.07
        rows3.append([
            claim_id(i),
            agent,
            agent if agree else random.choice(outcomes),
            "Yes" if agree else "No",
            "" if agree else random.choice(overrides),
            random.randint(2, 35),
        ])
    write_table(ws3, headers3, rows3, "ReviewerAudit", "TableStyleMedium9")
    return wb


def demo04():
    wb = Workbook()
    wb.remove(wb.active)
    add_readme(wb, "04", "Fraud & Anomaly Triage", [
        ("Suspicious_Claims", "Claims with fraud score and top contributing signals."),
        ("Network_Links", "Shared entities across claims (phone, address, repair shop)."),
        ("SIU_Caseload", "Special Investigations Unit workload, status, recovered amounts."),
    ])
    ws = wb.create_sheet("Suspicious_Claims")
    signals = ["Late reporting", "Recent policy change", "Repeat repair shop",
               "Inconsistent timeline", "Photo metadata mismatch", "Pre-existing damage",
               "High-frequency claimant", "Witness same as prior claim", "Inflated invoice",
               "Total-loss after low premium"]
    rows = []
    headers = ["Claim_ID", "Policy_Line", "Region", "Fraud_Score", "Risk_Tier",
               "Top_Signal_1", "Top_Signal_2", "Top_Signal_3",
               "Recommended_Action", "Investigator_Assigned"]
    actions = ["Auto-Approve", "Adjuster Review", "SIU-Light Touch", "SIU-Full Investigation", "External Vendor"]
    for i in range(1, ROWS + 1):
        score = random.randint(1, 100)
        tier = "Low" if score < 30 else "Medium" if score < 60 else "High" if score < 85 else "Critical"
        rows.append([
            claim_id(i + 200),
            random.choice(LINES),
            random.choice(REGIONS),
            score, tier,
            random.choice(signals), random.choice(signals), random.choice(signals),
            random.choice(actions),
            random.choice(ADJUSTERS) if score > 40 else "",
        ])
    write_table(ws, headers, rows, "SuspiciousClaims")

    ws2 = wb.create_sheet("Network_Links")
    rows2 = []
    headers2 = ["Link_ID", "Entity_Type", "Entity_Value", "Claims_Linked", "Span_Days", "Combined_Loss_$", "Risk_Score"]
    types = ["Phone", "Address", "Repair Shop", "Medical Provider", "Witness", "Email", "Bank Account"]
    for i in range(1, ROWS + 1):
        rows2.append([
            f"LNK-{6000 + i}",
            random.choice(types),
            random.choice(["+1-415-555-0142", "1140 King St", "Premier Auto Body",
                          "Sun Medical Group", "jdoe@example.com", "***-4421"]),
            random.randint(2, 14),
            random.randint(30, 720),
            money(15_000, 850_000),
            random.randint(40, 99),
        ])
    write_table(ws2, headers2, rows2, "NetworkLinks", "TableStyleMedium4")

    ws3 = wb.create_sheet("SIU_Caseload")
    rows3 = []
    headers3 = ["Case_ID", "Lead_Investigator", "Open_Date", "Status", "Claims_In_Case", "Suspected_Loss_$", "Recovered_$"]
    for i in range(1, ROWS + 1):
        suspect = money(50_000, 1_200_000)
        recov = int(suspect * random.uniform(0.0, 0.85))
        rows3.append([
            f"SIU-{7000 + i}",
            random.choice(["Sarah Quinn", "Daniel Park", "Marisol Vega", "Ethan Yu", "Aida Khoury"]),
            random_date(240, 5),
            random.choice(["Triage", "Active", "Pending Legal", "Closed-Recovered", "Closed-No Action"]),
            random.randint(1, 8),
            suspect, recov,
        ])
    write_table(ws3, headers3, rows3, "SIUCaseload", "TableStyleMedium9")
    return wb


def demo05():
    wb = Workbook()
    wb.remove(wb.active)
    add_readme(wb, "05", "Adjuster Case Summary & Timeline", [
        ("Case_Files", "One row per claim with key facts, current reserve, days open."),
        ("Timeline_Events", "Chronological events across channels — synthesized from email, calls, docs."),
        ("Open_Tasks", "Outstanding adjuster actions and due dates."),
    ])
    ws = wb.create_sheet("Case_Files")
    rows = []
    headers = ["Claim_ID", "Customer", "Policy_Line", "Severity", "Reserve_$",
               "Paid_To_Date_$", "Days_Open", "Last_Activity", "Adjuster", "Status"]
    for i in range(1, ROWS + 1):
        sev = random.choice(SEVERITY)
        res = {"Low": 8_000, "Medium": 35_000, "High": 180_000, "Catastrophic": 950_000}[sev]
        rows.append([
            claim_id(i + 400),
            random.choice(CUSTOMER_NAMES),
            random.choice(LINES),
            sev,
            res + random.randint(-2000, 5000),
            money(0, res),
            random.randint(1, 320),
            random_date(45, 0),
            random.choice(ADJUSTERS),
            random.choice(["Open", "Pending Vendor", "Awaiting Customer", "Pending Approval", "Closed"]),
        ])
    write_table(ws, headers, rows, "CaseFiles")

    ws2 = wb.create_sheet("Timeline_Events")
    event_types = ["Email", "Phone Call", "Document Received", "Adjuster Note",
                   "Vendor Update", "Customer Portal Message", "SMS",
                   "Inspection Photo", "Payment Issued", "Reserve Change"]
    rows2 = []
    headers2 = ["Event_ID", "Claim_ID", "When", "Type", "From/To", "Summary"]
    for i in range(1, ROWS + 1):
        et = random.choice(event_types)
        rows2.append([
            f"EVT-{8000 + i}",
            claim_id(400 + (i % ROWS) + 1),
            f"{random_date(45, 0)} {random_time()}",
            et,
            random.choice([f"{random.choice(CUSTOMER_NAMES)}", "Body shop", "Roofer Pro", "Sun Medical",
                          "Adjuster", "SIU", "Underwriting"]),
            random.choice([
                "Photos uploaded — 8 images of front-end damage",
                "Customer called to add second vehicle to claim",
                "Estimate revised upward by $1,240",
                "Notice of repair completion received",
                "Reserve adjusted +$15,000 per coverage review",
                "Payment of $4,250 issued via ACH",
                "Body shop scheduled drop-off for Tuesday",
            ]),
        ])
    write_table(ws2, headers2, rows2, "TimelineEvents", "TableStyleMedium4")

    ws3 = wb.create_sheet("Open_Tasks")
    rows3 = []
    headers3 = ["Task_ID", "Claim_ID", "Task", "Due", "Owner", "Priority", "Status"]
    tasks = ["Request medical records", "Confirm vehicle drop-off", "Verify policy endorsement",
             "Send subrogation letter", "Approve estimate", "Issue partial payment",
             "Schedule re-inspection", "Coverage clarification call"]
    for i in range(1, ROWS + 1):
        rows3.append([
            f"TSK-{9000 + i}",
            claim_id(400 + (i % ROWS) + 1),
            random.choice(tasks),
            random_date(0, -14),
            random.choice(ADJUSTERS),
            random.choice(["Low", "Medium", "High"]),
            random.choice(["Open", "In Progress", "Blocked", "Done"]),
        ])
    write_table(ws3, headers3, rows3, "OpenTasks", "TableStyleMedium9")
    return wb


def demo06():
    wb = Workbook()
    wb.remove(wb.active)
    add_readme(wb, "06", "Customer Communications Drafting", [
        ("Outbound_Drafts", "Auto-drafted customer messages: type, channel, language, tone, status."),
        ("Tone_Compliance", "Reading-grade level, sentiment, regulatory phrases checked."),
        ("Template_Library", "Reusable message templates with the placeholders agents fill."),
    ])
    ws = wb.create_sheet("Outbound_Drafts")
    msg_types = ["FNOL Acknowledgement", "Coverage Decision", "Estimate Ready",
                 "Vendor Scheduled", "Payment Issued", "Closeout", "Request for Info"]
    channels = ["Email", "Portal Message", "SMS", "Push Notification"]
    headers = ["Draft_ID", "Claim_ID", "Customer", "Message_Type", "Channel",
               "Language", "Tone", "Length_Words", "Drafted_By_Agent", "Reviewer_Action"]
    rows = []
    for i in range(1, ROWS + 1):
        rows.append([
            f"MSG-{60000 + i}",
            claim_id(500 + i),
            random.choice(CUSTOMER_NAMES),
            random.choice(msg_types),
            random.choice(channels),
            random.choice(["EN", "EN", "ES", "FR", "DE", "JA", "PT"]),
            random.choice(["Empathetic", "Informative", "Reassuring", "Brief"]),
            random.randint(45, 280),
            "Yes",
            random.choice(["Sent As-Is", "Edited Then Sent", "Held for Review", "Rewritten"]),
        ])
    write_table(ws, headers, rows, "OutboundDrafts")

    ws2 = wb.create_sheet("Tone_Compliance")
    rows2 = []
    headers2 = ["Draft_ID", "Reading_Grade", "Sentiment", "Empathy_Score", "Reg_Phrases_OK", "PII_OK", "Brand_Voice_OK"]
    for i in range(1, ROWS + 1):
        rows2.append([
            f"MSG-{60000 + i}",
            round(random.uniform(6.0, 11.5), 1),
            random.choice(["Positive", "Neutral", "Empathetic"]),
            round(random.uniform(0.55, 0.97), 2),
            "Yes" if random.random() > 0.05 else "No",
            "Yes" if random.random() > 0.02 else "No",
            "Yes" if random.random() > 0.08 else "No",
        ])
    write_table(ws2, headers2, rows2, "ToneCompliance", "TableStyleMedium4")

    ws3 = wb.create_sheet("Template_Library")
    rows3 = []
    headers3 = ["Template_ID", "Template_Name", "Channel", "Use_Case", "Placeholders", "Owner", "Last_Reviewed"]
    placeholders = ["{customer_name}, {claim_id}, {next_step}",
                    "{customer_name}, {amount}, {payment_date}",
                    "{vendor}, {date}, {time}",
                    "{coverage_outcome}, {clause_ref}, {appeal_link}"]
    for i in range(1, ROWS + 1):
        rows3.append([
            f"TMP-{200 + i}",
            random.choice(["FNOL Ack — Standard", "Coverage Decision — Approved",
                          "Coverage Decision — Declined", "Vendor Scheduled — Auto",
                          "Estimate Ready — Property", "Closeout — Standard"]),
            random.choice(channels),
            random.choice(msg_types),
            random.choice(placeholders),
            random.choice(["Comms Team", "Claims Ops", "Legal Review"]),
            random_date(180, 0),
        ])
    write_table(ws3, headers3, rows3, "TemplateLibrary", "TableStyleMedium9")
    return wb


def demo07():
    wb = Workbook()
    wb.remove(wb.active)
    add_readme(wb, "07", "Vendor & Repair Coordination", [
        ("Vendor_Network", "Approved vendors: capacity, ratings, geography, specialties."),
        ("Assignments", "Per-claim vendor assignment with scheduled date and SLA."),
        ("Performance", "Vendor cycle time, rework rate, CSAT, dispute rate."),
    ])
    ws = wb.create_sheet("Vendor_Network")
    specialties = ["Auto Body", "Glass", "Roofing", "Water Mitigation", "Restoration",
                   "Medical IME", "Salvage", "Tow", "HVAC", "Electrical"]
    headers = ["Vendor_ID", "Vendor_Name", "Specialty", "Region", "Capacity_Score",
               "Rating", "On_Time_%", "Rework_%", "Active_Jobs", "Preferred"]
    vendors_pool = [
        f"{random.choice(['Premier','Atlas','Northwind','Lakeside','Summit','Apex','Crescent','Vista','Riverstone','Bluefin','Cardinal','Granite','Liberty','Heritage','Sunset'])} "
        f"{random.choice(['Auto Body','Roofing','Glass','Restoration','Medical','Salvage','Towing'])}"
        for _ in range(ROWS + 5)
    ]
    rows = []
    for i in range(1, ROWS + 1):
        rows.append([
            f"VND-{2000 + i}",
            vendors_pool[i - 1],
            random.choice(specialties),
            random.choice(REGIONS),
            random.randint(40, 100),
            round(random.uniform(3.6, 4.95), 2),
            random.randint(72, 99),
            round(random.uniform(0.5, 7.5), 2),
            random.randint(0, 45),
            "Yes" if random.random() > 0.3 else "No",
        ])
    write_table(ws, headers, rows, "VendorNetwork")

    ws2 = wb.create_sheet("Assignments")
    rows2 = []
    headers2 = ["Assignment_ID", "Claim_ID", "Vendor_ID", "Scheduled", "SLA_Days", "Status", "Estimate_$", "Approved_$"]
    for i in range(1, ROWS + 1):
        est = money(800, 38000)
        rows2.append([
            f"AS-{8000 + i}",
            claim_id(600 + i),
            f"VND-{2000 + random.randint(1, ROWS)}",
            random_date(7, -21),
            random.choice([2, 3, 5, 7, 14]),
            random.choice(["Scheduled", "In Progress", "Completed", "Delayed", "Reassigned"]),
            est,
            int(est * random.uniform(0.85, 1.0)),
        ])
    write_table(ws2, headers2, rows2, "Assignments", "TableStyleMedium4")

    ws3 = wb.create_sheet("Performance")
    rows3 = []
    headers3 = ["Vendor_ID", "Period", "Jobs_Completed", "Avg_Cycle_Days",
                "On_Time_%", "Rework_%", "CSAT", "Disputes"]
    for i in range(1, ROWS + 1):
        rows3.append([
            f"VND-{2000 + i}",
            random.choice(["2026-Q1", "2026-Q2", "2026-Mar", "2026-Apr", "2026-May"]),
            random.randint(8, 220),
            round(random.uniform(1.8, 14.0), 1),
            random.randint(72, 99),
            round(random.uniform(0.5, 7.5), 2),
            round(random.uniform(3.7, 4.95), 2),
            random.randint(0, 6),
        ])
    write_table(ws3, headers3, rows3, "Performance", "TableStyleMedium9")
    return wb


def demo08():
    wb = Workbook()
    wb.remove(wb.active)
    add_readme(wb, "08", "Subrogation & Recovery Identification", [
        ("Subro_Opportunities", "Claims where agent flagged third-party liability."),
        ("Demand_Letters", "Drafted demand letters: addressee, amount, status."),
        ("Recovery_Ledger", "Recoveries booked vs. expected, leakage prevented."),
    ])
    ws = wb.create_sheet("Subro_Opportunities")
    bases = ["Comparative Negligence", "Product Defect", "Premises Liability",
             "Third-Party Auto", "Workers Comp Subro", "Property Subro"]
    headers = ["Subro_ID", "Claim_ID", "Basis", "Counterparty", "Confidence_%",
               "Estimated_Recovery_$", "Recommended_Path", "Filed_By", "Status"]
    rows = []
    for i in range(1, ROWS + 1):
        rows.append([
            f"SUB-{4000 + i}",
            claim_id(700 + i),
            random.choice(bases),
            random.choice(CARRIERS + ["Manufacturer XYZ", "Property Mgr ABC", "Driver Doe"]),
            random.randint(55, 96),
            money(2_500, 480_000),
            random.choice(["Auto-Demand", "Adjuster Review", "Legal Review", "External Subro Vendor"]),
            random.choice(["Agent", "Adjuster", "Vendor"]),
            random.choice(["Identified", "Demand Sent", "Negotiating", "Paid", "Closed-No-Recovery"]),
        ])
    write_table(ws, headers, rows, "SubroOpps")

    ws2 = wb.create_sheet("Demand_Letters")
    rows2 = []
    headers2 = ["Letter_ID", "Subro_ID", "Drafted_By", "Sent_Date", "Amount_$", "Tone", "Response_Days", "Outcome"]
    for i in range(1, ROWS + 1):
        rows2.append([
            f"DEM-{5000 + i}",
            f"SUB-{4000 + i}",
            "Agent v1.4",
            random_date(180, 5),
            money(2_500, 480_000),
            random.choice(["Cordial", "Firm", "Final"]),
            random.randint(7, 90),
            random.choice(["Paid in Full", "Partial Settlement", "Disputed", "No Response", "Litigation"]),
        ])
    write_table(ws2, headers2, rows2, "DemandLetters", "TableStyleMedium4")

    ws3 = wb.create_sheet("Recovery_Ledger")
    rows3 = []
    headers3 = ["Recovery_ID", "Subro_ID", "Expected_$", "Recovered_$", "Cycle_Days", "Leakage_Prevented_$", "Booked_Month"]
    for i in range(1, ROWS + 1):
        exp = money(2_500, 480_000)
        rec = int(exp * random.uniform(0.0, 1.0))
        rows3.append([
            f"REC-{6000 + i}",
            f"SUB-{4000 + i}",
            exp, rec,
            random.randint(14, 320),
            max(0, exp - rec) // 4,
            random.choice(["2026-01", "2026-02", "2026-03", "2026-04", "2026-05"]),
        ])
    write_table(ws3, headers3, rows3, "RecoveryLedger", "TableStyleMedium9")
    return wb


def demo09():
    wb = Workbook()
    wb.remove(wb.active)
    add_readme(wb, "09", "Payment Preparation & Approvals", [
        ("Payment_Queue", "Pending payments with payee, amount, controls applied."),
        ("Approvals", "Approval chain progress and SLA."),
        ("Controls_Audit", "Segregation-of-duties, sanctions screening, duplicate checks."),
    ])
    ws = wb.create_sheet("Payment_Queue")
    payees = ["Customer", "Body Shop", "Hospital", "Roofer", "Salvage Yard", "Attorney", "Vendor"]
    methods = ["ACH", "Wire", "Check", "Card", "Real-Time Payments"]
    headers = ["Payment_ID", "Claim_ID", "Payee_Type", "Payee", "Amount_$",
               "Method", "Currency", "Controls_Status", "SLA_Hours_Remaining", "Status"]
    rows = []
    for i in range(1, ROWS + 1):
        rows.append([
            f"PAY-{70000 + i}",
            claim_id(800 + i),
            random.choice(payees),
            random.choice(["Customer", "Atlas Auto Body", "Sun Hospital", "Riverstone Roofing",
                          "Cardinal Salvage", "Vega Legal", "Premier Glass"]),
            money(250, 240_000),
            random.choice(methods),
            random.choice(["USD", "USD", "EUR", "GBP", "CAD"]),
            random.choice(["All Pass", "Manual Hold", "Awaiting Sanctions", "Duplicate Suspect"]),
            random.randint(0, 72),
            random.choice(["Pending Approval", "Approved", "Funded", "On Hold", "Failed"]),
        ])
    write_table(ws, headers, rows, "PaymentQueue")

    ws2 = wb.create_sheet("Approvals")
    rows2 = []
    headers2 = ["Approval_ID", "Payment_ID", "Approver", "Role", "Amount_Threshold_$",
                "Decision", "Decision_Time_Hr", "Reason"]
    for i in range(1, ROWS + 1):
        rows2.append([
            f"APR-{80000 + i}",
            f"PAY-{70000 + i}",
            random.choice(["Adjuster", "Supervisor", "Manager", "Controls Officer"]),
            random.choice(["Tier 1", "Tier 2", "Tier 3", "Tier 4"]),
            random.choice([1_000, 5_000, 25_000, 100_000, 500_000]),
            random.choice(["Approved", "Approved-Conditional", "Returned", "Escalated"]),
            round(random.uniform(0.2, 18), 1),
            random.choice(["Within policy", "Missing supporting doc", "Vendor not preferred",
                          "Over limit — escalate", "Customer follow-up needed", ""]),
        ])
    write_table(ws2, headers2, rows2, "Approvals", "TableStyleMedium4")

    ws3 = wb.create_sheet("Controls_Audit")
    rows3 = []
    headers3 = ["Audit_ID", "Payment_ID", "Sanctions_Screen", "OFAC_Match", "Duplicate_Hash",
                "Segregation_OK", "Foreign_Currency_OK", "Anomaly_Flag"]
    for i in range(1, ROWS + 1):
        rows3.append([
            f"AUD-{90000 + i}",
            f"PAY-{70000 + i}",
            "Pass" if random.random() > 0.03 else "Hit",
            "No" if random.random() > 0.005 else "Yes",
            f"H-{random.randint(100000, 999999)}",
            "Yes",
            "Yes" if random.random() > 0.02 else "Manual Review",
            random.choice(["", "", "Amount > 3s from peer mean", "Round-amount pattern", "Off-hour entry"]),
        ])
    write_table(ws3, headers3, rows3, "ControlsAudit", "TableStyleMedium9")
    return wb


def demo10():
    wb = Workbook()
    wb.remove(wb.active)
    add_readme(wb, "10", "Adjuster Copilot Workbench", [
        ("Adjuster_Sessions", "Each work session with copilot prompts, tools called, time saved."),
        ("Knowledge_Usage", "Which knowledge sources the copilot pulled from."),
        ("Adoption_Metrics", "Per-adjuster adoption: sessions, prompts, satisfaction, cycle reduction."),
    ])
    ws = wb.create_sheet("Adjuster_Sessions")
    prompts = [
        "Summarize this claim file in 5 bullets",
        "Draft a coverage decision with citations",
        "Find similar prior claims and their outcomes",
        "Prepare reserve recommendation memo",
        "Compose customer status update",
        "List subrogation opportunities",
        "Translate adjuster notes to Spanish",
        "Show me policy clause for hail damage in Texas",
        "Compare three repair estimates and explain variance",
        "Build a 30-day file aging report for my caseload",
    ]
    tools = ["work_iq.search_email", "fabric_iq.run_query", "foundry_iq.draft_letter",
             "foundry_iq.cite_clause", "work_iq.summarize_doc", "fabric_iq.cohort_lookup",
             "office.generate_word_doc", "office.update_excel_recap"]
    headers = ["Session_ID", "Adjuster", "Start_Time", "Duration_Min", "Prompts_Run",
               "Tools_Called", "Top_Tool", "Time_Saved_Min", "CSAT", "Outcome"]
    rows = []
    for i in range(1, ROWS + 1):
        rows.append([
            f"SES-{30000 + i}",
            random.choice(ADJUSTERS),
            f"{random_date(60, 0)} {random_time()}",
            random.randint(4, 95),
            random.randint(2, 18),
            random.randint(2, 22),
            random.choice(tools),
            random.randint(8, 110),
            round(random.uniform(3.6, 4.95), 2),
            random.choice(["Closed faster", "Coverage confirmed", "Reserve adjusted",
                          "Customer call avoided", "Vendor reassigned"]),
        ])
    write_table(ws, headers, rows, "AdjusterSessions")

    ws2 = wb.create_sheet("Knowledge_Usage")
    rows2 = []
    headers2 = ["Lookup_ID", "Session_ID", "Source", "Query", "Tokens", "Citation_Quality", "Used_In_Answer"]
    sources = ["Policy KB (SharePoint)", "Adjuster Manuals", "Prior Claims (Fabric)",
               "Reg Filings", "Vendor Catalog", "Regulator Bulletins", "Carrier Bulletins"]
    for i in range(1, ROWS + 1):
        rows2.append([
            f"LKP-{40000 + i}",
            f"SES-{30000 + (i % ROWS) + 1}",
            random.choice(sources),
            random.choice(prompts),
            random.randint(120, 4800),
            random.choice(["High", "High", "Medium", "Low"]),
            "Yes" if random.random() > 0.12 else "No",
        ])
    write_table(ws2, headers2, rows2, "KnowledgeUsage", "TableStyleMedium4")

    ws3 = wb.create_sheet("Adoption_Metrics")
    rows3 = []
    headers3 = ["Adjuster", "Sessions_30d", "Avg_Prompts", "Time_Saved_Hr_30d",
                "Cycle_Time_Reduction_%", "CSAT", "Top_Use_Case"]
    for i in range(1, ROWS + 1):
        adj = random.choice(ADJUSTERS)
        region = random.choice(["NA", "EU", "UK", "APAC", "LATAM"])
        rows3.append([
            f"{adj} ({region}-{i:03d})",
            random.randint(8, 95),
            round(random.uniform(3.0, 14.0), 1),
            round(random.uniform(4.0, 38.0), 1),
            random.randint(8, 42),
            round(random.uniform(3.8, 4.95), 2),
            random.choice(prompts),
        ])
    write_table(ws3, headers3, rows3, "AdoptionMetrics", "TableStyleMedium9")
    return wb


GENERATORS = [
    ("01", "FNOL Intake & Triage", "fnol-intake-triage", demo01),
    ("02", "Document Extraction & Validation", "document-extraction-validation", demo02),
    ("03", "Coverage Review with Policy Citations", "coverage-review-citations", demo03),
    ("04", "Fraud & Anomaly Triage", "fraud-anomaly-triage", demo04),
    ("05", "Adjuster Case Summary & Timeline", "adjuster-case-summary", demo05),
    ("06", "Customer Communications Drafting", "customer-communications", demo06),
    ("07", "Vendor & Repair Coordination", "vendor-repair-coordination", demo07),
    ("08", "Subrogation & Recovery", "subrogation-recovery", demo08),
    ("09", "Payment Preparation & Approvals", "payment-preparation", demo09),
    ("10", "Adjuster Copilot Workbench", "adjuster-copilot-workbench", demo10),
]


def main():
    OUT.mkdir(exist_ok=True)
    for num, name, slug, fn in GENERATORS:
        wb = fn()
        path = OUT / f"Demo-{num}-{slug}.xlsx"
        wb.save(path)
        print(f"Wrote {path.name}")


if __name__ == "__main__":
    main()
