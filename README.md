# Modernizing Claims Management with Agentic AI

An interactive enterprise demo platform that shows how Microsoft's three
intelligence layers — **Work IQ**, **Fabric IQ** and **Foundry IQ** — combine
with the **Microsoft 365 Copilot** and **Azure AI Foundry** agent surfaces to
transform property & casualty and life insurance **claims operations** by 2035.

The site mirrors the structure of the sibling
[`banking-20-agentic-p`](https://github.com/MSPichachTyler/banking-20-agentic-p)
payments-operations demo, but applied to insurance claims — drawing on the
*Agentic Insurance for Claims Management* whitepaper and the FSI Knowledge
Center references it cites (Zurich, UNIQA SEE, John Hancock, Milliman, amaise,
Nsure.com).

The visual layer is deliberately styled to feel like a sibling of the
[Microsoft Financial Services AI](https://www.microsoft.com/en-ca/ai/financial-services)
page: clean hero, large metric tiles, customer-story cards and the same
Crimson Pro / Segoe UI / navy + gold palette as the banking edition.

## Sections

1. **Hero + Executive Summary** — three big rolled-up metrics (cycle time,
   leakage, customer experience).
2. **Vision 2035** — eight ecosystem callouts spanning intake, document
   processing, coverage, fraud, communications, vendor coordination,
   subrogation and adjuster workbench.
3. **Operations Ready to be Re-Architected** — pain today → opportunity →
   the agentic answer, backed by Microsoft IQs and agentic patterns.
4. **How each Microsoft IQ supports agentic claims operations** — one
   summary per IQ with the concrete capabilities it unlocks.
5. **Ten claims demos** — current manual process paired with the agentic
   version that automates it with M365 Copilot and Foundry agents. Each
   demo links directly to its **mock-data workbook in SharePoint** so the
   scenario can be run end-to-end inside Excel, Word, Outlook and Teams.

## Tech stack

- **React 19** + **Vite** + **TypeScript**
- **TailwindCSS** with shadcn/ui primitives
- **Phosphor Icons**
- Single-page application — view state managed in `App.tsx`

## Local development

```pwsh
npm install
npm run dev
```

The dev server runs at <http://localhost:5173>.

## Build

```pwsh
npm run build
```

Outputs to `dist/`.

## Mock data

Ten Excel workbooks live in `mock-data/` and are **uploaded to the FSI
Knowledge Center on SharePoint** at
`Industry Verticals / Insurance / 03 Insurance Priority AI Use Cases (RSIs) /
Modernize Claims Management / Demos`. Each workbook has **120 rows** of
claims-shaped synthetic data across three thematically aligned sheets plus a
README sheet describing the schema. The site links to every workbook from the
corresponding demo detail page.

To regenerate the workbooks:

```pwsh
cd mock-data
python generate.py
```

## License

MIT — see `LICENSE` if present, otherwise standard MIT terms apply to the
template scaffolding. All Microsoft brand and customer references are used
for internal demonstration purposes only.
