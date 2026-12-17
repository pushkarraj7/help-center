import { Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import BusinessPulse from "./pages/features/BusinessPulse";
import ProjectsTasks from "./pages/features/ProjectsTasks";
import Inbox from "./pages/features/Inbox";
import WhatsApp from "./pages/features/WhatsApp";
import Files from "./pages/features/Files";
import CommandCenter from "./pages/features/CommandCenter";
import Workspaces from "./pages/features/Workspaces";
import Campaigns from "./pages/features/Campaigns";
import Automations from "./pages/features/Automations";
import ControlCenter from "./pages/features/ControlCenter";
export default function App() {
  return (
    <Routes>
        <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />

        <Route path="/business-pulse" element={<BusinessPulse />} />
        <Route path="/projects-and-tasks" element={<ProjectsTasks />} />
        <Route path="/inbox" element={<Inbox />} />
        <Route path="/whatsapp" element={<WhatsApp />} />
        <Route path="/files" element={<Files />} />
        <Route path="/command-center" element={<CommandCenter />} />
        <Route path="/workspaces" element={<Workspaces />} />
        <Route path="/campaigns" element={<Campaigns />} />
        <Route path="/automations" element={<Automations />} />
        <Route path="/control-center" element={<ControlCenter />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}