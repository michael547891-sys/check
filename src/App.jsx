import { Route, Routes } from "react-router-dom";
import { Page } from "./pages.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/:page" element={<Page />} />
    </Routes>
  );
}
