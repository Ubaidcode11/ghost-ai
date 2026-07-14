"use client";

import { useState, useCallback } from "react";

// ── Types ──────────────────────────────────────────────────────────────────

export interface Project {
  id: string;
  name: string;
  slug: string;
  owned: boolean; // false = shared/collaborator
}

type DialogKind = "create" | "rename" | "delete" | null;

interface DialogState {
  kind: DialogKind;
  project: Project | null; // populated for rename / delete
}

// ── Mock data ──────────────────────────────────────────────────────────────

const INITIAL_PROJECTS: Project[] = [
  { id: "1", name: "Ghost Blog Redesign", slug: "ghost-blog-redesign", owned: true },
  { id: "2", name: "API Architecture", slug: "api-architecture", owned: true },
  { id: "3", name: "Team Shared Canvas", slug: "team-shared-canvas", owned: false },
];

// ── Slug helper ────────────────────────────────────────────────────────────

export function toSlug(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

// ── Hook ───────────────────────────────────────────────────────────────────

export function useProjectDialogs() {
  const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS);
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

  const openRename = useCallback((project: Project) => {
    setRenameName(project.name);
    setDialog({ kind: "rename", project });
  }, []);

  const openDelete = useCallback((project: Project) => {
    setDialog({ kind: "delete", project });
  }, []);

  const closeDialog = useCallback(() => {
    setDialog({ kind: null, project: null });
  }, []);

  // ── Actions ────────────────────────────────────────────────────────────

  const createProject = useCallback(() => {
    if (!createName.trim()) return;
    setIsLoading(true);

    // Simulate async
    setTimeout(() => {
      const newProject: Project = {
        id: Date.now().toString(),
        name: createName.trim(),
        slug: toSlug(createName),
        owned: true,
      };
      setProjects((prev) => [newProject, ...prev]);
      setIsLoading(false);
      closeDialog();
    }, 300);
  }, [createName, closeDialog]);

  const renameProject = useCallback(() => {
    if (!renameName.trim() || !dialog.project) return;
    setIsLoading(true);

    setTimeout(() => {
      setProjects((prev) =>
        prev.map((p) =>
          p.id === dialog.project!.id
            ? { ...p, name: renameName.trim(), slug: toSlug(renameName) }
            : p
        )
      );
      setIsLoading(false);
      closeDialog();
    }, 300);
  }, [renameName, dialog.project, closeDialog]);

  const deleteProject = useCallback(() => {
    if (!dialog.project) return;
    setIsLoading(true);

    setTimeout(() => {
      setProjects((prev) => prev.filter((p) => p.id !== dialog.project!.id));
      setIsLoading(false);
      closeDialog();
    }, 300);
  }, [dialog.project, closeDialog]);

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
