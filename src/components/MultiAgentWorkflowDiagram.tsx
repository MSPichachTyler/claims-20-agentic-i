import {
  ArrowRight,
  Lightning,
  FileText,
  Brain,
  ShieldCheck,
  User,
  ChatsCircle,
  CurrencyDollar,
} from "@phosphor-icons/react";

const C = {
  navy: "#0A1F44",
  blue: "#065A82",
  teal: "#1C7293",
  gold: "#F7B538",
  slate: "#F5F8FB",
  workIQ: "#0078D4",
  fabricIQ: "#00ADB5",
  foundryIQ: "#7346C8",
  border: "#E1E8F0",
  ink: "#1A1A1A",
  mute: "#5C6E8F",
};

export function MultiAgentWorkflowDiagram({ className = "" }: { className?: string }) {
  const agents = [
    {
      name: "Intake Agent",
      icon: FileText,
      color: C.workIQ,
      role: "Captures FNOL across voice, text and document channels",
    },
    {
      name: "Document Agent",
      icon: Brain,
      color: C.foundryIQ,
      role: "Extracts and validates photos, bills and police reports",
    },
    {
      name: "Coverage Agent",
      icon: ShieldCheck,
      color: C.teal,
      role: "Cites in-force policy, limits and exclusions",
    },
    {
      name: "Communication Agent",
      icon: ChatsCircle,
      color: C.fabricIQ,
      role: "Drafts customer updates in their preferred channel",
    },
    {
      name: "Payment-Prep Agent",
      icon: CurrencyDollar,
      color: C.blue,
      role: "Builds payout package with reserves and approvals",
    },
    {
      name: "Adjuster",
      icon: User,
      color: C.gold,
      role: "Reviews evidence and releases the final decision",
    },
  ];

  return (
    <div className={className}>
      <div
        className="rounded-xl p-8 border"
        style={{ background: "white", borderColor: C.border }}
      >
        <div className="flex items-stretch gap-3 overflow-x-auto pb-2">
          {agents.map((agent, idx) => {
            const Icon = agent.icon;
            return (
              <div key={idx} className="flex items-center flex-shrink-0">
                <div
                  className="rounded-xl p-5 min-w-[180px] max-w-[220px] text-white relative overflow-hidden flex flex-col"
                  style={{
                    background: `linear-gradient(135deg, ${agent.color} 0%, ${agent.color}CC 100%)`,
                    minHeight: "150px",
                  }}
                >
                  <Icon size={32} weight="fill" className="mb-3" />
                  <div className="font-serif font-bold text-base leading-tight mb-2">
                    {agent.name}
                  </div>
                  <div className="text-xs opacity-90">
                    {agent.role}
                  </div>
                </div>

                {idx < agents.length - 1 && (
                  <div className="flex items-center px-3">
                    <ArrowRight size={24} weight="bold" style={{ color: C.gold }} />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div
          className="mt-6 pt-6 border-t flex items-center gap-3"
          style={{ borderColor: C.border }}
        >
          <Lightning size={20} weight="fill" style={{ color: C.gold }} />
          <p className="text-sm" style={{ color: C.mute }}>
            <strong style={{ color: C.navy }}>Claims Orchestrator:</strong>{" "}
            Coordinates agent handoffs across intake, evidence, coverage,
            communication and payment-prep — maintaining a single auditable
            timeline and escalating to the adjuster on policy, fraud or
            financial-authority thresholds.
          </p>
        </div>
      </div>
    </div>
  );
}
