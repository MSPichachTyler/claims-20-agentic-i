// =============================================================================
// Modernizing Claims Management with Agentic AI — data model
// Content sourced from the "Agentic_Insurance_for_Claims_Management_White_Paper"
// internal Microsoft whitepaper and the FSI Knowledge Center references it cites
// (Zurich, UNIQA SEE, John Hancock, Milliman, amaise, Nsure.com).
// =============================================================================

export type IQ = "Work IQ" | "Fabric IQ" | "Foundry IQ";

export interface Roi {
  time: string;
  cost: string;
  quality: string;
}

export interface IqSupport {
  workIQ: string[];
  fabricIQ: string[];
  foundryIQ: string[];
}

export interface CustomerProofPoint {
  name: string;
  outcome: string;
  url: string;
}

export interface Accelerator {
  name: string;
  url: string;
  description?: string;
}

export interface Demo {
  num: string;
  slug: string;
  name: string;
  domain: string;        // claims function (Intake, Document, Coverage, ...)
  process: string;       // one-line summary
  manualWhy: string;     // why it's painful today
  manualSteps: string[]; // current state steps
  challenge: string;
  agentic: string[];     // what the agents do
  agenticBenefit: string;
  roi: Roi;
  customer: CustomerProofPoint; // headline reference
  patterns: string[];
  iqs: IQ[];
  iqSupport: IqSupport;
  m365Tools: string[];   // M365 / Foundry surfaces touched
  mockDataUrl: string;   // SharePoint URL to the mock-data workbook used in M365 demos
  accelerators: Accelerator[];
  related: { slug: string; num: string; name: string; why: string }[];
}

// Mock-data workbooks live in the FSI Knowledge Center on SharePoint. One
// 120-row workbook per demo with 3 thematically-aligned sheets + a README sheet
// describing the schema. URLs use the SharePoint :x:/r view-in-browser pattern.
export const MOCK_DATA_FOLDER_URL =
  "https://microsoft.sharepoint.com/sites/FSIKnowledgeCenter/Shared%20Documents/Forms/AllItems.aspx?id=%2Fsites%2FFSIKnowledgeCenter%2FShared%20Documents%2FIndustry%20Verticals%2FInsurance%2F03%20Insurance%20Priority%20AI%20Use%20Cases%20%28RSIs%29%2FModernize%20Claims%20Management%2FDemos";

const MOCK_DATA_BASE =
  "https://microsoft.sharepoint.com/:x:/r/sites/FSIKnowledgeCenter/Shared%20Documents/Industry%20Verticals/Insurance/03%20Insurance%20Priority%20AI%20Use%20Cases%20%28RSIs%29/Modernize%20Claims%20Management/Demos";

const mockData = (file: string) => `${MOCK_DATA_BASE}/${file}?web=1`;

// Cross-cutting Microsoft accelerators and customer references called out in
// the whitepaper. Kept here once and referenced by demos.
export const ACCELERATORS = {
  contentProcessing: {
    name: "Content Processing Accelerator",
    url: "https://github.com/microsoft/content-processing-solution-accelerator",
    description: "Reusable doc-intelligence pipeline for FNOL, policy and claim documents.",
  } as Accelerator,
  insuranceClaimsAuto: {
    name: "AI-Powered Insurance Claims Automation Accelerator",
    url: "https://github.com/microsoft/insurance-claims-ai-accelerator",
    description: "End-to-end agentic claims processing reference with CDAA + Dataverse.",
  } as Accelerator,
  foundryAgentsHack: {
    name: "Claims Processing with Microsoft Foundry Agents Hack",
    url: "https://github.com/microsoft/foundry-claims-agents-hack",
    description: "Multi-agent Foundry workshop for claims orchestration.",
  } as Accelerator,
  pcDataModel: {
    name: "Financial Services Experiences / P&C Data Model",
    url: "https://learn.microsoft.com/industry/financial-services/property-casualty",
    description: "Common data model for P&C claims, policies and parties.",
  } as Accelerator,
  msInsuranceAI: {
    name: "Microsoft Insurance AI",
    url: "https://www.microsoft.com/en-us/industry/financial-services/insurance",
    description: "Industry hub for AI in insurance reference architectures.",
  } as Accelerator,
  msSolutionAccelerators: {
    name: "Microsoft AI Solution Accelerators",
    url: "https://github.com/microsoft/AI-Solution-Accelerators",
    description: "Cross-industry AI accelerators including claims, KYC and underwriting.",
  } as Accelerator,
  claimsScenario: {
    name: "Microsoft Adoption Claims Scenario",
    url: "https://adoption.microsoft.com/en-us/copilot/copilot-claims-scenario/",
    description: "Microsoft 365 Copilot scenario library for claims handlers.",
  } as Accelerator,
  copilotStudioFSI: {
    name: "Copilot Studio for FSI",
    url: "https://www.microsoft.com/en-us/microsoft-copilot/microsoft-copilot-studio",
    description: "Low-code agent builder packaged for insurance/financial services.",
  } as Accelerator,
};

