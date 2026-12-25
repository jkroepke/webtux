#!/usr/bin/env node
// Serves the page of the pod benchmark: the checkout at /, and
//   /dist/    WEBTUX_DIST (vmlinux.wasm and a64-cpu.wasm of `mise run build`)
//   /images/  IMAGES (test/pull.sh; the index of a layer is written beside its tar)
//   /init     INIT (init/init.c)
// The defaults are in ../paths.mjs. PORT (default 8078). No headers for cross-origin isolation: GitHub Pages cannot send them.
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { loadImage } from "../image.mjs";
import { dist, images, init } from "../paths.mjs";

const env = process.env;
const root = path.resolve(import.meta.dirname, "../..");
const types = { ".mjs": "text/javascript", ".js": "text/javascript", ".html": "text/html", ".wasm": "application/wasm", ".json": "application/json" };
// the index of every layer
for (const d of fs.readdirSync(images)) if (fs.existsSync(path.join(images, d, "manifest.json"))) loadImage(path.join(images, d));

http.createServer((q, s) => {
  const u = decodeURIComponent(q.url.split("?")[0]);
  let p;
  if (u.startsWith("/dist/")) p = path.join(dist, u.slice(6));
  else if (u.startsWith("/images/")) p = path.join(images, u.slice(8));
  else if (u === "/init") p = init;
  else p = path.join(root, u);
  if (!path.resolve(p).startsWith(root) && !path.resolve(p).startsWith(dist) && !path.resolve(p).startsWith(images) && p !== init) { s.writeHead(403); return s.end(); }
  fs.stat(p, (e, st) => {
    if (e || !st.isFile()) { s.writeHead(404); return s.end(); }
    s.writeHead(200, { "content-type": types[path.extname(p)] || "application/octet-stream", "content-length": st.size });
    fs.createReadStream(p).pipe(s);
  });
}).listen(Number(env.PORT || 8078), "127.0.0.1");
