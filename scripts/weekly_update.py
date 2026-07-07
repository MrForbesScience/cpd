from __future__ import annotations

import datetime as dt
import html
import json
import re
import sys
import urllib.request
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
DATA_FILE = ROOT / "data.js"

SOURCES = [
    {
        "type": "Weekly EEF check",
        "fallback_title": "EEF latest news and blogs",
        "url": "https://educationendowmentfoundation.org.uk/news",
        "fallback_why": "EEF publishes updates, blogs, implementation resources, and announcements that often translate research into classroom practice.",
        "departmentUse": "Use as a department meeting standing item: one colleague brings a new EEF item and explains whether it changes planning, assessment, feedback, or routines.",
        "focus": "Evidence, feedback, assessment, adaptive teaching, routines",
    },
    {
        "type": "Weekly science CPD check",
        "fallback_title": "STEM Learning Secondary Science CPD",
        "url": "https://www.stem.org.uk/secondary-science",
        "fallback_why": "STEM Learning is a strong UK source for subject-specific science CPD, courses, resources, and professional networks.",
        "departmentUse": "Check for biology, chemistry, physics, practical work, leadership, technician, SEND, and early-career teacher CPD opportunities.",
        "focus": "Science CPD, subject knowledge, practical work, SEND, challenge",
    },
    {
        "type": "Weekly metacognition check",
        "fallback_title": "EEF Metacognition and Self-Regulated Learning",
        "url": "https://educationendowmentfoundation.org.uk/education-evidence/guidance-reports/metacognition",
        "fallback_why": "EEF guidance supports planning, monitoring, evaluating, modelling, and scaffolding pupil thinking.",
        "departmentUse": "Use for independent problem solving, revision routines, practical planning, exam-question debriefs, and modelling expert thinking.",
        "focus": "Metacognition, modelling, scaffolding, adaptive teaching, expert instruction",
    },
    {
        "type": "Weekly science evidence check",
        "fallback_title": "Ofsted science subject report",
        "url": "https://www.gov.uk/government/publications/finding-the-optimum-the-science-subject-report",
        "fallback_why": "Ofsted's science subject report is useful for discussing strengths and common weaknesses in science curriculum and implementation.",
        "departmentUse": "Use as a department audit prompt alongside book looks, assessment analysis, practical work planning, and pupil voice.",
        "focus": "Science curriculum, planning, assessment, practical work, implementation",
    },
    {
        "type": "Weekly assessment check",
        "fallback_title": "Evidence Based Education",
        "url": "https://evidencebased.education/",
        "fallback_why": "Evidence Based Education is a respected source for assessment, responsive teaching, and great teaching evidence.",
        "departmentUse": "Use for refining assessment practice, questioning, formative assessment, and department CPD cycles.",
        "focus": "Assessment, questioning, responsive teaching, feedback",
    },
]


def monday_for(date: dt.date) -> dt.date:
    return date - dt.timedelta(days=date.weekday())


def format_label(monday: dt.date) -> tuple[str, str]:
    day = monday.day
    month = monday.strftime("%B")
    short_month = monday.strftime("%b")
    return f"Week beginning {day} {month} {monday.year}", f"{day} {short_month} {monday.year}"


def fetch_metadata(url: str) -> tuple[str | None, str | None]:
    request = urllib.request.Request(
        url,
        headers={
            "User-Agent": "ScienceTeachingStrategyHub/1.0 (+https://github.com/)",
            "Accept": "text/html,application/xhtml+xml",
        },
    )
    try:
        with urllib.request.urlopen(request, timeout=20) as response:
            raw = response.read(250_000).decode("utf-8", errors="ignore")
    except Exception:
        return None, None

    title_match = re.search(r"<title[^>]*>(.*?)</title>", raw, flags=re.I | re.S)
    title = clean_html(title_match.group(1)) if title_match else None

    desc_match = re.search(
        r'<meta[^>]+name=["\']description["\'][^>]+content=["\'](.*?)["\']',
        raw,
        flags=re.I | re.S,
    )
    if not desc_match:
        desc_match = re.search(
            r'<meta[^>]+property=["\']og:description["\'][^>]+content=["\'](.*?)["\']',
            raw,
            flags=re.I | re.S,
        )
    description = clean_html(desc_match.group(1)) if desc_match else None
    return title, description


def clean_html(value: str) -> str:
    value = re.sub(r"<[^>]+>", " ", value)
    value = html.unescape(value)
    return re.sub(r"\s+", " ", value).strip()


def trim(value: str, limit: int = 220) -> str:
    if len(value) <= limit:
        return value
    return value[: limit - 1].rsplit(" ", 1)[0] + "."


def build_updates() -> list[dict[str, str]]:
    updates = []
    for source in SOURCES:
        title, description = fetch_metadata(source["url"])
        why = description or source["fallback_why"]
        updates.append(
            {
                "type": source["type"],
                "title": title or source["fallback_title"],
                "why": trim(why),
                "departmentUse": source["departmentUse"],
                "url": source["url"],
                "focus": source["focus"],
            }
        )
    return updates


def insert_week(text: str, week: dict) -> str:
    if f'label: "{week["label"]}"' in text or f'"label": "{week["label"]}"' in text:
        print(f'{week["label"]} already exists; nothing to add.')
        return text

    marker = "      weeks: [\n"
    if marker not in text:
        raise RuntimeError("Could not find the new-updates weeks array in data.js")

    serialised = json.dumps(week, indent=10, ensure_ascii=False)
    serialised = re.sub(r"^ {10}", "        ", serialised, flags=re.M)
    return text.replace(marker, marker + serialised + ",\n", 1)


def main() -> int:
    today = dt.date.today()
    monday = monday_for(today)
    label, short_label = format_label(monday)
    text = DATA_FILE.read_text(encoding="utf-8")
    if f'label: "{label}"' in text or f'"label": "{label}"' in text:
        print(f"{label} already exists; nothing to add.")
        return 0

    week = {
        "label": label,
        "shortLabel": short_label,
        "updates": build_updates(),
    }

    updated = insert_week(text, week)
    if updated != text:
        DATA_FILE.write_text(updated, encoding="utf-8", newline="\n")
        print(f"Added {label} to data.js")
    return 0


if __name__ == "__main__":
    sys.exit(main())
