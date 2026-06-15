import { Link, useNavigate, useLocation } from "react-router-dom";
import { ArrowLeft, Edit, Trash2 } from "lucide-react";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const isHome = location.pathname === "/";
  const isAISuggestions = location.pathname === "/ai-suggestions";
  const isEventDetails = location.pathname.startsWith("/event/");

  return (
    <div className="flex items-center gap-3 px-4 py-2.5 border-b border-[var(--color-border-tertiary)] bg-white">
      {isHome && (
        <>
          <span className="text-[13px] font-medium text-gray-900">
            Zysec <span className="text-[#185FA5]">Calendar</span>
          </span>
          <span className="bg-[#e0f2fe] text-[#0369a1] text-[11px] px-2 py-0.5 rounded-full font-medium">
            AI on
          </span>
          <button className="text-[12px] text-gray-500 px-2.5 py-1 border border-gray-200 rounded-md hover:bg-gray-50">
            Month
          </button>
          <button className="text-[12px] text-gray-900 px-2.5 py-1 border border-gray-200 rounded-md bg-gray-100">
            Week
          </button>
          <button className="text-[12px] text-gray-500 px-2.5 py-1 border border-gray-200 rounded-md hover:bg-gray-50">
            Day
          </button>
          <div className="ml-auto flex items-center gap-2">
            <button className="text-[12px] text-gray-500 px-2.5 py-1 border border-gray-200 rounded-md hover:bg-gray-50">
              ← Jun 9
            </button>
            <span className="text-[12px] font-medium text-gray-900 mx-1">
              Jun 10–14, 2026
            </span>
            <button className="text-[12px] text-gray-500 px-2.5 py-1 border border-gray-200 rounded-md hover:bg-gray-50">
              Jun 16 →
            </button>
            <button
              onClick={() => navigate("/ai-suggestions")}
              className="text-[12px] text-white px-2.5 py-1 rounded-md bg-[#185FA5] hover:bg-[#0c447c] border border-transparent flex gap-1 items-center ml-2"
            >
              <span className="text-[11px]">✨</span> AI
            </button>
            <button className="text-[12px] text-white px-2.5 py-1 rounded-md bg-[#185FA5] hover:bg-[#0c447c] border border-transparent">
              + Schedule
            </button>
          </div>
        </>
      )}

      {isAISuggestions && (
        <>
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-1.5 text-[13px] text-gray-500 hover:text-gray-900"
          >
            <ArrowLeft size={16} />
            Back to calendar
          </button>
          <div className="ml-auto flex items-center gap-2">
            <button className="text-[12px] text-white px-2.5 py-1 rounded-md bg-[#185FA5] hover:bg-[#0c447c] border border-transparent">
              Confirm all
            </button>
          </div>
        </>
      )}

      {isEventDetails && (
        <>
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-1.5 text-[13px] text-gray-500 hover:text-gray-900"
          >
            <ArrowLeft size={16} />
            Wed, Jun 12
          </button>
          <div className="ml-auto flex items-center gap-2">
            <button className="flex items-center gap-1.5 text-[12px] text-gray-500 px-2.5 py-1 border border-gray-200 rounded-md hover:bg-gray-50">
              <Edit size={14} /> Edit
            </button>
            <button className="flex items-center gap-1.5 text-[12px] text-red-500 px-2.5 py-1 border border-red-200 rounded-md hover:bg-red-50">
              <Trash2 size={14} /> Cancel
            </button>
          </div>
        </>
      )}
    </div>
  );
}
