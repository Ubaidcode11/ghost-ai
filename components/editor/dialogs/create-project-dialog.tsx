"use client";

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
import { toSlug } from "@/hooks/use-project-dialogs";

interface CreateProjectDialogProps {
  open: boolean;
  name: string;
  isLoading: boolean;
  onNameChange: (value: string) => void;
  onConfirm: () => void;
  onClose: () => void;
}

export function CreateProjectDialog({
  open,
  name,
  isLoading,
  onNameChange,
  onConfirm,
  onClose,
}: CreateProjectDialogProps) {
  const slug = toSlug(name);

  return (
    <Dialog open={open} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="sm:max-w-md bg-[var(--color-surface)] border-[var(--color-border-default)]">
        <DialogHeader>
          <DialogTitle className="text-[var(--color-text-primary)]">
            New Project
          </DialogTitle>
          <DialogDescription className="text-[var(--color-text-muted)]">
            Give your project a name. You can rename it later.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-3 py-1">
          <Input
            id="create-project-name"
            placeholder="Project name"
            value={name}
            onChange={(e) => onNameChange(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && onConfirm()}
            autoFocus
            className="bg-[var(--color-elevated)] border-[var(--color-border-default)] placeholder:text-[var(--color-text-faint)]"
            style={{ color: "var(--color-text-primary)" }}
          />

          {/* Live slug preview */}
          <p className="text-xs text-[var(--color-text-faint)] min-h-[1rem]">
            {slug ? (
              <>
                <span className="text-[var(--color-text-muted)]">Slug: </span>
                <span className="font-mono text-[var(--color-accent-primary)]">
                  {slug}
                </span>
              </>
            ) : (
              <span>Slug will appear here as you type</span>
            )}
          </p>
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
            {isLoading ? "Creating…" : "Create"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
