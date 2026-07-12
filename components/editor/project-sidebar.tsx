"use client";

import { X, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

interface ProjectSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  className?: string;
}

export function ProjectSidebar({ isOpen, onClose, className }: ProjectSidebarProps) {
  return (
    <>
      {/* Backdrop — transparent click-away area when sidebar is open */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40"
          aria-hidden="true"
          onClick={onClose}
        />
      )}

      {/* Sidebar panel */}
      <aside
        className={cn(
          // Positioning — floats above the canvas, does NOT push content
          "fixed top-12 left-0 z-50",
          "h-[calc(100vh-3rem)] w-72",
          // Slide animation
          "transition-transform duration-300 ease-in-out",
          isOpen ? "translate-x-0" : "-translate-x-full",
          // Visual treatment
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
        <div className="flex-1 overflow-hidden flex flex-col px-3 pt-3">
          <Tabs defaultValue="my-projects" className="flex flex-col flex-1">
            <TabsList className="w-full bg-[var(--color-elevated)] border border-[var(--color-border-default)]">
              <TabsTrigger value="my-projects" className="flex-1 text-xs">
                My Projects
              </TabsTrigger>
              <TabsTrigger value="shared" className="flex-1 text-xs">
                Shared
              </TabsTrigger>
            </TabsList>

            {/* My Projects — empty state */}
            <TabsContent
              value="my-projects"
              className="flex-1 flex items-center justify-center"
            >
              <p className="text-xs text-[var(--color-text-faint)] text-center px-4">
                No projects yet.
                <br />
                Create your first project below.
              </p>
            </TabsContent>

            {/* Shared — empty state */}
            <TabsContent
              value="shared"
              className="flex-1 flex items-center justify-center"
            >
              <p className="text-xs text-[var(--color-text-faint)] text-center px-4">
                No shared projects.
              </p>
            </TabsContent>
          </Tabs>
        </div>

        {/* Footer — New Project button */}
        <div className="px-3 py-3 border-t border-[var(--color-border-default)]">
          <Button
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
