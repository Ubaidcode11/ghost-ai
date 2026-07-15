import prisma from "@/lib/prisma";

export interface ProjectData {
  id: string;
  name: string;
  slug: string; // The generated room ID
  owned: boolean;
}

import { toSlug } from "@/lib/utils";

export async function getUserProjects(userId: string, userEmail?: string): Promise<ProjectData[]> {
  if (!userId) return [];

  // Fetch owned projects
  const ownedProjects = await prisma.project.findMany({
    where: { ownerId: userId },
    orderBy: { createdAt: "desc" },
    select: { id: true, name: true },
  });

  // Fetch shared projects (if email is provided)
  let sharedProjects: { project: { id: string; name: string } }[] = [];
  if (userEmail) {
    sharedProjects = await prisma.projectCollaborator.findMany({
      where: { email: userEmail },
      select: {
        project: {
          select: { id: true, name: true },
        },
      },
      orderBy: { createdAt: "desc" },
    });
  }

  const ownedMapped = ownedProjects.map((p) => ({
    id: p.id,
    name: p.name,
    slug: toSlug(p.name),
    owned: true,
  }));

  const sharedMapped = sharedProjects.map((sp) => ({
    id: sp.project.id,
    name: sp.project.name,
    slug: toSlug(sp.project.name),
    owned: false,
  }));

  return [...ownedMapped, ...sharedMapped];
}
