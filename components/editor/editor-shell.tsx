"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { EditorNavbar } from "@/components/editor/editor-navbar";
import { ProjectSidebar } from "@/components/editor/project-sidebar";
import { CreateProjectDialog } from "@/components/editor/dialogs/create-project-dialog";
import { RenameProjectDialog } from "@/components/editor/dialogs/rename-project-dialog";
import { DeleteProjectDialog } from "@/components/editor/dialogs/delete-project-dialog";
import { useProjectActions } from "@/hooks/use-project-actions";
import { ProjectDialogContext } from "@/context/project-dialog-context";
import type { ProjectData } from "@/lib/project-data";

interface EditorShellProps {
  children: React.ReactNode;
  initialProjects?: ProjectData[];
}

// Routes where the editor chrome (navbar + sidebar) should NOT be shown
const AUTH_ROUTES = ["/sign-in", "/sign-up"];

/**
 * EditorShell — client wrapper owning sidebar + all project dialog state.
 * Provides ProjectDialogContext so any child page can trigger dialogs.
 */
export function EditorShell({ children, initialProjects = [] }: EditorShellProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const pathname = usePathname();

  const {
    projects,
    dialog,
    isLoading,
    createName,
    setCreateName,
    renameName,
    setRenameName,
    openCreate,
    openRename,
    openDelete,
    closeDialog,
    createProject,
    renameProject,
    deleteProject,
  } = useProjectActions(initialProjects);

  const isAuthPage = AUTH_ROUTES.some((route) => pathname.startsWith(route));

  if (isAuthPage) {
    return <>{children}</>;
  }

  return (
    <ProjectDialogContext.Provider value={{ openCreate }}>
      <div className="relative flex flex-col min-h-screen">
        <EditorNavbar
          isSidebarOpen={isSidebarOpen}
          onToggleSidebar={() => setIsSidebarOpen((prev) => !prev)}
        />

        <ProjectSidebar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
          projects={projects}
          onNewProject={openCreate}
          onRenameProject={openRename}
          onDeleteProject={openDelete}
        />

        {/* ── Dialogs ────────────────────────────────────────────────────── */}
        <CreateProjectDialog
          open={dialog.kind === "create"}
          name={createName}
          isLoading={isLoading}
          onNameChange={setCreateName}
          onConfirm={createProject}
          onClose={closeDialog}
        />

        <RenameProjectDialog
          open={dialog.kind === "rename"}
          project={dialog.project}
          name={renameName}
          isLoading={isLoading}
          onNameChange={setRenameName}
          onConfirm={renameProject}
          onClose={closeDialog}
        />

        <DeleteProjectDialog
          open={dialog.kind === "delete"}
          project={dialog.project}
          isLoading={isLoading}
          onConfirm={deleteProject}
          onClose={closeDialog}
        />

        {/* Page content sits below the fixed navbar */}
        <main className="flex flex-1 flex-col pt-12">{children}</main>
      </div>
    </ProjectDialogContext.Provider>
  );
}
