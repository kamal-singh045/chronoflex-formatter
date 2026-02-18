import { spawn } from "node:child_process";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const tsbuildDir = path.join(root, ".tsbuild");
const distDir = path.join(root, "dist");

const tscBin = process.platform === "win32" ? "tsc.cmd" : "tsc";

function run(command, args) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, {
      stdio: "inherit",
      shell: process.platform === "win32",
    });
    child.on("exit", (code) => {
      if (code === 0) resolve();
      else reject(new Error(`${command} ${args.join(" ")} exited with ${code}`));
    });
    child.on("error", reject);
  });
}

async function main() {
  await rm(tsbuildDir, { recursive: true, force: true });
  await rm(distDir, { recursive: true, force: true });

  await run(tscBin, ["-p", "tsconfig.esm.json"]);
  await run(tscBin, ["-p", "tsconfig.cjs.json"]);

  await mkdir(distDir, { recursive: true });

  const esmJs = await readFile(path.join(tsbuildDir, "esm", "index.js"), "utf8");
  const cjsJs = await readFile(path.join(tsbuildDir, "cjs", "index.js"), "utf8");
  const dts = await readFile(path.join(tsbuildDir, "esm", "index.d.ts"), "utf8");

  await writeFile(path.join(distDir, "index.mjs"), esmJs, "utf8");
  await writeFile(path.join(distDir, "index.cjs"), cjsJs, "utf8");
  await writeFile(path.join(distDir, "index.d.ts"), dts, "utf8");
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
