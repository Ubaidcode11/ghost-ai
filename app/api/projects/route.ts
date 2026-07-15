/**
 * app/api/projects/route.ts
 *
 * GET  /api/projects  — list authenticated user's projects
 * POST /api/projects  — create a new project
 */

import { auth } from "@clerk/nextjs/server";
import { NextRequest } from "next/server";
import prisma from "@/lib/prisma";

// ── GET /api/projects ────────────────────────────────────────────────────────

export async function GET() {
  const { userId } = await auth();

  if (!userId) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const projects = await prisma.project.findMany({
    where: { ownerId: userId },
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      name: true,
      description: true,
      status: true,
      canvasJsonPath: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  return Response.json({ projects });
}

// ── POST /api/projects ───────────────────────────────────────────────────────

export async function POST(request: NextRequest) {
  const { userId } = await auth();

  if (!userId) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json().catch(() => ({}));
  const name: string =
    typeof body?.name === "string" && body.name.trim().length > 0
      ? body.name.trim()
      : "Untitled Project";

  const project = await prisma.project.create({
    data: {
      ownerId: userId,
      name,
      description: typeof body?.description === "string" ? body.description.trim() : undefined,
    },
    select: {
      id: true,
      name: true,
      description: true,
      status: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  return Response.json({ project }, { status: 201 });
}
