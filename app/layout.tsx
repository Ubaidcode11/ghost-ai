import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import { dark } from "@clerk/ui/themes";
import "./globals.css";
import { EditorShell } from "@/components/editor/editor-shell";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ghost AI",
  description: "Ghost AI editor",
};

import { currentUser } from "@clerk/nextjs/server";
import { getUserProjects } from "@/lib/project-data";

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const user = await currentUser();
  const email = user?.emailAddresses[0]?.emailAddress;
  const initialProjects = user ? await getUserProjects(user.id, email) : [];

  return (
    <ClerkProvider
      appearance={{
        theme: dark,
        variables: {
          // Map Clerk variables to the app's CSS custom properties
          colorBackground:       "var(--color-surface)",
          colorForeground:       "var(--color-text-primary)",
          colorMutedForeground:  "var(--color-text-muted)",
          colorInput:            "var(--color-elevated)",
          colorInputForeground:  "var(--color-text-primary)",
          colorBorder:           "var(--color-border-default)",
          colorPrimary:          "var(--color-accent-primary)",
          colorDanger:           "var(--color-state-error)",
          colorSuccess:          "var(--color-state-success)",
          borderRadius:          "0.75rem",
          fontFamily:            "Geist Sans, ui-sans-serif, system-ui, sans-serif",
        },
      }}
    >
      <html
        lang="en"
        className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      >
        <body className="min-h-full flex flex-col">
          <EditorShell initialProjects={initialProjects}>{children}</EditorShell>
        </body>
      </html>
    </ClerkProvider>
  );
}
