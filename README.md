# taptap-demo-web-stacks

TapTap 开发者中心「GitHub 仓库关联」多前端构建栈联调仓库（公开仓库）：
- `main`：**Yarn + Webpack 5**（`webpack-dist` 产物，含 `.js.map` sourcemap）
- `nextjs-export`：**Next.js `output: 'export'`**（导出到 `out/`，清理 `_not-found/index.html` 防止多 `index.html` 冲突，验证 `_next/` 放行）
- `bun-esbuild`：**Bun + 内置 bundler**（`bun-dist` 产物）
