import { Sparkles, Activity, Building2, Users } from "lucide-react";
import Navbar from "../components/Navbar";
import SuggestionCard from "../components/SuggestionCard";

export default function AISuggestionsPage() {
  return (
    <div className="h-screen flex flex-col bg-[var(--color-bg-secondary)] overflow-hidden">
      <div className="m-4 mb-0 flex-1 flex flex-col border border-[var(--color-border-tertiary)] rounded-t-lg overflow-hidden bg-white shadow-sm">
        <Navbar />
        <div className="p-4 flex-1 overflow-y-auto">
          <div className="flex items-center gap-2 mb-3.5">
            <div className="w-7 h-7 bg-[#EEEDFE] rounded-md flex items-center justify-center shrink-0">
              <Sparkles size={14} className="text-[#534AB7]" />
            </div>
            <div>
              <div className="text-[14px] font-medium text-gray-900">
                AI scheduling suggestions
              </div>
              <div className="text-[12px] text-gray-500">
                3 items need your attention · based on active work in C3
              </div>
            </div>
          </div>

          <div className="max-w-2xl">
            <SuggestionCard
              icon={<Activity size={16} />}
              iconBg="#FCEBEB"
              iconColor="#A32D2D"
              title="Incident follow-up review — CVE-2026-0431"
              desc="3 open questions from today's incident call have no scheduled resolution. AI recommends a 30-min follow-up before end of day."
              slots={["Today · 3:00 PM", "Today · 4:30 PM", "Fri · 9:00 AM"]}
              selectedSlot={0}
              actionText="Schedule · Today 3:00 PM"
              actionSecondaryText="Pick different slot"
              isDismissible={true}
            />

            <SuggestionCard
              icon={<Building2 size={16} />}
              iconBg="#E1F5EE"
              iconColor="#085041"
              title="Acme verification call — resolution check"
              desc="Resolution promised in Tuesday's escalation call. Verification window closes Friday. 3 client-available slots found."
              slots={["Fri · 11:00 AM", "Fri · 2:00 PM", "Mon · 10:00 AM"]}
              selectedSlot={1}
              actionText="Send invite · Fri 2:00 PM"
              actionSecondaryText="Edit brief"
            />

            <SuggestionCard
              icon={<Users size={16} />}
              iconBg="#EEEDFE"
              iconColor="#534AB7"
              title="Interview loop — Candidate: Priya S. · Round 2"
              desc="Technical screen complete. AI has found availability across 3 interviewers for culture + final round within 5 business days."
              slots={["Mon · Culture · 10 AM", "Tue · Final · 2 PM"]}
              selectedSlot={-1}
              actionText="Schedule both rounds"
              actionSecondaryText="Review interviewers"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
