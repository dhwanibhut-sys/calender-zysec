import { CheckCircle2, XCircle, HelpCircle } from "lucide-react";

export default function AttendeeList() {
  const attendees = [
    { initials: "SA", name: "Satish Annam", role: "Product lead · Organizer", bg: "bg-[#E6F1FB]", color: "text-[#185FA5]", status: "accepted" },
    { initials: "IK", name: "Ishaan Karki", role: "Product", bg: "bg-[#E1F5EE]", color: "text-[#085041]", status: "declined" },
    { initials: "DB", name: "Dhwani Bhut", role: "Intern", bg: "bg-[#EEEDFE]", color: "text-[#534AB7]", status: "pending" },
  ];

  const getStatusConfig = (status) => {
    switch (status) {
      case "accepted":
        return { icon: <CheckCircle2 size={14} />, text: "Accepted", color: "text-emerald-600 bg-emerald-50 border border-emerald-100" };
      case "declined":
        return { icon: <XCircle size={14} />, text: "Declined", color: "text-red-600 bg-red-50 border border-red-100" };
      case "pending":
      default:
        return { icon: <HelpCircle size={14} />, text: "Pending", color: "text-amber-600 bg-amber-50 border border-amber-100" };
    }
  };

  return (
    <div className="mb-6">
      <div className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider mb-3">
        Attendees
      </div>
      <div className="flex flex-col gap-2.5">
        {attendees.map((att, i) => {
          const statusConfig = getStatusConfig(att.status);
          return (
            <div key={i} className="flex items-center justify-between group p-2 -mx-2 rounded-lg hover:bg-gray-50 transition-colors duration-200">
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-semibold shrink-0 shadow-sm ${att.bg} ${att.color}`}>
                  {att.initials}
                </div>
                <div>
                  <div className="text-[13px] font-medium text-gray-900 leading-tight mb-0.5">{att.name}</div>
                  <div className="text-[11.5px] text-gray-500 leading-tight">{att.role}</div>
                </div>
              </div>
              <div className={`flex items-center gap-1.5 px-2 py-1 rounded-full text-[11px] font-medium transition-all duration-300 ${statusConfig.color}`}>
                {statusConfig.icon}
                <span>{statusConfig.text}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
