# Wings Blog

> 基于 [Firefly](https://github.com/CuteLeaf/Firefly) 主题搭建的个人博客。

🌐 **在线地址**：[blog.wingsapp.top](https://blog.wingsapp.top)

## 📝 关于

Wings 的个人博客，记录游戏体验、音乐分享、技术心得与生活感悟。

## ✨ 特性

- ⚡ **Astro 7 + Svelte 5** — 极速静态站点生成
- 🎨 **现代设计** — 支持自定义主题色、多壁纸模式
- 📱 **响应式布局** — 完美适配桌面端和移动端
- 🔍 **全文搜索** — 基于 Pagefind 的客户端搜索
- 🌓 **亮暗模式** — 亮色 / 暗色 / 跟随系统
- 🎵 **音乐播放器** — 支持本地音乐
- 📝 **Markdown 扩展** — GitHub 仓库卡片、数学公式、Mermaid 图表等

## 🚀 本地开发

**环境要求：** Node.js ≥ 22，pnpm ≥ 9

```bash
# 安装依赖
pnpm install

# 启动开发服务器
pnpm dev

# 构建生产版本
pnpm build

# 预览构建结果
pnpm preview
```

## 📁 项目结构

```
src/
├── config/          # 配置文件（站点、导航、音乐、壁纸等）
├── components/      # UI 组件（Astro + Svelte）
├── content/         # 文章和页面内容（Markdown）
├── layouts/         # 页面布局
├── plugins/         # Markdown 扩展插件
├── i18n/            # 多语言
└── utils/           # 工具函数
```

## 🛠️ 常用命令

| 命令 | 说明 |
|---|---|
| `pnpm dev` | 启动开发服务器（`localhost:4321`） |
| `pnpm build` | 构建生产版本 |
| `pnpm preview` | 预览构建结果 |
| `pnpm check` | 类型检查 |
| `pnpm lint` | 代码检查 |
| `pnpm format` | 代码格式化 |
| `pnpm new-post <文件名>` | 创建新文章 |

## 📝 文章 Frontmatter

```yaml
---
title: 文章标题
published: 2026-01-01
description: 文章描述
tags: [标签1, 标签2]
category: 分类
draft: false
---
```

## 📄 许可

基于 MIT 协议开源。原始主题 [Firefly](https://github.com/CuteLeaf/Firefly) 版权归 [CuteLeaf](https://github.com/CuteLeaf) 所有，上游模板 [Fuwari](https://github.com/saicaca/fuwari) 版权归 [saicaca](https://github.com/saicaca) 所有。
