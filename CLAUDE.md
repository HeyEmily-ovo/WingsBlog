# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Wings Blog — 基于 [Firefly](https://github.com/CuteLeaf/Firefly) 主题搭建的个人博客。Firefly 是 [Fuwari](https://github.com/saicaca/fuwari) 的衍生主题，基于 **Astro 7** + **Svelte 5**，包含丰富的交互组件和高度可配置的模块化系统。站点语言为简体中文。

- **仓库**: `HeyEmily-ovo/WingsBlog`
- **域名**: `blog.wingsapp.top` / `wingsblog.pages.dev`
- **部署**: Cloudflare Pages（`master` 分支 push 自动部署）

## Commands

| Command | Purpose |
|---|---|
| `pnpm dev` | Dev server at `localhost:4321` |
| `pnpm build` | Production build（icons → LQIPs → Astro build → subset fonts → Pagefind index） |
| `pnpm preview` | Preview production build |
| `pnpm check` | `astro check` for type/error checking |
| `pnpm type-check` | `tsc --noEmit --isolatedDeclarations` |
| `pnpm lint` | Biome lint + auto-fix |
| `pnpm format` | Biome format |
| `pnpm new-post <filename>` | Scaffold a new blog post |

包管理器强制使用 **pnpm**。Node.js >= 22。本机 pnpm 路径为 `C:/Users/MKWings/npm-global/`（通过 `npm install -g pnpm` 安装）。

## Architecture

### Astro + Svelte Hybrid

- `.astro` 组件处理静态内容和布局
- `.svelte` 组件处理交互式 UI（搜索、设置、分页、归档）— `client:load` / `client:visible`
- Swup.js 实现 SPA 风格页面过渡

### Configuration-Driven

所有功能通过 `src/config/` 中的 TypeScript 文件控制，统一通过 `src/config/index.ts` 导出。核心配置：

- `siteConfig.ts` — 站点标题/副标题/URL、主题色（hue: 200 青色）、分页、imageOptimization
- `profileConfig.ts` — 头像、昵称 Wings、签名、社交链接
- `sidebarConfig.ts` — 侧边栏布局（left/right/both）、组件类型与顺序
- `navBarConfig.ts` — 导航菜单结构，包含 LinkPresets 和动态配置
- `backgroundWallpaper.ts` — 壁纸模式、桌面/移动端图片列表、轮播、水波纹、导航栏透明度等
- `musicConfig.ts` — 音乐播放器（本地歌单/Meting API）、自动播放、默认音量、歌词
- `galleryConfig.ts` — 相册列表（id/封面/名称/描述/地点/日期/标签/密码）
- `commentConfig.ts` / `analyticsConfig.ts` / `fontConfig.ts` 等

### Layout System

- `Layout.astro` — HTML 外壳（head、body、主题初始化、分析、Swup 钩子）
- `MainGridLayout.astro` — 完整页面网格（侧边栏、导航栏、壁纸、页脚）

### Content Collections

定义在 `src/content.config.ts`：
- `posts` — `.md`/`.mdx` 博客文章，支持 frontmatter：title、published、tags、category、draft、pinned、password 等
- `spec` — 特殊页面（about.md、friends.mdx、guestbook.md）

### Key Directories

- `src/components/` — 按领域组织：`analytics/`、`comment/`、`common/`、`controls/`、`features/`、`layout/`、`misc/`、`pages/`、`widget/`
- `src/plugins/` — 15 个自定义 remark/rehype 插件（Mermaid、PlantUML、KaTeX、GitHub cards、阅读时间等）
- `src/i18n/` — 翻译键 `i18nKey.ts`，语言文件 `languages/*.ts`，查找 `translation.ts`
- `src/utils/` — 内容排序、加密文章、日期格式化、图像处理/LQIP、TOC 生成
- `src/pages/` — Astro 文件路由

### Path Aliases (tsconfig.json)

`@components/*`、`@assets/*`、`@constants/*`、`@utils/*`、`@i18n/*`、`@layouts/*` → `./src/<dir>/*`；`@/*` → `./src/*`

## Code Style

- **Biome** 强制：tab 缩进、双引号、推荐 lint 规则
- `.svelte`/`.astro` 文件规则放宽（useConst off、noUnusedVariables off）
- Commit 规范：**Conventional Commits**（`feat:`、`fix:`、`chore:` 等），commit message 使用 **English**

## Build Pipeline

`scripts/generate-icons.js` → `scripts/generate-lqips.ts` → `astro build` → `scripts/subset-fonts.ts` → `pagefind --site dist`

图标/LQIP 数据生成到 `src/constants/` 并提交。单独生成：`pnpm icons` / `pnpm lqips`。

## Deployment

部署在 **Cloudflare Pages**，GitHub 仓库 `HeyEmily-ovo/WingsBlog` 的 `master` 分支 push 后自动构建部署。

Cloudflare Pages 构建配置：
- Build command: `pnpm build`
- Output directory: `dist`
- 域名：`blog.wingsapp.top`（自定义）/ `wingsblog.pages.dev`（默认）

如需使用 Cloudflare Workers 适配器（SSR），设置环境变量 `CF_WORKERS=true`。

## Customizations

- **打赏页面** 已关闭（`siteConfig.pages.sponsor: false`），文章页仅保留分享功能
- **音乐播放器** 已启用自动播放（`MusicManager.astro` 中 `loadTrack(startIndex, true)`），默认音量最大
- **音乐播放器** 音量条和进度条支持拖拽（`MusicPlayer.astro` 中 `addDragSupport`）
- **壁纸** 已替换为自定义图片，桌面端 3 张 4K PNG、移动端 6 张 JPG
- **相册** 当前有 Wings 和加密相册两个，可爱流萤已删除（图片移入加密相册）
- **侧边栏** GitHub 链接指向 `HeyEmily-ovo`，邮箱 `mkwingsovo@gmail.com`
