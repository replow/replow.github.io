---
title: Markdown 写作示例
published: 2026-12-13
description: 对照 Markdown 源码和页面实际效果，学习插入链接、图片、表格、提示框和带高亮的代码块。
tags: [Markdown, 写作]
category: 写作示例
image: /columbina/avatar.webp
slug: markdown
series: Columbina 使用指南
seriesOrder: 2
---

打开 [简单使用指南](/posts/welcome/) 中创建的 `hello-world.md`，把下方示例粘贴到第二条 `---` 之后。每段源码下方都能看到它在 Columbina 里的实际效果。

## 标题、强调和链接

文章标题已经由 `title` 生成。正文从 `##` 二级标题开始，下一层使用 `###`。标题符号和文字之间留一个空格。

```markdown
今晚的 **写作计划** 是整理一篇游记。
想看之前的文章，可以打开[归档](/archive/)。
```

今晚的 **写作计划** 是整理一篇游记。
想看之前的文章，可以打开[归档](/archive/)。

## 用表格整理清单

分隔行里的冒号控制对齐方式。下面把数量靠右，方便逐行比较。

```markdown
| 素材 | 数量 |
| :--- | ---: |
| 横幅 | 2 |
| 头像 | 1 |
```

| 素材 | 数量 |
| :--- | ---: |
| 横幅 | 2 |
| 头像 | 1 |

## 在正文中插入图片

图片的写法比普通链接多一个感叹号。方括号中写清图片的内容，方便使用屏幕阅读器的读者理解。

```markdown
![月牙旁的一颗星](/columbina/moon.svg)
```

![月牙旁的一颗星](/columbina/moon.svg)

## 添加提示框

Columbina 沿用了 Firefly 的提示框语法。把标题写进方括号，末尾另起一行，用三个冒号结束。

```markdown
:::tip[发布前检查]
确认封面能正常加载，再把草稿标记改成 `draft: false`。
:::
```

:::tip[发布前检查]
确认封面能正常加载，再把草稿标记改成 `draft: false`。
:::

把 `tip` 换成 `note`、`info`、`warning` 或 `danger`，提示框也会随之变化。

## 展示代码

在第一行的三个反引号后写上语言名称。下面的 `ts` 表示 TypeScript。

````markdown
```ts
const title = "Columbina";
console.log(title);
```
````

```ts
const title = "Columbina";
console.log(title);
```

如果你也要像本文一样展示一整段 Markdown 源码，外层可以用四个反引号包住内层的三个反引号。
