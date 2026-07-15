"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import type { ProjectData } from "@/lib/project-data";

type DialogKind = "create" | "rename" | "delete" | null;

interface DialogState {
  kind: DialogKind;
  project: ProjectData | null; // populated for rename / delete
}

// ── Hook ───────────────────────────────────────────────────────────────────

export function useProjectActions(initialProjects: ProjectData[]) {
  const router = useRouter();
  
  // We use initialProjects from server, so no local projects state needed unless we want optimistic UI.
  // The spec says "refresh on success", so we rely on router.refresh() to update initialProjects.
  const projects = initialProjects;

  const [dialog, setDialog] = useState<DialogState>({ kind: null, project: null });
  const [isLoading, setIsLoading] = useState(false);

  // Form state
  const [createName, setCreateName] = useState("");
  const [renameName, setRenameName] = useState("");

  // ── Open helpers ───────────────────────────────────────────────────────

  const openCreate = useCallback(() => {
    setCreateName("");
    setDialog({ kind: "create", project: null });
  }, []);

  const openRename = useCallback((project: ProjectData) => {
    setRenameName(project.name);
    setDialog({ kind: "rename", project });
  }, []);

  const openDelete = useCallback((project: ProjectData) => {
    setDialog({ kind: "delete", project });
  }, []);

  const closeDialog = useCallback(() => {
    setDialog({ kind: null, project: null });
  }, []);

  // ── Actions ────────────────────────────────────────────────────────────

  const createProject = useCallback(async () => {
    if (!createName.trim()) return;
    setIsLoading(true);

    try {
      const res = await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: createName.trim() }),
      });

      if (res.ok) {
        const data = await res.json();
        const newProject = data.project;
        closeDialog();
        // The spec says: navigate to the new workspace
        router.push(`/editor/${newProject.id}`);
      } else {
        console.error("Failed to create project");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [createName, closeDialog, router]);

  const renameProject = useCallback(async () => {
    if (!renameName.trim() || !dialog.project) return;
    setIsLoading(true);

    try {
      const res = await fetch(`/api/projects/${dialog.project.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: renameName.trim() }),
      });

      if (res.ok) {
        closeDialog();
        router.refresh();
      } else {
        console.error("Failed to rename project");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [renameName, dialog.project, closeDialog, router]);

  const deleteProject = useCallback(async () => {
    if (!dialog.project) return;
    setIsLoading(true);

    try {
      const res = await fetch(`/api/projects/${dialog.project.id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        closeDialog();
        
        // Wait, if we delete the active project, we should navigate away.
        // We can check if the current URL contains the project ID.
        if (window.location.pathname.includes(dialog.project.id)) {
          router.push("/editor");
        } else {
          router.refresh();
        }
      } else {
        console.error("Failed to delete project");
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [dialog.project, closeDialog, router]);

  return {
    // Data
    projects,
    ownedProjects: projects.filter((p) => p.owned),
    sharedProjects: projects.filter((p) => !p.owned),

    // Dialog state
    dialog,
    isLoading,

    // Form state
    createName,
    setCreateName,
    renameName,
    setRenameName,

    // Actions
    openCreate,
    openRename,
    openDelete,
    closeDialog,
    createProject,
    renameProject,
    deleteProject,
  };
}