export const CUSTOMERS = {
  zurich: {
    name: "Zurich Insurance Group",
    outcome:
      "Used Azure OpenAI + Microsoft 365 Copilot to summarize claims documents and accelerate underwriter and adjuster reviews.",
    url: "https://www.microsoft.com/en/customers/story/19395-zurich-insurance-azure-openai-service",
  } as CustomerProofPoint,
  uniqa: {
    name: "UNIQA SEE",
    outcome:
      "Cut FNOL handling time and improved coverage decision quality with Copilot-grounded policy retrieval.",
    url: "https://www.microsoft.com/en/customers/story/uniqa-insurance",
  } as CustomerProofPoint,
  johnHancock: {
    name: "John Hancock",
    outcome:
      "Adopted Microsoft 365 Copilot and Azure AI to streamline claims correspondence and adjuster productivity.",
    url: "https://www.microsoft.com/en/customers/story/john-hancock",
  } as CustomerProofPoint,
  milliman: {
    name: "Milliman",
    outcome:
      "Built actuarial and claims-leakage models on Azure AI to find subrogation and recovery opportunities at scale.",
    url: "https://www.microsoft.com/en/customers/story/milliman",
  } as CustomerProofPoint,
  amaise: {
    name: "amaise",
    outcome:
      "Insurtech using Azure OpenAI to triage FNOL exceptions and detect anomalous claim patterns before payment.",
    url: "https://www.microsoft.com/en/customers/story/amaise",
  } as CustomerProofPoint,
  nsure: {
    name: "Nsure.com",
    outcome:
      "Digital P&C carrier using Microsoft Cloud for Financial Services to automate quote-to-claim journeys.",
    url: "https://www.microsoft.com/en/customers/story/nsure",
  } as CustomerProofPoint,
};

// 10 reusable agentic patterns the whitepaper builds on.
export const PATTERNS: [string, string][] = [
  ["Document Understanding", "OCR + LLM extraction across FNOL forms, policy wordings, repair invoices and medical records"],
  ["Retrieval-Augmented Generation", "Cited answers grounded in policy clauses, rules and prior case history"],
  ["Multi-Agent Orchestration", "Claims orchestrator routes work to intake, coverage, fraud, comms and payment specialists"],
  ["Human-in-the-Loop Gates", "Adverse decisions, high-severity and vulnerable customer cases stay with the adjuster"],
  ["Anomaly & Fraud Triage", "ML + LLM scoring of discrepancies, exaggeration patterns and SIU referrals"],
  ["Tool-Using Agents", "Agents call Guidewire/Duck Creek/Dataverse, vendor APIs and payment systems"],
  ["Auto-Drafting", "Customer SMS / email / portal updates, repair instructions and settlement letters"],
  ["Continuous Sentinels", "Always-on watchers for litigation risk, reserve adequacy and recovery leads"],
  ["Persistent Memory", "Claim 360 — every interaction, document and decision linked to the policyholder timeline"],
  ["Workflow Routing", "Agents triage to the right adjuster, vendor or specialty unit by complexity and segment"],
];

