import { SignIn } from "@clerk/nextjs";
import { Bot, Users, FileText } from "lucide-react";

const features = [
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
];

export default function SignInPage() {
  return (
    <div className="flex min-h-screen">
      {/* ── Left panel ─────────────────────────────────────────────────────── */}
      <div
        className="hidden lg:flex lg:w-1/2 flex-col px-14 py-12"
        style={{ backgroundColor: "var(--color-base)" }}
      >
        {/* Logo — pinned top */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div
            className="h-7 w-7 rounded-md flex items-center justify-center"
            style={{ backgroundColor: "var(--color-accent-primary)" }}
          >
            <Bot className="h-4 w-4 text-black" />
          </div>
          <span
            className="text-base font-semibold tracking-tight"
            style={{
              color: "var(--color-text-primary)",
              fontFamily: "var(--font-geist-sans), ui-sans-serif",
            }}
          >
            Ghost AI
          </span>
        </div>

        {/* Headline + copy + features — vertically centered */}
        <div className="flex flex-col flex-1 justify-center">
          <h1
            className="text-4xl font-bold leading-tight mb-4"
            style={{
              color: "var(--color-text-primary)",
              fontFamily: "var(--font-geist-sans), ui-sans-serif",
            }}
          >
            Write with
            <br />
            intelligence.
          </h1>
          <p
            className="text-sm leading-relaxed mb-10"
            style={{
              color: "var(--color-text-muted)",
              fontFamily: "var(--font-geist-sans), ui-sans-serif",
            }}
          >
            A distraction-free editor powered by AI — built for writers who
            think clearly and create without friction.
          </p>

          {/* Feature list */}
          <div className="space-y-6">
            {features.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="flex items-start gap-4">
                {/* Circular icon badge */}
                <div
                  className="mt-0.5 h-8 w-8 shrink-0 rounded-full flex items-center justify-center"
                  style={{ backgroundColor: "rgba(0,200,212,0.12)" }}
                >
                  <Icon
                    className="h-4 w-4"
                    style={{ color: "var(--color-accent-primary)" }}
                  />
                </div>
                <div>
                  <p
                    className="text-sm font-semibold mb-0.5"
                    style={{
                      color: "var(--color-text-primary)",
                      fontFamily: "var(--font-geist-sans), ui-sans-serif",
                    }}
                  >
                    {title}
                  </p>
                  <p
                    className="text-xs leading-relaxed"
                    style={{
                      color: "var(--color-text-muted)",
                      fontFamily: "var(--font-geist-sans), ui-sans-serif",
                    }}
                  >
                    {desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer — pinned bottom */}
        <p
          className="text-xs shrink-0"
          style={{
            color: "var(--color-text-faint)",
            fontFamily: "var(--font-geist-sans), ui-sans-serif",
          }}
        >
          © 2026 Ghost AI. All rights reserved.
        </p>
      </div>

      {/* ── Right panel ────────────────────────────────────────────────────── */}
      <div
        className="flex w-full lg:w-1/2 items-center justify-center px-6 py-12"
        style={{ backgroundColor: "var(--color-surface)" }}
      >
        <SignIn />
      </div>
    </div>
  );
}
