import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import CalendarGrid from "../components/CalendarGrid";

export default function CalendarPage() {
  return (
    <div className="h-screen flex flex-col bg-[var(--color-bg-secondary)] overflow-hidden">
      <div className="m-4 mb-0 flex-1 flex flex-col border border-[var(--color-border-tertiary)] rounded-t-lg overflow-hidden bg-white shadow-sm">
        <Navbar />
        <div className="flex flex-1 overflow-hidden">
          <Sidebar />
          <CalendarGrid />
        </div>
      </div>
    </div>
  );
}
