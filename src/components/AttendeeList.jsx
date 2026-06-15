export default function AttendeeList() {
  const attendees = [
    { initials: "SA", name: "Satish Annan", role: "Product lead · Organizer", bg: "bg-[#E6F1FB]", color: "text-[#185FA5]" },
    { initials: "IK", name: "Ishaan Karki", role: "Product", bg: "bg-[#E1F5EE]", color: "text-[#085041]" },
    { initials: "DB", name: "Dhwani Bhut", role: "Intern", bg: "bg-[#EEEDFE]", color: "text-[#534AB7]" },
  ];

  return (
    <div className="mb-4">
      <div className="text-[11px] font-medium text-gray-500 uppercase tracking-wider mb-2">
        Attendees
      </div>
      {attendees.map((att, i) => (
        <div key={i} className="flex items-center gap-2 mb-1.5">
          <div className={`w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-medium shrink-0 ${att.bg} ${att.color}`}>
            {att.initials}
          </div>
          <div>
            <div className="text-[12px] text-gray-900 leading-tight">{att.name}</div>
            <div className="text-[11px] text-gray-500 leading-tight">{att.role}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
