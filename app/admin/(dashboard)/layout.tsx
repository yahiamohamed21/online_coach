"use client";

import { useState } from "react";
import { Sidebar } from "@/components/admin/layout/Sidebar";
import { Topbar } from "@/components/admin/layout/Topbar";
import { AuthGuard } from "@/components/admin/layout/AuthGuard";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <AuthGuard>
      <div className="flex h-screen overflow-hidden bg-surface">

        <Sidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        <div className="flex-1 flex flex-col min-w-0">

          <Topbar
            onToggleSidebar={() =>
              setSidebarOpen(!sidebarOpen)
            }
          />

          <main className="flex-1 overflow-y-auto p-4 md:p-8 bg-surface-container-low">

            <div className="max-w-7xl mx-auto w-full">
              {children}
            </div>

          </main>

        </div>

      </div>
    </AuthGuard>
  );
}