# Planning Guide — Modernizing Claims Management with Agentic AI

A multi-page enterprise demo platform that articulates Microsoft's vision for
autonomous **insurance claims operations** through 2035. Built as a sibling of
the banking-payments edition, this site applies the same Work IQ / Fabric IQ /
Foundry IQ framing — plus the Microsoft 365 Copilot and Azure AI Foundry
agent surfaces — to ten claims processes spanning intake, document
processing, coverage adjudication, fraud, communications, vendor
coordination, subrogation, payment preparation and the adjuster workbench.

**Experience Qualities**:
1. **Authoritative** — Enterprise-grade presentation with structured
   information architecture, polished metric tiles and confident insurance
   content drawn from the Agentic Claims whitepaper.
2. **Exploratory** — Interactive discovery flow with clear visual ties
   between IQs, demos and claims processes, encouraging users to navigate
   freely across the home, IQ, demos hub and demo detail views.
3. **Visionary** — Forward-looking 2035 narrative balanced with concrete ROI
   metrics, named carrier references (Zurich, UNIQA SEE, John Hancock,
   Milliman, amaise, Nsure.com) and live mock-data workbooks the user can
   open in Excel for any demo.

**Complexity Level**: Complex Application (data-rich, multiple views,
dynamic routing, multi-dimensional filtering).

## Essential Features

### Multi-View Navigation System
- **Functionality**: Four-view SPA with top navigation managing view state in
  React.
- **Purpose**: Fluid exploration without page reloads across Home, IQs,
  Demos Hub and Demo Detail.
- **Success criteria**: Active state visually distinct; deep-link by slug
  works; smooth scroll-to-top on view change.

### Home — Claims Operations Ecosystem Hub
- **Functionality**: Hero with three rolled-up metric tiles, Vision 2035
  callouts (eight claims domains), executive summary (pain / opportunity /
  agentic answer), Microsoft FS-style customer story cards and a roadmap.
- **Purpose**: Establish the 2035 vision, communicate value, and act as the
  hub from which users branch into IQ and Demo content.
- **Success criteria**: Hub callouts route to relevant demos; content
  hierarchy is scannable; visual flow guides the user down the page.

### Microsoft IQs View
- **Functionality**: Three IQ panels (Work IQ, Fabric IQ, Foundry IQ) with
  tagline, capabilities, demo chips and a reference architecture call-out
  for claims operations.
- **Purpose**: Differentiate the three intelligence layers and show which
  claims demos rely on each.
- **Success criteria**: Demo chips navigate to Demo Detail with the correct
  demo loaded; IQ colors match the banking edition (Work IQ #0078D4,
  Fabric IQ #00ADB5, Foundry IQ #7346C8).

### Demos Hub — Multi-Dimensional Filtering
- **Functionality**: Real-time filter system across domain, pattern and IQ;
  search; sort; reset; responsive grid of ten demo cards; ROI comparison
  table.
- **Purpose**: Discovery and comparison across domains, patterns, IQs and
  ROI metrics.
- **Success criteria**: Filters are real-time and combinable; counts update
  dynamically; reset clears everything; demo cards stay visually consistent.

### Demo Detail Pages (10 Unique Claims Processes)
- **Functionality**: Per-demo page with the same shape as the banking
  edition — large gold demo number, domain identification, manual vs
  agentic columns, ROI tiles, IQ support panels, M365 tools chips, a
  **dedicated card linking out to the demo's mock-data workbook in
  SharePoint**, the FNOL demo additionally renders the multi-agent
  workflow diagram, related demo cards and prev/next navigation.
- **Purpose**: Deep-dive into each claims process with before/after
  comparison and a live workbook the user can run in Excel.
- **Success criteria**: Workbook link opens in SharePoint Excel for the
  Web; prev/next cycle through all ten demos; related demos are
  contextually relevant.

### Mock-Data Workbooks
- **Functionality**: Ten 120-row Excel workbooks, one per demo, with three
  thematically aligned sheets and a README sheet. Files live in the FSI
  Knowledge Center SharePoint folder for the *Modernize Claims Management*
  RSI.
- **Purpose**: Make every demo runnable end-to-end inside M365 Copilot
  surfaces (Excel, Word, Outlook, Teams) without manual data prep.
- **Success criteria**: Each demo card surfaces a clearly branded "Open
  mock-data workbook in Excel" link that opens the workbook in a new tab.

## Visual & Brand

- **Color palette**: navy `#0A1F44`, gold `#F7B538`, teal `#1C7293`, plus
  the three IQ accent colors above. Microsoft FS-AI page surfaces light
  slate `#F5F8FB` and white for max contrast on metric tiles.
- **Typography**: Segoe UI sans-serif for body, Crimson Pro / serif for
  display headings (matches the banking edition).
- **Iconography**: Phosphor Icons, regular weight in body, fill weight in
  hero / agent cards.

## Content sources

- *Agentic Insurance for Claims Management* whitepaper (internal).
- FSI Knowledge Center carrier references (Zurich, UNIQA SEE, John
  Hancock, Milliman, amaise, Nsure.com).
- Microsoft Insurance AI public marketing surfaces (microsoft.com/en-us/
  industry/financial-services/insurance).
- Microsoft Content Processing Accelerator, AI-Powered Insurance Claims
  Automation Accelerator and Foundry Agents Hack repos.

## Edge cases

- **Empty search results** — Centered "No demos match your filters" with a
  reset button.
- **Invalid demo slug** — Fallback to Demo 01 with a toast notification.
- **Workbook link** — Targets SharePoint Excel for the Web; opens in a new
  tab; degrades to a plain link if popups are blocked.
- **Reduced motion** — Card hover transitions respect `prefers-reduced-motion`.
