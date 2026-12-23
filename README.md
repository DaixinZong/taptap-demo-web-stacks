# nextjs-export 分支

Next.js `output: 'export'` 静态导出到 `out/`（含 `_next/static/` 静态资源）。
构建脚本会自动清理额外 `404/index.html` / `_not-found/index.html`，确保 `out/` 内仅有唯一顶层 `index.html`。
