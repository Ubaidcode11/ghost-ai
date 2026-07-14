"use client";

import { useEffect, useRef } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { Project } from "@/hooks/use-project-dialogs";

interface RenameProjectDialogProps {
  open: boolean;
  project: Project | null;
  name: string;
  isLoading: boolean;
  onNameChange: (value: string) => void;
  onConfirm: () => void;
  onClose: () => void;
}

export function RenameProjectDialog({
  open,
  project,
  name,
  isLoading,
  onNameChange,
  onConfirm,
  onClose,
}: RenameProjectDialogProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-focus input when dialog opens
  useEffect(() => {
    if (open) {
      // Let the dialog animate in first
      const t = setTimeout(() => inputRef.current?.focus(), 50);
      return () => clearTimeout(t);
    }
  }, [open]);

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="sm:max-w-md bg-[var(--color-surface)] border-[var(--color-border-default)]">
        <DialogHeader>
          <DialogTitle className="text-[var(--color-text-primary)]">
            Rename Project
          </DialogTitle>
          <DialogDescription className="text-[var(--color-text-muted)]">
            Current name:{" "}
            <span className="text-[var(--color-text-secondary)] font-medium">
              {project?.name}
            </span>
          </DialogDescription>
        </DialogHeader>

        <div className="py-1">
          <Input
            ref={inputRef}
            id="rename-project-name"
            placeholder="New project name"
            value={name}
            onChange={(e) => onNameChange(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && onConfirm()}
            className="bg-[var(--color-elevated)] border-[var(--color-border-default)] placeholder:text-[var(--color-text-faint)]"
            style={{ color: "var(--color-text-primary)" }}
          />
        </div>

        <DialogFooter>
          <Button
            variant="ghost"
            onClick={onClose}
            disabled={isLoading}
            className="text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]"
          >
            Cancel
          </Button>
          <Button
            onClick={onConfirm}
            disabled={!name.trim() || isLoading}
            className="bg-[var(--color-accent-primary)] text-black hover:opacity-90"
          >
            {isLoading ? "Saving…" : "Rename"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
