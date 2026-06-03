import { useState, useEffect, useMemo } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  MagnifyingGlass,
  House,
  Brain,
  Stack,
  X,
  Lightning,
  Buildings,
  ArrowSquareOut,
  GithubLogo,
  CaretUp,
  ShieldCheck,
  FileText,
  Robot,
  Database,
  ChatsCircle,
  CurrencyDollar,
  Detective,
  Briefcase,
} from "@phosphor-icons/react";
import { Toaster } from "sonner";

import {
  DEMOS,
  PATTERNS,
  ECO_CALLOUTS,
  IQ_CONTENT,
  CUSTOMERS,
  findDemo,
  iqColor,
  type Demo,
  type IQ,
} from "@/lib/demos";
import { IQIconRow } from "@/components/IQIcons";
import { MultiAgentWorkflowDiagram } from "@/components/MultiAgentWorkflowDiagram";

// =============================================================================
// THEME — shared by every section. Matches Microsoft FS-AI page palette while
// keeping the banking demo's navy / gold / teal hierarchy.
// =============================================================================
const C = {
  navy: "#0A1F44",
  blue: "#065A82",
  teal: "#1C7293",
  gold: "#F7B538",
  slate: "#F5F8FB",
  surface: "#FFFFFF",
  green: "#2E7D32",
  red: "#C62828",
  workIQ: "#0078D4",
  fabricIQ: "#00ADB5",
  foundryIQ: "#7346C8",
  border: "#E1E8F0",
  ink: "#1A1A1A",
  mute: "#5C6E8F",
};

// External links surfaced from the demo detail page
const AGENTIC_ARCHITECTURES_URL =
  "https://learn.microsoft.com/azure/architecture/ai-ml/";
const FSI_ACCELERATORS_HUB_URL =
  "https://www.microsoft.com/en-us/industry/financial-services/insurance";

type View =
  | { kind: "home" }
  | { kind: "iqs" }
  | { kind: "demos" }
  | { kind: "demo"; slug: string };

// =============================================================================
// ROOT APP
// =============================================================================
export default function App() {
  const [view, setView] = useState<View>({ kind: "home" });
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [view]);

  const progress = useMemo(() => {
    if (typeof document === "undefined") return 0;
    const h = document.documentElement;
    const max = Math.max(1, h.scrollHeight - h.clientHeight);
    return (scrollY / max) * 100;
  }, [scrollY]);

  return (
    <div
      className="min-h-screen font-sans"
      style={{ color: C.ink, background: C.surface }}
    >
      <Toaster position="bottom-right" richColors />

      {/* Scroll progress bar */}
      <div
        className="fixed top-0 left-0 h-[3px] z-[1000] transition-all"
        style={{
          width: `${progress}%`,
          background: `linear-gradient(90deg, ${C.gold}, ${C.workIQ}, ${C.foundryIQ})`,
        }}
      />

      <Nav view={view} setView={setView} />

      {view.kind === "home" && <HomeView setView={setView} />}
      {view.kind === "iqs" && <IQsView setView={setView} />}
      {view.kind === "demos" && <DemosHubView setView={setView} />}
      {view.kind === "demo" && (
        <DemoDetailView slug={view.slug} setView={setView} />
      )}

      <Footer />

      {/* Back to top */}
      {scrollY > 480 && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl shadow-lg hover:-translate-y-1 transition-transform"
          style={{ background: C.gold, color: C.navy }}
        >
          <CaretUp size={22} weight="bold" />
        </button>
      )}
    </div>
  );
}

// =============================================================================
// NAVIGATION — Microsoft top-bar style: solid surface with a thin accent rail
// =============================================================================
function Nav({ view, setView }: { view: View; setView: (v: View) => void }) {
  const link = (
    label: string,
    target: View,
    active: boolean,
    Icon: typeof House
  ) => (
    <button
      onClick={() => setView(target)}
      className="flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-semibold transition-colors"
      style={{ color: active ? C.gold : "rgba(255,255,255,0.85)" }}
    >
      <Icon size={16} weight={active ? "fill" : "regular"} />
      {label}
    </button>
  );

  const isHome = view.kind === "home";
  const isIqs = view.kind === "iqs";
  const isDemos = view.kind === "demos" || view.kind === "demo";

  return (
    <header
      className="sticky top-0 z-[60] text-white border-b"
      style={{
        background: C.navy,
        borderColor: "rgba(255,255,255,0.08)",
      }}
    >
      <div className="max-w-[1280px] mx-auto px-6 py-3 flex items-center justify-between">
        <button
          onClick={() => setView({ kind: "home" })}
          className="flex items-center gap-2.5 font-bold text-sm tracking-wide"
        >
          <span
            className="w-2.5 h-2.5 rounded-full inline-block"
            style={{ background: C.gold }}
          />
          Contoso Insurance · Agentic Claims
        </button>
        <nav className="flex items-center gap-1">
          {link("Home", { kind: "home" }, isHome, House)}
          {link("Microsoft IQs", { kind: "iqs" }, isIqs, Brain)}
          {link("The 10 Demos", { kind: "demos" }, isDemos, Stack)}
        </nav>
      </div>
    </header>
  );
}

// =============================================================================
// FOOTER
// =============================================================================
function Footer() {
  return (
    <footer
      className="text-white py-10 border-t"
      style={{ background: C.navy, borderColor: "rgba(255,255,255,0.10)" }}
    >
      <div className="max-w-[1280px] mx-auto px-6 flex flex-col gap-6">
        <div className="flex justify-center">
          <IQIconRow size={56} />
        </div>
        <div className="flex flex-wrap justify-between items-center gap-4 text-xs">
          <span style={{ color: "rgba(255,255,255,0.7)" }}>
            Contoso Insurance · Agentic Claims demo package
          </span>
          <span style={{ color: C.gold }} className="font-semibold tracking-wide">
            Built on Work IQ · Fabric IQ · Foundry IQ
          </span>
        </div>
      </div>
    </footer>
  );
}

// =============================================================================
// SHARED ATOMS
// =============================================================================
function Eyebrow({
  children,
  color = C.gold,
}: {
  children: React.ReactNode;
  color?: string;
}) {
  return (
    <p
      className="text-[11px] font-bold tracking-[3px] uppercase mb-2"
      style={{ color }}
    >
      {children}
    </p>
  );
}

function SectionTitle({
  children,
  light = false,
}: {
  children: React.ReactNode;
  light?: boolean;
}) {
  return (
    <h2
      className="font-serif text-[34px] leading-tight"
      style={{ color: light ? "#fff" : C.navy }}
    >
      {children}
    </h2>
  );
}

function Sub({ children }: { children: React.ReactNode }) {
  return (
    <p className="text-base max-w-[820px] mt-2 mb-6" style={{ color: C.mute }}>
      {children}
    </p>
  );
}

function Band({
  children,
  bg = "white",
  light = false,
  id,
}: {
  children: React.ReactNode;
  bg?: string;
  light?: boolean;
  id?: string;
}) {
  return (
    <section className="py-20" id={id} style={{ background: bg }}>
      <div
        className={`max-w-[1280px] mx-auto px-6 ${light ? "text-white" : ""}`}
      >
        {children}
      </div>
    </section>
  );
}

