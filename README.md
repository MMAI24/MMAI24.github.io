# MMAI Lab homepage

Source of the [Multimedia AI Lab](https://mmai.yonsei.ac.kr/) website at Yonsei University, built with [Jekyll](https://jekyllrb.com/) and [al-folio](https://github.com/alshedivat/al-folio) v1.2.

## Where things are

| What                    | Where                                                           |
| ----------------------- | --------------------------------------------------------------- |
| Pages                   | `_pages/`                                                       |
| Members                 | `_members/`, photos in `assets/img/members/`                    |
| Research areas          | `_research/`, images in `assets/img/research/`                  |
| News                    | `_news/`                                                        |
| Publications            | `_bibliography/papers.bib`                                      |
| CV                      | `assets/json/resume.json`                                       |
| Social links            | `_data/socials.yml`                                             |
| Site settings           | `_config.yml`                                                   |
| Lab colors and styles   | `_sass/_lab.scss`, `_sass/_members.scss`                        |
| Changed theme templates | `_layouts/`, `_includes/` (listed in `.al-folio-overrides.yml`) |

Everything else in the theme (layouts, scripts, styles) comes from the `al_*` gems pinned in `Gemfile`. A file in this repository with the same path as a theme file replaces it.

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
