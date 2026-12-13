# Columbina

https://www.columbina.cv/

主域名由 `public/CNAME` 指定。发布时会把它复制到 `main` 根目录。`site_url` 控制文章规范网址、订阅和站点地图。更换域名时请同时更新这两处。

`www` 的 CNAME 直接指向 `replow.github.io`，裸域名用 [GitHub Pages 的地址记录](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)。两者在 Cloudflare 中均使用仅 DNS 模式，由 GitHub Pages 处理裸域名跳转和 HTTPS。

站点源码在 `site` 分支，发布工作流使用 Node.js 24 和项目锁定的 pnpm。提交到该分支会构建静态站，更新 main 分支并请求 Pages 发布。请保持 Settings → Pages 的 Source 为 Deploy from a branch，分支为 main，目录为根目录。main 仅存放生成文件和保留的项目说明、许可证、CNAME 及 .github 配置。

主题与网站共享 Git 历史。更新主题时先保存站点改动，再在站点源码目录执行以下命令。首次同步时添加远程仓库即可。

```sh
git switch site
git remote add theme https://github.com/replow/columbina-astro.git
git fetch theme main
git merge theme/main
pnpm install --frozen-lockfile
pnpm build
```

检查站点地址、个人资料和发布分支，保留站点配置后再推送。原仓库的说明和许可证保存在 README.original.md 和 LICENSE.site。主题代码的 MIT 许可证见 LICENSE。