// =============================================================================
// 10 demos: current manual process → agentic with Microsoft 365 + Foundry tools
// =============================================================================
export const DEMOS: Demo[] = [
  {
    num: "01",
    slug: "01-fnol-intake-triage",
    name: "First Notice of Loss (FNOL) Intake & Triage",
    domain: "Intake",
    process:
      "Capturing a new loss across web, mobile, email, contact center and broker channels, validating policy coverage, and routing the claim to the right segment in seconds.",
    manualWhy:
      "Intake agents re-key data already in the policy system, manually pick a segment from drop-downs, and chase the customer for missing photos / police reports before a claim can even open.",
    manualSteps: [
      "Customer reports loss via phone, email, broker, portal or app",
      "Intake agent transcribes details into the claims platform manually",
      "Coverage and policy in-force checked across separate screens",
      "Missing-evidence requests typed and emailed one at a time",
      "Claim manually assigned to a queue based on local rules",
    ],
    challenge:
      "Inconsistent intake quality drives downstream rework, SLA breaches and customer effort spikes during a stressful moment.",
    agentic: [
      "Intake Agent captures FNOL via voice, text and document upload and structures it into the canonical claim record",
      "Coverage Agent retrieves the in-force policy and surfaces deductible, sub-limits and exclusions with citations",
      "Communication Agent drafts the missing-evidence request and sends it through the customer's preferred channel",
      "Claims Orchestrator routes the file to the right segment (auto, property, specialty) with reasoning attached",
    ],
    agenticBenefit:
      "FNOL is opened, triaged and acknowledged in minutes — adjusters start every file with a clean, evidenced record.",
    roi: { time: "−70%", cost: "−45%", quality: "+60%" },
    customer: CUSTOMERS.uniqa,
    patterns: ["Document Understanding", "Multi-Agent Orchestration", "Workflow Routing", "Auto-Drafting"],
    iqs: ["Work IQ", "Fabric IQ", "Foundry IQ"],
    iqSupport: {
      workIQ: [
        "Copilot in Outlook drafts the acknowledgement and missing-info email in the customer's preferred tone.",
        "Teams Copilot summarizes the FNOL call recording into the claim notes automatically.",
      ],
      fabricIQ: [
        "OneLake joins the inbound FNOL signal to policy, party, prior-claim and bind-time underwriting data.",
        "Real-time stream from the contact-center feeds the orchestrator within seconds of the call ending.",
      ],
      foundryIQ: [
        "Foundry Intake Agent runs Azure AI Document Intelligence over uploaded photos, dash-cam and PDFs.",
        "Orchestrator agent evaluates coverage and routes the file — every step traced and evaluated.",
      ],
    },
    m365Tools: ["Outlook", "Teams", "Word", "Power Automate", "Copilot Studio", "Azure AI Foundry"],
    mockDataUrl: mockData("Demo-01-fnol-intake-triage.xlsx"),
    accelerators: [
      ACCELERATORS.claimsScenario,
      ACCELERATORS.contentProcessing,
      ACCELERATORS.insuranceClaimsAuto,
    ],
    related: [
      { slug: "02-document-extraction-validation", num: "02", name: "Document Extraction", why: "Photos and PDFs captured at FNOL flow straight into extraction." },
      { slug: "06-customer-communications", num: "06", name: "Customer Communications", why: "Intake hands the acknowledgement draft to the comms agent." },
      { slug: "10-adjuster-copilot-workbench", num: "10", name: "Adjuster Workbench", why: "Triaged claims land in the adjuster's prioritized queue." },
    ],
  },

  {
    num: "02",
    slug: "02-document-extraction-validation",
    name: "Claim Document Extraction & Validation",
    domain: "Document",
    process:
      "Reading every artifact attached to a claim — repair estimates, medical bills, police reports, photos, invoices — extracting structured fields and validating them against the policy and vendor catalog.",
    manualWhy:
      "Adjusters spend hours opening PDFs and JPEGs one at a time, copying line items into the claims system, and chasing back when totals don't reconcile.",
    manualSteps: [
      "Documents arrive via email, portal upload or vendor EDI",
      "Adjuster opens each file and reads it in full",
      "Fields are keyed into the claims system by hand",
      "Estimate totals reconciled to policy limits with a calculator",
      "Exceptions emailed back to the body-shop, hospital or vendor",
    ],
    challenge:
      "Document handling is the single biggest time sink in a claim file and a top source of leakage.",
    agentic: [
      "Document Agent runs Azure AI Document Intelligence over every artifact and emits typed line items",
      "Coverage Agent matches each line to the in-force policy and flags out-of-coverage items with the clause citation",
      "Fraud Agent scores the totals against the network's price-band model for the vehicle / procedure / region",
      "Summary Agent posts an extraction summary to the case wall with confidence scores and source crops",
    ],
    agenticBenefit:
      "Adjusters review highlights and exceptions instead of re-typing — extraction throughput jumps and leakage drops.",
    roi: { time: "−80%", cost: "−55%", quality: "+70%" },
    customer: CUSTOMERS.zurich,
    patterns: ["Document Understanding", "Retrieval-Augmented Generation", "Anomaly & Fraud Triage", "Auto-Drafting"],
    iqs: ["Fabric IQ", "Foundry IQ"],
    iqSupport: {
      workIQ: [
        "Adjusters review extractions inside Word with Copilot suggesting follow-up requests in their own voice.",
      ],
      fabricIQ: [
        "Extracted line items land in OneLake next to policy limits, network rates and prior-loss history.",
        "Vendor catalog + claim history together feed the price-band model.",
      ],
      foundryIQ: [
        "Foundry Document Agent uses Azure AI Document Intelligence pre-built and custom claim models.",
        "Confidence + evaluation telemetry routes low-confidence items to humans automatically.",
      ],
    },
    m365Tools: ["Azure AI Document Intelligence", "Azure AI Foundry", "Word", "SharePoint"],
    mockDataUrl: mockData("Demo-02-document-extraction-validation.xlsx"),
    accelerators: [
      ACCELERATORS.contentProcessing,
      ACCELERATORS.foundryAgentsHack,
      ACCELERATORS.pcDataModel,
    ],
    related: [
      { slug: "03-coverage-review-citations", num: "03", name: "Coverage Review", why: "Extracted fields feed straight into the coverage check." },
      { slug: "04-fraud-anomaly-triage", num: "04", name: "Fraud Triage", why: "Price-band anomalies surface here as fraud signals." },
      { slug: "07-vendor-repair-coordination", num: "07", name: "Vendor & Repair", why: "Repair estimates from vendors flow through this pipeline." },
    ],
  },

  {
    num: "03",
    slug: "03-coverage-review-citations",
    name: "Coverage Review with Policy Citations",
    domain: "Coverage",
    process:
      "Confirming what is and isn't covered for a given loss — pulling the exact clauses, endorsements and exclusions and explaining the answer in plain English.",
    manualWhy:
      "Coverage decisions require reading 60-page policy wordings, cross-referencing endorsements and applying jurisdictional rules — and they have to be defensible to regulators.",
    manualSteps: [
      "Adjuster opens the policy schedule and current wording",
      "Endorsements and add-ons checked one by one",
      "Loss circumstance matched to insuring clauses, exclusions, sub-limits",
      "Coverage opinion drafted in Word with manual citations",
      "Reviewer checks the citations before customer communication",
    ],
    challenge:
      "Coverage reviews are slow, inconsistent across adjusters, and a leading cause of bad-faith exposure when they're wrong.",
    agentic: [
      "Coverage Agent retrieves the in-force wording + endorsements from the policy repository with vector + keyword search",
      "RAG pipeline grounds the answer in the exact clause text with paragraph-level citations",
      "Coverage opinion is drafted in Word and includes confidence, citations and dissenting considerations",
      "Human reviewer approves in one click — or routes back to the agent with a refinement prompt",
    ],
    agenticBenefit:
      "Every coverage opinion is grounded, cited and explainable — adjusters get drafts, regulators get audit trails.",
    roi: { time: "−65%", cost: "−40%", quality: "+80%" },
    customer: CUSTOMERS.milliman,
    patterns: ["Retrieval-Augmented Generation", "Human-in-the-Loop Gates", "Auto-Drafting", "Persistent Memory"],
    iqs: ["Work IQ", "Fabric IQ", "Foundry IQ"],
    iqSupport: {
      workIQ: [
        "Coverage opinion is drafted directly in Word with citations rendered as comments — reviewer signs off in-app.",
      ],
      fabricIQ: [
        "Policy wordings, endorsements and jurisdiction rule libraries indexed in Azure AI Search / Foundry IQ.",
        "Policy 360 view in OneLake links the policy, parties, prior endorsements and prior claims.",
      ],
      foundryIQ: [
        "Foundry Coverage Agent uses GPT-4-class models with grounding evaluators in production.",
        "Prompt-flow versioned and red-team-tested before each release.",
      ],
    },
    m365Tools: ["Word", "SharePoint", "Azure AI Search", "Azure AI Foundry", "Copilot Studio"],
    mockDataUrl: mockData("Demo-03-coverage-review-citations.xlsx"),
    accelerators: [
      ACCELERATORS.msInsuranceAI,
      ACCELERATORS.foundryAgentsHack,
      ACCELERATORS.pcDataModel,
    ],
    related: [
      { slug: "02-document-extraction-validation", num: "02", name: "Document Extraction", why: "Loss facts come from extracted documents." },
      { slug: "05-adjuster-case-summary", num: "05", name: "Case Summary", why: "Coverage opinion feeds the master case narrative." },
      { slug: "09-payment-preparation", num: "09", name: "Payment Preparation", why: "Coverage answer drives payable scope and limits." },
    ],
  },

  {
    num: "04",
    slug: "04-fraud-anomaly-triage",
    name: "Fraud & Anomaly Triage",
    domain: "Fraud",
    process:
      "Spotting suspicious claim patterns — exaggeration, staged loss, prior-damage indicators, network rings — and pulling the right cases to SIU before payment.",
    manualWhy:
      "Most carriers triage fraud manually after the fact. By then leakage is gone and the SIU backlog is months deep.",
    manualSteps: [
      "Claim flagged by ML model after submission",
      "Investigator pulls the file, prior claims and party-network data",
      "Repair / medical totals compared to peer band by hand",
      "Adverse-media and watchlist searches run in separate tools",
      "SIU recommendation written from scratch",
    ],
    challenge:
      "Manual triage misses real fraud and pursues false positives — the fraud agent has to be fast, cited and explainable.",
    agentic: [
      "Fraud Agent combines model scores, document extraction, party graph and prior-loss history into a single risk view",
      "Anomaly checks run continuously as new evidence arrives — not just at submission",
      "Adverse-media + watchlist queries are run by a specialist sub-agent with cited results",
      "SIU referral package is auto-drafted with score breakdown and recommended next steps",
    ],
    agenticBenefit:
      "Cases get to SIU before payment with a full evidence pack — false-positive rate falls and confirmed-fraud catch rate rises.",
    roi: { time: "−60%", cost: "−50%", quality: "+90%" },
    customer: CUSTOMERS.amaise,
    patterns: ["Anomaly & Fraud Triage", "Multi-Agent Orchestration", "Continuous Sentinels", "Tool-Using Agents"],
    iqs: ["Fabric IQ", "Foundry IQ"],
    iqSupport: {
      workIQ: [
        "SIU investigators receive the agent's evidence pack in Teams with one-click acceptance into the SIU queue.",
      ],
      fabricIQ: [
        "OneLake party graph and prior-claim history feed the fraud score in real time.",
        "Streaming model scores and rule outcomes published to a single feature store.",
      ],
      foundryIQ: [
        "Multi-agent Foundry workflow: anomaly + adverse-media + network specialist agents under a triage orchestrator.",
        "Every decision has full lineage — model version, prompts and evidence sources.",
      ],
    },
    m365Tools: ["Azure AI Foundry", "Microsoft Fabric", "Teams", "Copilot Studio", "Microsoft Purview"],
    mockDataUrl: mockData("Demo-04-fraud-anomaly-triage.xlsx"),
    accelerators: [
      ACCELERATORS.insuranceClaimsAuto,
      ACCELERATORS.foundryAgentsHack,
      ACCELERATORS.contentProcessing,
    ],
    related: [
      { slug: "02-document-extraction-validation", num: "02", name: "Document Extraction", why: "Extracted line items feed price-band anomaly checks." },
      { slug: "08-subrogation-recovery", num: "08", name: "Subrogation", why: "Liability indicators surface recovery leads too." },
      { slug: "09-payment-preparation", num: "09", name: "Payment Preparation", why: "Fraud verdict is a payment-gate input." },
    ],
  },

  {
    num: "05",
    slug: "05-adjuster-case-summary",
    name: "Adjuster Case Summary & Timeline",
    domain: "Summary",
    process:
      "Producing the up-to-date case narrative — who, what, when, evidence so far, decisions made, next actions — that an adjuster, supervisor or auditor can scan in 60 seconds.",
    manualWhy:
      "Case summaries get stale within hours. Hand-offs across shifts and specialties mean adjusters re-read everything from scratch.",
    manualSteps: [
      "Adjuster opens the case and reads notes, emails, calls and documents",
      "Mental timeline assembled — often missing steps from other channels",
      "Summary typed into the claim's narrative field",
      "Repeated every time a new person picks up the file",
      "Reviewers re-do the same work for QA and audit",
    ],
    challenge:
      "Re-reading files end-to-end is the hidden tax on every claim — and it gets worse as files age.",
    agentic: [
      "Summary Agent generates a sourced, timestamped timeline citing every document, call and decision",
      "Case wall in Teams / Outlook always reflects the latest agent-generated narrative",
      "Hand-offs and reviews open to a 60-second briefing, not a 60-page file",
      "QA and audit get a structured trail with click-through to source artifacts",
    ],
    agenticBenefit:
      "Adjusters open every file with a fresh, sourced summary — hand-off and review time collapses.",
    roi: { time: "−75%", cost: "−40%", quality: "+85%" },
    customer: CUSTOMERS.johnHancock,
    patterns: ["Auto-Drafting", "Persistent Memory", "Retrieval-Augmented Generation", "Human-in-the-Loop Gates"],
    iqs: ["Work IQ", "Foundry IQ"],
    iqSupport: {
      workIQ: [
        "Case summary lives in the adjuster's Outlook reading pane and Teams case channel — always one click away.",
        "Copilot in Word lets the adjuster ask follow-up questions against the case in natural language.",
      ],
      fabricIQ: [
        "Persistent claim memory in OneLake captures every event so the summary stays consistent across sessions.",
      ],
      foundryIQ: [
        "Foundry Summary Agent uses long-context models with retrieval over the claim timeline + source artifacts.",
        "Evaluated for citation faithfulness on every release.",
      ],
    },
    m365Tools: ["Outlook", "Teams", "Word", "SharePoint", "Azure AI Foundry"],
    mockDataUrl: mockData("Demo-05-adjuster-case-summary.xlsx"),
    accelerators: [
      ACCELERATORS.claimsScenario,
      ACCELERATORS.msSolutionAccelerators,
      ACCELERATORS.contentProcessing,
    ],
    related: [
      { slug: "03-coverage-review-citations", num: "03", name: "Coverage Review", why: "Coverage opinion is a major timeline event." },
      { slug: "06-customer-communications", num: "06", name: "Customer Communications", why: "Comms drafts pull from the case summary." },
      { slug: "10-adjuster-copilot-workbench", num: "10", name: "Adjuster Workbench", why: "Summary is the centerpiece of the workbench." },
    ],
  },

  {
    num: "06",
    slug: "06-customer-communications",
    name: "Customer Communications Drafting",
    domain: "Communication",
    process:
      "Writing the status updates, decision letters, evidence requests and settlement explanations the customer receives — in their channel, in their language, on policy-compliant templates.",
    manualWhy:
      "Customer letters are written from blank templates in Word and copy-pasted into the policy admin system — every adjuster has their own version.",
    manualSteps: [
      "Adjuster picks a Word template that may or may not be current",
      "Customer details and claim facts copied in by hand",
      "Compliance language varies by adjuster and reviewer",
      "Letters sent via mail/email/portal — channel choice is manual",
      "Status updates are reactive, only when the customer calls",
    ],
    challenge:
      "Inconsistent communications drive complaints, regulator attention and avoidable inbound contact.",
    agentic: [
      "Communication Agent drafts every customer-facing message from the latest case summary on policy-approved templates",
      "Tone, reading level and language picked per the customer's preference and segment",
      "Channel chosen by orchestrator: email, SMS, portal post, broker, contact center script",
      "Proactive updates (\"your vehicle is being assessed today\") are sent without an adjuster request",
    ],
    agenticBenefit:
      "Customers feel kept-in-the-loop and inbound 'where is my claim' contact drops sharply.",
    roi: { time: "−70%", cost: "−35%", quality: "+75%" },
    customer: CUSTOMERS.zurich,
    patterns: ["Auto-Drafting", "Workflow Routing", "Multi-Agent Orchestration", "Human-in-the-Loop Gates"],
    iqs: ["Work IQ", "Foundry IQ"],
    iqSupport: {
      workIQ: [
        "Drafts open in Outlook with the customer / broker pre-addressed and template citations attached.",
        "Adjuster edits stay personal — Copilot learns the local tone without losing compliance.",
      ],
      fabricIQ: [
        "Customer preference, language and segment pulled from the unified party profile in OneLake.",
      ],
      foundryIQ: [
        "Foundry Communication Agent uses content-safety evaluators on every draft.",
        "Channel-selection logic is a versioned, tested policy in Foundry — not adjuster habit.",
      ],
    },
    m365Tools: ["Outlook", "Word", "Teams", "Copilot Studio", "Power Automate"],
    mockDataUrl: mockData("Demo-06-customer-communications.xlsx"),
    accelerators: [
      ACCELERATORS.claimsScenario,
      ACCELERATORS.copilotStudioFSI,
      ACCELERATORS.msSolutionAccelerators,
    ],
    related: [
      { slug: "01-fnol-intake-triage", num: "01", name: "FNOL Intake", why: "First customer touch starts here." },
      { slug: "05-adjuster-case-summary", num: "05", name: "Case Summary", why: "Comms drafts read directly from the summary." },
      { slug: "09-payment-preparation", num: "09", name: "Payment Preparation", why: "Settlement letter is the last comms artifact." },
    ],
  },

  {
    num: "07",
    slug: "07-vendor-repair-coordination",
    name: "Vendor & Repair Coordination",
    domain: "Vendor",
    process:
      "Picking the right repair shop, medical provider or contents-replacement vendor, dispatching the job, tracking it, and reconciling the final invoice against the estimate.",
    manualWhy:
      "Adjusters live in vendor portals and spreadsheets, vendor SLAs slip without anyone noticing, and invoice reconciliation runs end-of-month.",
    manualSteps: [
      "Adjuster picks a vendor from a static preferred-network list",
      "Job dispatched via vendor portal or email",
      "Status chased by phone or email periodically",
      "Final invoice compared to estimate by hand",
      "Variances filed for finance to clean up later",
    ],
    challenge:
      "Network leakage and stale SLAs erode margin and customer satisfaction — and finance only sees it after the fact.",
    agentic: [
      "Vendor Agent picks the best provider for the loss type, location, segment and SLA profile",
      "Dispatch + acknowledgement happen via direct API to vendor management or EDI",
      "Continuous Sentinel watches SLA breaches and escalates with a recommended action",
      "Invoice reconciliation runs as soon as the bill arrives — exceptions are written back to the case",
    ],
    agenticBenefit:
      "Vendor work is dispatched, tracked and reconciled inside the case — no monthly clean-up.",
    roi: { time: "−55%", cost: "−45%", quality: "+65%" },
    customer: CUSTOMERS.milliman,
    patterns: ["Tool-Using Agents", "Continuous Sentinels", "Workflow Routing", "Anomaly & Fraud Triage"],
    iqs: ["Fabric IQ", "Foundry IQ"],
    iqSupport: {
      workIQ: [
        "Vendor exceptions surface in the adjuster's Teams claims channel with a recommended action and one-click follow-up.",
      ],
      fabricIQ: [
        "Vendor catalog, network rates, SLA history and prior-job satisfaction in one OneLake table.",
        "Streaming SLA telemetry from vendor APIs feeds the sentinel in real time.",
      ],
      foundryIQ: [
        "Foundry Vendor Agent uses MCP tools to call vendor management, EDI gateways and finance reconciliation.",
        "Recommendation policy is evaluated for fairness across the vendor network on every release.",
      ],
    },
    m365Tools: ["Teams", "Power Automate", "Azure AI Foundry", "Microsoft Fabric", "Outlook"],
    mockDataUrl: mockData("Demo-07-vendor-repair-coordination.xlsx"),
    accelerators: [
      ACCELERATORS.insuranceClaimsAuto,
      ACCELERATORS.msSolutionAccelerators,
      ACCELERATORS.pcDataModel,
    ],
    related: [
      { slug: "02-document-extraction-validation", num: "02", name: "Document Extraction", why: "Vendor invoices flow through extraction." },
      { slug: "09-payment-preparation", num: "09", name: "Payment Preparation", why: "Vendor reconciliation feeds payable amounts." },
      { slug: "08-subrogation-recovery", num: "08", name: "Subrogation", why: "Vendor data is a recovery signal source." },
    ],
  },

  {
    num: "08",
    slug: "08-subrogation-recovery",
    name: "Subrogation & Recovery Identification",
    domain: "Recovery",
    process:
      "Finding the claims where a third party is liable, building the recovery package, filing with the responsible carrier or party and tracking the recovery dollars back.",
    manualWhy:
      "Recovery teams work month-old files. Many recoverable cases are missed because liability signals weren't captured at intake.",
    manualSteps: [
      "Recovery team scans recently closed claims for liability indicators",
      "Adjuster notes re-read in search of third-party fault language",
      "Recovery package assembled by hand in Word + Excel",
      "Demand letter mailed; carrier portal interactions tracked in a spreadsheet",
      "Recoveries posted manually back to the claim",
    ],
    challenge:
      "Subrogation is one of the largest leakage levers — and it's almost entirely manual after the loss.",
    agentic: [
      "Recovery Agent tags liability signals at intake — police report findings, witness statements, scene photos",
      "Continuous Sentinel re-scans closed cases for missed recovery leads against new evidence",
      "Recovery package is auto-drafted with the demand letter, evidence appendix and cited liability theory",
      "Filing + recovery tracking happens via tool-using agents calling carrier APIs and the bank's payment systems",
    ],
    agenticBenefit:
      "More recoveries identified, packaged faster, tracked to closure — leakage drops materially.",
    roi: { time: "−65%", cost: "−40%", quality: "+70%" },
    customer: CUSTOMERS.milliman,
    patterns: ["Continuous Sentinels", "Tool-Using Agents", "Auto-Drafting", "Persistent Memory"],
    iqs: ["Fabric IQ", "Foundry IQ"],
    iqSupport: {
      workIQ: [
        "Recovery team sees the prioritized lead list in Outlook with the auto-drafted demand letter attached.",
      ],
      fabricIQ: [
        "Closed-claim corpus indexed in OneLake — sentinel can rescan whenever the liability model improves.",
        "Carrier and party graph joined with prior-loss data to find recovery patterns at scale.",
      ],
      foundryIQ: [
        "Foundry Recovery Agent runs liability classifiers and uses MCP tools to file with carriers.",
        "Recovery-realization metrics fed back as evaluation signal for continuous improvement.",
      ],
    },
    m365Tools: ["Outlook", "Word", "Microsoft Fabric", "Azure AI Foundry", "Power Automate"],
    mockDataUrl: mockData("Demo-08-subrogation-recovery.xlsx"),
    accelerators: [
      ACCELERATORS.insuranceClaimsAuto,
      ACCELERATORS.pcDataModel,
      ACCELERATORS.foundryAgentsHack,
    ],
    related: [
      { slug: "04-fraud-anomaly-triage", num: "04", name: "Fraud Triage", why: "Liability signals overlap with fraud signals." },
      { slug: "07-vendor-repair-coordination", num: "07", name: "Vendor & Repair", why: "Repair invoices show third-party exposure." },
      { slug: "05-adjuster-case-summary", num: "05", name: "Case Summary", why: "Recovery package builds from the case summary." },
    ],
  },

  {
    num: "09",
    slug: "09-payment-preparation",
    name: "Payment Preparation & Approvals",
    domain: "Payment",
    process:
      "Assembling the payout package — payee, amount, tax codes, coverage scope, fraud verdict, recovery indicators — and getting it through the right approval ladder.",
    manualWhy:
      "Payment prep is the bottleneck where every prior step's manual cost compounds — and the approval ladder is paper-based.",
    manualSteps: [
      "Adjuster assembles payee, scope and amount manually",
      "Coverage opinion and fraud verdict re-checked in separate systems",
      "Approval routed up the chain by email based on authority bands",
      "Tax + 1099 codes applied from memory or look-up table",
      "Payment instruction keyed into the payment system",
    ],
    challenge:
      "Payment prep takes days of elapsed time, is the highest-stakes step, and is the most exposed to human error.",
    agentic: [
      "Payment-Prep Agent assembles the full payout package from coverage, extraction, fraud and recovery agent outputs",
      "Approval ladder is enforced in code — the orchestrator routes to the right authority band based on value, segment and risk",
      "Tax codes and recovery indicators pre-applied from the unified case context",
      "Payment instruction is staged for release — humans approve, never re-key",
    ],
    agenticBenefit:
      "Payments go from days to minutes — with a fuller audit trail than the manual process ever produced.",
    roi: { time: "−85%", cost: "−60%", quality: "+90%" },
    customer: CUSTOMERS.nsure,
    patterns: ["Multi-Agent Orchestration", "Tool-Using Agents", "Human-in-the-Loop Gates", "Workflow Routing"],
    iqs: ["Work IQ", "Fabric IQ", "Foundry IQ"],
    iqSupport: {
      workIQ: [
        "Approvers see the full payment package — coverage citation, fraud verdict, vendor reconciliation — in their Teams approvals tab.",
      ],
      fabricIQ: [
        "Single payment-ready record in OneLake unifying every upstream agent's output and decision lineage.",
      ],
      foundryIQ: [
        "Foundry Payment-Prep Agent calls Guidewire/Duck Creek/proprietary payment systems through MCP tools.",
        "Authority-band policy lives in Foundry as evaluated code — no spreadsheet to drift.",
      ],
    },
    m365Tools: ["Teams", "Outlook", "Power Automate", "Azure AI Foundry", "Microsoft Fabric"],
    mockDataUrl: mockData("Demo-09-payment-preparation.xlsx"),
    accelerators: [
      ACCELERATORS.foundryAgentsHack,
      ACCELERATORS.insuranceClaimsAuto,
      ACCELERATORS.msInsuranceAI,
    ],
    related: [
      { slug: "03-coverage-review-citations", num: "03", name: "Coverage Review", why: "Coverage opinion is a payment-gate input." },
      { slug: "04-fraud-anomaly-triage", num: "04", name: "Fraud Triage", why: "Fraud verdict gates payment." },
      { slug: "07-vendor-repair-coordination", num: "07", name: "Vendor & Repair", why: "Vendor reconciliation drives payable amounts." },
    ],
  },

  {
    num: "10",
    slug: "10-adjuster-copilot-workbench",
    name: "Adjuster Copilot Workbench",
    domain: "Workbench",
    process:
      "The single pane the adjuster lives in — prioritized queue, case summary, agent recommendations, one-click approvals, embedded Copilot for ad-hoc questions across the entire claim.",
    manualWhy:
      "Adjusters bounce across the claims platform, Outlook, Teams, SharePoint, vendor portals and Excel — context is lost on every tab switch.",
    manualSteps: [
      "Adjuster opens the claims platform and the queue",
      "Switches to Outlook to read recent customer email",
      "Switches to Teams to check vendor status",
      "Opens SharePoint to find a policy wording",
      "Switches to Excel to compute the payable",
      "Re-keys results back into the claims platform",
    ],
    challenge:
      "Without a unified surface the upstream agents' value gets re-buried under tab-switching and copy-paste.",
    agentic: [
      "Workbench gives the adjuster a prioritized queue ordered by SLA, value and risk — generated by the orchestrator",
      "Case summary, agent recommendations and one-click actions live in a single Teams / web pane",
      "Embedded Copilot answers ad-hoc questions across the entire claim — with citations",
      "Every adjuster decision is captured back into Foundry as evaluation signal for the next release",
    ],
    agenticBenefit:
      "Adjusters supervise an agent team instead of doing manual work — capacity multiplies and quality goes up.",
    roi: { time: "−60%", cost: "−50%", quality: "+80%" },
    customer: CUSTOMERS.johnHancock,
    patterns: ["Multi-Agent Orchestration", "Persistent Memory", "Human-in-the-Loop Gates", "Workflow Routing"],
    iqs: ["Work IQ", "Fabric IQ", "Foundry IQ"],
    iqSupport: {
      workIQ: [
        "Workbench is a Teams app + web surface built on Microsoft 365 — adjusters use the tools they already know.",
        "Copilot Studio extensions let local teams add quick automations without rewriting agents.",
      ],
      fabricIQ: [
        "Queue order, prioritization features and outcome metrics all read from OneLake.",
      ],
      foundryIQ: [
        "Every agent surfaced in the workbench is governed in Foundry — identity, evaluation, observability.",
        "Adjuster feedback loops back into Foundry as evaluation data — closing the agent improvement loop.",
      ],
    },
    m365Tools: ["Teams", "Microsoft 365 Copilot", "Copilot Studio", "Azure AI Foundry", "Microsoft Fabric"],
    mockDataUrl: mockData("Demo-10-adjuster-copilot-workbench.xlsx"),
    accelerators: [
      ACCELERATORS.claimsScenario,
      ACCELERATORS.copilotStudioFSI,
      ACCELERATORS.msInsuranceAI,
    ],
    related: [
      { slug: "01-fnol-intake-triage", num: "01", name: "FNOL Intake", why: "Triaged claims land here." },
      { slug: "05-adjuster-case-summary", num: "05", name: "Case Summary", why: "Summary is the workbench centerpiece." },
      { slug: "09-payment-preparation", num: "09", name: "Payment Preparation", why: "Approvals flow through this surface." },
    ],
  },
];

