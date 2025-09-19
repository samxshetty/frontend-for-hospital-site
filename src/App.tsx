import { Toaster } from "./components/ui/toaster";
import { Toaster as Sonner } from "./components/ui/sonner";
import { TooltipProvider } from "./components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import PatientPortal from "./pages/PatientPortal";
import DoctorDashboard from "./pages/DoctorDashboard";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<PatientPortal />} />
          <Route path="/doctors" element={<PatientPortal />} />
          <Route path="/appointments" element={<PatientPortal />} />
          <Route path="/about" element={<PatientPortal />} />
          <Route path="/contact" element={<PatientPortal />} />
          <Route path="/doctor-dashboard" element={<DoctorDashboard />} />
          <Route path="/patients" element={<DoctorDashboard />} />
          <Route path="/schedule" element={<DoctorDashboard />} />
          <Route path="/emergency" element={<DoctorDashboard />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
