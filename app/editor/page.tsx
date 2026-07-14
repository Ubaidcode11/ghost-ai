"use client";

import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useProjectDialogContext } from "@/context/project-dialog-context";

export default function EditorPage() {
  const { openCreate } = useProjectDialogContext();

  return (
    <div className="flex flex-1 items-center justify-center min-h-full">
      <div className="text-center space-y-4 max-w-sm">
        <h1 className="text-xl font-semibold text-[var(--color-text-primary)]">
          Create a project or open an existing one
        </h1>
        <p className="text-sm text-[var(--color-text-muted)] leading-relaxed">
          Start a new architecture workspace, or choose a project from the sidebar.
        </p>
        <Button
          onClick={openCreate}
          className="gap-2 bg-[var(--color-accent-primary)] text-black hover:opacity-90 text-sm font-medium"
        >
          <Plus className="h-4 w-4" />
          New Project
        </Button>
      </div>
    </div>
  );
}
