---
title: Columbina 简单使用指南
published: 2026-12-13
pinned: true
description: 从下载主题到写出第一篇文章。用一份可复制的 Markdown 示例，学会设置封面、分类、置顶和文章网址。
tags: [Columbina, Astro, Markdown]
category: 博客指南
image: /columbina/dawn.webp
slug: welcome
series: Columbina 使用指南
seriesOrder: 1
---

想试试这个主题？先在电脑上跑起来，然后写一篇《我的第一篇文章》。完成后，你会在首页看到自己的文章卡片，点开就能读到正文。

## 在本地启动博客

准备好 Git、Node.js 24 和 pnpm 12.23.0。打开终端，依次执行下面的命令。

```bash
git clone --single-branch --branch theme https://github.com/replow/replow.github.io.git columbina-astro
cd columbina-astro
pnpm install --frozen-lockfile
pnpm dev
```

打开终端显示的本地地址，通常是 `http://localhost:4321/`。保留这个窗口，再开一个终端，进入同一个 `columbina-astro` 目录。

:::tip[下载哪个分支？]
[theme 分支](https://github.com/replow/replow.github.io/tree/theme) 保存可复用的主题。这个演示站的 `site` 分支包含个人配置，`main` 则存放已生成的网页。
:::

## 写第一篇文章

```bash
pnpm new-post hello-world
```

打开新生成的 `src/content/posts/hello-world.md`，把文件内容替换为下面的示例。两条 `---` 之间是文章信息，称为 Front Matter。第二条分隔线之后才是正文。

```markdown
---
title: 我的第一篇文章
published: 2026-12-13
description: 记录我搭建博客的第一天。
image: /columbina/dawn.webp
tags: [Astro, 博客]
category: 日记
slug: hello-world
draft: false
pinned: false
---

## 第一天

今天我用 **Columbina** 搭好了自己的博客。

- 换一张喜欢的头像
- 写下第一篇文章
```

把日期换成实际发布日期，保存后访问 `/posts/hello-world/`。想让这篇文章出现在首页上方的「置顶文章」里，把 `pinned` 改成 `true`，再回首页看一眼。

## 文章字段速查

| 字段 | 作用 |
| --- | --- |
| `title` | 必填，显示在首页卡片和文章页的标题 |
| `published`、`updated` | 发布日期必填，修改日期可选，格式为 `YYYY-MM-DD` |
| `description` | 首页卡片上的摘要，适合写一两句话 |
| `image` | 封面图片，可以用本地路径或完整的 HTTPS 网址 |
| `category`、`tags` | 一个分类和一组标签，标签用方括号包起来 |
| `slug` | 地址中 `/posts/` 后面的部分，每篇文章应当唯一 |
| `draft` | 设为 `true` 时可以在开发环境预览，正式构建时会被排除 |
| `pinned` | 设为 `true` 时显示在置顶区 |
| `series`、`seriesOrder` | 系列名称和阅读次序，同一组文章使用相同的系列名 |

## 封面和文章放在哪里

多篇文章共用一张图时，可以把图片放进 `public`。例如 `public/columbina/dawn.webp` 在文章中写成 `/columbina/dawn.webp`，路径里省去 `public`。

如果一篇游记有很多照片，可以执行 `pnpm new-post travel/index`，再把照片放到生成的目录中。

```text
src/content/posts/
├── hello-world.md
└── travel/
    ├── index.md
    └── lake.webp
```

在 `travel/index.md` 的头部写 `image: ./lake.webp` 就能设为封面。想在正文里也展示它，可以写 `![清晨的湖面](./lake.webp)`。

## 自定义文章网址

新建脚本会根据文件名生成 `slug`。例如 `travel/index.md` 生成的是 `travel`，对应 `/posts/travel/`。想把网址改成 `/posts/lake-trip/`，只需将头部改为 `slug: lake-trip`。文章发布后尽量保留这个值，这样改标题时，读者收藏的链接仍然有效。

## 接下来可以做什么

- [Markdown 写作示例](/posts/markdown/) 展示表格、提示框和带高亮的代码块。
- [自定义首页与深浅色模式](/posts/appearance/) 讲解改站名、换头像和替换两套横幅。
- [用 GitHub Pages 发布博客](/posts/github-pages/) 带你把本地博客发布到自己的域名。
