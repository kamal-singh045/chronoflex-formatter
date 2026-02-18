import { spawn } from "node:child_process";
import { watch } from "node:fs";
import path from "node:path";

const root = process.cwd();

function run(command, args) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, { stdio: "inherit", shell: false });
    child.on("exit", (code) => {
      if (code === 0) resolve();
      else reject(new Error(`${command} ${args.join(" ")} exited with ${code}`));
    });
    child.on("error", reject);
  });
}

let running = false;
let queued = false;

async function build() {
  if (running) {
    queued = true;
    return;
  }
  running = true;
  try {
    await run("node", ["scripts/build.mjs"]);
  } finally {
    running = false;
    if (queued) {
      queued = false;
      void build();
    }
  }
}

function debounce(fn, ms) {
  let t;
  return () => {
    clearTimeout(t);
    t = setTimeout(fn, ms);
  };
}

const triggerBuild = debounce(() => void build(), 150);

function watchPath(p) {
  watch(p, { recursive: true }, () => triggerBuild());
}

watchPath(path.join(root, "src"));
watchPath(path.join(root, "tsconfig.base.json"));
watchPath(path.join(root, "tsconfig.esm.json"));
watchPath(path.join(root, "tsconfig.cjs.json"));

console.log("dev: watching `src/` and tsconfig files…");
void build();

