---
title: 用 GitHub Pages 发布博客
published: 2026-12-13
description: 把本地的 Columbina 博客发布到用户名.github.io，配置自动构建，并排查工作流跳过、页面 404 和搜索无结果的问题。
tags: [GitHub Pages, Astro, 部署]
category: 博客指南
image: ../../assets/images/columbina-night.webp
slug: github-pages
series: Columbina 使用指南
seriesOrder: 4
---

这篇教程接着[简单使用指南](/posts/welcome/)往下做。假设你已经克隆了 `theme` 分支，能在本地打开博客，现在要发布到自己的 GitHub 用户主页。

下文用 `octocat` 举例。请把命令和配置里的 `octocat` 全部换成你的 GitHub 用户名。

## 1. 创建站点仓库

在 GitHub 新建一个公开的空仓库，命名为 `octocat.github.io`。不要勾选自动生成 README、许可证或 .gitignore。进入仓库的 **Settings → Pages**，在 **Build and deployment → Source** 选择 **GitHub Actions**。

:::note[已经有网站？]
以下步骤用于新建空仓库。已有同名仓库时，先备份并核对现有分支和部署方式，避免覆盖原网站。
:::

## 2. 设置网址并预览

打开 `src/config/siteConfig.ts`，将 `site_url` 改为 `"https://octocat.github.io"`。这个值会影响 RSS 和站点地图中的链接。再按照[首页配置教程](/posts/appearance/)替换个人资料、头像和社交链接。

在项目根目录运行下面两条命令。

```bash
pnpm build
pnpm preview
```

打开终端显示的预览地址，检查首页、文章页和搜索。搜索索引由正式构建生成，修改文章后要重新执行 `pnpm build` 才能在预览中搜到新内容。检查完按 `Ctrl+C` 退出预览。

## 3. 首次推送

先运行 `git branch --show-current` 和 `git remote -v`。如果当前分支是 `theme`，且 `origin` 指向主题来源仓库，执行下面三行。已经按照主题 README 将分支改名为 `main`、远程仓库改名为 `upstream` 的读者，只需添加自己的 `origin`。

```bash
git branch -m main
git remote rename origin upstream
git remote add origin https://github.com/octocat/octocat.github.io.git
```

接下来提交文章和站点配置。若你还替换了 `public` 下的头像或横幅，记得一并提交图片。

```bash
git add src public
git diff --cached --stat
git commit -m "feat: publish my Columbina blog"
git push -u origin main
```

打开仓库的 **Actions** 页面，找到 **Publish personal site**。等 `build` 和 `deploy` 都显示绿色对勾后，访问 `https://octocat.github.io/`。以后每次将文章推送到 `main`，工作流都会重新生成网站。

## 4. 排查常见问题

| 现象 | 检查方法 |
| --- | --- |
| 构建任务被跳过 | 查看仓库名是否为 `用户名.github.io`。主题的发布工作流只为这种根域名站点运行 |
| 推送后没有发布记录 | 确认推送到了 `main`，并且仓库已启用 Actions |
| 首页返回 404 | 查看 Pages 的 Source 和最近一次 `deploy` 的日志，确认访问的是部署记录给出的网址 |
| 本地可见的文章在线上消失 | 检查文章头部的 `draft`，再确认 Markdown 文件已经提交 |
| 图片在本地正常，线上缺失 | 检查文件名大小写、图片是否提交，以及 `public` 路径是否误写进了网址 |

本教程适用于从 `theme` 分支新建的站点。演示站自身通过 `site` 分支发布，使用的是另一套工作流。
