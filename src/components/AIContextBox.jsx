import { Sparkles, AlertCircle, Clock, FileText } from "lucide-react";

export default function AIContextBox() {
  return (
    <div className="mb-4">
      <div className="text-[11px] font-medium text-gray-500 uppercase tracking-wider mb-2">
        AI context
      </div>
      <div className="bg-[#EEEDFE] rounded-lg p-3">
        <div className="text-[11px] font-medium text-[#534AB7] mb-1.5 flex gap-1.5 items-center">
          <Sparkles size={13} /> Prepared by AI from C3
        </div>
        <div className="text-[11px] text-[#3C3489] mb-1 flex gap-1.5 items-start">
          <AlertCircle size={12} className="shrink-0 mt-[1px]" />
          CVE severity: Critical (CVSS 9.1) — auth bypass
        </div>
        <div className="text-[11px] text-[#3C3489] mb-1 flex gap-1.5 items-start">
          <Clock size={12} className="shrink-0 mt-[1px]" />
          Flagged at 2:00 PM · response window: 4 hrs
        </div>
        <div className="text-[11px] text-[#3C3489] flex gap-1.5 items-start">
          <FileText size={12} className="shrink-0 mt-[1px]" />
          Incident brief attached · 3 open questions
        </div>
      </div>
    </div>
  );
}
