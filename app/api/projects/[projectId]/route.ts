/**
 * app/api/projects/[projectId]/route.ts
 *
 * PATCH  /api/projects/[projectId]  — rename a project (owner only)
 * DELETE /api/projects/[projectId]  — delete a project (owner only)
 */

import { auth } from "@clerk/nextjs/server";
import { NextRequest } from "next/server";
import prisma from "@/lib/prisma";

// ── Shared helper: resolve project and verify ownership ──────────────────────

async function resolveProject(projectId: string, userId: string) {
  const project = await prisma.project.findUnique({
    where: { id: projectId },
    select: { id: true, ownerId: true },
  });

  if (!project) return { error: "Not found", status: 404 } as const;
  if (project.ownerId !== userId) return { error: "Forbidden", status: 403 } as const;

  return { project };
}

// ── PATCH /api/projects/[projectId] ─────────────────────────────────────────

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ projectId: string }> }
) {
  const { userId } = await auth();

  if (!userId) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { projectId } = await params;
  const resolved = await resolveProject(projectId, userId);

  if ("error" in resolved) {
    return Response.json({ error: resolved.error }, { status: resolved.status });
  }

  const body = await request.json().catch(() => ({}));
  const name: string | undefined =
    typeof body?.name === "string" && body.name.trim().length > 0
      ? body.name.trim()
      : undefined;

  if (!name) {
    return Response.json({ error: "name is required and must be a non-empty string" }, { status: 422 });
  }

  const updated = await prisma.project.update({
    where: { id: projectId },
    data: { name },
    select: {
      id: true,
      name: true,
      description: true,
      status: true,
      updatedAt: true,
    },
  });

  return Response.json({ project: updated });
}

// ── DELETE /api/projects/[projectId] ────────────────────────────────────────

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ projectId: string }> }
) {
  const { userId } = await auth();

  if (!userId) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { projectId } = await params;
  const resolved = await resolveProject(projectId, userId);

  if ("error" in resolved) {
    return Response.json({ error: resolved.error }, { status: resolved.status });
  }

  await prisma.project.delete({ where: { id: projectId } });

  return new Response(null, { status: 204 });
}
