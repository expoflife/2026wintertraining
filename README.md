# 2026 Winter Training

Schedule, study questions and Zoom details in English, Español and 简体中文.

## Turn the site on (once)
Settings → Pages → Source: "Deploy from a branch" → Branch: `main`, folder `/ (root)` → Save.
After a minute or two it is live at https://expoflife.github.io/2026wintertraining/

## Update it
- **Zoom or schedule:** edit `content.js` (instructions are inside).
- **Study questions:** upload the PDF to the `pdfs` folder, named `m3-en.pdf`, `m3-es.pdf` or `m3-zh.pdf` (message number, then language). Then add a line such as `3: ["en", "es", "zh"],` under QUESTIONS in `content.js`.

`pdfjs/` is Mozilla's PDF viewer library. Leave it as is.

## Handy links
- `?lang=en`, `?lang=es` or `?lang=zh` opens straight in that language
- `#m2` opens straight to Message 2 (for example `?lang=zh#m2`)
- `schedule.html` is the full schedule. The home page shows today's meetings, or the next training day.