// =============================================================================
// HOME VIEW
// =============================================================================
function HomeView({ setView }: { setView: (v: View) => void }) {
  return (
    <>
      {/* HERO */}
      <section
        className="text-white py-20 relative overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${C.navy} 0%, ${C.blue} 60%, ${C.teal} 100%)`,
        }}
      >
        <div
          className="absolute top-[-80px] right-[-150px] w-[500px] h-[500px] rounded-full pointer-events-none"
          style={{
            background: `radial-gradient(circle, ${C.gold}26 0%, transparent 70%)`,
          }}
        />
        <div className="max-w-[1280px] mx-auto px-6 relative">
          <Eyebrow>CONTOSO INSURANCE · AGENTIC CLAIMS</Eyebrow>
          <h1 className="font-serif text-[56px] leading-[1.05] mb-3 text-white">
            Modernizing claims management with agentic AI.
          </h1>
          <p className="text-xl text-[#CADCFC] mb-10 max-w-3xl">
            A reference vision for 2035 — built on Microsoft 365 Copilot,
            Microsoft Fabric and Azure AI Foundry.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl">
            {[
              ["73%", "Cost-efficiency lift in agentic claims processing"],
              ["$170B", "Annual loss-adjustment expense across global P&C"],
              ["85%", "Of claims-handler tasks at least partially automatable"],
            ].map(([n, lbl]) => (
              <div
                key={n}
                className="rounded-lg p-5 border"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  borderColor: "rgba(255,255,255,0.12)",
                }}
              >
                <div
                  className="font-serif text-3xl font-bold"
                  style={{ color: C.gold }}
                >
                  {n}
                </div>
                <div className="text-xs text-[#CADCFC] mt-2 tracking-wide">
                  {lbl}
                </div>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-3 mt-8">
            <Button
              onClick={() => {
                document
                  .getElementById("vision")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="hover:brightness-110"
              style={{ background: C.gold, color: C.navy }}
            >
              See the 2035 vision
            </Button>
            <Button
              variant="outline"
              onClick={() => setView({ kind: "demos" })}
              className="border-white/40 hover:bg-white/10"
              style={{ color: C.ink }}
            >
              Browse the 10 demos
            </Button>
            <Button
              onClick={() => setView({ kind: "iqs" })}
              className="text-white hover:brightness-110"
              style={{ background: C.workIQ }}
            >
              Explore the Microsoft IQs
            </Button>
          </div>
        </div>
      </section>

      {/* EXECUTIVE SUMMARY — pain / opportunity / answer */}
      <Band bg={C.slate}>
        <Eyebrow>EXECUTIVE SUMMARY</Eyebrow>
        <SectionTitle>
          Claims operations are ready to be re-architected.
        </SectionTitle>
        <Sub>
          Insurers still run claims on paper, email, broker portals and
          policy-admin screens. Agentic AI changes the unit economics — and the
          customer experience — at the same time.
        </Sub>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-4">
          <SummaryCard
            color={C.red}
            title="The pain today"
            items={[
              "FNOL still requires manual transcription across phone, email, portal and broker channels",
              "Adjusters spend most of their day reading documents and re-keying line items",
              "Coverage opinions vary by adjuster and lack defensible citations",
              "Fraud is found after payment; subrogation leads are missed entirely",
              "Customers wait days for status updates that rarely arrive proactively",
            ]}
          />
          <SummaryCard
            color={C.gold}
            title="The opportunity"
            items={[
              "73% cost-efficiency lift documented in agentic claims processing",
              "85% of claims-handler tasks are at least partially automatable",
              "Microsoft Fabric unifies policy, claims, party, vendor and fraud data",
              "Azure AI Foundry industrializes multi-agent claims orchestration",
              "Microsoft 365 Copilot brings the agents to where adjusters already work",
            ]}
          />
          <SummaryCard
            color={C.green}
            title="The answer"
            items={[
              "Claims Orchestrator + 7 specialist agents (intake, document, coverage, fraud, summary, comms, payment)",
              "Humans stay in the loop on coverage denials, SIU referrals and every payment release",
              "Work IQ + Fabric IQ + Foundry IQ provide the unified platform",
              "Ten reference demos prove the pattern is reproducible across the claims lifecycle",
            ]}
          />
        </div>
      </Band>

      {/* 2035 VISION ECOSYSTEM — 8 callouts around a center hub */}
      <section
        id="vision"
        className="py-24"
        style={{ background: "linear-gradient(135deg, #F4F6FF 0%, #ECF1FA 100%)" }}
      >
        <div className="max-w-[1280px] mx-auto px-6">
          <p
            className="text-center font-serif text-2xl font-bold mb-2"
            style={{ color: C.foundryIQ }}
          >
            Autonomous Claims Ecosystem (2035)
          </p>
          <p
            className="text-center text-sm mb-12 max-w-2xl mx-auto"
            style={{ color: C.mute }}
          >
            Eight capabilities working in concert — every customer claim handled
            by a team of governed agents with the adjuster as supervisor.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px_1fr] gap-6 items-start relative">
            <div className="space-y-4 flex flex-col items-end">
              {ECO_CALLOUTS.filter((e) => e.side === "left").map((c) => (
                <EcoCard
                  key={c.title}
                  c={c}
                  setView={setView}
                  side="left"
                />
              ))}
            </div>

            <div className="sticky top-32">
              <Hub />
            </div>

            <div className="space-y-4 flex flex-col items-start">
              {ECO_CALLOUTS.filter((e) => e.side === "right").map((c) => (
                <EcoCard
                  key={c.title}
                  c={c}
                  setView={setView}
                  side="right"
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* MICROSOFT-FS-STYLE CUSTOMER EVIDENCE STRIP */}
      <Band bg="white">
        <Eyebrow>CUSTOMER EVIDENCE</Eyebrow>
        <SectionTitle>Insurers are already proving the pattern.</SectionTitle>
        <Sub>
          A sample of Microsoft customers and insurtechs publicly modernizing
          claims operations on Azure AI, Microsoft Fabric and Microsoft 365
          Copilot.
        </Sub>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-4">
          {Object.values(CUSTOMERS).map((c) => (
            <a
              key={c.name}
              href={c.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-xl p-6 border hover:-translate-y-1 hover:shadow-xl transition-all group"
              style={{
                background: C.surface,
                borderColor: C.border,
              }}
            >
              <div className="flex items-center gap-3 mb-3">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center"
                  style={{
                    background: `linear-gradient(135deg, ${C.workIQ}, ${C.foundryIQ})`,
                  }}
                >
                  <Buildings size={20} weight="fill" className="text-white" />
                </div>
                <div className="font-serif font-bold" style={{ color: C.navy }}>
                  {c.name}
                </div>
              </div>
              <p className="text-sm leading-relaxed mb-3" style={{ color: C.ink }}>
                {c.outcome}
              </p>
              <span
                className="text-[11px] font-bold tracking-wider opacity-70 group-hover:opacity-100 transition-opacity flex items-center gap-1"
                style={{ color: C.blue }}
              >
                READ THE STORY <ArrowSquareOut size={12} />
              </span>
            </a>
          ))}
        </div>
      </Band>

      {/* CLOSING — from vision to pilot */}
      <Band bg={C.navy} light>
        <Eyebrow>WHAT NEXT</Eyebrow>
        <SectionTitle light>From vision to pilot in four moves.</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-8">
          {[
            [
              "01",
              "Choose your starting demo",
              "Each of the 10 demos is self-contained. Pick the claims function where the pain is highest.",
            ],
            [
              "02",
              "Workshop the current state",
              "Use the current-state walkthrough to confirm where the manual cost actually lives.",
            ],
            [
              "03",
              "Pilot the agentic pattern",
              "Stand up the relevant Foundry agents on real claims data. Keep humans in the loop on decisions.",
            ],
            [
              "04",
              "Scale to the 2035 vision",
              "Reuse the patterns across the full claims lifecycle. Govern every agent centrally in Foundry.",
            ],
          ].map(([n, t, b]) => (
            <div
              key={n}
              className="p-5 rounded-lg border"
              style={{
                background: "rgba(255,255,255,0.05)",
                borderColor: "rgba(255,255,255,0.12)",
              }}
            >
              <div
                className="font-serif text-3xl font-bold mb-2"
                style={{ color: C.gold }}
              >
                {n}
              </div>
              <div className="font-bold text-white mb-1">{t}</div>
              <div className="text-sm text-[#CADCFC]">{b}</div>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-3 justify-center mt-10">
          <Button
            onClick={() => setView({ kind: "iqs" })}
            style={{ background: C.gold, color: C.navy }}
          >
            Explore the Microsoft IQs
          </Button>
          <Button
            variant="outline"
            onClick={() => setView({ kind: "demos" })}
            className="border-white/40 hover:bg-white/10"
            style={{ color: C.ink }}
          >
            Browse the 10 demos
          </Button>
        </div>
      </Band>
    </>
  );
}

// =============================================================================
// VISION HUB GRAPHIC
// =============================================================================
function Hub() {
  return (
    <div className="flex justify-center items-center h-full">
      <div
        className="relative w-[360px] h-[360px] rounded-full flex items-center justify-center"
        style={{
          background: `radial-gradient(circle at 35% 30%, ${C.blue} 0%, ${C.navy} 75%)`,
          boxShadow: `0 20px 60px ${C.navy}40, inset 0 -20px 40px rgba(0,0,0,0.3)`,
        }}
      >
        <div className="relative text-center text-white px-6">
          <div
            className="text-[11px] font-bold tracking-[3px]"
            style={{ color: C.gold }}
          >
            CONTINUOUS ASSURANCE
          </div>
          <div className="font-serif text-2xl leading-tight mt-3 mb-3">
            Claims 2035
            <br />
            Autonomous,
            <br />
            Empathetic, Defensible
          </div>
          <div
            className="text-[11px] font-bold tracking-[3px]"
            style={{ color: C.gold }}
          >
            AGENTIC ORCHESTRATION
          </div>
        </div>
      </div>
    </div>
  );
}

// =============================================================================
// VISION CALLOUT CARD
// =============================================================================
function EcoCard({
  c,
  setView,
  side,
}: {
  c: (typeof ECO_CALLOUTS)[number];
  setView: (v: View) => void;
  side: "left" | "right";
}) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <button
      onClick={() => setView({ kind: "demo", slug: c.demoSlug })}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`text-left rounded-xl p-4 border hover:shadow-2xl transition-all duration-300 group ${
        side === "left" ? "origin-right" : "origin-left"
      }`}
      style={{
        background: C.surface,
        borderColor: C.border,
        width: isHovered ? "120%" : "100%",
        maxWidth: isHovered ? "500px" : "100%",
        transform: isHovered ? "scale(1.05)" : "scale(1)",
        zIndex: isHovered ? 10 : 1,
        position: "relative",
      }}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <div
            className="font-serif font-bold leading-tight transition-all duration-300"
            style={{
              color: C.navy,
              fontSize: isHovered ? "18px" : "16px",
            }}
          >
            {c.title}
          </div>
          <ul
            className="mt-2 space-y-1 transition-all duration-300"
            style={{
              color: C.ink,
              fontSize: isHovered ? "14px" : "12.5px",
            }}
          >
            {c.bullets.map((b, i) => (
              <li key={i} className="flex gap-1.5">
                <span style={{ color: C.gold }}>▸</span>
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="flex justify-between items-center mt-3">
        <span className="text-[10.5px] italic" style={{ color: C.blue }}>
          {c.category}
        </span>
        <span
          className={`text-[10.5px] font-bold tracking-wider transition-opacity duration-300 ${
            isHovered ? "opacity-100" : "opacity-0"
          }`}
          style={{ color: C.gold }}
        >
          OPEN DEMO →
        </span>
      </div>
    </button>
  );
}

function SummaryCard({
  color,
  title,
  items,
}: {
  color: string;
  title: string;
  items: string[];
}) {
  return (
    <Card
      className="rounded-xl overflow-hidden border-t-4 shadow-sm"
      style={{ borderTopColor: color }}
    >
      <CardContent className="pt-5">
        <h3 className="font-serif text-xl mb-3" style={{ color: C.navy }}>
          {title}
        </h3>
        <ul className="space-y-2 text-sm">
          {items.map((it) => (
            <li key={it} className="flex gap-2">
              <span style={{ color }}>■</span>
              <span>{it}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}

// =============================================================================
// IQs VIEW
// =============================================================================
function IQsView({ setView }: { setView: (v: View) => void }) {
  const [activeIQ, setActiveIQ] = useState<"work" | "fabric" | "foundry">(
    "work"
  );
  const iq = IQ_CONTENT.find((i) => i.id === activeIQ)!;

  return (
    <>
      {/* HERO */}
      <section
        className="py-20 text-center text-white relative overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${C.navy} 0%, #1a3a6e 100%)`,
        }}
      >
        <div
          className="absolute top-[-100px] right-[-100px] w-[400px] h-[400px] rounded-full"
          style={{
            background: `radial-gradient(circle, ${C.gold}26 0%, transparent 70%)`,
          }}
        />
        <div className="max-w-[1280px] mx-auto px-6 relative">
          <Eyebrow>THE MICROSOFT IQs FOR CLAIMS</Eyebrow>
          <h1 className="font-serif text-[52px] leading-[1.1] mt-2 mb-4">
            Work IQ. Fabric IQ. Foundry IQ.
          </h1>
          <p className="text-lg text-[#CADCFC] mb-10 max-w-2xl mx-auto">
            Three layers of intelligence. One coherent platform for agentic
            claims operations. Click any layer to deep-dive.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            {IQ_CONTENT.map((c) => (
              <button
                key={c.id}
                onClick={() => setActiveIQ(c.id)}
                className="group flex flex-col items-center gap-2 transition-all"
              >
                <div
                  className="w-28 h-28 rounded-full flex items-center justify-center text-3xl font-serif font-bold transition-all"
                  style={{
                    background:
                      activeIQ === c.id
                        ? c.color
                        : "rgba(255,255,255,0.10)",
                    color: "#fff",
                    transform: activeIQ === c.id ? "scale(1.1)" : "scale(1)",
                    boxShadow:
                      activeIQ === c.id ? `0 10px 30px ${c.color}80` : "none",
                  }}
                >
                  {c.num}
                </div>
                <span className="text-sm font-bold">{c.name}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* STICKY IQ TABS */}
      <div
        className="sticky top-[60px] z-40 border-b"
        style={{ background: C.surface, borderColor: C.border }}
      >
        <div className="max-w-[1280px] mx-auto px-6 py-3 flex justify-center gap-2 flex-wrap">
          {IQ_CONTENT.map((c) => (
            <button
              key={c.id}
              onClick={() => setActiveIQ(c.id)}
              className="px-5 py-2 rounded-full text-xs font-bold border transition-all"
              style={{
                background: activeIQ === c.id ? c.color : "white",
                color: activeIQ === c.id ? "white" : C.mute,
                borderColor: activeIQ === c.id ? c.color : C.border,
              }}
            >
              {c.name}
            </button>
          ))}
        </div>
      </div>

      {/* ACTIVE IQ DETAIL */}
      <Band bg={C.slate}>
        <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-12 items-start">
          <div
            className="rounded-2xl p-8 text-center border relative"
            style={{ background: C.surface, borderColor: C.border }}
          >
            <div
              className="w-40 h-40 rounded-full mx-auto flex items-center justify-center"
              style={{
                background: `linear-gradient(135deg, ${iq.color}30 0%, ${iq.color}05 100%)`,
                border: `2px solid ${iq.color}`,
              }}
            >
              <Lightning size={64} weight="fill" style={{ color: iq.color }} />
            </div>
            <div
              className="absolute top-3 right-4 font-serif text-3xl font-bold opacity-30"
              style={{ color: iq.color }}
            >
              {iq.num}
            </div>
          </div>
          <div>
            <Eyebrow color={iq.color}>{iq.name.toUpperCase()}</Eyebrow>
            <SectionTitle>{iq.tagline}</SectionTitle>
            <Sub>{iq.lede}</Sub>

            <h3
              className="font-serif text-lg mt-6 mb-3 pb-2 border-b"
              style={{ color: C.navy, borderColor: C.border }}
            >
              What {iq.name} brings to claims
            </h3>
            <div className="space-y-2">
              {iq.brings.map((b) => (
                <div
                  key={b.title}
                  className="py-3 border-b text-sm"
                  style={{ borderColor: C.border }}
                >
                  <span style={{ color: iq.color }}>▸ </span>
                  <strong>{b.title}.</strong> {b.body}
                </div>
              ))}
            </div>

            <h3
              className="font-serif text-lg mt-6 mb-3 pb-2 border-b"
              style={{ color: C.navy, borderColor: C.border }}
            >
              Where it shows up in the 10 demos
            </h3>
            <div className="flex flex-wrap gap-2">
              {iq.appearsIn.map((slug) => {
                const d = findDemo(slug)!;
                return (
                  <button
                    key={slug}
                    onClick={() => setView({ kind: "demo", slug })}
                    className="px-3 py-1.5 rounded-full text-xs font-semibold border hover:-translate-y-0.5 transition-transform"
                    style={{
                      borderColor: iq.color,
                      color: iq.color,
                      background: "white",
                    }}
                  >
                    Demo {d.num} · {d.name.split(":")[0]}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </Band>

      {/* HOW THEY FIT TOGETHER — 5 lane claims reference architecture */}
      <Band bg="white">
        <Eyebrow>HOW THEY FIT TOGETHER</Eyebrow>
        <SectionTitle>One claims reference architecture. Five lanes.</SectionTitle>
        <Sub>
          Sense → Reason → Act, grounded in the carrier's data, governed inside
          Azure. Every one of the 10 demos follows this shape.
        </Sub>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-3 mt-6">
          {[
            {
              c: C.navy,
              n: "Channels",
              items: [
                "Outlook & Teams",
                "Claims portal & app",
                "Contact center",
                "Adjuster workbench",
              ],
            },
            {
              c: C.workIQ,
              n: "Work IQ",
              items: [
                "Microsoft 365 Copilot",
                "Drafts & summaries in-place",
                "Approval & authority routing",
                "Identity, DLP, sensitivity",
              ],
            },
            {
              c: C.foundryIQ,
              n: "Foundry IQ",
              items: [
                "Claims Orchestrator",
                "Intake / Document / Coverage agents",
                "Fraud / Comms / Payment agents",
                "Evaluation & observability",
              ],
            },
            {
              c: C.fabricIQ,
              n: "Fabric IQ",
              items: [
                "OneLake claim 360",
                "Policy + party + vendor graph",
                "Fraud signals & feature store",
                "Lineage & governance",
              ],
            },
            {
              c: C.teal,
              n: "Insurance Systems",
              items: [
                "Guidewire / Duck Creek",
                "Policy & billing",
                "Vendor & repair networks",
                "Payment systems",
              ],
            },
          ].map((lane) => (
            <div
              key={lane.n}
              className="rounded-lg p-4 border-t-4 text-white"
              style={{
                borderTopColor: lane.c,
                background: `linear-gradient(180deg, ${lane.c} 0%, ${lane.c}CC 100%)`,
              }}
            >
              <h5 className="font-serif font-bold mb-3">{lane.n}</h5>
              <ul className="space-y-1 text-xs">
                {lane.items.map((it) => (
                  <li key={it}>• {it}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div
          className="mt-4 p-4 rounded-lg text-center text-xs font-bold tracking-[2px]"
          style={{ background: C.gold, color: C.navy }}
        >
          HUMAN-IN-THE-LOOP · EXPLAINABILITY · IDENTITY · OBSERVABILITY · RESPONSIBLE AI
        </div>
      </Band>

      {/* SUMMARY TABLE — one line per IQ */}
      <Band bg={C.slate}>
        <Eyebrow>ROLES AT A GLANCE</Eyebrow>
        <SectionTitle>What each IQ does — in one line.</SectionTitle>
        <div
          className="mt-6 rounded-xl overflow-hidden border"
          style={{ background: C.surface, borderColor: C.border }}
        >
          <table className="w-full text-sm">
            <thead>
              <tr style={{ background: C.slate }}>
                <th className="text-left p-4 font-bold">Layer</th>
                <th className="text-left p-4 font-bold">What it brings</th>
                <th className="text-left p-4 font-bold">What the carrier gets</th>
              </tr>
            </thead>
            <tbody>
              {IQ_CONTENT.map((c) => (
                <tr
                  key={c.id}
                  className="border-t cursor-pointer hover:bg-[#F5F8FB]"
                  style={{ borderColor: C.border }}
                  onClick={() => setActiveIQ(c.id)}
                >
                  <td className="p-4 font-bold" style={{ color: c.color }}>
                    {c.name}
                  </td>
                  <td className="p-4">{c.brings[0].title}</td>
                  <td className="p-4">{c.tagline}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Band>

      {/* CLOSING */}
      <Band bg={C.navy} light>
        <Eyebrow>SEE IT IN ACTION</Eyebrow>
        <SectionTitle light>
          Each of the 10 demos shows the IQs working together.
        </SectionTitle>
        <div className="flex flex-wrap gap-3 justify-center mt-8">
          <Button
            onClick={() => setView({ kind: "demos" })}
            style={{ background: C.gold, color: C.navy }}
          >
            Browse the 10 demos
          </Button>
          <Button
            variant="outline"
            onClick={() => setView({ kind: "home" })}
            className="border-white/40 hover:bg-white/10"
            style={{ color: C.ink }}
          >
            Back to home
          </Button>
        </div>
      </Band>
    </>
  );
}

// =============================================================================
// DEMOS HUB VIEW
// =============================================================================
function DemosHubView({ setView }: { setView: (v: View) => void }) {
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<"num" | "name" | "domain" | "time">("num");
  const [domainFilters, setDomainFilters] = useState<Set<string>>(new Set());
  const [patternFilters, setPatternFilters] = useState<Set<string>>(new Set());
  const [iqFilters, setIqFilters] = useState<Set<string>>(new Set());

  const allDomains = useMemo(
    () => [...new Set(DEMOS.map((d) => d.domain))].sort(),
    []
  );
  const allPatterns = useMemo(
    () => [...new Set(DEMOS.flatMap((d) => d.patterns))].sort(),
    []
  );
  const allIQs = useMemo(
    () => [...new Set(DEMOS.flatMap((d) => d.iqs))].sort(),
    []
  );

  const filtered = useMemo(() => {
    let arr = DEMOS.filter((d) => {
      if (search) {
        const hay = [
          d.num,
          d.name,
          d.domain,
          d.process,
          d.patterns.join(" "),
          d.iqs.join(" "),
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(search.toLowerCase())) return false;
      }
      if (domainFilters.size && !domainFilters.has(d.domain)) return false;
      if (
        patternFilters.size &&
        !d.patterns.some((p) => patternFilters.has(p))
      )
        return false;
      if (iqFilters.size && !d.iqs.some((iq) => iqFilters.has(iq)))
        return false;
      return true;
    });
    arr = [...arr].sort((a, b) => {
      if (sort === "name") return a.name.localeCompare(b.name);
      if (sort === "domain")
        return (
          a.domain.localeCompare(b.domain) || a.num.localeCompare(b.num)
        );
      if (sort === "time") {
        const v = (s: string) =>
          parseInt((s.match(/(\d+)/) || ["0", "0"])[1], 10);
        return v(b.roi.time) - v(a.roi.time);
      }
      return a.num.localeCompare(b.num);
    });
    return arr;
  }, [search, sort, domainFilters, patternFilters, iqFilters]);

  const toggle = (
    set: Set<string>,
    setter: (s: Set<string>) => void,
    v: string
  ) => {
    const n = new Set(set);
    if (n.has(v)) n.delete(v);
    else n.add(v);
    setter(n);
  };

  const reset = () => {
    setSearch("");
    setSort("num");
    setDomainFilters(new Set());
    setPatternFilters(new Set());
    setIqFilters(new Set());
  };

  return (
    <>
      {/* HERO */}
      <section
        className="py-20 text-white"
        style={{
          background: `linear-gradient(135deg, ${C.navy} 0%, ${C.blue} 60%, ${C.teal} 100%)`,
        }}
      >
        <div className="max-w-[1280px] mx-auto px-6">
          <Eyebrow>THE 10 DEMOS</Eyebrow>
          <h1 className="font-serif text-[44px] leading-tight mb-4 text-white">
            Ten claims-management processes — current state vs. agentic future.
          </h1>
          <p className="text-base text-[#CADCFC] mb-8 max-w-2xl">
            Each demo walks through how today's manual claims process is
            re-imagined with Microsoft 365 Copilot, Microsoft Fabric and
            Azure AI Foundry — with the patterns, accelerators and customer
            references behind it.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              [String(PATTERNS.length), "Agentic patterns"],
              ["−70%", "Avg time saved"],
              ["−50%", "Avg cost saved"],
              ["+75%", "Quality improved"],
            ].map(([n, lbl]) => (
              <div
                key={lbl}
                className="rounded-lg p-5 text-center border"
                style={{
                  background: "rgba(255,255,255,0.06)",
                  borderColor: "rgba(255,255,255,0.12)",
                }}
              >
                <div
                  className="font-serif text-3xl font-bold"
                  style={{ color: C.gold }}
                >
                  {n}
                </div>
                <div className="text-[11px] text-[#CADCFC] tracking-wide mt-1">
                  {lbl}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FILTERS + GRID */}
      <Band bg="white">
        <Eyebrow>EXPLORE</Eyebrow>
        <SectionTitle>Filter the demos.</SectionTitle>
        <Sub>
          Filter by claims function, agentic pattern or Microsoft IQ. Use the
          search box to find a demo by name. Totals update live.
        </Sub>

        <div className="flex flex-wrap gap-3 my-5">
          <div className="flex-1 min-w-[240px] relative">
            <MagnifyingGlass
              className="absolute left-3 top-3"
              size={18}
              style={{ color: C.mute }}
            />
            <Input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search demos…"
              className="pl-10"
              style={{ borderColor: C.border }}
            />
          </div>
          <Select value={sort} onValueChange={(v) => setSort(v as typeof sort)}>
            <SelectTrigger className="w-[220px]">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="num">Sort: Demo order</SelectItem>
              <SelectItem value="name">Sort: Name (A–Z)</SelectItem>
              <SelectItem value="domain">Sort: Claims function</SelectItem>
              <SelectItem value="time">Sort: Biggest time saving</SelectItem>
            </SelectContent>
          </Select>
          <Button
            onClick={reset}
            style={{ background: C.navy, color: "white" }}
            className="hover:opacity-90"
          >
            <X size={16} className="mr-2" />
            Reset filters
          </Button>
        </div>

        <FilterRow
          label="FUNCTION"
          items={allDomains}
          active={domainFilters}
          toggle={(v) => toggle(domainFilters, setDomainFilters, v)}
        />
        <FilterRow
          label="PATTERN"
          items={allPatterns}
          active={patternFilters}
          toggle={(v) => toggle(patternFilters, setPatternFilters, v)}
        />
        <FilterRow
          label="MICROSOFT IQ"
          items={allIQs}
          active={iqFilters}
          toggle={(v) => toggle(iqFilters, setIqFilters, v)}
          iq
        />

        {filtered.length === 0 ? (
          <div
            className="text-center p-10 rounded-lg mt-8"
            style={{ background: C.slate, color: C.mute }}
          >
            No demos match your filters.{" "}
            <button
              onClick={reset}
              className="underline font-bold"
              style={{ color: C.blue }}
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
            {filtered.map((d) => (
              <HubCard
                key={d.slug}
                d={d}
                onClick={() => setView({ kind: "demo", slug: d.slug })}
              />
            ))}
          </div>
        )}
      </Band>

      {/* ROI TABLE */}
      <Band bg={C.slate}>
        <Eyebrow>ROI SUMMARY</Eyebrow>
        <SectionTitle>Headline ROI across all 10 demos.</SectionTitle>
        <Sub>
          Click any row to jump to that demo. Drawn from documented Microsoft
          customer outcomes and industry research on claims modernization.
        </Sub>
        <div
          className="mt-6 rounded-xl overflow-hidden border"
          style={{ background: C.surface, borderColor: C.border }}
        >
          <table className="w-full text-sm">
            <thead style={{ background: C.slate }}>
              <tr>
                <th className="text-left p-3 font-bold w-12">#</th>
                <th className="text-left p-3 font-bold">Demo</th>
                <th className="text-left p-3 font-bold">Time</th>
                <th className="text-left p-3 font-bold">Cost</th>
                <th className="text-left p-3 font-bold">Quality</th>
              </tr>
            </thead>
            <tbody>
              {[...DEMOS]
                .sort((a, b) => a.num.localeCompare(b.num))
                .map((d) => (
                  <tr
                    key={d.slug}
                    className="border-t cursor-pointer hover:bg-[#F5F8FB] transition-colors"
                    style={{ borderColor: C.border }}
                    onClick={() => setView({ kind: "demo", slug: d.slug })}
                  >
                    <td className="p-3 font-mono" style={{ color: C.gold }}>
                      {d.num}
                    </td>
                    <td className="p-3">
                      <strong>{d.name}</strong>{" "}
                      <span className="text-xs" style={{ color: C.mute }}>
                        · {d.domain}
                      </span>
                    </td>
                    <td className="p-3">{d.roi.time}</td>
                    <td className="p-3">{d.roi.cost}</td>
                    <td className="p-3">{d.roi.quality}</td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </Band>

      {/* CLOSING */}
      <Band bg={C.navy} light>
        <Eyebrow>WHAT NEXT</Eyebrow>
        <SectionTitle light>
          Pick a demo. Pilot the pattern. Build toward 2035.
        </SectionTitle>
        <div className="flex flex-wrap gap-3 justify-center mt-8">
          <Button
            onClick={() => setView({ kind: "home" })}
            style={{ background: C.gold, color: C.navy }}
          >
            See the 2035 vision
          </Button>
          <Button
            variant="outline"
            onClick={() => setView({ kind: "iqs" })}
            className="border-white/40 hover:bg-white/10"
            style={{ color: C.ink }}
          >
            Explore the Microsoft IQs
          </Button>
        </div>
      </Band>
    </>
  );
}

function FilterRow({
  label,
  items,
  active,
  toggle,
  iq = false,
}: {
  label: string;
  items: string[];
  active: Set<string>;
  toggle: (v: string) => void;
  iq?: boolean;
}) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-[110px_1fr] gap-3 mb-3 items-start">
      <span
        className="text-[11px] font-bold tracking-[2px] mt-2"
        style={{ color: C.mute }}
      >
        {label}
      </span>
      <div className="flex flex-wrap gap-2">
        {items.map((it) => {
          const isActive = active.has(it);
          const color = iq
            ? it.includes("Work")
              ? C.workIQ
              : it.includes("Fabric")
              ? C.fabricIQ
              : C.foundryIQ
            : C.navy;
          return (
            <button
              key={it}
              onClick={() => toggle(it)}
              className="px-3 py-1.5 rounded-full text-xs font-semibold border transition-all"
              style={{
                background: isActive ? color : "white",
                color: isActive ? "white" : C.navy,
                borderColor: isActive ? color : C.border,
              }}
            >
              {it}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function HubCard({ d, onClick }: { d: Demo; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="text-left rounded-xl border p-5 hover:-translate-y-1 hover:shadow-xl transition-all relative overflow-hidden group flex flex-col"
      style={{ background: C.surface, borderColor: C.border }}
    >
      <div
        className="absolute top-0 left-0 right-0 h-1 origin-left scale-x-0 group-hover:scale-x-100 transition-transform"
        style={{
          background: `linear-gradient(90deg, ${C.gold}, ${C.workIQ}, ${C.foundryIQ})`,
        }}
      />
      <div className="flex items-center justify-between mb-3">
        <span
          className="font-serif font-bold text-3xl leading-none"
          style={{ color: C.gold }}
        >
          {d.num}
        </span>
        <span
          className="text-[10.5px] font-bold tracking-wider uppercase"
          style={{ color: C.mute }}
        >
          {d.domain}
        </span>
      </div>
      <h3
        className="font-serif text-lg leading-snug mb-2"
        style={{ color: C.navy }}
      >
        {d.name}
      </h3>
      <p className="text-[13px] mb-3 flex-1" style={{ color: C.mute }}>
        {d.process}
      </p>
      <div className="flex gap-1 mb-3 flex-wrap">
        <Badge
          variant="outline"
          className="rounded text-[10px] font-bold"
          style={{ background: C.slate }}
        >
          <span style={{ color: C.blue }} className="mr-1">
            Time
          </span>
          {d.roi.time}
        </Badge>
        <Badge
          variant="outline"
          className="rounded text-[10px] font-bold"
          style={{ background: C.slate }}
        >
          <span style={{ color: C.blue }} className="mr-1">
            Cost
          </span>
          {d.roi.cost}
        </Badge>
      </div>
      <div className="flex gap-1 mb-3 flex-wrap">
        {d.patterns.slice(0, 3).map((p) => (
          <span
            key={p}
            className="px-2 py-0.5 rounded text-[10px] font-semibold border"
            style={{ borderColor: C.border, color: C.mute }}
          >
            {p}
          </span>
        ))}
      </div>
      <div className="flex gap-1 mb-3">
        {d.iqs.map((iq) => (
          <span
            key={iq}
            className="px-2 py-0.5 rounded text-[10px] font-bold border"
            style={{ borderColor: iqColor(iq), color: iqColor(iq) }}
          >
            {iq}
          </span>
        ))}
      </div>
      <span
        className="text-xs font-bold tracking-wider mt-auto"
        style={{ color: C.blue }}
      >
        OPEN DEMO →
      </span>
    </button>
  );
}

// =============================================================================
// DEMO DETAIL VIEW
// =============================================================================
function DemoDetailView({
  slug,
  setView,
}: {
  slug: string;
  setView: (v: View) => void;
}) {
  const d = findDemo(slug);
  if (!d) {
    return (
      <Band bg="white">
        <SectionTitle>Demo not found.</SectionTitle>
        <Button onClick={() => setView({ kind: "demos" })} className="mt-4">
          Back to demos
        </Button>
      </Band>
    );
  }

  const prev = DEMOS.find(
    (x) => x.num === String(Number(d.num) - 1).padStart(2, "0")
  );
  const next = DEMOS.find(
    (x) => x.num === String(Number(d.num) + 1).padStart(2, "0")
  );

  return (
    <>
      {/* HERO */}
      <section
        className="text-white py-16 relative overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${C.navy} 0%, ${C.blue} 60%, ${C.teal} 100%)`,
        }}
      >
        <div
          className="absolute top-[-80px] right-[-150px] w-[500px] h-[500px] rounded-full"
          style={{
            background: `radial-gradient(circle, ${C.gold}26 0%, transparent 70%)`,
          }}
        />
        <div className="max-w-[1280px] mx-auto px-6 relative">
          <div className="grid grid-cols-1 lg:grid-cols-[200px_1fr] gap-8 items-center">
            <div
              className="font-serif font-bold leading-none"
              style={{ color: C.gold, fontSize: 160 }}
            >
              {d.num}
            </div>
            <div>
              <Badge
                className="rounded-full font-bold tracking-wider mb-3"
                style={{
                  background: `${C.gold}30`,
                  color: C.gold,
                  borderColor: C.gold,
                }}
              >
                {d.domain.toUpperCase()}
              </Badge>
              <h1 className="font-serif text-[42px] leading-tight mb-3 text-white">
                {d.name}
              </h1>
              <p
                className="text-lg italic max-w-3xl"
                style={{ color: "#CADCFC" }}
              >
                {d.process}
              </p>
              <div className="flex flex-wrap gap-2 mt-4">
                {d.patterns.map((p) => (
                  <span
                    key={p}
                    className="px-3 py-1 rounded text-xs font-semibold"
                    style={{
                      background: "rgba(255,255,255,0.10)",
                      color: "#CADCFC",
                      border: "1px solid rgba(255,255,255,0.20)",
                    }}
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MANUAL vs AGENTIC */}
      <Band bg="white">
        <Eyebrow>CURRENT STATE VS. FUTURE STATE</Eyebrow>
        <SectionTitle>How agentic AI re-shapes this process.</SectionTitle>
        <Sub>
          The left side is the manual reality today. The right side is the
          agentic future — humans approve, agents do everything else.
        </Sub>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-4">
          <CompareCard
            tone="manual"
            label="MANUAL TODAY"
            title="Why it's manual"
            description={d.manualWhy}
            stepsLabel="The end-to-end flow"
            steps={d.manualSteps}
            footer={
              <div
                className="mt-4 rounded-lg p-3 text-sm"
                style={{
                  background: `${C.red}10`,
                  border: `1px solid ${C.red}40`,
                  color: C.navy,
                }}
              >
                <strong style={{ color: C.red }}>Challenge:</strong>{" "}
                {d.challenge}
              </div>
            }
          />
          <CompareCard
            tone="agentic"
            label="AGENTIC FUTURE"
            title="How agents transform it"
            description=""
            stepsLabel="What the agents do"
            steps={d.agentic}
            footer={
              <div
                className="mt-4 rounded-lg p-3 text-sm"
                style={{
                  background: `${C.green}10`,
                  border: `1px solid ${C.green}40`,
                  color: C.navy,
                }}
              >
                <strong style={{ color: C.green }}>Benefit:</strong>{" "}
                {d.agenticBenefit}
              </div>
            }
          />
        </div>
      </Band>

      {/* ROI */}
      <Band bg={C.slate}>
        <Eyebrow>POTENTIAL ROI</Eyebrow>
        <SectionTitle>What customers can expect.</SectionTitle>
        <Sub>
          Drawn from documented Microsoft customer outcomes and industry
          research on claims modernization.
        </Sub>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
          {[
            ["TIME", d.roi.time],
            ["COST", d.roi.cost],
            ["QUALITY", d.roi.quality],
          ].map(([k, v]) => (
            <div
              key={k}
              className="rounded-xl p-7 text-white relative overflow-hidden"
              style={{
                background: `linear-gradient(135deg, ${C.navy}, ${C.blue})`,
              }}
            >
              <div
                className="absolute top-[-40px] right-[-40px] w-40 h-40 rounded-full"
                style={{
                  background: `radial-gradient(circle, ${C.gold}28 0%, transparent 70%)`,
                }}
              />
              <div
                className="text-[11px] font-bold tracking-[3px] relative"
                style={{ color: C.gold }}
              >
                {k}
              </div>
              <div className="font-serif text-2xl font-bold mt-3 relative">
                {v}
              </div>
            </div>
          ))}
        </div>
      </Band>

      {/* HOW THE MICROSOFT IQs SUPPORT THIS DEMO */}
      <Band bg="white">
        <Eyebrow>HOW THE MICROSOFT IQs SUPPORT THIS PROCESS</Eyebrow>
        <SectionTitle>The three intelligences, applied here.</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          {(["Work IQ", "Fabric IQ", "Foundry IQ"] as IQ[]).map((iqName) => {
            const isUsed = d.iqs.includes(iqName);
            const id =
              iqName === "Work IQ"
                ? "workIQ"
                : iqName === "Fabric IQ"
                ? "fabricIQ"
                : "foundryIQ";
            const support = d.iqSupport[id as keyof typeof d.iqSupport];
            return (
              <div
                key={iqName}
                className="rounded-xl p-5 border-t-4"
                style={{
                  borderTopColor: iqColor(iqName),
                  background: isUsed ? C.surface : C.slate,
                  opacity: isUsed ? 1 : 0.55,
                  borderColor: C.border,
                  border: `1px solid ${C.border}`,
                  borderTop: `4px solid ${iqColor(iqName)}`,
                }}
              >
                <div
                  className="text-[11px] font-bold tracking-[2px] uppercase mb-2"
                  style={{ color: iqColor(iqName) }}
                >
                  {iqName}
                </div>
                {isUsed ? (
                  <ul className="space-y-2 text-sm">
                    {support.map((s) => (
                      <li key={s} className="flex gap-2">
                        <span style={{ color: iqColor(iqName) }}>▸</span>
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm italic" style={{ color: C.mute }}>
                    Not the primary surface for this demo.
                  </p>
                )}
              </div>
            );
          })}
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          {d.m365Tools.map((t) => (
            <span
              key={t}
              className="px-3 py-1 rounded-full text-xs font-semibold border"
              style={{
                background: C.surface,
                borderColor: C.border,
                color: C.navy,
              }}
            >
              {t}
            </span>
          ))}
        </div>

        {/* Live mock-data workbook — opens directly in Excel on the web */}
        <a
          href={d.mockDataUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 flex items-center justify-between rounded-xl border p-4 transition-shadow hover:shadow-md"
          style={{
            background: C.surface,
            borderColor: C.border,
            textDecoration: "none",
          }}
        >
          <div className="flex items-start gap-3">
            <div
              className="rounded-lg p-2 flex items-center justify-center"
              style={{ background: "#107C41", color: "#fff" }}
            >
              <FileText size={20} weight="fill" />
            </div>
            <div>
              <div
                className="text-[11px] font-bold tracking-[2px] uppercase"
                style={{ color: C.mute }}
              >
                Run this demo with real data
              </div>
              <div className="font-serif text-lg font-bold" style={{ color: C.navy }}>
                Open mock-data workbook in Excel
              </div>
              <div className="text-sm mt-1" style={{ color: C.mute }}>
                120-row claims dataset with 3 supporting sheets — the same
                workbook the M365 Copilot and Foundry agents use to demonstrate
                this scenario end-to-end.
              </div>
            </div>
          </div>
          <ArrowSquareOut size={20} style={{ color: C.teal, flexShrink: 0 }} />
        </a>
      </Band>

      {/* OPTIONAL: multi-agent diagram on the FNOL demo */}
      {d.slug === "01-fnol-intake-triage" && (
        <Band bg="white">
          <Eyebrow>END-TO-END FLOW</Eyebrow>
          <SectionTitle>Multi-agent claims orchestrator.</SectionTitle>
          <Sub>
            The Claims Orchestrator coordinates specialist agents — intake,
            document, coverage, fraud, communication and payment-prep — with
            adjusters maintaining final release authority on every decision.
          </Sub>
          <MultiAgentWorkflowDiagram className="mt-6" />
        </Band>
      )}

      {/* PATTERNS + ACCELERATORS */}
      <Band bg={C.slate}>
        <Eyebrow>WHAT THIS DEMO USES</Eyebrow>
        <SectionTitle>Agentic patterns and Microsoft accelerators.</SectionTitle>
        <Sub>
          The reusable patterns this demo combines, the Microsoft Accelerators
          that implement them, and links to the broader claims and FSI
          architecture library.
        </Sub>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-6">
          <div
            className="rounded-xl p-6 border"
            style={{ background: C.surface, borderColor: C.border }}
          >
            <h4
              className="font-serif text-sm font-bold tracking-wider uppercase mb-3"
              style={{ color: C.navy }}
            >
              Agentic Patterns
            </h4>
            <div className="flex flex-wrap gap-2">
              {d.patterns.map((p) => (
                <span
                  key={p}
                  className="px-3 py-1.5 rounded-full text-xs font-semibold border"
                  style={{
                    background: C.surface,
                    borderColor: C.border,
                    color: C.navy,
                  }}
                >
                  {p}
                </span>
              ))}
            </div>
          </div>
          <div
            className="rounded-xl p-6 border"
            style={{ background: C.surface, borderColor: C.border }}
          >
            <h4
              className="font-serif text-sm font-bold tracking-wider uppercase mb-3"
              style={{ color: C.navy }}
            >
              Microsoft Accelerators
            </h4>
            <div className="space-y-2">
              {d.accelerators.map((a) => (
                <a
                  key={a.url}
                  href={a.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-3 p-3 rounded-lg border hover:-translate-y-0.5 transition-all"
                  style={{ background: C.slate, borderColor: C.border }}
                >
                  <GithubLogo
                    size={20}
                    weight="fill"
                    style={{ color: C.navy }}
                    className="flex-shrink-0 mt-0.5"
                  />
                  <div className="flex-1 min-w-0">
                    <div
                      className="font-serif font-bold text-sm leading-tight"
                      style={{ color: C.navy }}
                    >
                      {a.name}
                    </div>
                    {a.description && (
                      <div
                        className="text-[11px] mt-1"
                        style={{ color: C.mute }}
                      >
                        {a.description}
                      </div>
                    )}
                  </div>
                  <ArrowSquareOut
                    size={14}
                    className="opacity-50 group-hover:opacity-100 transition-opacity flex-shrink-0 mt-1"
                    style={{ color: C.blue }}
                  />
                </a>
              ))}
            </div>
            <a
              href={AGENTIC_ARCHITECTURES_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 flex items-center justify-between p-3 rounded-lg transition-all hover:-translate-y-0.5"
              style={{ background: C.gold, color: C.navy }}
            >
              <span className="flex items-center gap-2 font-bold text-sm">
                Browse Azure AI architectures
              </span>
              <ArrowSquareOut size={14} />
            </a>
            <a
              href={FSI_ACCELERATORS_HUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 flex items-center gap-2 text-[11px] font-bold tracking-wider justify-center"
              style={{ color: C.blue }}
            >
              MICROSOFT INSURANCE AI HUB
            </a>
          </div>
        </div>
      </Band>

      {/* CUSTOMER REFERENCE */}
      <Band bg="white">
        <Eyebrow>CUSTOMER REFERENCE</Eyebrow>
        <SectionTitle>Proof point from a Microsoft customer.</SectionTitle>
        <a
          href={d.customer.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 block rounded-xl p-7 text-white relative overflow-hidden border-2 transition-all hover:-translate-y-1 hover:shadow-2xl"
          style={{
            background: `linear-gradient(135deg, ${C.navy} 0%, ${C.foundryIQ} 100%)`,
            borderColor: "rgba(255,255,255,0.10)",
          }}
        >
          <div className="flex items-start gap-3 mb-3">
            <Buildings size={24} weight="fill" style={{ color: C.gold }} />
            <div className="flex-1">
              <div
                className="text-[10.5px] font-bold tracking-[2px] uppercase mb-1"
                style={{ color: C.gold }}
              >
                {d.domain}
              </div>
              <div className="font-serif text-xl font-bold leading-tight">
                {d.customer.name}
              </div>
            </div>
          </div>
          <p className="text-base leading-relaxed text-[#E8EDF6] mb-4">
            {d.customer.outcome}
          </p>
          <span
            className="flex items-center gap-2 text-[11px] font-bold tracking-wider"
            style={{ color: C.gold }}
          >
            OPEN THE FULL STORY <ArrowSquareOut size={12} />
          </span>
        </a>
      </Band>

      {/* RELATED DEMOS */}
      <Band bg={C.slate}>
        <Eyebrow>RELATED DEMOS</Eyebrow>
        <SectionTitle>What pairs with this in production.</SectionTitle>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          {d.related.map((r) => (
            <button
              key={r.slug}
              onClick={() => setView({ kind: "demo", slug: r.slug })}
              className="text-left rounded-xl p-5 border hover:-translate-y-1 hover:shadow-xl transition-all"
              style={{ background: C.surface, borderColor: C.border }}
            >
              <div
                className="font-serif text-2xl font-bold mb-2"
                style={{ color: C.gold }}
              >
                {r.num}
              </div>
              <div
                className="font-serif font-bold mb-2"
                style={{ color: C.navy }}
              >
                {r.name}
              </div>
              <p className="text-sm" style={{ color: C.mute }}>
                {r.why}
              </p>
            </button>
          ))}
        </div>
      </Band>

      {/* PREV / NEXT */}
      <Band bg="white">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Button
            variant="outline"
            disabled={!prev}
            onClick={() =>
              prev && setView({ kind: "demo", slug: prev.slug })
            }
            style={{ color: C.navy, borderColor: C.border }}
          >
            ← {prev ? `Demo ${prev.num} · ${prev.name}` : "—"}
          </Button>
          <Button
            onClick={() => setView({ kind: "demos" })}
            style={{ background: C.navy, color: "white" }}
          >
            Back to all demos
          </Button>
          <Button
            variant="outline"
            disabled={!next}
            onClick={() =>
              next && setView({ kind: "demo", slug: next.slug })
            }
            style={{ color: C.navy, borderColor: C.border }}
          >
            {next ? `Demo ${next.num} · ${next.name}` : "—"} →
          </Button>
        </div>
      </Band>
    </>
  );
}

// =============================================================================
// COMPARE CARD — manual vs agentic
// =============================================================================
function CompareCard({
  tone,
  label,
  title,
  description,
  stepsLabel,
  steps,
  footer,
}: {
  tone: "manual" | "agentic";
  label: string;
  title: string;
  description?: string;
  stepsLabel?: string;
  steps: string[];
  footer?: React.ReactNode;
}) {
  const accent = tone === "manual" ? C.red : C.green;
  return (
    <div
      className="rounded-xl p-6 border-t-4 border"
      style={{
        background: C.surface,
        borderColor: C.border,
        borderTopColor: accent,
      }}
    >
      <div
        className="text-[11px] font-bold tracking-[2px] uppercase mb-2"
        style={{ color: accent }}
      >
        {label}
      </div>
      <h3 className="font-serif text-xl mb-2" style={{ color: C.navy }}>
        {title}
      </h3>
      {description && (
        <p className="text-sm mb-4" style={{ color: C.mute }}>
          {description}
        </p>
      )}
      {stepsLabel && (
        <div
          className="text-[11px] font-bold tracking-[2px] uppercase mt-4 mb-2"
          style={{ color: C.mute }}
        >
          {stepsLabel}
        </div>
      )}
      <ol className="space-y-2 text-sm">
        {steps.map((s, i) => (
          <li key={i} className="flex gap-3">
            <span
              className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold"
              style={{ background: `${accent}15`, color: accent }}
            >
              {i + 1}
            </span>
            <span style={{ color: C.ink }}>{s}</span>
          </li>
        ))}
      </ol>
      {footer}
    </div>
  );
}
