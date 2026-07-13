export default function EditorPage() {
  return (
    <div className="flex flex-1 items-center justify-center min-h-full">
      <div className="text-center space-y-2">
        <p className="text-xs uppercase tracking-widest text-[var(--color-text-faint)]">
          Editor Canvas
        </p>
        <h1 className="text-3xl font-semibold text-[var(--color-text-primary)]">
          ghost AI
        </h1>
        <p className="text-sm text-[var(--color-text-muted)]">
          Canvas placeholder — toggle the sidebar with the icon in the navbar.
        </p>
      </div>
    </div>
  );
}
