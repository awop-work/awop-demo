import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

function analyzeCommittedFiles(): string[] {
  const output = execFileSync("git", ["ls-tree", "-r", "--name-only", "HEAD"], {
    encoding: "utf8",
    stdio: ["ignore", "pipe", "ignore"],
  });
  const files = output.split("\n").filter(Boolean);
  assert.ok(files.length > 0, "the fixed demo commit must contain tracked files");
  return files;
}

try {
  const analyzedFiles = analyzeCommittedFiles();
  const map = await prisma.repositoryMap.findUnique({
    where: {
      projectId_version: {
        projectId: "demo-project",
        version: 0,
      },
    },
    select: { files: true },
  });

  assert.ok(map, "Map Version 0 must exist in the local demo database");
  assert.deepEqual(JSON.parse(map.files), analyzedFiles);
  process.stdout.write(`Local Map Version 0 analysis passed (${analyzedFiles.length} tracked files).\n`);
} finally {
  await prisma.$disconnect();
}
