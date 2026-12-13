# ZEROVECTOR 官网

三语 Astro 静态站点。繁体中文使用根路径，简体中文和英文分别使用 /cn/ 和 /en/。首页、服务总览、四项服务详情、产品、关于、咨询、洞察和三份法律文件共 39 个正式页面。另有 404 页及三个旧地址跳转页。

## 开发与验收

使用 Node 22.12.0 或以上及 node /private/tmp/zerovector-audit.U4yvVU/package/bin/npm-cli.js 9.6.5 或以上，在 site-v2 内执行下列命令。

```sh
node /private/tmp/zerovector-audit.U4yvVU/package/bin/npm-cli.js ci
node /private/tmp/zerovector-audit.U4yvVU/package/bin/npm-cli.js run dev
node /private/tmp/zerovector-audit.U4yvVU/package/bin/npm-cli.js run dev -- stop
node /private/tmp/zerovector-audit.U4yvVU/package/bin/npm-cli.js run build
node /private/tmp/zerovector-audit.U4yvVU/package/bin/npm-cli.js run preview
```

- 三语首页和法律页位于 src/pages/。新增的内页由 src/pages/[...section].astro 静态生成。文案在 src/content/ 和 src/content/pages/。
- 咨询页只接受预设类别。类别通过 topic 查询参数保留，邮件由用户的邮件应用编辑和发送。无脚本时保留邮箱和邮件链接。
- 西文字体使用自托管的 Inter 与 IBM Plex Mono 拉丁字符集，中文使用本机字体。三种分享图位于 public/。
- 构建后 scripts/flatten.mjs 整理法律页及旧地址，scripts/verify.mjs 校验站内链接、锚点、语言对应关系、结构化数据格式和字体体积，并从正式页面生成 sitemap.xml。
- 手动检查首页导航高亮与回顶、手机菜单键盘退出、跨语言切换及咨询主题、复制邮箱与两个下载入口。公共部门服务仅限香港特别行政区及中国内地的依法授权机构。

## 发布范围

交付包为 site-v2/dist/。_deploy/github-pages.yml 是只上传该目录的候选工作流，尚未启用。若 Pages 仍从仓库根目录直接发布，源码和旧文件仍可能公开。切换前确认 Pages 配置及发布授权。

根目录同时保留静态镜像。更新镜像时仅同步 dist/ 内的文件，核对变更，保留工程、设计资料及版本控制文件。不要将仓库根目录打包作为发布产物。
