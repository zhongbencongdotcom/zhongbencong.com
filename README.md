# 中本聪档案 · zhongbencong.com

独立的第三方历史文献存档项目：完整收录中本聪（Satoshi Nakamoto）的早期邮件、BitcoinTalk 论坛言论与比特币白皮书，提供中英双语对照、全文检索、稳定引用链接。非商业、无广告、不引导任何交易。

线上站点：<https://zhongbencong.com>

## 目录结构

| 路径 | 说明 |
|---|---|
| `index.html` | 首页（人物介绍、时间线、语录） |
| `emails.html` | 邮件记录：39 封公开邮件 + 5 封私信补遗 |
| `posts.html` | 论坛言论：543 条帖子 |
| `whitepaper.html` | 比特币白皮书：中文全译 + 原版对照 |
| `assets/` | 样式与脚本（CSS / i18n / 交互 / 分页） |
| `单文件版/` | 四个内嵌 CSS/JS 的单文件 HTML，手机可直接打开 |
| `设计说明.md` | 文字设计与实现说明 |

纯静态站，无构建步骤。直接用浏览器打开 `index.html` 即可预览；`单文件版/` 适合离线或手机文件预览器。

## 许可

本仓库采用**分层许可**，请勿把它当成单一 License：

| 资产 | 许可 | 文件 |
|---|---|---|
| 原创代码（CSS、JS、构建脚本） | MIT | [`LICENSE`](LICENSE) |
| 档案原文、中文译文、页面内嵌文字、文档 | CC BY-SA 4.0 | [`LICENSE-CONTENT.md`](LICENSE-CONTENT.md) |

`*.html` 是混合文件：结构与脚本为 MIT，内嵌的档案文字为 CC BY-SA 4.0。
来源、署名与修改说明见 [`NOTICE.md`](NOTICE.md)。

> 本项目的档案文字来自 Satoshi Nakamoto Institute，依 CC BY-SA 4.0 使用并作了
> 重新排版、时间戳补全与中文翻译。任何转载或演绎必须保留署名、许可链接与
> 修改说明，并以相同许可发布。本项目与 SNI 无隶属关系。
> 本项目为非营利性历史文献存档，不含广告、付费或交易功能，不提供投资建议；
> 该表述不构成对 CC BY-SA 4.0 所授予权利的任何额外限制。

SPDX 标识：代码 `MIT`，内容与文档 `CC-BY-SA-4.0`。

## 引用与联系

引用单篇请使用卡片右上角的 `#` 复制链接（`posts.html#post-YYYY-MM-DD-NN` /
`emails.html#email-YYYY-MM-DD-NN`）。

内容授权、版权投诉或事实纠错：**zhongbencong.com@gmail.com**（非商用邮箱，仅处理本站内容相关事宜）。

## 部署到 GitHub Pages

1. 仓库 Settings → Pages → Build and deployment → Source 选 `Deploy from a branch`，Branch 选 `main` / `/root`。
2. 本仓库已含 `CNAME` 文件（内容 `zhongbencong.com`），Pages 会自动绑定该域名。
3. 域名 DNS：添加 `A` 记录指向 `185.199.108.153` / `185.199.109.153` / `185.199.110.153` / `185.199.111.153`（四条），或用 `CNAME` 记录指向 `<用户名>.github.io`。
4. 不要开启 Sponsor / 捐赠按钮，不要加广告或返佣。
