# AGENTS.md

Guidance for coding agents (and humans) that work on webtux. Humans and
agents follow the same rules: read [CONTRIBUTING.md](CONTRIBUTING.md) before
you change something and follow it, in particular:

- [Sign off Your Work](CONTRIBUTING.md#sign-off-your-work)
- [Pull Request Conventions](CONTRIBUTING.md#pull-request-conventions)
- [Build and Test](CONTRIBUTING.md#build-and-test)
- [AI Guidance](CONTRIBUTING.md#ai-guidance)

## Agent-specific notes

- Sign off as the maintainer, not as the agent: set `user.name` and
  `user.email` of Git before the first commit, sandboxes often default to
  another name.
- Do not add yourself as a co-author or add any assisted-by, co-developed-by
  or similar trailer to commits, and do not name the agent in commit
  messages.
- Disclose AI use in the PR description, as
  [AI Guidance](CONTRIBUTING.md#ai-guidance) asks.
- Keep commit messages short: the motivation and the measured numbers, not
  a list of code-level details.
- Ask before a force push.
- Ask the user for clarification only when the intended behavior or
  compatibility impact cannot be inferred from the request and local
  context.

The [Readme](README.md) says what webtux is. [docs/design.md](docs/design.md)
(kernel, host, tabfs, network) and [docs/cpu.md](docs/cpu.md) hold the design,
the numbers and the dead ends ("Tried and dropped"): read them before you
change or measure something. This file holds the decisions and constraints that
are not obvious from the code.

## Repository

- webtux was the directory `wasmkernel/` of
  [jkroepke/tabernetes](https://github.com/jkroepke/tabernetes) until
  2026-12-25. The history was imported with `git filter-repo`, so `#123` in
  old commit messages was rewritten to `jkroepke/tabernetes#123`.
- Tabernetes is the first user: its pods are containers of webtux. What
  belongs to Kubernetes (image pull into OPFS, probes, volumes, the cluster
  network) stays there. The tests of the real page (`check.cjs`,
  `firstpod.cjs`) are there too; run them after a change that a pod can see.
- The kernel source is not here. It is in
  [`jkroepke/linux`](https://github.com/jkroepke/linux), branch
  `tabernetes/<series>-wasm`, releases like `v7.4.0-tabernetes-wasm.2` with
  `kernel.tar.gz`, which the `Dockerfile` pins by checksum. The tag of a
  release is the complete source of its binary (GPL-2.0), so never delete one.
  Each push of a changed kernel makes a release; Renovate updates the pin and
  `mise run test` decides.
- To try a kernel before its release, put its `vmlinux.wasm` into `dist/`.
  Kernel, CPU and host belong together: a stale `a64-cpu.wasm` beside a newer
  kernel or host runs without the JIT (one warning in the console), and
  everything is 5-10x slower.

## Decisions (and why)

- **Our own kernel, shaped for containers.** `arch/wasm` runs as Wasm, only
  the programs are emulated. No copy of another port and no PC: no PCI, no
  virtio, and tabfs instead of 9p or a disk.
- **Images stay unmodified**, and functionality comes before speed. Patching a
  program or its runtime to make it faster does not count, and neither do
  saved states of an application or JIT code that is built ahead per image.
- **The first start in a new tab matters most.** Never trade it for later
  starts.
- **arm64 only.** No `amd64` or `386` images.
- **It needs JSPI**: Chrome 137, Firefox 153, Safari 27, Node.js 24. There is
  no fallback for older browsers.
- **PID 1 is C** (`init/init.c`, static, musl, compiled by `zig cc`). It was
  Go before: 77 KB instead of 3.1 MB, 0.2 MiB RSS instead of 3.7, and a
  container starts ~80 ms sooner. Keep it one poll loop without threads.
  `test/init.test.mjs` runs it on the host (`TABERNETES_INIT_TEST`, Linux
  only).
- **The TCP/IP stack of the page** (`host/tcpip.mjs`) has no retransmission:
  the link to the kernel loses nothing.
- Do not copy code from emulators under the GPL or AGPL. Ideas are fine.

## Gotchas

- Test with a glibc image (`nginx`, `debian`) too, not only with Alpine.
- Measure in several alternating rounds, and the first start in a new browser
  or process: V8 shares compiled code inside a process, so later rounds in the
  same one look faster than a visitor's first start.
- V8 optimises the hot functions of the kernel and the CPU only after they ran
  for a while. An embedder should compile both modules once per tab, post them
  to its workers, and run something before the first start (`warm` of init).
- A worker that starts a worker can freeze for good in Firefox 162. Start
  workers from the page.
- Kernel builds: in a checkout of `jkroepke/linux`, see
  `tabernetes/README.md` there. A shallow clone is enough. Delete the tree
  afterwards; sandbox disks are small.
- Sandboxes may refuse to build code from outside. Ubuntu packages over apt
  usually work, and dockerd can be started by hand.
