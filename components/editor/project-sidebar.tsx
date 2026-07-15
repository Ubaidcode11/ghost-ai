"use client";

import { X, Plus, MoreHorizontal, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import type { ProjectData as Project } from "@/lib/project-data";
import { useState } from "react";

interface ProjectSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  projects: Project[];
  onNewProject: () => void;
  onRenameProject: (project: Project) => void;
  onDeleteProject: (project: Project) => void;
  className?: string;
}

function ProjectItem({
  project,
  onRename,
  onDelete,
}: {
  project: Project;
  onRename: () => void;
  onDelete: () => void;
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div
      className={cn(
        "group relative flex items-center justify-between rounded-lg px-3 py-2.5",
        "hover:bg-[var(--color-elevated)] transition-colors cursor-pointer"
      )}
    >
      <span className="text-sm text-[var(--color-text-primary)] truncate pr-2">
        {project.name}
      </span>

      {/* Actions — only for owned projects */}
      {project.owned && (
        <div className="relative shrink-0">
          <button
            id={`project-menu-${project.id}`}
            onClick={(e) => {
              e.stopPropagation();
              setMenuOpen((prev) => !prev);
            }}
            className={cn(
              "h-6 w-6 flex items-center justify-center rounded-md",
              "text-[var(--color-text-faint)] hover:text-[var(--color-text-primary)]",
              "hover:bg-[var(--color-subtle)] transition-colors",
              "opacity-0 group-hover:opacity-100 focus:opacity-100",
              menuOpen && "opacity-100"
            )}
            aria-label={`Actions for ${project.name}`}
          >
            <MoreHorizontal className="h-3.5 w-3.5" />
          </button>

          {/* Dropdown menu */}
          {menuOpen && (
            <>
              {/* Click-away */}
              <div
                className="fixed inset-0 z-50"
                onClick={() => setMenuOpen(false)}
              />
              <div
                className={cn(
                  "absolute right-0 top-7 z-50 w-36",
                  "rounded-lg border border-[var(--color-border-default)]",
                  "bg-[var(--color-elevated)] shadow-lg py-1"
                )}
              >
                <button
                  className={cn(
                    "flex w-full items-center gap-2 px-3 py-2 text-xs",
                    "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]",
                    "hover:bg-[var(--color-subtle)] transition-colors"
                  )}
                  onClick={(e) => {
                    e.stopPropagation();
                    setMenuOpen(false);
                    onRename();
                  }}
                >
                  <Pencil className="h-3.5 w-3.5" />
                  Rename
                </button>
                <button
                  className={cn(
                    "flex w-full items-center gap-2 px-3 py-2 text-xs",
                    "text-[var(--color-state-error)] hover:bg-[var(--color-subtle)] transition-colors"
                  )}
                  onClick={(e) => {
                    e.stopPropagation();
                    setMenuOpen(false);
                    onDelete();
                  }}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Delete
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}

export function ProjectSidebar({
  isOpen,
  onClose,
  projects,
  onNewProject,
  onRenameProject,
  onDeleteProject,
  className,
}: ProjectSidebarProps) {
  const owned = projects.filter((p) => p.owned);
  const shared = projects.filter((p) => !p.owned);

  return (
    <>
      {/* Mobile backdrop scrim — semi-opaque on small screens */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:bg-transparent"
          aria-hidden="true"
          onClick={onClose}
        />
      )}

      {/* Sidebar panel */}
      <aside
        className={cn(
          "fixed top-12 left-0 z-50",
          "h-[calc(100vh-3rem)] w-72",
          "transition-transform duration-300 ease-in-out",
          isOpen ? "translate-x-0" : "-translate-x-full",
          "flex flex-col",
          "bg-[var(--color-surface)] border-r border-[var(--color-border-default)]",
          className
        )}
        aria-label="Project sidebar"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-[var(--color-border-default)]">
          <span className="text-sm font-semibold text-[var(--color-text-primary)] tracking-wide">
            Projects
          </span>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            aria-label="Close sidebar"
            className="h-7 w-7 text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-elevated)]"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>

        {/* Tabs */}
        <div className="flex-1 overflow-hidden flex flex-col px-2 pt-3">
          <Tabs defaultValue="my-projects" className="flex flex-col flex-1">
            <TabsList className="w-full bg-[var(--color-elevated)] border border-[var(--color-border-default)] mx-1">
              <TabsTrigger value="my-projects" className="flex-1 text-xs">
                My Projects
              </TabsTrigger>
              <TabsTrigger value="shared" className="flex-1 text-xs">
                Shared
              </TabsTrigger>
            </TabsList>

            {/* My Projects */}
            <TabsContent value="my-projects" className="flex-1 mt-2 overflow-hidden">
              {owned.length === 0 ? (
                <div className="flex flex-1 items-center justify-center h-full">
                  <p className="text-xs text-[var(--color-text-faint)] text-center px-4">
                    No projects yet.
                    <br />
                    Create your first project below.
                  </p>
                </div>
              ) : (
                <ScrollArea className="h-full">
                  <div className="space-y-0.5 pb-2">
                    {owned.map((p) => (
                      <ProjectItem
                        key={p.id}
                        project={p}
                        onRename={() => onRenameProject(p)}
                        onDelete={() => onDeleteProject(p)}
                      />
                    ))}
                  </div>
                </ScrollArea>
              )}
            </TabsContent>

            {/* Shared */}
            <TabsContent value="shared" className="flex-1 mt-2 overflow-hidden">
              {shared.length === 0 ? (
                <div className="flex flex-1 items-center justify-center h-full">
                  <p className="text-xs text-[var(--color-text-faint)] text-center px-4">
                    No shared projects.
                  </p>
                </div>
              ) : (
                <ScrollArea className="h-full">
                  <div className="space-y-0.5 pb-2">
                    {shared.map((p) => (
                      // Shared items — no actions menu
                      <div
                        key={p.id}
                        className="flex items-center rounded-lg px-3 py-2.5 hover:bg-[var(--color-elevated)] transition-colors cursor-pointer"
                      >
                        <span className="text-sm text-[var(--color-text-primary)] truncate">
                          {p.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              )}
            </TabsContent>
          </Tabs>
        </div>

        {/* Footer — New Project button */}
        <div className="px-3 py-3 border-t border-[var(--color-border-default)]">
          <Button
            onClick={onNewProject}
            className="w-full gap-2 bg-[var(--color-accent-primary)] text-black hover:opacity-90 text-sm font-medium"
          >
            <Plus className="h-4 w-4" />
            New Project
          </Button>
        </div>
      </aside>
    </>
  );
}
