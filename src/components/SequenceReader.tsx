import React from "react";
import { solutionSection } from "../data/mockData";

interface SequenceReaderProps {
  readonly className?: string;
}

export const SequenceReader: React.FC<SequenceReaderProps> = ({
  className = "",
}) => {
  const { sequenceReader } = solutionSection;

  return (
    <div
      className={`bg-inverse-surface rounded-lg p-8 shadow-2xl relative overflow-hidden ${className}`}
    >
      <div className="flex items-center justify-between mb-8 border-b border-white/10 pb-4">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-error animate-pulse" />
          <span className="text-[10px] font-mono text-on-primary/40 uppercase tracking-widest">
            {sequenceReader.headerLabel}
          </span>
        </div>
        <span className="text-[10px] font-mono text-on-primary/40">
          {sequenceReader.version}
        </span>
      </div>
      <div className="space-y-4 font-mono text-sm">
        {sequenceReader.lines.map((line, i) => (
          <div key={i} className="flex gap-4">
            <span className="text-primary-fixed">{line.time}</span>
            <span
              className={
                line.highlight
                  ? "text-on-primary"
                  : "text-on-primary-fixed-variant"
              }
            >
              {line.text}
            </span>
          </div>
        ))}
        <div className="flex gap-4 items-center">
          <span className="text-primary-fixed">01:44</span>
          <div className="h-1 flex-1 bg-white/5 rounded-full overflow-hidden">
            <div
              className="h-full bg-white"
              style={{ width: `${sequenceReader.progressPercent}%` }}
            />
          </div>
        </div>
      </div>
      <div className="mt-12 p-4 bg-white/5 rounded-lg border border-white/5">
        <p className="text-[11px] text-on-primary/60 leading-relaxed italic">
          {sequenceReader.quote}
        </p>
      </div>
    </div>
  );
};

export default SequenceReader;
