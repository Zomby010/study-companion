"""
Study Companion daily reminder
==============================
Reads timetable.csv (download it from the app: Planner -> Download timetable.csv),
works out which plan day today is, and shows a reminder. Standard library only;
if `plyer` is installed you also get a desktop notification.

Usage:
    python study_reminder.py --start 2026-12-07               # print today's step once
    python study_reminder.py --start 2026-12-07 --at 09:00    # keep running, remind every day at 09:00
    python study_reminder.py --day 5                          # show plan day 5 (for testing)

The CSV columns are Day, Week, Topic, Focus, Project, Resource Name, Resource URL,
the same as the earlier main.py reminder, so either script can read it.
"""
from __future__ import annotations

import argparse
import csv
import datetime as dt
import sys
import time
from pathlib import Path

REQUIRED = {"Day", "Week", "Topic", "Focus"}


def load_plan(path: Path) -> dict[int, dict[str, str]]:
    """Return {day number: row}. Exits with a clear message if the file is missing or wrong."""
    if not path.exists():
        sys.exit(f"[error] {path} not found. Download it from the app's Planner page.")
    with path.open(newline="", encoding="utf-8") as f:
        reader = csv.DictReader(f)
        missing = REQUIRED - set(reader.fieldnames or [])
        if missing:
            sys.exit(f"[error] {path} is missing columns: {sorted(missing)}")
        plan = {}
        for line_no, row in enumerate(reader, start=2):
            try:
                plan[int(row["Day"])] = row
            except ValueError:
                print(f"[warn] line {line_no}: Day is not a number, skipped")
    return plan


def plan_day(start: dt.date, today: dt.date) -> int:
    """1 on the start date, 2 the day after, and so on (0 or less before the start)."""
    return (today - start).days + 1


def message(plan: dict[int, dict[str, str]], day: int) -> tuple[str, str]:
    if day < 1:
        return "Study Companion", f"Your plan starts in {1 - day} day(s). Get your editor ready!"
    if day not in plan:
        return "Study Companion", "Plan complete! Keep going with a capstone project."
    row = plan[day]
    title = f"Day {day}/{max(plan)} · {row['Topic']}"
    body = row["Focus"]
    if row.get("Resource URL"):
        body += f"\nOpen: {row['Resource URL']}"
    return title, body


def notify(title: str, body: str) -> None:
    print(f"\n{'=' * 60}\n  {title}\n  {body}\n{'=' * 60}\n")
    try:
        from plyer import notification  # optional: pip install plyer
        notification.notify(title=title, message=body[:250], app_name="Study Companion", timeout=15)
    except Exception:
        pass  # printing is enough when plyer is missing or the desktop refuses


def main(argv: list[str] | None = None) -> int:
    p = argparse.ArgumentParser(description="Daily reminder for your Study Companion plan.")
    p.add_argument("--csv", default=str(Path(__file__).with_name("timetable.csv")), help="path to timetable.csv")
    p.add_argument("--start", help="plan start date, YYYY-MM-DD (as set in the app's Planner)")
    p.add_argument("--at", help="HH:MM: keep running and remind every day at this time")
    p.add_argument("--day", type=int, help="show this plan day instead of today's")
    args = p.parse_args(argv)

    plan = load_plan(Path(args.csv))
    if args.day is None and not args.start:
        p.error("give --start YYYY-MM-DD (or --day N)")
    start = dt.date.fromisoformat(args.start) if args.start else None

    def remind() -> None:
        day = args.day if args.day is not None else plan_day(start, dt.date.today())
        notify(*message(plan, day))

    remind()
    if not args.at:
        return 0
    hh, mm = (int(x) for x in args.at.split(":"))
    print(f"[info] reminding every day at {args.at}. Ctrl+C to stop.")
    last = dt.date.today()
    while True:
        now = dt.datetime.now()
        if now.date() != last and (now.hour, now.minute) >= (hh, mm):
            last = now.date()
            remind()
        time.sleep(30)


if __name__ == "__main__":
    raise SystemExit(main())
