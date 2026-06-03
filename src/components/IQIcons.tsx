import { Brain, Database, Lightning } from "@phosphor-icons/react";

const C = {
  workIQ: "#0078D4",
  fabricIQ: "#00ADB5",
  foundryIQ: "#7346C8",
};

export function IQIconRow({ size = 48 }: { size?: number }) {
  const iconSize = Math.round(size * 0.5);
  
  return (
    <div className="flex items-center gap-4">
      <div
        className="rounded-full flex items-center justify-center"
        style={{
          width: size,
          height: size,
          background: `linear-gradient(135deg, ${C.workIQ}, ${C.workIQ}DD)`,
          boxShadow: `0 4px 12px ${C.workIQ}40`,
        }}
      >
        <Brain size={iconSize} weight="fill" className="text-white" />
      </div>
      <div
        className="rounded-full flex items-center justify-center"
        style={{
          width: size,
          height: size,
          background: `linear-gradient(135deg, ${C.fabricIQ}, ${C.fabricIQ}DD)`,
          boxShadow: `0 4px 12px ${C.fabricIQ}40`,
        }}
      >
        <Database size={iconSize} weight="fill" className="text-white" />
      </div>
      <div
        className="rounded-full flex items-center justify-center"
        style={{
          width: size,
          height: size,
          background: `linear-gradient(135deg, ${C.foundryIQ}, ${C.foundryIQ}DD)`,
          boxShadow: `0 4px 12px ${C.foundryIQ}40`,
        }}
      >
        <Lightning size={iconSize} weight="fill" className="text-white" />
      </div>
    </div>
  );
}
