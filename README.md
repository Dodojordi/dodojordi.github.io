# Yizhuo Li · Homepage & Blog

个人学术主页和博客共用一套 Jekyll 模板。主页用英文介绍研究方向、经历、论文、项目和获奖情况。博客有独立的 [文章列表](_pages/blog.html)，分为「随记」和「Paper 阅读」，支持中英文写作。

日常维护只需修改 Markdown、YAML 和图片。Jekyll 会把页面生成到 `_site/`。这个目录已被 Git 忽略，重新构建时会覆盖，直接改里面的 HTML 无法保留修改。

## 本地预览

建议使用与[自动检查](.github/workflows/blog-check.yml)一致的 Ruby 3.2。安装 Bundler 后，在仓库根目录运行以下命令。

```sh
bundle install
bundle exec jekyll serve
```

打开 [个人主页](http://127.0.0.1:4000/) 或 [Blog](http://127.0.0.1:4000/blog/)。修改正文后，等待终端显示构建完成再刷新浏览器。改过 [`_config.yml`](_config.yml) 需要重启预览服务。

## 更新主页

| 想改的内容 | 修改位置 |
| --- | --- |
| 姓名、身份、学校、头像、邮箱、社交链接、更新日期 | [`_config.yml`](_config.yml) |
| Biography、Experience、Education、Project、Awards | [`_pages/about.md`](_pages/about.md) |
| 论文信息、作者排序、链接和引用的配图 | [`_data/publications.yml`](_data/publications.yml) |
| 顶部导航的名称与顺序 | [`_data/navigation.yml`](_data/navigation.yml) |
| 顶部问候语、个人资料卡、页脚 | [导航模板](_includes/masthead.html)、[资料卡模板](_includes/author-profile.html)、[页面布局](_layouts/default.html) |
| 字体、颜色、手机排版 | [主样式](assets/css/main.scss)、[分栏样式](_sass/) |

调整首页栏目顺序时，同时移动 `about.md` 里的对应区块和导航配置里的条目。导航链接要与区块的 `id` 一致。更新资料后，手动修改 `updated`，它决定首页个人资料栏显示的日期。

### 添加一篇论文

在 [论文数据](_data/publications.yml) 里复制一条最相近的记录，先换成唯一的 `id`，再替换题目、作者、发表信息、原文链接和配图。下面用一篇已有论文说明常用字段，作者列表仅作节选。

```yaml
- id: sp3o
  title: "Rethinking Critic Learning in PPO: Understanding and Mitigating Value Flattening"
  authors: "Yizhuo Li*, Jianhao Yan*, …"
  venue: ICLR 2027
  role: Co-first author
  paper: https://arxiv.org/abs/2609.18708
  code: https://github.com/Dodojordi/SP3O
  thumbnail: assets/images/sp3o.png
  figure_alt: "Figure 1 from the paper on value flattening in PPO."
```

- **分组和顺序**由[论文列表模板](_includes/publications.html)控制。`role: Co-first author` 进入第一组，其他记录进入合作者组。组内优先展示 `venue` 含 `Technical report` 或 `Tech report` 的记录，同类论文沿用 YAML 中的顺序。
- **作者标记**沿用论文署名。`*` 表示共同贡献，SU-01 中表示核心贡献者，`‡` 表示项目负责人，`†` 表示通讯作者。
- **配图**使用论文的 Figure 1。把图片放在 [`assets/images/`](assets/images/)，在 `figure_alt` 里写清图中比较的内容。预览时点击缩略图，确认放大后仍能读清图例。
- **资源按钮**按需填写 `project`、`code`、`model`、`dataset` 和 `press`。不用的字段直接删掉。Star 数是手动记录的快照，更新 `stars` 后同步修改配置中的 `stars_updated`。

## 写博客

可以把材料交给 Codex，使用[中文写作提示词](_writing/prompt.md)起草，也可以从[文章模板](_writing/template.md)开始。下面以一篇讨论奖励设计的随记为例。

```sh
cp _writing/template.md _drafts/reward-design.md
bundle exec jekyll serve --drafts --destination /tmp/yl-blog-preview --port 4001
```

打开[草稿预览](http://127.0.0.1:4001/blog/)。这个命令使用独立的输出目录，不会把草稿写进常规预览。文章开头的两条 `---` 之间填写元数据，下面用 Markdown 写正文。

```yaml
---
title: "奖励变高了，为什么答案没有变好？"
lang: zh-Hans
kind: notes
summary: "通过一个例子，区分训练奖励和最终评测指标。"
tags: ["Reinforcement Learning"]
keywords: ["PPO", "reward design"]
---
```

- **随记**用 `kind: notes`，适合写个人经历、实验记录和想法。**Paper 阅读**用 `kind: papers`，可以再填 `paper` 原文链接和 `paperDate` 论文版本日期。
- 英文文章用 `lang: en`。读者能点击 `tags` 筛选文章。`keywords` 只用于搜索，适合填写缩写、模型名和同义词。
- 公式用 `$$` 包住，独立公式的两组 `$$` 各占一行。代码块注明语言即可高亮。图片路径可写成 `![实验结果](/assets/blog/reward-design/results.webp)`，列表封面可用 `cover` 指定。
- 图片放入 `assets/blog/<文章短名>/` 后，即使正文仍是草稿，图片也可能单独发布。未公开的材料放在 `blog-local/`，这个目录已从 Git 和站点构建中排除。

### 把草稿收录到博客

确认内容后，将文件移到 `_posts/`，文件名前加上收录日期。以下日期仅为示例。

```sh
mv _drafts/reward-design.md _posts/2026-12-18-reward-design.md
```

文章地址为 `/blog/posts/reward-design/`。短名由小写英文字母、数字和短横线组成，全站唯一。改日期不会改变链接，改短名会同时改变链接和点赞记录的归属。未来日期的文章要等到相应日期后重新构建，才会出现在站点中。

列表按收录日期倒序排列，同一天再按论文版本日期排序，每页 10 篇。筛选后复制地址栏链接即可分享当前结果。RSS 位于 `/blog/feed.xml`，收录最近 20 篇。

## 构建检查与发布

```sh
bundle exec jekyll build --safe --strict_front_matter
bundle exec ruby _tools/check_blog.rb
```

[检查脚本](_tools/check_blog.rb)会核对文章标题、分类、短名、文章链接和 RSS 顺序。单篇 Markdown 上限为 256 KiB，博客图片上限为 300 KiB，SVG 上限为 100 KiB。论文 PDF 和视频建议直接链接到原始来源。

[GitHub Actions](.github/workflows/blog-check.yml) 在推送和拉取请求时执行构建检查，不负责部署。把修改推到私仓只会保存源码。启用公开托管前，先核对邮箱、微信二维码和头像等可公开访问的内容。根目录的 `CV.pdf` 已排除在构建之外。

## 可选功能

| 功能 | 配置与行为 |
| --- | --- |
| 浏览量 | [Hits](https://hits.sh/) 在正式站点页脚显示累计浏览量。刷新可能重复计数，不能据此推算独立访客数。 |
| Google Analytics | 在 `_config.yml` 中设置 `google_analytics_id`，留空时不加载。 |
| 随记点赞 | `note_likes: true` 启用 [Count API](https://countapi.mileshilliard.com/)，无需注册。只有随记显示 Like 和 Unlike，Paper 阅读不显示。 |

正式站点的每篇随记有两个公开计数，分别累计点赞和取消，页面显示两者之差。页面打开、切回标签页或操作按钮时同步。浏览器在本地保存点赞状态，不向计数服务发送个人标识。服务会收到网络请求和文章短名。清除浏览器数据或更换设备后可以重新点赞，公开计数也可能被人为修改，因此只用于展示。

本地预览的按钮标有 Local preview，仅在当前浏览器模拟切换，不会给正式文章计票。访问统计也只在正式域名启用。

## 资源与许可

Jekyll 配置基于 [AcadHomepage](https://github.com/RayeRen/acad-homepage.github.io)，保留 [MIT 许可](LICENSE)。公式由本地 [MathJax](assets/mathjax/LICENSE.txt) 渲染。字体许可见 [Lobster](assets/fonts/lobster-LICENSE.txt) 和 [Font Awesome / Academicons](assets/fonts/icons-LICENSE.txt)。校徽和机构标识归相应机构所有。

<details>
<summary>论文配图来源（Figure 1 所在页）</summary>

- [SP3O](https://arxiv.org/pdf/2609.18708#page=2)
- [SRE](https://arxiv.org/pdf/2611.35765#page=3)
- [SU01](https://arxiv.org/pdf/2605.13301#page=1)
- [SETCON](https://arxiv.org/pdf/2605.20110#page=2)
- [SIMPLEOPD](https://arxiv.org/pdf/2608.14277#page=1)
- [OMIBENCH](https://arxiv.org/pdf/2604.20806#page=2)
- [COMBENCH](https://arxiv.org/pdf/2606.10479#page=2)
- [P1-VL](https://arxiv.org/pdf/2602.09443#page=1)
- [P1](https://arxiv.org/pdf/2511.13612#page=1)

</details>
