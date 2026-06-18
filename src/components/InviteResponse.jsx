import { CheckCircle2, XCircle, CalendarClock, Sparkles } from "lucide-react";
import { useState } from "react";

export default function InviteResponse() {
  const [response, setResponse] = useState("pending");

  return (
    <div className="mb-6 bg-gradient-to-br from-white to-gray-50/50 border border-gray-200 rounded-xl p-4 shadow-sm relative overflow-hidden">
      <div className="absolute top-0 left-0 w-1 h-full bg-blue-500 rounded-l-xl"></div>
      
      <div className="flex items-center justify-between mb-3">
        <div>
          <div className="text-[14px] font-semibold text-gray-900 mb-0.5">
            RSVP requested
          </div>
          <div className="text-[12px] text-gray-500">
            Your response updates the calendar for all attendees.
          </div>
        </div>
      </div>
      
      <div className="flex flex-col sm:flex-row gap-2.5">
        <button 
          onClick={() => setResponse("accepted")}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg border text-[13px] font-medium transition-all duration-300 ${
            response === "accepted" 
              ? "bg-emerald-50 border-emerald-200 text-emerald-800 shadow-[inset_0_0_0_1px_rgba(16,185,129,0.2)] ring-2 ring-emerald-100 ring-offset-1" 
              : "bg-white border-gray-200 text-gray-700 hover:bg-gray-50 hover:border-emerald-200 hover:text-emerald-700"
          }`}
        >
          <CheckCircle2 size={16} className={`transition-colors duration-300 ${response === "accepted" ? "text-emerald-600" : "text-gray-400 group-hover:text-emerald-500"}`} />
          Accept
        </button>
        <button 
          onClick={() => setResponse("declined")}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg border text-[13px] font-medium transition-all duration-300 ${
            response === "declined" 
              ? "bg-red-50 border-red-200 text-red-800 shadow-[inset_0_0_0_1px_rgba(239,68,68,0.2)] ring-2 ring-red-100 ring-offset-1" 
              : "bg-white border-gray-200 text-gray-700 hover:bg-gray-50 hover:border-red-200 hover:text-red-700"
          }`}
        >
          <XCircle size={16} className={`transition-colors duration-300 ${response === "declined" ? "text-red-600" : "text-gray-400 group-hover:text-red-500"}`} />
          Decline
        </button>
        <button 
          onClick={() => setResponse("propose")}
          className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg border text-[13px] font-medium transition-all duration-300 ${
            response === "propose" 
              ? "bg-indigo-50 border-indigo-200 text-indigo-800 shadow-[inset_0_0_0_1px_rgba(99,102,241,0.2)] ring-2 ring-indigo-100 ring-offset-1" 
              : "bg-white border-gray-200 text-gray-700 hover:bg-gray-50 hover:border-indigo-200 hover:text-indigo-700"
          }`}
        >
          <CalendarClock size={16} className={`transition-colors duration-300 ${response === "propose" ? "text-indigo-600" : "text-gray-400 group-hover:text-indigo-500"}`} />
          Propose Time
        </button>
      </div>

      <div className={`grid transition-all duration-300 ease-in-out ${response !== "pending" && response !== "accepted" ? "grid-rows-[1fr] mt-3" : "grid-rows-[0fr]"}`}>
        <div className="overflow-hidden">
          {response === "propose" && (
            <div className="p-3 bg-white border border-indigo-100 rounded-lg shadow-sm">
              <div className="flex items-start gap-2 mb-2">
                <Sparkles size={14} className="shrink-0 mt-0.5 text-indigo-500" />
                <div className="text-[12px] text-gray-600 leading-relaxed">
                  <span className="font-medium text-gray-900">AI scheduling</span> has found 2 overlapping slots across all attendees' calendars.
                </div>
              </div>
              <div className="flex gap-2">
                <button className="flex-1 py-1.5 border border-indigo-200 rounded bg-indigo-50 text-indigo-700 text-[11px] font-medium hover:bg-indigo-100 transition-colors">
                  Today · 2:00 PM
                </button>
                <button className="flex-1 py-1.5 border border-gray-200 rounded bg-white text-gray-700 text-[11px] font-medium hover:bg-gray-50 transition-colors">
                  Tomorrow · 10:30 AM
                </button>
              </div>
            </div>
          )}
          
          {response === "declined" && (
            <div className="p-3 bg-white border border-red-100 rounded-lg shadow-sm relative">
              <input 
                type="text" 
                placeholder="Optional reason (e.g. conflict, OOO)..." 
                className="w-full text-[12px] border border-gray-200 rounded-md px-3 py-2 outline-none focus:border-red-300 focus:ring-2 focus:ring-red-100 transition-all bg-gray-50 focus:bg-white" 
              />
              <div className="mt-2 flex items-start gap-1.5 text-[11px] text-gray-500">
                <Sparkles size={12} className="shrink-0 mt-0.5 text-amber-500" />
                <span>AI can suggest a replacement attendee to the organizer based on the meeting topic.</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
