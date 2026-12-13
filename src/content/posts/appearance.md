---
title: 自定义首页与深浅色模式
published: 2026-12-13
description: 改了站名，为什么横幅还是 Columbina？逐项找到导航栏、个人资料和首页标题的配置，再给晨曦和月夜换上自己的图片。
tags: [Columbina, CSS, 深色模式]
category: 主题配置
image: /columbina/dawn.webp
slug: appearance
series: Columbina 使用指南
seriesOrder: 3
---

首页有几处看起来相同的文字，分别来自不同的配置。比如你可以把博客叫作「月下札记」，让横幅显示「写给夜晚」，同时保留自己的昵称。下面按页面位置逐一修改。

## 改站名、横幅和头像

在 `src/config/` 里找到下列文件。表格中的点号表示配置的层级，例如 `navbar.title` 指的是 `navbar` 对象里的 `title`。

| 页面位置 | 文件 | 要改的字段 |
| --- | --- | --- |
| 浏览器标签和站点简介 | `siteConfig.ts` | `title`、`subtitle`、`description` |
| 导航栏左上角 | `siteConfig.ts` | `navbar.title`、`navbar.logo` |
| 首页大标题和副标题 | `backgroundWallpaper.ts` | `common.homeText.kicker`、`common.homeText.title`、`common.homeText.subtitle` |
| 个人资料卡 | `profileConfig.ts` | `name`、`bio`、`avatar`、`links` |
| 侧栏位置与组件 | `sidebarConfig.ts` | `position`、`leftComponents`、`rightComponents` |

横幅的副标题是数组。只放一句话时，也要保留方括号，例如 `subtitle: ["记录生活与代码"]`。

把头像保存到 `public/columbina/me.webp`，然后在 `profileConfig.ts` 中把 `avatar` 改为 `"/columbina/me.webp"`。资料卡会把图片裁成圆形，建议用主体居中的方图。关于页的正文可以直接编辑 `src/content/spec/about.md`。

## 分别替换晨曦与月夜横幅

最简单的做法是准备两张构图相近的 WebP 图片，保留原文件名替换下面两个文件。

| 模式 | 图片文件 |
| --- | --- |
| 晨曦 | `public/columbina/dawn.webp` |
| 月夜 | `src/assets/images/columbina-night.webp` |

浅色横幅由 `backgroundWallpaper.ts` 中的 `src.desktop` 和 `src.mobile` 指定。切换到深色时，`src/styles/columbina.css` 会匹配以 `/columbina/dawn.webp` 结尾的图片，再换成月夜横幅。

:::warning[改文件名后，深色横幅没有切换？]
在样式表中搜索 `dawn.webp`，同时更新深色模式和手机裁切用的选择器。如果月夜图片也改了名字，记得修改 `content: url(...)` 中相对于样式表的路径。
:::

## 调整夜间配色

在 `siteConfig.ts` 的 `themeColor` 中把 `defaultMode` 设为 `"light"`、`"dark"` 或 `"system"`。访客也可以用导航栏上的太阳或月亮按钮自行切换。

两套颜色都在 `src/styles/columbina.css` 中。想让夜间卡片偏蓝，同时保持白天的颜色，可以只修改 `html:root.dark` 里对应的变量。

```css
html:root.dark {
  --page-bg: #0b1228;
  --card-bg: #192645;
  --deep-text: #f1f4ff;
  --moon-rose: #ffc2da;
}
```

依次检查页面底色、文章卡片、标题和标签。再把浏览器缩到手机宽度。如果人物被裁掉，找到 `max-width: 767px` 下的 `object-position: 67% 35%`。把第一个数值调大，画面就会露出更多右侧内容。
