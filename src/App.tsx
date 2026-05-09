import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import AdminDashboard from "./pages/AdminDashBoard";
// import Auth from "./pages/Auth";
import Blogs from "./pages/Blogs";
import Courses from "./pages/Courses";
import Departments from "./pages/Departments";
import Index from "./pages/Index";
import Login from "./pages/Login";
import Register from "./pages/Registration";
import Teachers from "./pages/Teachers";
const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/teachers" element={<Teachers />} />
          <Route path="/departments" element={<Departments />} />
          <Route path="/blogs" element={<Blogs />} />
          {/* <Route path="/login" element={<Auth />} /> */}
          {/* <Route path="/register" element={<Auth />} /> */}
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="/AdminDashboard" element={<AdminDashboard />} />
          <Route path="/login" element={<Login />} />
          <Route path="/registration" element={<Register />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
