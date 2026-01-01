import { execFileSync } from "node:child_process";
import { PrismaClient } from "@prisma/client";
import initialState from "../fixtures/initial-state.json" with { type: "json" };

const prisma = new PrismaClient();

function analyzeCommittedFiles(): string[] {
  const output = execFileSync("git", ["ls-tree", "-r", "--name-only", "HEAD"], {
    encoding: "utf8",
    stdio: ["ignore", "pipe", "ignore"],
  });
  const files = output.split("\n").filter(Boolean);
  if (files.length === 0) throw new Error("The demo commit has no tracked files to analyze.");
  return files;
}

try {
  const analyzedFiles = analyzeCommittedFiles();
  await prisma.$transaction(async (transaction) => {
    await transaction.task.deleteMany({ where: { projectId: initialState.project.id } });
    await transaction.repositoryMap.deleteMany({ where: { projectId: initialState.project.id } });
    await transaction.member.deleteMany({ where: { projectId: initialState.project.id } });
    await transaction.project.upsert({
      where: { id: initialState.project.id },
      create: initialState.project,
      update: initialState.project,
    });
    await transaction.member.createMany({
      data: initialState.members.map((member) => ({
        ...member,
        projectId: initialState.project.id,
      })),
    });
    await transaction.repositoryMap.create({
      data: {
        id: `${initialState.project.id}-map-v${initialState.map.version}`,
        projectId: initialState.project.id,
        version: initialState.map.version,
        files: JSON.stringify(analyzedFiles),
      },
    });
  });
} finally {
  await prisma.$disconnect();
}
