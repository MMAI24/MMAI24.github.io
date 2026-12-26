# MMAI Lab homepage

Source of the [Multimedia AI Lab](https://mmai.yonsei.ac.kr/) website at Yonsei University, built with [Jekyll](https://jekyllrb.com/) and [al-folio](https://github.com/alshedivat/al-folio) v1.2.

## Where things are

| What                                                           | Where                                                                                                                                                   |
| -------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Pages                                                          | `_pages/`                                                                                                                                               |
| Members                                                        | `_members/`, photos in `assets/img/members/`                                                                                                            |
| Research areas                                                 | `_research/`, images in `assets/img/research/`                                                                                                          |
| News                                                           | `_news/`                                                                                                                                                |
| Publications                                                   | `_bibliography/papers.bib`                                                                                                                              |
| CV                                                             | `_data/cv.yml`                                                                                                                                          |
| Social links                                                   | `_data/socials.yml`                                                                                                                                     |
| Site settings                                                  | `_config.yml`                                                                                                                                           |
| Home page                                                      | text and scrolling figures (`gallery`: images, GIFs, or MP4 videos) in `_pages/about.md`, layout in `_layouts/home.liquid`, style in `_sass/_home.scss` |
| Lab colors, fonts, background, navigation bar and footer style | `_sass/_lab.scss`                                                                                                                                       |
| Changed theme files                                            | `_includes/header.liquid` (logo, menu), `_includes/footer.liquid` (lab footer), `assets/css/main.scss` (loads our styles)                               |

Everything else in the theme (layouts, scripts, styles) comes from the `al_*` gems pinned in `Gemfile`. A file in this repository with the same path as a theme file replaces it, so prefer the standard theme style and add such files only when needed. They are tracked in `.al-folio-overrides.yml`.

## Preview locally

```bash
bundle install
bundle exec jekyll serve
```

Ruby 3.3 and ImageMagick are required. Pushing to `main` deploys the site.

## Update the theme

1. Copy the new `al_*` versions from the [al-folio Gemfile](https://github.com/alshedivat/al-folio/blob/main/Gemfile) into `Gemfile`, then run `bundle install`. `bundle update` alone does not move pinned versions.
2. Run `bundle exec al-folio upgrade audit` and `bundle exec al-folio upgrade overrides audit`.
3. If a theme file that we replaced has changed, compare it with `bundle exec al-folio upgrade overrides diff <file>`, then record the review with `overrides accept <file>`.