// =============================================================================
// 2035 Vision callouts — 8 capabilities that define the autonomous claims org
// =============================================================================
export interface EcoCallout {
  side: "left" | "right";
  title: string;
  category: string;
  bullets: string[];
  demoSlug: string;
}

export const ECO_CALLOUTS: EcoCallout[] = [
  {
    side: "left",
    title: "Touchless FNOL & Triage",
    category: "Intake and routing",
    demoSlug: "01-fnol-intake-triage",
    bullets: [
      "FNOL captured across voice, text, image and IoT — structured into a clean claim in seconds",
      "Coverage and segment routing decided autonomously with cited reasoning",
    ],
  },
  {
    side: "left",
    title: "Continuous Document Intelligence",
    category: "Document and evidence",
    demoSlug: "02-document-extraction-validation",
    bullets: [
      "Every artifact extracted, validated and price-banded on arrival",
      "Adjusters review highlights and exceptions, not raw documents",
    ],
  },
  {
    side: "left",
    title: "Self-Explaining Coverage Decisions",
    category: "Coverage and legal",
    demoSlug: "03-coverage-review-citations",
    bullets: [
      "Every coverage opinion grounded in the exact policy clause",
      "Regulator-grade audit trail by default — bad-faith exposure falls",
    ],
  },
  {
    side: "left",
    title: "Always-On Fraud Defense",
    category: "Fraud and SIU",
    demoSlug: "04-fraud-anomaly-triage",
    bullets: [
      "Anomaly, network and document agents work as a continuous sentinel",
      "Cases reach SIU before payment, with full evidence packs",
    ],
  },
  {
    side: "right",
    title: "Empathetic Customer Care",
    category: "Customer experience",
    demoSlug: "06-customer-communications",
    bullets: [
      "Proactive updates in the customer's channel, language and tone",
      "Inbound 'where is my claim' contact drops sharply",
    ],
  },
  {
    side: "right",
    title: "Networked Vendor Operations",
    category: "Vendor and repair",
    demoSlug: "07-vendor-repair-coordination",
    bullets: [
      "Best-fit vendor picked, dispatched and tracked autonomously",
      "Invoice reconciliation runs as soon as the bill arrives",
    ],
  },
  {
    side: "right",
    title: "Recovery as a First-Class Outcome",
    category: "Subrogation and recovery",
    demoSlug: "08-subrogation-recovery",
    bullets: [
      "Liability signals captured at intake, not after the fact",
      "Sentinels re-scan closed cases for missed recovery leads",
    ],
  },
  {
    side: "right",
    title: "Adjuster as Agent Supervisor",
    category: "Workforce and productivity",
    demoSlug: "10-adjuster-copilot-workbench",
    bullets: [
      "Adjusters oversee a team of specialized agents from one workbench",
      "Approvals, decisions and corrections become continuous agent training data",
    ],
  },
];

