# ZZ's Blog

关于 AI、数据与其他感兴趣的事。

从展示自己会什么，转向分享自己发现了什么。

线上地址：https://zhangzihaoDT.github.io/Portfolio/

## 内容

- **Blog**：原创文章；AI 前沿与产品、数据分析、企业工作与真实实践，也记录其他个人兴趣。
- **Design**：早期设计及数据可视化作品存档。

## 结构

```
blog/                    # Markdown 文章与文章生成器
src/
  index.html             # 文章首页（构建时自动更新文章列表）
  design.html            # Design 作品
  styles.css             # 共享站点样式
  main.js                # 文章搜索
  blog/                  # 生成的文章 HTML，保留原有 URL
  images/                # 现有作品图片
```

## 本地开发

```sh
npm ci
npm run build:blog
npm run dev
```

访问 http://localhost:8080/。源文件也可直接用浏览器打开。

## 写文章

在 `blog/` 新增一个 Markdown 文件，使用 title、lead、date、updated、author、reading_time、category、tags、slug、status 等 front matter（`status: draft` 不生成页面）。

运行 `npm run build:blog`，生成文章页面及按日期倒序排列的首页列表。无需手工更新 JSON 或首页文章列表。

## 发布

```sh
npm run deploy
```

使用原 GitHub Pages 发布分支 `gh-pages`，保留现有 URL 及文章 permalink。

旧的能力叙事、Data、Auto Industry、AI Tools、Selected Projects、能力链路及 Contact 页面内容不再作为网站栏目。旧版本由 Git 历史保留。
