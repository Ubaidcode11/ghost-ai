/**
 * lib/prisma.ts
 *
 * Prisma Client singleton — safe for use in Next.js App Router (server
 * components, route handlers, server actions).
 *
 * Branching strategy (per 05-prisma spec):
 *   - DATABASE_URL starts with `prisma+postgres://`  → Prisma Accelerate
 *   - otherwise                                       → direct pg via @prisma/adapter-pg
 *
 * In development the client is cached on `globalThis` so hot-reloads don't
 * leak connections.
 */

import { PrismaClient } from "../app/generated/prisma/client";

// ── Singleton factory ────────────────────────────────────────────────────────

function createClient(): PrismaClient {
  const url = process.env.DATABASE_URL ?? "";

  if (url.startsWith("prisma+postgres://")) {
    // Accelerate path — use accelerateUrl constructor option + withAccelerate extension
    const { withAccelerate } = require("@prisma/extension-accelerate");
    return new PrismaClient({
      accelerateUrl: url,
    }).$extends(withAccelerate()) as unknown as PrismaClient;
  }

  // Direct pg path
  const { Pool } = require("pg") as typeof import("pg");
  const { PrismaPg } = require("@prisma/adapter-pg") as typeof import("@prisma/adapter-pg");

  const pool = new Pool({ connectionString: url });
  const adapter = new PrismaPg(pool);
  return new PrismaClient({ adapter });
}

// ── Global cache (development hot-reload safety) ─────────────────────────────

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

const prisma: PrismaClient = globalForPrisma.prisma ?? createClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}

export default prisma;
