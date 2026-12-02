"""Tests for study_reminder.py. Run: python -m unittest python/test_study_reminder.py (from the repo root)."""
import datetime as dt
import sys
import tempfile
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
import study_reminder as sr  # noqa: E402

CSV = "Day,Week,Topic,Focus,Project,Resource Name,Resource URL\n1,Phase 1,Setup,Install Python,,Study Companion,http://localhost:3001/#lesson/py01l1\n2,Phase 1,Basics,\"Variables, types\",,,\n"


class ReminderTests(unittest.TestCase):
    def setUp(self):
        self.dir = tempfile.TemporaryDirectory()
        self.path = Path(self.dir.name) / "timetable.csv"
        self.path.write_text(CSV, encoding="utf-8")

    def tearDown(self):
        self.dir.cleanup()

    def test_load(self):
        plan = sr.load_plan(self.path)
        self.assertEqual(sorted(plan), [1, 2])
        self.assertEqual(plan[2]["Focus"], "Variables, types")

    def test_plan_day(self):
        self.assertEqual(sr.plan_day(dt.date(2026, 12, 7), dt.date(2026, 12, 7)), 1)
        self.assertEqual(sr.plan_day(dt.date(2026, 12, 7), dt.date(2026, 12, 10)), 4)

    def test_messages(self):
        plan = sr.load_plan(self.path)
        title, body = sr.message(plan, 1)
        self.assertIn("Day 1/2", title)
        self.assertIn("#lesson/py01l1", body)
        self.assertIn("starts in 2", sr.message(plan, -1)[1])
        self.assertIn("complete", sr.message(plan, 3)[1])

    def test_missing_columns(self):
        self.path.write_text("Day,Topic\n1,x\n", encoding="utf-8")
        with self.assertRaises(SystemExit):
            sr.load_plan(self.path)


if __name__ == "__main__":
    unittest.main()
