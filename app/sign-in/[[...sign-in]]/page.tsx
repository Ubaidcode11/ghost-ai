import { SignIn } from "@clerk/nextjs";
import { Bot, Users, FileText } from "lucide-react";

export default function SignInPage() {
  return (
    <div
      className="flex min-h-screen"
      style={{ fontFamily: "var(--font-geist-sans), ui-sans-serif, system-ui, sans-serif" }}
    >
      {/* ── Left panel: 50% — branding (desktop only) ─────────────────────── */}
      <div
        className="hidden lg:flex lg:w-1/2 flex-col relative overflow-hidden"
        style={{ backgroundColor: "var(--color-surface)" }}
      >
        {/* Subtle cyan radial glow — bottom-left — differentiates from pure black */}
        <div
          className="pointer-events-none absolute bottom-0 left-0 w-[600px] h-[500px]"
          style={{
            background:
              "radial-gradient(ellipse at bottom left, rgba(0,200,212,0.08) 0%, transparent 65%)",
          }}
        />
        {/* Secondary glow — mid right */}
        <div
          className="pointer-events-none absolute top-1/3 right-0 w-[400px] h-[400px]"
          style={{
            background:
              "radial-gradient(ellipse at right, rgba(100,87,249,0.05) 0%, transparent 65%)",
          }}
        />

        {/* Content */}
        <div className="relative z-10 flex flex-col flex-1 px-14 pt-12 pb-8">
          {/* Logo */}
          <div className="flex items-center gap-2.5 mb-auto">
            <div
              className="h-7 w-7 rounded-md flex items-center justify-center"
              style={{ backgroundColor: "var(--color-accent-primary)" }}
            >
              <Bot className="h-4 w-4 text-black" />
            </div>
            <span
              className="text-base font-semibold tracking-tight"
              style={{ color: "var(--color-text-primary)", fontFamily: "var(--font-geist-sans), ui-sans-serif" }}
            >
              Ghost AI
            </span>
          </div>

          {/* Headline + copy */}
          <div className="mt-auto mb-10">
            <h1
              className="text-4xl font-bold leading-tight mb-4"
              style={{ color: "var(--color-text-primary)", fontFamily: "var(--font-geist-sans), ui-sans-serif" }}
            >
              Write with<br />intelligence.
            </h1>
            <p
              className="text-base leading-relaxed mb-12"
              style={{ color: "var(--color-text-muted)", fontFamily: "var(--font-geist-sans), ui-sans-serif" }}
            >
              A distraction-free editor powered by AI — built for
              writers who think clearly and create without friction.
            </p>

            {/* Feature cards */}
            <div className="space-y-5">
              {[
                {
                  icon: Bot,
                  title: "AI-Assisted Writing",
                  desc: "Draft, revise, and expand ideas with a built-in AI co-writer.",
                },
                {
                  icon: Users,
                  title: "Projects & Collaboration",
                  desc: "Organise work into projects and share with your team.",
                },
                {
                  icon: FileText,
                  title: "Focused Workspace",
                  desc: "A distraction-free canvas — nothing between you and the page.",
                },
              ].map(({ icon: Icon, title, desc }) => (
                <div key={title} className="flex items-start gap-4">
                  <div
                    className="mt-0.5 h-8 w-8 shrink-0 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: "rgba(0,200,212,0.10)" }}
                  >
                    <Icon
                      className="h-4 w-4"
                      style={{ color: "var(--color-accent-primary)" }}
                    />
                  </div>
                  <div>
                    <p
                      className="text-sm font-semibold mb-0.5"
                      style={{ color: "var(--color-text-primary)", fontFamily: "var(--font-geist-sans), ui-sans-serif" }}
                    >
                      {title}
                    </p>
                    <p
                      className="text-xs leading-relaxed"
                      style={{ color: "var(--color-text-muted)", fontFamily: "var(--font-geist-sans), ui-sans-serif" }}
                    >
                      {desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Footer */}
          <p
            className="text-xs"
            style={{ color: "var(--color-text-faint)", fontFamily: "var(--font-geist-sans), ui-sans-serif" }}
          >
            © 2026 Ghost AI. All rights reserved.
          </p>
        </div>
      </div>

      {/* ── Right panel: 50% — Clerk form ──────────────────────────────────── */}
      <div
        className="flex w-full lg:w-1/2 items-center justify-center px-6 py-12"
        style={{ backgroundColor: "var(--color-base)" }}
      >
        <SignIn />
      </div>
    </div>
  );
}
