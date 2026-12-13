# Columbina Astro

基于 [Firefly](https://github.com/CuteLeaf/Firefly) 的中文博客主题。晨曦和月夜各有一张本地横幅，随系统或导航栏中的主题选项切换。支持移动端、全文搜索、文章归档与 RSS。

[简单使用指南](https://replow.github.io/posts/welcome/) · [Markdown 写作](https://replow.github.io/posts/markdown/) · [首页与配色](https://replow.github.io/posts/appearance/) · [发布博客](https://replow.github.io/posts/github-pages/)

[English](README.en.md) · [Firefly 功能文档](https://docs-firefly.cuteleaf.cn/) · [配置索引](src/config/README.md)

| 晨曦 | 月夜 |
| --- | --- |
| ![晨曦横幅](public/columbina/dawn.webp) | ![月夜横幅](src/assets/images/columbina-night.webp) |

## 本地运行

安装 Node.js 24 和 pnpm 12.23.0 后执行以下命令。

```sh
git clone --single-branch --branch theme https://github.com/replow/replow.github.io.git columbina-astro
cd columbina-astro
git branch -m main
git remote rename origin upstream
pnpm install --frozen-lockfile
pnpm dev
```

执行 `pnpm new-post my-first-post` 创建文章。用 `pnpm build` 生成含搜索索引的静态站，再用 `pnpm preview` 检查生产版本。

## 换成自己的博客

| 要修改的内容 | 文件 |
| --- | --- |
| 站名、网址、语言、页面开关 | `src/config/siteConfig.ts`，发布前务必替换 `https://example.com` |
| 昵称、头像、个人链接 | `src/config/profileConfig.ts` |
| 侧栏与抽屉菜单 | `src/config/navBarConfig.ts`、`src/config/sidebarConfig.ts`、`src/styles/reading-rail.css` |
| 标题与横幅 | `src/config/backgroundWallpaper.ts` |
| 日夜配色、卡片、手机裁切 | `src/styles/columbina.css` |
| 文章、动态、关于页 | `src/content/posts/`、`src/content/dynamic/`、`src/content/spec/about.md` |

桌面左栏和手机抽屉共用菜单。文章页默认打开目录，有系列时会显示篇目进度。移除示例文章后，请同步修改导航中的「使用指南」和关于页的链接。

替换上表两张横幅时保留原文件名，深色模式会自动切换。更改图片路径时请同步修改样式表中的选择器和图片地址。上线前请检查示例文章、相册、音乐和外部链接，按需替换或关闭。评论和打赏默认关闭。

## 使用 GitHub Pages

1. 按上文克隆 `theme` 分支。在 GitHub 创建空仓库 `用户名.github.io`，执行 `git remote add origin https://github.com/用户名/用户名.github.io.git`。若仓库已存在，先备份并合并已有内容。
2. 在 Settings → Pages 中选择 GitHub Actions。在 Actions 中启用工作流。
3. 将 `site_url` 设为 `https://用户名.github.io`，提交更改后执行 `git push -u origin main`。工作流会构建并部署 `dist/`。主题仓库自身不会部署。

工作流面向根域名部署。若使用项目子路径，需要另行配置 Astro 的 `base` 和静态资源路径。

## 来源与许可

代码基于 [Firefly 6.17.0](https://github.com/CuteLeaf/Firefly/tree/5de25c40cf3778451107dd2508e869536dac27ad) 与 [Fuwari](https://github.com/saicaca/fuwari)，沿用 [MIT 许可证](LICENSE)，请保留原版权声明。

本项目为非官方同人主题。哥伦比娅横幅和头像使用 AI 生成。《原神》《崩坏：星穹铁道》的角色设定、示例图片、音乐、字体与其他第三方素材的权利归各自权利人所有。代码许可证不授予这些素材的独立使用权，发布前请确认授权或替换素材。
