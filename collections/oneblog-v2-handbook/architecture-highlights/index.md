# OneBlog-v2 架构特色：Git 即数据库 × 免配额可读 × 发文即可见

- [原文](https://oneblogv2.onedayxyy.cn/collections/oneblog-v2-handbook/architecture-highlights/)
- 作者 One
- 发布于 2026-12-29

> 梳理 OneBlog-v2 相对传统静态博客 / 全量边缘 SSR 的取舍：CNB 内容中枢、静态兜底、Blob 实时缓存、Cloud Function 写回。

## OneBlog-v2 架构特色

OneBlog-v2 不是「再做一个 Hugo / Astro 站点」，而是把 [w3c-yyds](https://onedayxyy.cn/topics/gjonp/) 的 **Git 即数据库** 理念，套上 WonderShine 风格前台，并在 EdgeOne 免费档配额现实下做了一轮工程化落地。

本文总结当前线上架构真正「有特色」的几点。

### 一句话概括

> **内容永远在 CNB Git 里；前台默认不烧边缘函数；后台发文写入 Git 的同时刷新 Blob，刷新首页就能看见。**

### 特色 1：Git 仓库就是内容库

文章就是仓库里的 Markdown：

```text
OneBlog-v2/
  content/
    articles/*.md      # 博客文章（扁平 md）
    collections/       # 文档库
  config.toml
  data.toml
```

- 没有独立 CMS 数据库
- 没有「内容同步到 Blob 再建站」的专用 CI（写路径直接 `git push`）
- 你可以用任何 Git 客户端改稿，也可以用站点 `/dashboard/` 发文

密钥（`GIT_TOKEN`）只在 Cloud Function 服务端使用，浏览器永远碰不到。

### 特色 2：读路径刻意避开边缘函数配额

早期按「请求时边缘 SSR」设计时，免费档边缘函数很容易被首页、列表、静态资源请求打满（429），整站读路径一起挂。

当前读路径改成三层：

| 优先级 | 来源 | 作用 |
| --- | --- | --- |
| 1 | `/api/cnb/*` → **Blob 实时缓存** | 发文后立刻新鲜 |
| 2 | `/data/posts.json` + `/data/raw/*.md` | 部署时烘焙的静态兜底 |
| 3 | （失败才报错） | 不再依赖边缘 SSR |

前台是轻量 SPA：浏览器拉 JSON / Markdown，本地渲染。边缘函数只做极少路由（如 dashboard 尾斜杠），不参与文章列表与正文读取。

### 特色 3：发文即可见（Blob 实时镜像）

后台发布流程：

```text
/dashboard 登录（Cloud Function）
    → POST /api/admin/posts
    → isomorphic-git clone / commit / push 到 CNB
    → 同步 mirror 到 EdgeOne Blob
    → 前台 /api/cnb/posts · /api/cnb/content 读 Blob
```

因此：

- **不必**为每篇文章重新 `makers deploy`
- 提示文案也不再是误导性的「约 60s CDN」——而是「实时缓存已更新，刷新首页即可」
- 冷启动时若 Blob 为空，Cloud Function 会用 `GIT_TOKEN` 浅克隆 CNB 做一次 seed

静态快照仍然保留：即便实时 API 短暂不可用，站点仍可读上一次部署的内容。

### 特色 4：写与读职责分离

| 能力 | 运行时 | 说明 |
| --- | --- | --- |
| 登录 `/api/auth/login` | Cloud Function | 避开边缘配额；HMAC 令牌 |
| 发文 / 删文 / 改站点 | Cloud Function + isomorphic-git | 服务端持有 `GIT_TOKEN` |
| 公开列表 / 正文 / 站点配置 | Cloud Function 读 Blob | 强一致可读，短缓存 |
| 静态资源 / HTML 壳 | EdgeOne 静态托管 | 零函数调用 |
| Middleware | 仅匹配 `/dashboard` | 防止 `/*` 匹配烧光配额 |

这是相对「全站边缘 SSR」最大的工程差异：**可读性优先于「每次请求都直连 Git」**。

### 特色 5：视觉与架构解耦

- **视觉**：WonderShine 风格（排版、卡片、配色）
- **架构**：Git 即数据库（站点仓即内容仓）
- **宿主**：腾讯云 EdgeOne Makers（Pages + Cloud Functions + Blob）

主题与内容同仓：`onedayxyy/OneBlog-v2`。

### 和常见方案的对比

| 方案 | 内容变更后 | 免费档风险 | 内容形态 |
| --- | --- | --- | --- |
| 传统 SSG（Hugo/Hexo） | 必须构建部署 | 低（纯静态） | 构建产物 |
| 全量边缘 SSR 直读 Git | 秒级可见 | 高（函数配额） | 原汁 Markdown |
| WonderShine 官方按需渲染 | 常需 CI 同步到对象存储 | 中 | Markdown → 存储 |
| **OneBlog-v2（当前）** | 发文写 Git + Blob，刷新即见 | 低（读不走边缘） | 原汁 Markdown + 双缓存 |

### 你怎么用

1. 打开 `/dashboard/`，用控制台配置的 `ADMIN_PASSWORD` 登录
1. 写 Markdown →「发布到 CNB」
1. 打开首页 / 文章页刷新即可
1. 也可以直接在仓库 [OneBlog-v2](https://cnb.cool/onedayxyy/OneBlog-v2) 改 `content/articles/*.md`；若只改 Git、未走后台，可再发一文触发镜像，或重新 `npm run deploy` 烘焙静态层

### 本地与部署

```bash
npm run sync     # 从 CNB 烘焙 public/data
npm run deploy   # sync + edgeone makers deploy
```

环境变量见仓库根目录 `README.md`：`GIT_TOKEN`、`ADMIN_PASSWORD`、`JWT_SECRET` 等。

---

**小结：** OneBlog-v2 的特色不在「又一个博客主题」，而在 **把 Git 当真数据库的同时，用静态兜底 + Blob 实时层扛住免费档配额**——既能原地改 Markdown，又能在不重新部署站点的情况下让读者立刻看到新文章。
