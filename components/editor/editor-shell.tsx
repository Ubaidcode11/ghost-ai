"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { EditorNavbar } from "@/components/editor/editor-navbar";
import { ProjectSidebar } from "@/components/editor/project-sidebar";

interface EditorShellProps {
  children: React.ReactNode;
}

// Routes where the editor chrome (navbar + sidebar) should NOT be shown
const AUTH_ROUTES = ["/sign-in", "/sign-up"];

/**
 * EditorShell — client wrapper that owns sidebar open/close state.
 * Rendered inside the root layout so every page gets the navbar + sidebar,
 * except auth pages which render full-screen without chrome.
 */
export function EditorShell({ children }: EditorShellProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const pathname = usePathname();

  const isAuthPage = AUTH_ROUTES.some((route) => pathname.startsWith(route));

  if (isAuthPage) {
    return <>{children}</>;
  }

  return (
    <div className="relative flex flex-col min-h-screen">
      <EditorNavbar
        isSidebarOpen={isSidebarOpen}
        onToggleSidebar={() => setIsSidebarOpen((prev) => !prev)}
      />

      <ProjectSidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      {/* Page content sits below the fixed navbar */}
      <main className="flex flex-1 flex-col pt-12">{children}</main>
    </div>
  );
}
