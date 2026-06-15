import { useNavigate } from "react-router-dom";

export default function CalendarGrid() {
  const navigate = useNavigate();

  return (
    <div className="flex-1 overflow-hidden flex flex-col bg-white">
      <div className="grid grid-cols-[44px_1fr_1fr_1fr_1fr_1fr] border-b border-[var(--color-border-tertiary)]">
        <div className="w-[44px]"></div>
        {[
          { name: "MON", num: "10" },
          { name: "TUE", num: "11" },
          { name: "WED", num: "12" },
          { name: "THU", num: "13" },
          { name: "FRI", num: "14", today: true },
        ].map((d) => (
          <div key={d.name} className="py-1.5 px-2 text-center">
            <div className="text-[10px] text-gray-500 uppercase">{d.name}</div>
            <div
              className={`text-[18px] font-medium mx-auto flex items-center justify-center ${
                d.today
                  ? "bg-[#185FA5] text-white rounded-full w-8 h-8 text-[15px]"
                  : "text-gray-900"
              }`}
            >
              {d.num}
            </div>
          </div>
        ))}
      </div>

      <div className="flex-1 grid grid-cols-[44px_1fr_1fr_1fr_1fr_1fr] overflow-y-auto min-h-0 relative">
        <div className="flex flex-col border-r border-[var(--color-border-tertiary)] bg-white z-10">
          {["9 AM", "10 AM", "11 AM", "12 PM", "1 PM", "2 PM", "3 PM"].map((t) => (
            <div key={t} className="text-[9px] text-gray-500 h-12 p-1 text-right shrink-0">
              {t}
            </div>
          ))}
        </div>

        {/* Monday */}
        <div className="relative border-r border-[var(--color-border-tertiary)] bg-white">
          {[48, 96, 144, 192, 240, 288].map((t) => (
            <div key={t} className="absolute left-0 right-0 h-[0.5px] bg-[var(--color-border-tertiary)]" style={{ top: t }}></div>
          ))}
          <div className="absolute left-[3px] right-[3px] rounded bg-[#B5D4F4] text-[#0C447C] px-1.5 py-1 cursor-pointer overflow-hidden hover:opacity-90" style={{ top: 6, height: 36 }}>
            <div className="text-[10px] font-medium leading-[1.3]">Team standup</div>
            <div className="text-[9px] opacity-80">· 9:00</div>
          </div>
          <div className="absolute left-[3px] right-[3px] rounded bg-[#CECBF6] text-[#26215C] px-1.5 py-1 cursor-pointer overflow-hidden hover:opacity-90" style={{ top: 104, height: 44 }}>
            <div className="text-[10px] font-medium leading-[1.3]">Candidate: Priya S.</div>
            <div className="text-[8px] bg-white/30 px-1 py-[1px] rounded-[3px] inline-block mt-0.5">AI-scheduled</div>
          </div>
        </div>

        {/* Tuesday */}
        <div className="relative border-r border-[var(--color-border-tertiary)] bg-white">
          {[48, 96, 144, 192, 240, 288].map((t) => (
            <div key={t} className="absolute left-0 right-0 h-[0.5px] bg-[var(--color-border-tertiary)]" style={{ top: t }}></div>
          ))}
          <div className="absolute left-[3px] right-[3px] rounded bg-[#9FE1CB] text-[#085041] px-1.5 py-1 cursor-pointer overflow-hidden hover:opacity-90" style={{ top: 52, height: 52 }}>
            <div className="text-[10px] font-medium leading-[1.3]">Client escalation call — Acme</div>
            <div className="text-[8px] bg-white/30 px-1 py-[1px] rounded-[3px] inline-block mt-0.5">AI-scheduled</div>
          </div>
          <div className="absolute left-[3px] right-[3px] rounded bg-[#FAC775] text-[#412402] px-1.5 py-1 cursor-pointer overflow-hidden hover:opacity-90" style={{ top: 200, height: 38 }}>
            <div className="text-[10px] font-medium leading-[1.3]">Acme follow-up ↻</div>
            <div className="text-[9px] opacity-80">· 2:00 PM</div>
          </div>
        </div>

        {/* Wednesday */}
        <div className="relative border-r border-[var(--color-border-tertiary)] bg-white">
          {[48, 96, 144, 192, 240, 288].map((t) => (
            <div key={t} className="absolute left-0 right-0 h-[0.5px] bg-[var(--color-border-tertiary)]" style={{ top: t }}></div>
          ))}
          <div 
            className="absolute left-[3px] right-[3px] rounded bg-[#F7C1C1] text-[#501313] px-1.5 py-1 cursor-pointer overflow-hidden hover:opacity-90 shadow-sm" 
            style={{ top: 0, height: 52 }}
            onClick={() => navigate("/event/1")}
          >
            <div className="text-[10px] font-medium leading-[1.3]">⚡ Incident review — CVE-2026...</div>
            <div className="text-[8px] bg-white/40 px-1 py-[1px] rounded-[3px] inline-block mt-0.5">AI-scheduled</div>
          </div>
          <div className="absolute left-[3px] right-[3px] rounded bg-[#B5D4F4] text-[#0C447C] px-1.5 py-1 cursor-pointer overflow-hidden hover:opacity-90" style={{ top: 144, height: 36 }}>
            <div className="text-[10px] font-medium leading-[1.3]">Q3 planning prep</div>
          </div>
        </div>

        {/* Thursday */}
        <div className="relative border-r border-[var(--color-border-tertiary)] bg-white">
          {[48, 96, 144, 192, 240, 288].map((t) => (
            <div key={t} className="absolute left-0 right-0 h-[0.5px] bg-[var(--color-border-tertiary)]" style={{ top: t }}></div>
          ))}
          <div className="absolute left-[3px] right-[3px] rounded bg-[#CECBF6] text-[#26215C] px-1.5 py-1 cursor-pointer overflow-hidden hover:opacity-90" style={{ top: 8, height: 42 }}>
            <div className="text-[10px] font-medium leading-[1.3]">Candidate: Rohan M. · Tech screen</div>
          </div>
          <div className="absolute left-[3px] right-[3px] rounded bg-[#F5C4B3] text-[#4A1B0C] px-1.5 py-1 cursor-pointer overflow-hidden hover:opacity-90" style={{ top: 98, height: 52 }}>
            <div className="text-[10px] font-medium leading-[1.3]">Vendor review — CloudSec</div>
            <div className="text-[8px] bg-white/30 px-1 py-[1px] rounded-[3px] inline-block mt-0.5">AI-scheduled</div>
          </div>
        </div>

        {/* Friday (Today) */}
        <div className="relative bg-[rgba(24,95,165,0.03)] border-r border-[var(--color-border-tertiary)]">
          {[48, 96, 144, 192, 240, 288].map((t) => (
            <div key={t} className="absolute left-0 right-0 h-[0.5px] bg-[var(--color-border-tertiary)]" style={{ top: t }}></div>
          ))}
          <div className="absolute left-0 right-0 h-[1.5px] bg-[#E24B4A] z-10" style={{ top: 86 }}>
            <div className="w-2 h-2 bg-[#E24B4A] rounded-full absolute -left-1 -top-[3.5px]"></div>
          </div>
          <div className="absolute left-[3px] right-[3px] rounded bg-[#B5D4F4] text-[#0C447C] px-1.5 py-1 cursor-pointer overflow-hidden hover:opacity-90" style={{ top: 6, height: 36 }}>
            <div className="text-[10px] font-medium leading-[1.3]">Team standup</div>
            <div className="text-[9px] opacity-80">· 9:00</div>
          </div>
          <div className="absolute left-[3px] right-[3px] rounded bg-[#FAC775] text-[#412402] px-1.5 py-1 cursor-pointer overflow-hidden hover:opacity-90" style={{ top: 192, height: 46 }}>
            <div className="text-[10px] font-medium leading-[1.3]">Incident follow-up ↻ · 1 PM</div>
            <div className="text-[8px] bg-white/30 px-1 py-[1px] rounded-[3px] inline-block mt-0.5">AI-scheduled</div>
          </div>
        </div>
      </div>
    </div>
  );
}
