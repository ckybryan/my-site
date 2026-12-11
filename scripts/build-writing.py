#!/usr/bin/env python3
"""Build the field notes pages from the markdown in writing/.

Each note is writing/<slug>.md with a small frontmatter block, then markdown.
This writes public/writing/<slug>/index.html plus the index at public/writing/index.html.

Supported body syntax, deliberately small:
  ## / ###          headings
  blank-line        paragraph break
  - item            unordered list
  1. item           ordered list
  > quote           blockquote
  :::cards ... :::  label :: body pairs, rendered as a table of decisions
  **bold**          bold inline
  `code`            code inline
  [text](url)       link
"""

import html
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "writing"
OUT = ROOT / "public" / "writing"

PAGE = """<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>{title} | Bryan Chan</title>
    <meta name="description" content="{summary}" />
    <meta property="og:title" content="{title}" />
    <meta property="og:description" content="{summary}" />
    <meta property="og:type" content="article" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Geist:wght@300;400;500;600;700&family=Geist+Mono:wght@400;500&display=swap"
      rel="stylesheet"
    />
    <style>
{style}
    </style>
  </head>
  <body>
    <div class="wrap">
      <nav class="topbar">
        <a href="/">Bryan Chan</a>
        <a href="/writing/">Field notes</a>
      </nav>

      <header class="post">
        <p class="label">{label}</p>
        <h1>{title}</h1>
        <p class="standfirst">{standfirst}</p>
        <div class="meta">
          <span>{date}</span>
          <span>{context}</span>
        </div>
      </header>

      <article>
{body}
      </article>

      <footer class="post">
        <a href="/writing/#{slug}">All field notes</a>
        <a href="/#track">Back to the track record</a>
      </footer>
    </div>
  </body>
</html>
"""

INDEX = """<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Field notes | Bryan Chan</title>
    <meta
      name="description"
      content="Longer versions of the dated milestones on my roadmap: the problem, the build, the decisions that mattered, and what I would change."
    />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=Geist:wght@300;400;500;600;700&family=Geist+Mono:wght@400;500&display=swap"
      rel="stylesheet"
    />
    <style>
{style}
    </style>
  </head>
  <body>
    <div class="wrap">
      <nav class="topbar">
        <a href="/">Bryan Chan</a>
        <a href="/#roadmap">Roadmap</a>
      </nav>

      <header class="list">
        <p class="label">Field notes</p>
        <h1>Shipped, told properly.</h1>
        <p class="standfirst">
          Each dated milestone on my roadmap has a longer version here: the problem it solved, what the
          build actually was, the decisions that mattered, and what I would change.
        </p>
      </header>

      <ol class="notes">
{entries}
      </ol>

      <p class="more">
        {count} notes so far, one per milestone, newest first. The rest of the roadmap follows as each one
        gets written up.
      </p>

      <footer class="list">
        <a href="/">Back to bryan.wtf</a>
      </footer>
    </div>
  </body>
</html>
"""

INDEX_ENTRY = """        <li id="{slug}">
          <a class="entry" href="/writing/{slug}/">
            <span class="d">{date}</span>
            <div>
              <h2>{title}</h2>
              <p>{summary}</p>
            </div>
          </a>
        </li>"""


def inline(text: str) -> str:
    text = html.escape(text, quote=False)
    text = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", text)
    text = re.sub(r"`(.+?)`", r"<code>\1</code>", text)
    text = re.sub(
        r"\[(.+?)\]\((.+?)\)",
        lambda m: '<a href="%s">%s</a>' % (m.group(2), m.group(1)),
        text,
    )
    return text


