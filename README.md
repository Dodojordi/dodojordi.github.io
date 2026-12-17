# Yizhuo Li · Academic homepage

This is a local Jekyll source tree for `dodojordi.github.io`. It follows [Zhixiong Zhang’s homepage](https://rookiexiong7.github.io/) in layout and typography. The contact links, publications, education and experience are specific to Yizhuo Li.

## Editing

- [\_config.yml](_config.yml) contains the name, contact information and update date. Set `author.wechat_qr` to the local QR code image path to enable the WeChat button. Set `author.avatar` to a relative image path such as `assets/images/profile.jpg` to show a portrait. Omit the field to hide the photograph.
- [\_pages/about.md](_pages/about.md) contains the biography, education, internship and awards.
- [\_data/publications.yml](_data/publications.yml) contains the papers. The role `Co-first author` selects the first group. Within each group, entries with `Technical report` or `Tech report` in the venue appear first. Reports and other papers each retain their order in the data file. Each entry has a Figure 1 thumbnail and descriptive alternative text. Author markers `*`, `‡` and `†` denote equal contribution (core contributors for SU-01), project lead and correspondence. GitHub star counts are a snapshot from December 17, 2026.
- The local CV is excluded from the website build.

## Local preview

The live site displays an approximate page-view count from [Hits](https://hits.sh/). Reloads can count more than once. Set `google_analytics_id` in `_config.yml` to the GA4 web stream measurement ID to enable Analytics. An empty ID disables it. Both integrations run only on the configured site origin. Local and offline previews do not send tracking requests.

With Ruby and Bundler installed, run `bundle install` and `bundle exec jekyll serve`. Visit [the local preview](http://127.0.0.1:4000/). Restart Jekyll after changing the site configuration. Use `bundle exec jekyll build --safe` to build the static site in `_site/`.

## Credits

The Jekyll setup was adapted from [AcadHomepage](https://github.com/RayeRen/acad-homepage.github.io) under the [MIT license](LICENSE). The current layout follows [Zhixiong Zhang’s reference page](https://rookiexiong7.github.io/). The university and laboratory marks belong to the respective institutions.

Each paper uses its own Figure 1, rendered from the linked PDF. Select a thumbnail to enlarge the figure.

- [SP3O](https://arxiv.org/pdf/2609.18708#page=2)
- [SRE](https://arxiv.org/pdf/2611.35765#page=3)
- [SU01](https://arxiv.org/pdf/2605.13301#page=1)
- [SETCON](https://arxiv.org/pdf/2605.20110#page=2)
- [SIMPLEOPD](https://arxiv.org/pdf/2608.14277#page=1)
- [OMIBENCH](https://arxiv.org/pdf/2604.20806#page=2)
- [COMBENCH](https://arxiv.org/pdf/2606.10479#page=2)
- [P1-VL](https://arxiv.org/pdf/2602.09443#page=1)
- [P1](https://arxiv.org/pdf/2511.13612#page=1)

The font files are distributed under the SIL Open Font License. See the licenses for [Lobster](assets/fonts/lobster-LICENSE.txt) and [Font Awesome and Academicons](assets/fonts/icons-LICENSE.txt). English text follows the reference page’s system font order of Georgia, Times New Roman and serif.
