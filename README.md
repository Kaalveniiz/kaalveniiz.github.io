# kaalveniiz.net

Hugo source and generated GitHub Pages files for <https://kaalveniiz.net/>.

## Folder structure

| Path | Purpose |
| --- | --- |
| `content/posts/` | Blog posts in Markdown, including their title, date, slug, and tags. |
| `content/about.md`, `content/stats.md`, `content/tafl.md` | About, visitor statistics, and Tafl pages. |
| `content/archive/_index.md` | Enables the archive section. |
| `layouts/index.html` | Home page template. |
| `layouts/_default/` | Shared page frame, individual pages, topics, statistics, and Tafl templates. |
| `layouts/posts/`, `layouts/archive/` | Latest-post and archive templates. |
| `layouts/partials/` | Navigation and post-list templates shared by other pages. |
| `static/` | Source CSS, JavaScript, and custom-domain file (`CNAME`). Hugo copies these into the published site. |
| `tools/editor.html` | Browser editor used to create posts and save images. |
| `cloudflare-analytics/` | Worker source, D1 database schema, configuration, and deployment instructions for the Stats page. |
| `.github/workflows/hugo-pages.yml` | Builds with Hugo 0.128.2 and commits generated files to the repository root. |
| `config.toml` | Site title, URL, description, post URLs, tags, and analytics endpoint. RSS is disabled. |

The following root paths are **generated, published files**. Keep them for the current GitHub Pages deployment, but edit their sources above:

- `about/`, `archive/`, `posts/`, `stats/`, `tafl/`, `tags/`
- `css/`, `js/`
- `index.html`, `sitemap.xml`, `CNAME`

`public/` is disposable local build output and is ignored by Git. Hugo recreates it when you run `hugo`. Hugo and Wrangler may also create ignored build locks and caches. No local `node_modules/` installation is needed to build the blog.

## Create and publish a post

1. Open `tools/editor.html` in your browser.
2. Enter the title, date, tags, and content. The default slug combines the title with a timestamp. Leave Draft mode unchecked to publish.
3. Add images if needed, then generate and download the Markdown into `content/posts/`. For manual saves, copy images into `static/images/` using the names shown in the editor.
4. Alternatively, use **Connect Repo Folder** and **Save To Repo** to write the post and images directly. This requires Chrome or Edge in a secure context, such as `http://localhost`.
5. Preview with `hugo server -D`. The `-D` option includes drafts; normal builds exclude them.
6. Commit and push to `main`. GitHub Actions builds the site and commits the generated files; GitHub Pages serves the repository root.

For a local editor with folder access, run this from the repository root:

```bash
python3 -m http.server 8000 --bind 127.0.0.1
```

Then open <http://localhost:8000/tools/editor.html>.

The editor writes its own front matter. It does not use Hugo archetypes. The unused `archetypes/default.md` (a starter template for `hugo new`) and terminal helper were removed in favor of this authoring workflow.

### Post filenames and dates

Keep all posts directly in `content/posts/`. Use lowercase, hyphen-separated filenames in the form `topic-DDMM-YYYY.md`, with the day, month, and year taken from the post's `date`: for example, `frea-0312-2026.md`, `eduroam-3108-2026.md`, or `samd-chapter-1-0906-2026.md`. Always include the year so recurring topics remain distinct across years. Include a chapter number or short subject when several posts share a topic and date.

The editor still saves using the slug as the filename; rename the downloaded or saved Markdown file to this convention. When reorganizing an existing post, change only its filename. Keep its front matter and body intact: `slug` preserves the public URL, and `date` preserves its publication date and archive placement. Preserve `lastmod` too if one is present. The current posts have no explicit `lastmod`; their sitemap modification dates use the existing publication dates. GitHub will record the rename as a new repository change, but this does not change the dates shown on the blog.

## Build

```bash
hugo
```

Use Hugo 0.128.2 to match deployment. The templates also build with the locally installed Hugo 0.161.1. The single home page template is `layouts/index.html`; the duplicate `layouts/_default/home.html` and unused generic list fallback were removed.

## Analytics

Analytics is enabled in `config.toml` through the configured Cloudflare Worker endpoint. The Stats page displays human visitor estimates and aggregate AI reads for the last completed Hong Kong day and overall through that day.

`static/js/analytics.js` sends visitor events and loads statistics. `cloudflare-analytics/` contains the backend used by this integration. See [its README](cloudflare-analytics/README.md) for database and Worker setup. An empty `analytics_endpoint` disables requests.
