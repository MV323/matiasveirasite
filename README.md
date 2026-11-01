# matiasveira.com

Personal site of Matias Veira, in English, Spanish and German. Built with
[Hugo](https://gohugo.io) and hosted on Netlify: every push to GitHub
triggers a new build and deploy, so editing a file on GitHub is enough to
update the live site (it takes about a minute).

## Where things are

| To change…                          | Edit                                      |
|-------------------------------------|-------------------------------------------|
| Homepage text (intro, expertise, bio, contact text) | `content/_index.en.md`, `_index.es.md`, `_index.de.md` |
| Email, LinkedIn, Impressum address  | `hugo.toml`, under `[params]`             |
| Menu, form labels, footer wording   | `i18n/en.toml`, `es.toml`, `de.toml`      |
| Impressum / privacy policy          | `content/legal-notice.*.md`, `content/privacy.*.md` |
| Photo                               | replace `static/images/matias-veira.jpg` (3:4 portrait) |
| Link preview image (LinkedIn, WhatsApp…) | `static/images/og.jpg` (1200 × 630)  |
| Colors and layout                   | `assets/css/main.css`                     |

The bio is the text below the second `---` line in each `_index` file.
Everything above it is labelled settings; keep the indentation as it is.

## Writing a post

1. In `content/blog/`, create a folder named after the post, in lowercase
   with hyphens, for example `legal-advice-before-you-start`. The folder
   name becomes the web address.
2. Inside it, create `index.en.md` (and `index.es.md` / `index.de.md` for
   translations). Copy the header from `content/blog/example-post/index.en.md`.
3. Write the post, set `draft: false`, and commit.

On GitHub you can do all of this in the browser: open `content/blog`,
click **Add file → Create new file**, and type
`legal-advice-before-you-start/index.en.md` as the name (the slash
creates the folder).

The Writing section and its menu link appear automatically once the first
post is published. A post that exists in only one language is still listed
in the other two, labelled with its language.

## Preview on your own computer (optional)

Install Hugo, then run `hugo server` in this folder and open the address it
prints. Drafts are hidden unless you run `hugo server -D`.

## Netlify settings

- Build settings come from `netlify.toml`; nothing needs setting in the UI.
- Contact form: in Netlify, **Forms → Enable form detection** (once).
  Submissions appear under Forms; add an email notification there.
- Visitors to the bare domain are sent to `/de/`, `/es/` or `/en/` based on
  their browser language.
