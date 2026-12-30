Happy 4th Monthsary, Wifey 💙 — website
========================================

HOW TO OPEN
-----------
Double-click "index.html" — that's it!

Note: keep the whole folder together (index.html, css, js, assets).
The page needs them all in the same place. The fonts load from Google
Fonts, so the fancy type looks best with internet; without it the page
falls back to Georgia / Segoe UI.

THE DESIGN — "ROSE BLUSH", A POLISHED ROSE-CREAM UI
--------------------------------------------------
A professional, product-style take on the 4th-monthsary site (not the
paper scrapbook of wifey 1, the midnight cinema of wifey 2, or the
golden-hour magazine of wifey 3):

- A salmon-pink to warm-cream gradient backdrop with soft blurred
  light blobs and soft cherry blossoms floating behind the content
  and in the corners of the intro; no trees, ribbons or orbs
- Display headings use a pink-gradient serif treatment, like the
  reference poster
- A frosted glass header with the K♥Y pill and the music player pill
- A full-screen intro poster: glowing rose circle, gradient serif
  title, one button, date and credit pills — tap the circle or
  "Halika, Wifey Ko" and the page fades in
- A full-screen hero: "Four / months of us, / and my sky still dances
  for you" centered over the whole first screen — text only, no photo
  cards, no badge
- Our favorite frame: "Two halves, one whole sky." — the half-heart
  photo in a frosted frame with a K♥Y tag, the story beside it and a
  four-step glass timeline (Kilig · Choosing · Understanding · Light)
- The counter as four frosted stat tiles with gradient serif numbers:
  days, hours, minutes, seconds
- "Into month four" — a photo trail you can drag, swipe, or step
  through with the arrow buttons; tap any frame to enlarge it
- The archive: a uniform grid of every frame from chapters one to
  three, with filter chips (All · Month 1 · Month 2 · Month 3). The
  lightbox only flips through the month you filtered to
- Six reasons as frosted glass cards with round number badges
  ("Six lights in my sky.")
- Letters in a centered frosted card with a rose seal; the deeper one
  stays behind "Read the deeper one"
- Closing: a rose-gradient panel — "See you on our 5th…" with a
  "Send starlight" button
- Navigation: every section is linked. On desktop a frosted number rail
  on the right (01 Home, 02 Story, 03 Time, 04 Frames, 05 Archive,
  06 Reasons, 07 Letter, 08 Closing) with hover labels; on tablets and
  phones a floating frosted dock at the bottom with icons + labels that
  scrolls sideways and keeps the active section centered
- Little extras: soft fade-in reveals, click sparkles, respects
  prefers-reduced-motion

The rose-cream theme and layout live in the last block of
css/style.css ("ROSE UI").

Our story so far
----------------
Started:       September 5, 2026 · 11:34 PM
4th monthsary: January 5, 2027 · 11:34 PM

The live counter (days / hours / minutes / seconds) is calculated from
that start date in js/script.js:

    const START = new Date("2026-09-05T23:34:00+08:00").getTime();

Change that line only if the date ever needs to change.

PHOTOS
------
All the photos from the earlier sites were copied into "assets" —
nothing else to add. The archive uses 76 frames: photo1–photo17 (Month
1), second1–second20 (Month 2), and third1–third39 (Month 3). Each has
its own caption and filter; .jpg, .png, .jpeg and .webp all work if you
drop an extensionless file name in. Missing files show a neat
placeholder instead of a broken image.

THE MONTH-FOUR TRAIL ("Into month four, under dancing lights.")
--------------------------------------------------------------
The trail now uses the 24 new month-four photos saved in "assets" as
fourth1.png … fourth24.png (fourth8.jpg, fourth9.jpg and fourth24.jpg
are JPGs). They are listed in CONFIG.fourthPhotos in js/script.js with
captions — edit those captions any time.

To add or replace photos later:

  1. Save them in "assets" as fourth25.jpg, fourth26.jpg … and add an
     entry to CONFIG.fourthPhotos at the top of js/script.js:

        { file: "fourth25.jpg", caption: "Your caption here 💗" },

  2. Or simply point each entry at any existing photo / file name.

Empty or missing slots show a placeholder with the expected file name.
The trail can hold as many entries as you like — arrows, dragging and
tapping still work.

MUSIC — OUR MONTHSARY SONG
--------------------------
1. Put your song in the "assets" folder and name it exactly:

       assets\music.mp3

   (Overwrite the old file. The page reads music.mp3, so no code change
   is needed.)
2. Open js/script.js and edit CONFIG.music at the top so the music pill
   shows the right name:

       music: {
         src: "assets/music.mp3",
         title: "Your Song Title",
         artist: "Artist Name",
       },

The pill shows the title and artist; its little disc spins and the
bars dance while the song plays. If the file is missing, the artist
line says "Add music.mp3" instead of silently failing.

NAVIGATION (rail + dock)
------------------------
Desktop / laptop:
    01 Home    -> hero (#top)
    02 Story   -> our favorite frame (#story)
    03 Frames  -> the month-four trail (#fourth)
    04 Archive -> the filterable archive (#archive)
    05 Letter  -> the letters (#letter)

Tablet / phone (900px and below): the rail is replaced by a five-icon
floating glass dock at the bottom. It hides while you scroll down and
comes back when you scroll up.

To change a link, edit the <nav class="rail"> and <nav class="dock">
blocks in index.html. The "data-section" values must match the section
ids.

HOW TO EDIT THE LETTERS (in index.html)
---------------------------------------
- First letter  = short and sweet (visible right away)
- Second letter = the deeper one ("Four Months, and You Still Light Up
  My Sky"), hidden behind the "Read the deeper one" button

Single-clicking that button opens it and scrolls to the letter; clicking
"Hide it for now" closes it again.

OTHER EDITABLE TEXT (index.html)
--------------------------------
- Couple names: search for "Koni" and "Yana" (top bar, hero, closing,
  footer, letters)
- Hero text: "Four / months of us, / and my sky still dances for you"
- Section titles, the six reason cards, endings
- Closing line says "See you on our 5th…" — update it next month
- The intro says "Four months, Wifey ko" and "may bukas na langit ako
  para sa'yo…"
- The featured frame is a heart with four photos: the LOVE pictures
  (assets/fourthL.png, fourthO.png, fourthV.png, fourthE.png), cropped
  to remove the call app bars and saved as assets/love-l.jpg, love-o.jpg,
  love-v.jpg and love-e.jpg. They sit in a 2x2 grid inside the heart,
  and a blurred copy of love-o.jpg fills the heart behind them.
  third19.png is no longer used in the Story section. Swap the two hero
  <img> files (third35.png and third16.png) if you prefer other frames
  up top.

FILES
-----
    index.html      the whole page
    css/style.css   base theme, light colors, rose UI theme + layout,
                    lightbox, rail/dock, responsive layout, reduced-motion
    js/script.js    config, sparkles + petals, starlight bursts, counter,
                    trail + archive builders, lightbox, letters, music,
                    navigation
    assets/         photos + music.mp3
    README.txt      this file

NOTE
----
The earlier monthsary sites ("MyWifey", "MyWifey-2", "MyWifey-3" and
"MyWifey-Christmas") are still in the folders next to this one,
untouched.
