import { BrowserRouter, Routes, Route } from "react-router-dom";
import CalendarPage from "./pages/CalendarPage";
import AISuggestionsPage from "./pages/AISuggestionsPage";
import EventDetailsPage from "./pages/EventDetailsPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<CalendarPage />} />
        <Route path="/ai-suggestions" element={<AISuggestionsPage />} />
        <Route path="/event/:id" element={<EventDetailsPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
