"use client";

import ProjectsPage from "./project";
import Dashboard from "./dashboard";
import { SidebarProvider, SidebarInset } from "../../components/ui/sidebar";

export default function Project() {
  return (
    <SidebarProvider style={{ "--sidebar-width": "19rem" }}>
      <SidebarInset className="flex flex-col min-h-screen">
        {/* Dashboard stays at the top */}
        <Dashboard />

        {/* Page content below */}
        <main className="flex-1 overflow-y-auto p-4">
          <h1>hi</h1>
          <ProjectsPage />
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
