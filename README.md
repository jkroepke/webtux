# webtux

Linux compiled to WebAssembly: runs unmodified `linux/arm64` container images
in a browser tab. It is the pod runtime of
[Tabernetes](https://github.com/jkroepke/tabernetes).

- **The kernel is native Wasm.** It is Linux 7.4 with a port of our own
  (`arch/wasm` in [`jkroepke/linux`](https://github.com/jkroepke/linux)), boots
  in ~30 ms and runs at the speed of the browser. There is no emulated PC: no
  PCI, no virtio, no disk.
- **Only programs are emulated**, by a small arm64 CPU in Rust with an
  interpreter and a JIT to Wasm (`cpu/`).
- **The host is JavaScript** (`host/`): files come straight from the layers of
  the image, and TCP connections end in the page.

About 65 popular images of Docker Hub run in it, from nginx to PostgreSQL and
Elasticsearch ([list](docs/design.md#popular-images-2026-12-25)). It needs
JavaScript Promise Integration: Chrome 137, Firefox 153, Safari 27, or
Node.js 24.

> [!NOTE]
> There is no package and no stable API yet.

## Build and test

It needs [mise](https://mise.jdx.dev/) and Docker, the tests also
`aarch64-linux-gnu-gcc`, `curl` and `jq`.

```shell
mise run build   # the kernel, the CPU and init into dist/
mise run test    # all tests in Node.js
```

Run an image of Docker Hub in Node.js:

```shell
test/pull.sh nginx:alpine /tmp/nginx
node test/app.mjs /tmp/nginx --http 80/
```

[docs/design.md](docs/design.md) says how the kernel and the host work, with
the measurements and what did not pay, and [docs/cpu.md](docs/cpu.md) does the
same for the CPU.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Please report security problems as
[SECURITY.md](SECURITY.md) says, not in public issues.

## License

The code of this repository is under the [MIT license](LICENSE). The Linux
kernel is under GPL-2.0. [THIRD-PARTY.md](THIRD-PARTY.md) lists all parts.
