import { createRequire } from "node:module";

const require = createRequire(import.meta.url);

async function smoke() {
  const esm = await import("../dist/index.mjs");
  const cjs = require("../dist/index.cjs");

  const expected = [
    "now",
    "clone",
    "parts",
    "variants",
    "iso",
    "local",
    "time12",
    "time24",
    "custom",
  ].sort();

  const esmKeys = Object.keys(esm).sort();
  const cjsKeys = Object.keys(cjs).sort();

  if (esmKeys.join(",") !== expected.join(",")) {
    throw new Error(`ESM exports mismatch: ${esmKeys.join(",")}`);
  }
  if (cjsKeys.join(",") !== expected.join(",")) {
    throw new Error(`CJS exports mismatch: ${cjsKeys.join(",")}`);
  }

  const d = esm.now();
  esm.clone(d);
  esm.parts(d);
  esm.variants(d);
  esm.iso(d);
  esm.local(d);
  esm.time12(d);
  esm.time24(d);
  esm.custom("YYYY-MM-DD HH:mm:ss", d);

  console.log("smoke: ok");
}

smoke().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});