def render_body(md: str) -> str:
    lines = md.strip("\n").split("\n")
    out = []
    i = 0
    while i < len(lines):
        line = lines[i]
        stripped = line.strip()

        if not stripped:
            i += 1
            continue

        if stripped.startswith(":::"):
            kind = stripped.strip(":").strip()
            i += 1
            rows = []
            while i < len(lines) and not lines[i].strip().startswith(":::"):
                row = lines[i].strip()
                if row:
                    label, _, body = row.partition("::")
                    rows.append((label.strip(), body.strip()))
                i += 1
            i += 1
            out.append('        <div class="cards">')
            for label, body in rows:
                out.append(
                    '          <div class="card"><span class="k">%s</span>'
                    '<span class="v">%s</span></div>' % (inline(label), inline(body))
                )
            out.append("        </div>")
            continue

        if stripped.startswith("### "):
            out.append("        <h3>%s</h3>" % inline(stripped[4:]))
            i += 1
            continue

        if stripped.startswith("## "):
            out.append("        <h2>%s</h2>" % inline(stripped[3:]))
            i += 1
            continue

        if stripped.startswith(">"):
            quote = []
            while i < len(lines) and lines[i].strip().startswith(">"):
                quote.append(lines[i].strip()[1:].strip())
                i += 1
            out.append("        <blockquote><p>%s</p></blockquote>" % inline(" ".join(quote)))
            continue

        if re.match(r"^- ", stripped):
            items = []
            while i < len(lines) and re.match(r"^\s*- ", lines[i]):
                items.append(lines[i].strip()[2:])
                i += 1
            out.append("        <ul>")
            for item in items:
                out.append("          <li>%s</li>" % inline(item))
            out.append("        </ul>")
            continue

        if re.match(r"^\d+\. ", stripped):
            items = []
            while i < len(lines) and re.match(r"^\s*\d+\. ", lines[i]):
                items.append(re.sub(r"^\s*\d+\. ", "", lines[i]))
                i += 1
            out.append("        <ol>")
            for item in items:
                out.append("          <li>%s</li>" % inline(item))
            out.append("        </ol>")
            continue

        para = []
        while i < len(lines):
            current = lines[i].strip()
            if (
                not current
                or current.startswith("#")
                or current.startswith(">")
                or current.startswith(":::")
                or re.match(r"^- ", current)
                or re.match(r"^\d+\. ", current)
            ):
                break
            para.append(current)
            i += 1
        out.append("        <p>%s</p>" % inline(" ".join(para)))

    return "\n".join(out)


def parse_note(path: Path):
    raw = path.read_text()
    if not raw.startswith("---"):
        raise SystemExit("%s: missing frontmatter" % path)
    _, front, body = raw.split("---", 2)
    meta = {}
    for line in front.strip().split("\n"):
        if not line.strip():
            continue
        key, _, value = line.partition(":")
        meta[key.strip()] = value.strip()
    return meta, body


def main():
    style = (Path(__file__).resolve().parent / "writing-style.css").read_text().strip()
    notes = []
    for path in sorted(SRC.glob("*.md")):
        meta, body = parse_note(path)
        slug = path.stem
        page = PAGE.format(
            title=html.escape(meta["title"]),
            summary=html.escape(meta["summary"], quote=True),
            label=html.escape(meta.get("label", "Field note")),
            standfirst=html.escape(meta.get("standfirst", "")),
            date=html.escape(meta["date"]),
            context=html.escape(meta.get("context", "")),
            slug=slug,
            body=render_body(body),
            style=style,
        )
        target = OUT / slug / "index.html"
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text(page)
        notes.append((meta["date"], slug, meta))
        print("wrote %s" % target.relative_to(ROOT))

    notes.sort(key=lambda n: (n[0], n[1]), reverse=True)
    entries = "\n".join(
        INDEX_ENTRY.format(
            slug=slug,
            date=html.escape(meta["date"]),
            title=html.escape(meta["title"]),
            summary=html.escape(meta["summary"]),
        )
        for _, slug, meta in notes
    )
    (OUT / "index.html").write_text(
        INDEX.format(style=style, entries=entries, count=len(notes))
    )
    print("wrote %s (%d notes)" % ((OUT / "index.html").relative_to(ROOT), len(notes)))


if __name__ == "__main__":
    sys.exit(main())
