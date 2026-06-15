export default function SuggestionCard({ icon, iconColor, iconBg, title, desc, slots, selectedSlot, actionText, actionSecondaryText, isDismissible = false }) {
  return (
    <div className="bg-[var(--color-bg-secondary)] rounded-lg p-3 mb-2.5 border border-[var(--color-border-tertiary)]">
      <div className="flex items-start gap-2.5">
        <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ backgroundColor: iconBg, color: iconColor }}>
          {icon}
        </div>
        <div className="flex-1">
          <div className="text-[13px] font-medium text-gray-900 mb-1">{title}</div>
          <div className="text-[11px] text-gray-500 leading-relaxed mb-2">
            {desc}
          </div>
          {slots && slots.length > 0 && (
            <div className="flex gap-1.5 flex-wrap">
              {slots.map((slot, i) => (
                <div
                  key={i}
                  className={`text-[10px] px-2 py-1 rounded-[5px] border cursor-pointer ${
                    i === selectedSlot
                      ? "bg-[#E6F1FB] border-[#185FA5] text-[#185FA5]"
                      : "border-gray-200 bg-white text-gray-900"
                  }`}
                >
                  {slot}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
      <div className="flex gap-1.5 mt-2.5 ml-[42px]">
        <button className="text-[11px] px-2.5 py-1 rounded-md cursor-pointer border border-transparent bg-[#185FA5] text-white hover:bg-[#0c447c]">
          {actionText}
        </button>
        {actionSecondaryText && (
          <button className="text-[11px] px-2.5 py-1 rounded-md cursor-pointer border border-gray-300 bg-transparent text-gray-900 hover:bg-gray-50">
            {actionSecondaryText}
          </button>
        )}
        {isDismissible && (
          <button className="text-[11px] px-2.5 py-1 rounded-md cursor-pointer border border-gray-300 bg-transparent text-gray-500 hover:bg-gray-50">
            Dismiss
          </button>
        )}
      </div>
    </div>
  );
}
