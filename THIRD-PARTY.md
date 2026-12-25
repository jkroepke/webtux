# Third-party software

webtux itself is under the MIT license ([LICENSE](LICENSE)). What it builds
also holds software of others under their own licenses:

| File | Contains | License | Source |
| --- | --- | --- | --- |
| `host/tcpip.mjs`, `host/http.mjs` | TCP/IP and HTTP, made from the network adapter of [v86](https://github.com/copy/v86) | BSD-2-Clause ([text](licenses/v86.txt)) | this repository |
| `dist/vmlinux.wasm` | Linux compiled to WebAssembly | GPL-2.0 WITH Linux-syscall-note | [below](#linux-kernel-source) |
| `dist/a64-cpu.wasm` | the CPU (`cpu/`) with `core` and `compiler_builtins` of Rust | MIT ([text](licenses/rust.txt)) | this repository; [rust-lang/rust](https://github.com/rust-lang/rust), the version of the `Dockerfile` |
| `dist/init` | PID 1 (`init/init.c`), statically linked with musl and compiler-rt of Zig | MIT ([musl](licenses/musl.txt), [Zig](licenses/zig.txt)) | this repository; musl and compiler-rt come with the Zig version of the `Dockerfile` |

`dist/licenses/` holds the license of the kernel (`linux.txt`) and its
version (`linux-version.txt`).

## Linux kernel source

`dist/vmlinux.wasm` is Linux with a port to WebAssembly, built and released
by [`jkroepke/linux`](https://github.com/jkroepke/linux). The complete source
is the tag of the release, which the `Dockerfile` pins:

- `https://github.com/jkroepke/linux/tree/<tag>`, or as an archive
  `https://github.com/jkroepke/linux/archive/refs/tags/<tag>.tar.gz`;
- it holds upstream Linux, the changes as commits, and in `tabernetes/` the
  configuration and the `Dockerfile` that builds it.
