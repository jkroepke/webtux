// SPDX-License-Identifier: MIT
// Where the tests and tools find what `mise run build` and test/setup.sh make. Each is an
// environment variable too: WEBTUX_DIST, INIT and IMAGES.
import path from "node:path";

const env = process.env, root = path.resolve(import.meta.dirname, "..");
/** The directory of vmlinux.wasm, a64-cpu.wasm and init. */
export const dist = path.resolve(env.WEBTUX_DIST ?? path.join(root, "dist"));
/** init/init.c, PID 1 of the kernel. */
export const init = path.resolve(env.INIT ?? path.join(dist, "init"));
/** Images of test/pull.sh, one directory each. */
export const images = path.resolve(env.IMAGES ?? path.join(root, ".build/test/images"));
