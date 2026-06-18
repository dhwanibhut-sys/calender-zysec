import { useParams } from "react-router-dom";
import { Clock, MapPin, Lock, Sparkles, CalendarPlus, Video, FileText, ListChecks } from "lucide-react";
import Navbar from "../components/Navbar";
import AttendeeList from "../components/AttendeeList";
import AIContextBox from "../components/AIContextBox";
import InviteResponse from "../components/InviteResponse";

export default function EventDetailsPage() {
  const { id } = useParams(); // Using ID from route if needed for data fetching

  return (
    <div className="h-screen flex flex-col bg-[var(--color-bg-secondary)] overflow-hidden">
      <div className="m-4 mb-0 flex-1 flex flex-col border border-[var(--color-border-tertiary)] rounded-t-lg overflow-hidden bg-white shadow-sm">
        <Navbar />
        <div className="p-5 flex-1 overflow-y-auto max-w-4xl">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#E24B4A] shrink-0"></span>
            <div className="text-[11px] font-medium text-[#185FA5] uppercase tracking-wider">
              Incident review · AI-scheduled · Confidential
            </div>
          </div>
          <div className="text-[20px] font-medium text-gray-900 mb-1">
            Security incident review — CVE-2026-0431
          </div>
          <div className="flex flex-wrap gap-4 mb-4">
            <div className="flex items-center gap-1 text-[12px] text-gray-500">
              <Clock size={14} /> Wed Jun 12 · 9:00 – 9:45 AM
            </div>
            <div className="flex items-center gap-1 text-[12px] text-gray-500">
              <MapPin size={14} /> Secure conf. room B + video
            </div>
            <div className="flex items-center gap-1 text-[12px] text-gray-500">
              <Lock size={14} /> Team-scoped visibility
            </div>
          </div>

          <div className="flex gap-4 flex-col md:flex-row">
            <div className="flex-1">
              <InviteResponse />
              <AttendeeList />
              <div className="mb-4">
                <div className="text-[11px] font-medium text-gray-500 uppercase tracking-wider mb-2">
                  Scheduled by
                </div>
                <div className="text-[12px] text-gray-500 flex items-center gap-1.5">
                  <Sparkles size={14} className="text-[#534AB7]" />
                  AI · triggered by C3 incident #2026-0431 · authorized by Satish Annam · Jun 12, 2:03 PM
                </div>
              </div>
            </div>
            <div className="flex-1">
              <AIContextBox />
            </div>
          </div>

          <div className="bg-[#fefce8] border border-[#fef08a] rounded-lg p-2.5 mt-3 flex items-center gap-2">
            <CalendarPlus size={18} className="text-[#a16207]" />
            <div className="text-[11px] text-[#a16207] flex-1">
              AI suggests scheduling a follow-up review before end of day to resolve 3 open action items. Suggested: Today · 3:00 PM.
            </div>
            <button className="text-[11px] px-2.5 py-1 rounded-md bg-[#a16207] text-white border-none cursor-pointer hover:bg-[#854d0e]">
              Schedule follow-up
            </button>
          </div>

          <div className="flex gap-2 mt-4">
            <button className="flex items-center gap-1.5 text-[12px] px-3.5 py-1.5 rounded-lg border border-transparent bg-[#185FA5] text-white hover:bg-[#0c447c] cursor-pointer">
              <Video size={16} /> Join call
            </button>
            <button className="flex items-center gap-1.5 text-[12px] px-3.5 py-1.5 rounded-lg border border-gray-300 bg-transparent text-gray-900 hover:bg-gray-50 cursor-pointer">
              <FileText size={16} /> View incident brief
            </button>
            <button className="flex items-center gap-1.5 text-[12px] px-3.5 py-1.5 rounded-lg border border-gray-300 bg-transparent text-gray-900 hover:bg-gray-50 cursor-pointer">
              <ListChecks size={16} /> Open in Task Manager
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