// =============================================================================
// Microsoft IQ deep-dive — tuned for insurance claims
// =============================================================================
export interface IQContent {
  id: "work" | "fabric" | "foundry";
  name: string;
  color: string;
  num: string;
  tagline: string;
  lede: string;
  brings: { title: string; body: string }[];
  appearsIn: string[]; // demo slugs
}

export const IQ_CONTENT: IQContent[] = [
  {
    id: "work",
    name: "Work IQ",
    color: "#0078D4",
    num: "01",
    tagline: "Where the adjuster actually does the work.",
    lede:
      "Microsoft 365 Copilot understands how claims handlers really work — their inbox, calendar, files, Teams chats and case channels — and brings agentic claims help into Outlook, Teams, Word and the adjuster workbench.",
    brings: [
      {
        title: "Context from the adjuster's day",
        body: "Copilot reasons over the inbox, calendar, claim documents and Teams threads the user has access to — exactly the surfaces an adjuster lives in.",
      },
      {
        title: "Drafts in the apps they already open",
        body: "Customer letters in Outlook, coverage opinions in Word, settlement breakdowns in Excel — drafted from the latest case context, not blank templates.",
      },
      {
        title: "Org graph and authority awareness",
        body: "Knows the value band each supervisor approves, who runs SIU, who signs off on bad-faith reviews — and routes work accordingly.",
      },
      {
        title: "Inherited identity, sensitivity and DLP",
        body: "Entra identity, sensitivity labels and Purview DLP follow the user — Copilot only sees claims and customer data they're allowed to see.",
      },
    ],
    appearsIn: [
      "01-fnol-intake-triage",
      "03-coverage-review-citations",
      "05-adjuster-case-summary",
      "06-customer-communications",
      "09-payment-preparation",
      "10-adjuster-copilot-workbench",
    ],
  },
  {
    id: "fabric",
    name: "Fabric IQ",
    color: "#00ADB5",
    num: "02",
    tagline: "One claim 360 the agents can trust.",
    lede:
      "Microsoft Fabric's OneLake brings policy, party, claims, vendor, fraud and prior-loss data together so every agent reasons over the carrier's full claim picture — with lineage and governance built in.",
    brings: [
      {
        title: "Claim 360 across systems",
        body: "Guidewire, Duck Creek or proprietary claims platforms, CRM/Dynamics, policy admin, vendor and fraud sources joined in OneLake — no fan-out ETL.",
      },
      {
        title: "Real-time + batch in one place",
        body: "Contact-center streams and end-of-day recoveries co-exist — agents that need either both can use both.",
      },
      {
        title: "Party and network graph",
        body: "Policyholders, vendors, claimants, brokers and adverse parties linked in one graph — critical for fraud, subrogation and segmentation.",
      },
      {
        title: "Lineage and governance by default",
        body: "Purview integration means every field an agent reads is traceable to source — essential for audit, model risk and regulator response.",
      },
    ],
    appearsIn: [
      "01-fnol-intake-triage",
      "02-document-extraction-validation",
      "03-coverage-review-citations",
      "04-fraud-anomaly-triage",
      "07-vendor-repair-coordination",
      "08-subrogation-recovery",
      "09-payment-preparation",
      "10-adjuster-copilot-workbench",
    ],
  },
  {
    id: "foundry",
    name: "Foundry IQ",
    color: "#7346C8",
    num: "03",
    tagline: "Where the claims agents are built, governed and run.",
    lede:
      "Azure AI Foundry is the workspace where the carrier designs the claims orchestrator and its specialist agents — intake, document, coverage, fraud, communication, payment — as first-class governed software.",
    brings: [
      {
        title: "Multi-agent orchestration",
        body: "Specialist claims agents under a Claims Orchestrator — each picked for its task, each evaluated independently.",
      },
      {
        title: "Identity, secrets and scoped access for every agent",
        body: "Every agent runs with its own Entra identity and least-privilege access to claims, payment and vendor systems.",
      },
      {
        title: "Evaluation and safety in dev and production",
        body: "Groundedness, harm, jailbreak and claims-specific accuracy evaluators run on every release and continuously in production.",
      },
      {
        title: "End-to-end observability",
        body: "Traces, cost, latency, drift and human override rates rolled up — the same DevOps discipline applied to AI claims operations.",
      },
    ],
    appearsIn: [
      "01-fnol-intake-triage",
      "02-document-extraction-validation",
      "03-coverage-review-citations",
      "04-fraud-anomaly-triage",
      "05-adjuster-case-summary",
      "06-customer-communications",
      "07-vendor-repair-coordination",
      "08-subrogation-recovery",
      "09-payment-preparation",
      "10-adjuster-copilot-workbench",
    ],
  },
];

export function findDemo(slug: string): Demo | undefined {
  return DEMOS.find((d) => d.slug === slug);
}

export function iqColor(iq: IQ): string {
  if (iq === "Work IQ") return "#0078D4";
  if (iq === "Fabric IQ") return "#00ADB5";
  return "#7346C8";
}
