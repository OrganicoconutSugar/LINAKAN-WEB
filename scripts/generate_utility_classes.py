#!/usr/bin/env python3
"""
Mechanical converter: strips inline `style="..."` attributes from HTML files
(including those inside <script> template strings) and emits one utility class
per unique declaration block in `assets/css/generated.css`.

Usage:
  python3 scripts/generate_utility_classes.py
"""
import re
import os
import glob

ROOT = os.path.join(os.path.dirname(__file__), "..")
HTML_FILES = (
    glob.glob(os.path.join(ROOT, "**/*.html"), recursive=True)
)

# Skip files inside node_modules / vendor if any
HTML_FILES = [f for f in HTML_FILES if "node_modules" not in f]

CSS_OUT = os.path.join(ROOT, "assets/css/generated.css")
CSS_BODY = []
CLASS_MAP = {}
_counter = [0]


def _norm_decl(decl: str) -> str:
    # Normalize whitespace and trailing semicolon
    parts = []
    for p in decl.split(";"):
        p = p.strip()
        if p:
            parts.append(p)
    return ";".join(parts)


def _class_for(decl: str) -> str:
    key = _norm_decl(decl)
    if key not in CLASS_MAP:
        _counter[0] += 1
        cls = f"u-{_counter[0]}"
        CLASS_MAP[key] = cls
        CSS_BODY.append(f".{cls} {{ {key}; }}")
    return CLASS_MAP[key]


TAG_RE = re.compile(r"<[a-zA-Z][^<>]*>", re.S)
STYLE_RE = re.compile(r"""style=(["'])([\s\S]*?)\1""")
CLASS_RE = re.compile(r"""class=(["'])([\s\S]*?)\1""")


def transform_tag(tag: str) -> str:
    m = STYLE_RE.search(tag)
    if not m:
        return tag

    decl = m.group(2)
    cls = _class_for(decl)

    # Remove the entire style attribute (preserve surrounding spaces)
    tag = (
        tag[: m.start()]
        + tag[m.end() :]
    )
    tag = re.sub(r"\s{2,}", " ", tag)  # collapse double spaces left

    mc = CLASS_RE.search(tag)
    if mc:
        existing = mc.group(2).strip()
        merged = f"{cls} {existing}" if existing else cls
        tag = tag[: mc.start()] + f'class="{merged}"' + tag[mc.end() :]
    else:
        # insert class="" right before closing >
        tag = tag[:-1].rstrip() + f' class="{cls}">'
    return tag


def transform_file(path: str) -> int:
    with open(path, "r", encoding="utf-8") as f:
        src = f.read()
    changed = 0

    def tag_repl(match):
        nonlocal changed
        new = transform_tag(match.group(0))
        if new != match.group(0):
            changed += 1
        return new

    new_src = TAG_RE.sub(tag_repl, src)
    if new_src != src:
        with open(path, "w", encoding="utf-8") as f:
            f.write(new_src)
    return changed


def main():
    total = 0
    for f in HTML_FILES:
        total += transform_file(f)

    with open(CSS_OUT, "w", encoding="utf-8") as f:
        f.write("/* Auto-generated utility classes from inline styles */\n")
        f.write("\n".join(CSS_BODY) + "\n")

    print(f"Converted {total} tags across {len(HTML_FILES)} files -> {len(CLASS_MAP)} classes")


if __name__ == "__main__":
    main()