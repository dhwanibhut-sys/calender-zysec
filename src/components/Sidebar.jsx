export default function Sidebar() {
  return (
    <div className="w-[200px] border-r border-[var(--color-border-tertiary)] p-3 shrink-0 bg-white overflow-y-auto">
      <div className="text-[11px]">
        <div className="flex justify-between items-center mb-2 text-[12px] font-medium text-gray-900">
          <span>June 2026</span> <span className="cursor-pointer">›</span>
        </div>
        <div className="grid grid-cols-7 gap-0.5 text-center mb-1">
          {["S", "M", "T", "W", "T", "F", "S"].map((day) => (
            <span key={day} className="text-[10px] text-gray-500 py-0.5">
              {day}
            </span>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-0.5 text-center">
          <span className="text-[10px] text-gray-400 py-[3px] px-0.5">31</span>
          {[1, 2, 3, 4, 5, 6].map((d) => (
            <span key={d} className="text-[10px] text-gray-900 py-[3px] px-0.5 rounded cursor-pointer hover:bg-gray-100">
              {d}
            </span>
          ))}
          {[7, 8, 9, 10, 11, 12, 13].map((d) => (
            <span key={d} className="text-[10px] text-gray-900 py-[3px] px-0.5 rounded cursor-pointer hover:bg-gray-100">
              {d}
            </span>
          ))}
          <span className="text-[10px] text-gray-900 py-[3px] px-0.5 rounded cursor-pointer hover:bg-gray-100">
            14
          </span>
          <div className="text-[10px] bg-[#185FA5] text-white rounded-full w-5 h-5 flex items-center justify-center mx-auto cursor-pointer">
            15
          </div>
          {[16, 17, 18, 19, 20].map((d) => (
            <span key={d} className="text-[10px] text-gray-900 py-[3px] px-0.5 rounded cursor-pointer hover:bg-gray-100">
              {d}
            </span>
          ))}
          {[21, 22, 23, 24, 25, 26, 27].map((d) => (
            <span key={d} className="text-[10px] text-gray-900 py-[3px] px-0.5 rounded cursor-pointer hover:bg-gray-100">
              {d}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-4">
        <div className="text-[10px] font-medium text-gray-500 mb-1.5 uppercase tracking-wider">
          Event types
        </div>
        {[
          { color: "#185FA5", label: "Internal" },
          { color: "#0F6E56", label: "External" },
          { color: "#534AB7", label: "AI-scheduled" },
          { color: "#E24B4A", label: "Incidents" },
          { color: "#BA7517", label: "Follow-ups" },
        ].map((filter) => (
          <div key={filter.label} className="flex items-center gap-1.5 text-[11px] text-gray-900 mb-1 cursor-pointer hover:bg-gray-50 p-1 rounded -ml-1">
            <div className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: filter.color }}></div>
            {filter.label}
          </div>
        ))}
      </div>
    </div>
  );
}
