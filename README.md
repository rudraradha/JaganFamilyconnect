# Family Connect - Phase 1

Frontend-only family app (HTML, CSS, vanilla JS, LocalStorage). No backend.

## Run
- **Node:** in this folder run `npm start` (or `node server.js`) and open http://localhost:3000 . No install needed. Always use the same port: browser data is stored per address.
- VS Code: right-click `index.html` -> Open with Live Server. Or run `python3 -m http.server` in this folder and open http://localhost:8000. Double-clicking index.html also works.

## Your family data (already loaded)
- `js/data.js` holds the real family tree (87 people: Jagan's own family plus the extended families from the hand-drawn sheets) and the details from Informations.xlsx. Edit that file, then open Settings -> "Reload original family data" to apply the change in your browser.
- The tree page has a **Chart** view (lines between parents and children, zoom +/- / Fit / pinch) and a **List** view for phones.
- The app works on phones: bottom navigation, 2-column member cards, list-style tree.

## Add real data
- Family Members -> Add Member (photo upload is resized and stored in the browser), or Settings -> Restore backup (JSON).
- To use photo files instead, copy them to `assets/images/` and use the path in a backup JSON `photo` field.
- Settings -> Clear sample data removes the fictional records (marked "sample").

## Privacy
Data lives in this browser's LocalStorage on this device only. It is NOT protected from other users of the same browser. Use Settings -> Export backup regularly. Sign-in and sharing are Phase 2.

## Files
index.html, css/style.css, js/app.js (data layer, views, tree, expenses, rule-based assistant `Bot`), assets/ (original SVG artwork).

Memory, event and receipt photos are resized and stored in IndexedDB; they are included in JSON backups. Chat history persists in LocalStorage.

## UI update
- **Dates** are shown everywhere as `DD-MM-YYYY`. Date fields accept typing (auto-formats) or the calendar button; new records default to today's date. Stored values stay ISO (`YYYY-MM-DD`), so existing data and backups are unchanged.
- The Family Assistant is available only as the floating chat button (bottom-right); it no longer has its own page.
- **Dark / Light mode**: sun/moon button in the header. Choice is saved in localStorage (`fc_theme`); Light is the default.

## Example data (events, expenses, settlements)
`js/data.js` ships 20 example events, 20 expenses and 20 settlements (plus a few memories, announcements and activity items) so you can see how the whole app works. They are flagged `sample` and dated relative to today, so the dashboard always shows upcoming events and this-month expenses.
- Loads automatically on first open if your browser only has earlier example data (your own records are never overwritten).
- Settings -> "Reload original family data" replaces everything stored in the browser with this data.
- Settings -> "Clear sample data" removes the example events, expenses and settlements.

## Family tree - Explore (family by family)
- **Dashboard** shows only Jagan's own family (parents, sister, Jagan, Indira, Adharva).
- **Family Tree -> Explore** (default) starts with the elders (Subba Naidu & Kamatchi, Subbaiya Naidu & Ponnamal, Rajasekaran & Santha) plus a "Jagan's family" shortcut.
  Open a family, then click any person to open *their* family, as deep as you like. The breadcrumb, "Parents' family" button and the
  "Open a family..." list take you back or sideways. `ii` opens a person's profile. "End" = nothing further recorded.
- **Children / + Grandchildren / All levels** controls how many generations are drawn at once. **Chart / Outline** switches layout (phones always use Outline).
- Links between lineages are shown with `up` chips (e.g. Munusamy Naidu -> "Subbaiya & Ponnamal"), matching the "connect to ... family" notes on the sheets.
- The previous views are still there: **List** and **Full chart**.
- Empty boxes on the sheets are 4 people marked **name needed** (children of Nagalakshmi & Satish, and of Prakash & Raj). Open them and press Edit to add names.
- Browsers that already hold older data get the new people merged in automatically on the next load (`treeRev` in `js/data.js`); nothing you edited is overwritten.

## Names read from handwriting - please double-check
Ramaya (Saroja's husband), Maram, Raj, Dhanam, Bavna, Pithika, Nora, Shasmitha, Saritha, Na. Smaltha, and **R. Munisuresh**
(this replaces "Munisevari / maternal aunt" from the spreadsheet: the sheet shows him with wife Na. Smaltha and daughter R. Harshitha).
Fix any name via Family Members -> Edit, or in `js/data.js` + Settings -> Reload original family data.
