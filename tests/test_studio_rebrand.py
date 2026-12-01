"""The studio homepage is Dade-Made Studios, and the GTA archive still feeds the app."""

from __future__ import annotations

import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DISCLAIMER = (
    "Vice Codes Hub is an unofficial fan site and app. Not affiliated with, "
    "endorsed by, or sponsored by Rockstar Games or Take-Two Interactive. "
    "All trademarks belong to their owners."
)
LEGAL = (
    "privacy.html",
    "terms.html",
    "super-squad-dash/privacy.html",
    "super-squad-dash/terms.html",
    "vice-codes-hub/privacy.html",
    "vice-codes-hub/terms.html",
    "gloopernova/privacy.html",
    "gloopernova/terms.html",
    "parkcrown/privacy.html",
    "parkcrown/terms.html",
    "accessibility.html",
    "contact.html",
)
INVENTED = (
    "Project Okeechobee",
    "Miami Mirage",
    "Horizon Drift",
    "Crafting Worlds That Endure",
    "Join the Studio",
    "Coming Soon",
    "the ones the site already documents",
    "No store badges",
    "Four habits",
    "The work on this site is the work",
    "pages that already exist",
    "no longer the front page",
)


class StudioRebrandTest(unittest.TestCase):
    def test_homepage_is_the_studio_and_keeps_the_app_sentence(self) -> None:
        index = (ROOT / "index.html").read_text(encoding="utf-8")
        self.assertIn("Dade-Made Studios", index)
        self.assertNotIn("Alejandro Sanchez", index)
        self.assertNotIn("12818 SW 8th St", index)
        self.assertNotIn("33184", index)
        contact = (ROOT / "contact.html").read_text(encoding="utf-8")
        spanish = (ROOT / "es" / "contacto.html").read_text(encoding="utf-8")
        for page in (contact, spanish):
            self.assertNotIn("Alejandro Sanchez", page)
            self.assertNotIn("12818 SW 8th St", page)
            self.assertNotIn("33184", page)
            self.assertIn("mdecoded303@gmail.com", page)
        for name in ("privacy.html", "terms.html"):
            legal = (ROOT / name).read_text(encoding="utf-8")
            self.assertIn("12818 SW 8th St #1068", legal)
        self.assertIn("unofficial fan-made companion app", index)
        self.assertIn("Vice Codes Hub", index)
        self.assertIn("https://apps.apple.com/us/app/super-squad-dash/id6826422576", index)
        self.assertIn("https://apps.apple.com/us/app/vice-codes-cheat-guide/id6826790350", index)
        self.assertNotIn("park-crown", index)
        self.assertNotIn("id6826790350?uo", index)
        self.assertIn(DISCLAIMER, index)
        self.assertIn("https://linktr.ee/DadeMadeStudios", index)
        self.assertIn("flash-games/#math-slash", index)
        self.assertIn("Slice the tiles that solve the equation.", index)
        self.assertIn("andy-shi88", index)
        self.assertIn("GPL-3.0", index)
        self.assertIn("flash-games/shots/math-slash.webp", index)
        self.assertNotIn("we have a license to host", index)
        self.assertTrue((ROOT / "flash-games" / "shots" / "math-slash.webp").is_file())
        for banned in INVENTED:
            self.assertNotIn(banned, index)
        for href in LEGAL:
            self.assertIn(f'href="{href}"', index)

    def test_gta_archive_still_has_the_feed_facts(self) -> None:
        archive = (ROOT / "vice-codes.html").read_text(encoding="utf-8")
        self.assertIn('data-launch="2026-11-19T', archive)
        self.assertIn("Grand Theft Auto VI", archive)
        self.assertIn("<h3>Pre-Launch Prep</h3>", archive)
        self.assertIn("https://vicecodeshub.com/vice-codes.html", archive)

    def test_flash_page_credits_the_gpl_game(self) -> None:
        page = (ROOT / "flash-games" / "index.html").read_text(encoding="utf-8")
        catalog = (ROOT / "flash-games" / "games.js").read_text(encoding="utf-8")
        self.assertIn("ruffle/ruffle.js", page)
        self.assertIn("wasm-unsafe-eval", page)
        self.assertIn("math-slash", catalog)
        self.assertIn("GPL-3.0", catalog)
        self.assertIn("andy-shi88", catalog)
        self.assertTrue((ROOT / "flash-games" / "swf" / "math-slash.swf").is_file())
        self.assertIn("GNU GENERAL PUBLIC LICENSE", (ROOT / "flash-games" / "licenses" / "math-slash-gpl-3.0.txt").read_text(encoding="utf-8"))
        for href in LEGAL:
            self.assertIn(f'href="../{href}"', page)

    def test_cname_is_unchanged(self) -> None:
        self.assertEqual((ROOT / "CNAME").read_text(encoding="utf-8").strip(), "vicecodeshub.com")


if __name__ == "__main__":
    unittest.main()
