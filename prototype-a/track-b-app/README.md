# EduCopy Track B — Minimal Offline Web App

Simple, zero-dependency, offline-first study app built specifically for our **Day 1–14 field tests**.

## Pre-Downloaded Books (Offline Ready — Classes 1–12, `64` Unique PDFs, `534 MB`)
All **64 unique official textbooks** downloaded from **CEHRD Sikai Chautari** (`learning.cehrd.gov.np`), verified `%PDF`, deduplicated via SHA256, and auto-assigned in [catalog.js](./catalog.js) (0 missing files):
- **Class 1:** 4 PDFs · **Class 2:** 4 · **Class 3:** 4 · **Class 4:** 4 · **Class 5:** 5
- **Class 6:** 6 · **Class 7:** 5 · **Class 8:** 9 · **Class 9:** 6 · **Class 10:** 13
- **Class 11:** 3 (Nepali, English, Social Studies) · **Class 12:** 1 (Compulsory English)

Full catalog & free notes links: [../../research/nepal-books-and-notes-directory.md](../../research/nepal-books-and-notes-directory.md)

Use **`Downloaded Books (64)`** (`This Class` / `All` toggle) for 1-click offline switching and **`Class Notes`** for 7 verified free Nepal notes portals (Khullakitab, Nepal Enotes, Notesharu, NEB E Notes, Sajha Notes, Study Notes Nepal, NEB Exam).

## What It Does
- **Easy Nepal curriculum selector:** `Year` (`2080–2082 BS`) → `Class` (`1–12`) → `Book` (`●` marks books with offline PDFs ready) → `Lesson / Unit` (plus **`+ Lesson`** for custom names).
- **Live grade-specific Nepal portals (verified 2026-12-31):**
  - **Sikai Chautari (Class X)** — live `learning.cehrd.gov.np/course/view.php?id=...` pages for Grades 1–12
  - **E-Pustakalaya (Class X)** — live `gradewise.pustakalaya.org/grade/X` pages for Grades 1–12
  - **CDC Official** — `moecdc.gov.np` *(note: CDC's main site currently shows a download/upload disruption notice and `lib.moecdc.gov.np` was unreachable during verification)*
- **Offline PDF storage (IndexedDB):** Click **Load PDF** once to attach a downloaded textbook PDF for any `(Year, Class, Book)` — it stays saved locally even offline.
- **Handwritten Note Copy:** Lined (with red margin), grid, or blank paper canvas supporting mouse, touch, and stylus; **multi-page notebooks per lesson**; auto-saved locally in the browser; PNG export; undo/clear.
- **Palm-rejection test toggle (`Stylus Only: On/Off`):** Built specifically so you can test passive capacitive vs. active stylus behavior during your 10-minute student observations!
- **Draw on Book overlay:** Mark directly over an open PDF, saved separately per lesson.
- **Focus Mode:** Fullscreen distraction-free view (hides top bar).

## How to Run
- **Easiest:** Double-click [index.html](./index.html) to open in Edge / Chrome / Brave.
- **For testing on a phone or Android tablet on the same Wi-Fi:**
  ```bash
  cd prototype-a/track-b-app
  python -m http.server 8080
  ```
  Then open `http://<your-computer-ip>:8080` on the tablet/phone.

## Known Limits (Intentional for V1 Discovery)
- No accounts, cloud sync, or backend — all data stays locally in the device browser.
- Direct external PDF URLs may be blocked from embedding by `X-Frame-Options` / CORS on government sites; **downloading the PDF once and clicking `Load PDF`** works reliably offline everywhere.
- Built to run **10-minute observation tests**, not as a hardened K–10 kiosk OS.
