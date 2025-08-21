import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import Dashboard from "./pages/Dashboard";
import VisitorsTab from "./pages/VisitorsTab";
import Analytics from "./pages/Analytics"; 
import AddNewUser from "./pages/AddNewUser"; 
import Settings from "./pages/Settings"

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/dashboard" element={<Dashboard />}>
          <Route path="visitors" element={<VisitorsTab />} />
          <Route path="/dashboard/visitors/add-new" element={<AddNewUser />} />
          <Route path="/dashboard/visitors/edit/:id" element={<AddNewUser />} />
          <Route path="Analytics" element={< Analytics />} />
          <Route path="settings" element={<Settings/>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}