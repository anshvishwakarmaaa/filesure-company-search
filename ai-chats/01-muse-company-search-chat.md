# AI Chat Export — FileSure Company Search Project

Tool: Muse (Meta AI assistant)  
Project: Company Search — https://anshvishwakarmaaa.github.io/filesure-company-search/  
Repository: https://github.com/anshvishwakarmaaa/filesure-company-search  
Exported: 28 December 2026, after the live page was deployed and verified.

This is the dedicated project chat used to build the page step by step. Messages are in chronological order. System/developer messages are not included.

## Muse (AI assistant) — 28 Dec 2026, 02:58 PM IST

Welcome to your FileSure project chat, Ansh — congrats again on getting through 🎉

We’ll start here tonight at **9pm IST** with Step 1, building it step by step: plain HTML/CSS/JS + the FileSure API first. I’ll give you one step at a time, you run/test it on your laptop and report back.

Just keep your **laptop and VS Code ready** then. Your 9pm reminder is set in the main chat.

## Ansh — 28 Dec 2026, 09:10 PM IST

I am building the FileSure AI Builder Intern project: Company Search.

Deadline: 31 December 2026, 11:59 PM IST. I have about 3 hours to build it.

Task: Build one web page with one search box to search Indian companies from about 21 lakh records.

Requirements:
- Partial name search, e.g. "reliance" should show Reliance Industries Limited and Reliance Power Limited
- Case-insensitive search
- Exact matches first
- Misspelling tolerance, e.g. "relience" should still find Reliance
- Duplicate company names must be distinguishable by CIN
- Clicking a company should show its details: CIN, status, state, registration date

Data options given by FileSure:
- companies.csv with columns: cin, name, status, state, registration_date. I must not clean the data.
- API: https://careers.filesure.in/api/companies?q=reliance&limit=20&offset=0

Deliverables: live public page, public GitHub repo with ai-chats folder, AI chat share links, and a 5-minute video explaining my decisions in my own words.

My plan: Use plain HTML, CSS and JavaScript with the FileSure API first, because it should be fast and simple to explain. Do not build anything extra.

Please guide me step by step, one step at a time. First, help me test the API with "reliance", "RELIANCE" and "relience", and tell me what to check in the response before writing the UI. I will run each step on my laptop and report the result. Do not give me the full project code at once.

## Muse (AI assistant) — 28 Dec 2026, 09:10 PM IST

Good plan. We’ll build it one step at a time and test before writing UI code, so we know whether the API already handles case-insensitivity and misspellings or whether our JavaScript needs to add that logic.

### Step 1: Test the API

Open these three URLs in separate Chrome tabs:

```text
https://careers.filesure.in/api/companies?q=reliance&limit=20&offset=0
https://careers.filesure.in/api/companies?q=RELIANCE&limit=20&offset=0
https://careers.filesure.in/api/companies?q=relience&limit=20&offset=0
```

For each response, check:

1. Does it load JSON successfully, without an error or login page?
2. How many companies are returned?
3. What are the first three company names, in order?
4. Does `RELIANCE` return the same companies in the same order as `reliance`?
5. Does the misspelling `relience` still find Reliance companies?
6. What are the exact field names in one result — for example, `cin`, `name`, `status`, `state`, and `registration_date`, or something different?
7. Is the response fast, or does it take a few seconds?

Reply using this format:

```text
reliance:
- Count:
- First 3 names:

RELIANCE:
- Same count and order as reliance? Yes/No
- First 3 names:

relience:
- Count:
- First 3 names:

Fields in one result:

Any error or slowness:
```

Don’t paste the full JSON. Once you report these results, we’ll decide whether the API is enough by itself or whether we need a misspelling fallback in JavaScript.

## Ansh — 28 Dec 2026, 09:15 PM IST

I tested all three API URLs. All show "Page not found" (404), no JSON.

So the API route is not working as documented. I want to switch to the companies.csv option instead of wasting time.

Next step only: tell me how to download companies.csv from the project page, check its size and first few rows, and plan how to search 21 lakh rows fast in the browser without loading everything badly. Do not write full UI yet.

## Muse (AI assistant) — 28 Dec 2026, 09:15 PM IST

Exactly right — that’s a real finding, not wasted time: **the documented API returns 404, so we switch to CSV.** Note it for your video: you tested the API first, caught it was broken, and changed plan.

### Step 2: Download and inspect `companies.csv`

1. Open the FileSure project page from their email — the same page where you saw the API/CSV options.
2. Press `Ctrl + F`, search for `companies.csv`, and click the download link. If it tries to open as raw text in the browser, go back, right-click the link, and choose **Save link as…**
3. Create a folder on your Desktop called `filesure-company-search` and save the file there as `companies.csv`.
4. **Do not open and save it in Excel** — Excel can change dates/CINs and may struggle with 21 lakh rows. We keep the original file untouched; “do not clean the data” means we don’t edit, deduplicate, or fix values.

Then open that folder in VS Code, open the terminal (`Terminal → New Terminal`), and run:

```powershell
Get-Item .\companies.csv | Select-Object Name, @{Name='SizeMB';Expression={[math]::Round($_.Length/1MB,1)}}
Get-Content .\companies.csv -TotalCount 6
```

That gives us the file size, the exact header row, and the first 5 companies without loading the whole file.

### Search plan (no UI yet)

The size decides the approach, but the likely plan is:

- **Don’t load the full CSV in the browser on every visit**, and definitely don’t search/render all 21 lakh rows on each keystroke. If the CSV is 150–250 MB, that would be slow and GitHub won’t even accept a single file over 100 MB.
- Instead, we run a one-time preprocessing script on your laptop that reads the original CSV **without changing any values** and builds a search index: companies grouped into small “buckets” by the first 3 letters of each word in the company name. For example, Reliance Industries goes into buckets like `rel` and `ind`.
- The web page then downloads **only the bucket matching what you typed** — typing `relience` fetches the `rel` bucket, and JavaScript fuzzy-matches `relience` → `reliance` inside that small set instead of scanning 21 lakh names. Buckets get cached, typing is debounced, and we show only the top 20.
- Ranking inside the bucket: exact name match first, then name-starts-with, then word-starts-with, then substring, then misspelling match. Matching uses a lowercase copy, so it’s case-insensitive, but we display the original name. Duplicate names stay as separate results, distinguished by CIN, and clicking shows status/state/registration date from the same record.

That’s fast, explainable in your video, and still plain HTML/CSS/JS.

Reply with:

```text
File size (MB):
Header row:
First 5 rows:
Any problem downloading:
```

If there’s no visible `companies.csv` download on the project page, send me a screenshot or the exact text around the data options — don’t guess a URL.

## Ansh — 28 Dec 2026, 09:26 PM IST

Downloaded companies.csv into filesure-company-search folder.

File size: 0.1 MB
Header: company_number,name,old_name,state,incorporated,status,paid_up_capital_inr
First rows include Chandika Textiles Private Limited, Bluepeak Infra India Limited, Kaveriya Trading India Private Limited.

This looks too small for 21 lakh companies. Next step only: tell me how to count total rows in PowerShell without opening Excel, and check if this is a sample file or full data. If sample, plan should work when full CSV is replaced.

## Muse (AI assistant) — 28 Dec 2026, 09:26 PM IST

You’re right to question it — **0.1 MB cannot hold 21 lakh companies.** At roughly 110 bytes per row like your first rows, the full file would be around **200+ MB**, and 0.1 MB suggests roughly **1,000 rows**. Also note the real header differs from the brief: `company_number` is the CIN/company number, `incorporated` is the registration date, and there are extra fields (`old_name`, `paid_up_capital_inr`). We’ll map those in code and leave the source data untouched.

### Step 3: Count rows and confirm sample vs full

In the same VS Code PowerShell terminal, run:

```powershell
(Get-Item .\companies.csv).Length
(Get-Content .\companies.csv | Measure-Object -Line).Lines
Get-Content .\companies.csv -Tail 5
Select-String -Path .\companies.csv -Pattern 'reliance' | Select-Object -First 5
```

How to read the results:

- **Exact size in bytes** — confirms whether “0.1 MB” is ~100 KB.
- **Line count** — companies = lines − 1 for the header. If you get about **1,001 lines**, that’s 1,000 companies: definitely a sample. Full data should be about **2,100,001 lines**. This is a line count, so if any field contained an embedded newline it could overcount slightly — our preprocessing script will later count exact rows with a proper CSV parser.
- **Last 5 rows** — shows whether the file ends cleanly with complete rows or looks cut off.
- **Reliance search** — if nothing prints, Reliance isn’t in this file, which also points to sample data. `Select-String` is case-insensitive by default, so this checks all spellings of the case.

Also go back to the project page and check the exact wording around the download link — does it say “sample”, “preview”, a row count, or a file size? And is there any second data link? That tells us whether the full CSV is somewhere else on the page.

### If it’s a sample, the plan still works

We build the pipeline so the CSV is replaceable:

- The preprocessing script reads **whatever `companies.csv` is present**, checks the header, and accepts both naming sets (`company_number`/`cin`, `incorporated`/`registration_date`), so a full file with either header works.
- It generates the search buckets plus a manifest with the row count. Nothing in the UI hardcodes 1,000 or 21 lakh.
- We develop and test search quality on the sample using names actually in it, e.g. `chandika`, `CHANDIKA`, and a misspelling like `chandka`.
- When the full CSV is available, we replace the file, rerun the script, redeploy the buckets — **no UI changes needed**.

One warning: the final submission must search the full ~21 lakh if that’s what the brief requires, so if this is only a sample we still need to find the full download on the project page before submitting.

Reply with:

```text
Exact size (bytes):
Line count:
Last row:
Reliance found? Yes/No
Wording near the download link on the project page:
```

## Ansh — 28 Dec 2026, 09:31 PM IST

Exact size: 61117 bytes
Line count: 601 lines, so 600 companies
Last rows show duplicate names like Chandika Textiles Private Limited with different CIN/state/date, and Falconry Software variants.
Reliance found? No output, so not in file.

This is sample data, not 21 lakh. I need check project page wording for full download. Meanwhile build pipeline replaceable for full CSV, test with chandika / CHANDIKA / chandka.

Next step only: guide me to check project page for full data link wording, and if only sample exists, decide architecture for full data deployment.

## Muse (AI assistant) — 28 Dec 2026, 09:31 PM IST

Confirmed: **600 companies, 61,117 bytes — sample data.** Good news: the duplicates you saw (same Chandika name, different CIN/state/date) are perfect test cases for the duplicate requirement. And at ~102 bytes/row, a full 21-lakh CSV would be roughly **214 MB**, which confirms our bucket plan.

### Step 4: Check the project page for full data

1. Reopen the project page from FileSure’s email and scroll through the whole brief once.
2. Press `Ctrl + F` and search each of these terms: `companies.csv`, `sample`, `download`, `21 lakh`, `2.1 million`, `API`, `.zip`, `.gz`
3. Copy the **exact sentences** in the data section and the **exact label** of every download/data link. Note any stated row count or file size.
4. Hover over the download link and note just the **filename** shown at the bottom-left of Chrome. Check whether there’s a second button/link for a full file, or a corrected API endpoint different from the one that 404’d.
5. Also check the original email itself for attachments or a second data link.

Important: **don’t paste your personal project-page URL or any link with a long token/query string into this chat** — this chat gets exported into a public GitHub repo. Link labels, filenames, and the brief’s wording are enough. If you screenshot, crop to the data section and hide the address bar.

### Architecture decision if only the sample exists

We go with **static search buckets on Cloudflare Pages, no backend database**:

- `build_index.py` (Python standard library only) reads `companies.csv` without modifying it, accepts both header naming sets, and writes `dist/data/manifest.json` plus bucket files. It prints row count, bucket count, and largest bucket size so we can verify scale.
- Each company goes into buckets keyed by the **first 3 letters of each distinct word** in its name (plus old name, if present, as a searchable alias). Buckets store compact arrays of the original fields — no cleaning, duplicates kept separate by CIN. Any bucket over ~1.5 MB gets split by the next letter, with the manifest mapping prefixes to files, so common words like “private” or “india” don’t create one giant download.
- The page is plain HTML/CSS/JS: minimum 3 characters, 200 ms debounce, fetch only the matching bucket, cache it, then rank **exact → starts-with → word-prefix → substring → misspelling** (edit distance, so `chandka` finds Chandika), show top 20 with name + CIN, click for full details. A `DATA_BASE` setting means buckets can move to Cloudflare R2 later without touching UI code if the full index is too large for Pages upload.
- GitHub repo holds code, the index script, README, and `ai-chats/`; the original full CSV stays out of git. Cloudflare Pages hosts the live page plus generated buckets.
- Swapping in full data later = replace CSV → rerun script → verify manifest row count → redeploy. **Zero UI changes.** We test now with `chandika`, `CHANDIKA`, `chandka`, and the duplicate Chandika rows; `reliance` tests only become possible with full data or a working API.

Why not the alternatives: loading a ~214 MB CSV in the browser is slow and memory-heavy, and a database backend adds import limits, secrets, and setup time we don’t need in 3 hours.

If the page truly offers only the sample, we build and deploy this pipeline on the 600 rows and state honestly in the README/video that the provided CSV contained 600 companies and the API returned 404 — we never claim the live page searches 21 lakh unless it actually does.

Reply with:

```text
Exact data-section wording:
Download link label(s) and filename(s):
Any row count / file size stated:
Any full-data, .zip/.gz, or corrected API link:
```

## Ansh — 28 Dec 2026, 09:37 PM IST

Correction from project page https://careers.filesure.in/project
It says list of 600 made-up companies, download label "Download the company list (CSV)", no API shown, no sample/full label.
Requirements also: find by name, old name, or company number despite spelling mistakes; distinguish similar companies; filter by state and status; handle no-match with guidance.

So our 600-row CSV is the full intended data. Please revise plan: no buckets needed for 600 rows, load CSV in browser, build search + state/status filters. Next step only: architecture and file structure.

## Muse (AI assistant) — 28 Dec 2026, 09:37 PM IST

Good catch — that correction simplifies everything. The 600-row CSV **is** the intended data, there’s no API, and the real requirements are broader: name, old name, and company-number search, spelling tolerance, similar-company distinction, state/status filters, and no-match guidance. That’s also a genuine “AI mistake caught” story for your video: the first summary said 21 lakh + API, and checking the actual project page proved it wrong.

### Step 5: Revised architecture

**No buckets, no preprocessing, no backend.** At 61 KB, the browser loads the whole CSV once and searches 600 records in memory instantly.

```text
filesure-company-search/
├── index.html        Page structure: search box, filters, results, details
├── styles.css        Layout, result cards, status badges, mobile view
├── app.js            CSV loading/parsing, search scoring, filters, rendering
├── companies.csv     Provided data, unchanged
├── README.md         What it does, how search works, how to run/deploy
└── ai-chats/
    └── 01-muse-project-chat.md   Exported AI chat, added before submission
```

How it will work:

- **Load once:** `app.js` fetches `companies.csv` on page load and parses it with a small CSV parser that handles quoted commas and quotes correctly. Original values are never modified; we only create lowercase, punctuation-stripped copies for matching. Because browsers block `fetch` from `file://`, we’ll test through a local server, not by double-clicking the HTML file.
- **Search three fields:** name, old name, and company number. Ranking: exact company number/name first, then starts-with, word-starts-with, partial/substring, then spelling-tolerant fuzzy match using edit distance with a threshold based on word length. Multi-word queries must match across the name. Results will label *why* they matched when it isn’t obvious, e.g. “Matched old name: Everline Foods Pvt Ltd”.
- **Distinguish similar companies:** every result card always shows name, company number, state, status, and incorporation date — so duplicate Chandika rows are distinguishable without clicking. Clicking expands full details, including old name and paid-up capital.
- **Filters:** state and status dropdowns populated automatically from the CSV’s unique values, plus a clear-filters button and a live result count. Filters combine with search.
- **No-match guidance:** instead of a blank page, show helpful next steps — try fewer letters or one word, check spelling, try the old name or company number, and clear filters if any are active — plus the closest few company names as “Did you mean…?” suggestions.
- **Page states:** loading message, load-error message with retry, and an initial state with example searches so a first-time visitor knows what to type.
- **Deploy:** static hosting only. My recommendation is GitHub Pages from the same public repo — one place for code, data, README, and `ai-chats/`, nothing extra to configure. Cloudflare Pages is the fallback if GitHub Pages gives trouble.

Build order from here: **(1)** page skeleton + CSV load/parse + filter options, **(2)** search scoring, **(3)** filters, results, details, no-match, **(4)** polish and mobile check, **(5)** GitHub, deploy, AI-chat export, video.

Reply **“approved”** if this architecture looks right, or tell me what to change — then I’ll give you Step 6: creating the files and loading the CSV.

## Ansh — 28 Dec 2026, 09:41 PM IST

approved

## Muse (AI assistant) — 28 Dec 2026, 09:41 PM IST

### Step 6: Create the page skeleton and load the CSV

In your `filesure-company-search` folder in VS Code, create three new files next to `companies.csv`: `index.html`, `styles.css`, and `app.js`. Paste each block below into the matching file and save.

**`index.html`**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Company Search</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <main class="container">
    <h1>Company Search</h1>
    <p class="subtitle">Search by company name, old name, or company number.</p>

    <section class="controls" aria-label="Search and filters">
      <div class="field field-wide">
        <label for="searchInput">Search</label>
        <input
          id="searchInput"
          type="search"
          placeholder="Try Chandika, Everline, or a company number"
          autocomplete="off"
          disabled
        >
      </div>

      <div class="field">
        <label for="stateFilter">State</label>
        <select id="stateFilter" disabled>
          <option value="">All states</option>
        </select>
      </div>

      <div class="field">
        <label for="statusFilter">Status</label>
        <select id="statusFilter" disabled>
          <option value="">All statuses</option>
        </select>
      </div>
    </section>

    <p id="message" class="message" aria-live="polite">Loading companies…</p>
    <button id="retryButton" type="button" hidden>Retry loading data</button>

    <section aria-labelledby="previewHeading">
      <h2 id="previewHeading">Data preview (first 5)</h2>
      <ul id="previewList" class="preview-list"></ul>
    </section>
  </main>

  <script src="app.js"></script>
</body>
</html>
```

**`styles.css`**

```css
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  background: #f6f7f9;
  color: #17202a;
}

.container {
  max-width: 900px;
  margin: 0 auto;
  padding: 32px 20px 48px;
}

h1 {
  margin: 0 0 8px;
  font-size: 2rem;
}

.subtitle {
  margin: 0 0 24px;
  color: #52616f;
}

.controls {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: 16px;
  margin-bottom: 16px;
}

.field label {
  display: block;
  margin-bottom: 6px;
  font-weight: 600;
}

.field input,
.field select {
  width: 100%;
  padding: 11px 12px;
  border: 1px solid #b8c2cc;
  border-radius: 8px;
  background: #fff;
  font: inherit;
}

.field input:focus,
.field select:focus {
  outline: 3px solid #bcd7ff;
  border-color: #2563eb;
}

.message {
  min-height: 1.5em;
  color: #334155;
}

.preview-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 10px;
}

.preview-list li {
  background: #fff;
  border: 1px solid #dbe2ea;
  border-radius: 10px;
  padding: 14px 16px;
}

@media (max-width: 700px) {
  .controls {
    grid-template-columns: 1fr;
  }
}
```

**`app.js`**

```js
const searchInput = document.getElementById("searchInput");
const stateFilter = document.getElementById("stateFilter");
const statusFilter = document.getElementById("statusFilter");
const message = document.getElementById("message");
const retryButton = document.getElementById("retryButton");
const previewList = document.getElementById("previewList");

let companies = [];

// Small CSV parser: handles quoted fields, commas inside quotes,
// escaped quotes ("") and Windows line endings. A naive split(",")
// would break on company names containing commas.
function parseCSV(text) {
  const rows = [];
  let row = [];
  let field = "";
  let inQuotes = false;

  const cleanText = text.replace(/^\uFEFF/, "");

  for (let i = 0; i < cleanText.length; i++) {
    const char = cleanText[i];
    const nextChar = cleanText[i + 1];

    if (inQuotes) {
      if (char === '"' && nextChar === '"') {
        field += '"';
        i++;
      } else if (char === '"') {
        inQuotes = false;
      } else {
        field += char;
      }
    } else if (char === '"' && field === "") {
      inQuotes = true;
    } else if (char === ",") {
      row.push(field);
      field = "";
    } else if (char === "\n") {
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else if (char !== "\r") {
      field += char;
    }
  }

  if (field !== "" || row.length > 0) {
    row.push(field);
    rows.push(row);
  }

  const [headers, ...dataRows] = rows;

  return dataRows
    .filter((dataRow) => dataRow.some((value) => value.trim() !== ""))
    .map((dataRow) =>
      Object.fromEntries(
        headers.map((header, index) => [header.trim(), dataRow[index] ?? ""])
      )
    );
}

function populateFilter(select, values) {
  const uniqueValues = [...new Set(values.filter(Boolean))].sort((a, b) =>
    a.localeCompare(b)
  );

  for (const value of uniqueValues) {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    select.appendChild(option);
  }

  return uniqueValues;
}

function renderPreview() {
  previewList.replaceChildren();

  for (const company of companies.slice(0, 5)) {
    const item = document.createElement("li");
    item.textContent =
      `${company.name} — ${company.company_number} — ` +
      `${company.state} — ${company.status}`;
    previewList.appendChild(item);
  }
}

async function loadCompanies() {
  message.textContent = "Loading companies…";
  retryButton.hidden = true;

  try {
    const response = await fetch("companies.csv");
    if (!response.ok) {
      throw new Error(`Could not load companies.csv (HTTP ${response.status})`);
    }

    companies = parseCSV(await response.text());

    const requiredFields = [
      "company_number",
      "name",
      "old_name",
      "state",
      "incorporated",
      "status",
      "paid_up_capital_inr",
    ];
    const missingFields = requiredFields.filter(
      (field) => !(field in (companies[0] || {}))
    );
    if (missingFields.length > 0) {
      throw new Error(`Missing CSV fields: ${missingFields.join(", ")}`);
    }

    const states = populateFilter(
      stateFilter,
      companies.map((company) => company.state)
    );
    const statuses = populateFilter(
      statusFilter,
      companies.map((company) => company.status)
    );

    searchInput.disabled = false;
    stateFilter.disabled = false;
    statusFilter.disabled = false;

    message.textContent =
      `Loaded ${companies.length} companies · ` +
      `${states.length} states · ${statuses.length} statuses.`;

    renderPreview();
  } catch (error) {
    console.error(error);
    message.textContent =
      "Could not load the company data. Check that companies.csv is in " +
      "the same folder and that you opened the page through the local server.";
    retryButton.hidden = false;
  }
}

retryButton.addEventListener("click", loadCompanies);
loadCompanies();
```

### Run and test it

In the VS Code terminal, from the project folder, run:

```powershell
py -m http.server 8000
```

If `py` is not recognized, try `python -m http.server 8000`. Leave that terminal running and open **http://localhost:8000** in Chrome. We use a local server because browsers block `fetch("companies.csv")` when a page is opened directly as a file.

Search isn’t wired up yet — this step only proves the data layer. Check that:

- The message says **Loaded 600 companies** with state/status counts.
- Both dropdowns contain real values from the CSV.
- The preview shows Chandika, Bluepeak, Kaveriya, Quillon, and Parvatiya with company numbers, states, and statuses.
- There are no errors in Chrome DevTools Console (`F12` → Console).

Reply with:

```text
Loaded message:
States count:
Statuses listed:
First preview row:
Any console error:
```

## Ansh — 28 Dec 2026, 09:47 PM IST

Step 6 result: http://localhost:8000 works in Chrome. VS Code simple browser failed with ERR_ADDRESS_INVALID for http://[::]:8000/ so I will test in Chrome.

Terminal showed GET / 200, GET /app.js 200, GET /companies.csv 200, but GET /styles.css 404 because I named file style.css. I will rename it to styles.css and refresh.

Next step only: tell me what to verify on page after rename, then give Step 7 search scoring.

## Muse (AI assistant) — 28 Dec 2026, 09:47 PM IST

Good — testing in Chrome is correct; ignore the VS Code simple-browser error. The `styles.css` 404 was just the filename: `style.css` vs `styles.css`.

### First verify after the rename

Refresh **http://localhost:8000** in Chrome (use `Ctrl + F5` if it still looks unstyled) and confirm:

- The page is styled: centered layout, three controls in a row on desktop.
- The message says **Loaded 600 companies** with state and status counts.
- Both dropdowns contain real values.
- The preview lists Chandika, Bluepeak, Kaveriya, Quillon, and Parvatiya.
- The terminal now shows `GET /styles.css 200` instead of 404. If it still 404s, check the file is exactly `styles.css` — not `styles.css.txt` — in the same folder as `index.html`.

### Step 7: Search scoring

Replace the **entire contents of `app.js`** with this updated version. It keeps the CSV loading from Step 6 and adds search across **name, old name, and company number**, ranked like this: exact match → starts-with → word-starts-with → substring → word match → similar spelling. Name matches get a small bonus over old-name matches, and every result says why it matched. Filters aren’t wired yet — that’s Step 8, so don’t test the dropdowns for filtering yet.

```js
const searchInput = document.getElementById("searchInput");
const stateFilter = document.getElementById("stateFilter");
const statusFilter = document.getElementById("statusFilter");
const message = document.getElementById("message");
const retryButton = document.getElementById("retryButton");
const previewHeading = document.getElementById("previewHeading");
const previewList = document.getElementById("previewList");

let companies = [];
let loadedMessage = "";
let searchTimer = null;

// Small CSV parser: handles quoted fields, commas inside quotes,
// escaped quotes ("") and Windows line endings. A naive split(",")
// would break on company names containing commas.
function parseCSV(text) {
  const rows = [];
  let row = [];
  let field = "";
  let inQuotes = false;

  const cleanText = text.replace(/^\uFEFF/, "");

  for (let i = 0; i < cleanText.length; i++) {
    const char = cleanText[i];
    const nextChar = cleanText[i + 1];

    if (inQuotes) {
      if (char === '"' && nextChar === '"') {
        field += '"';
        i++;
      } else if (char === '"') {
        inQuotes = false;
      } else {
        field += char;
      }
    } else if (char === '"' && field === "") {
      inQuotes = true;
    } else if (char === ",") {
      row.push(field);
      field = "";
    } else if (char === "\n") {
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else if (char !== "\r") {
      field += char;
    }
  }

  if (field !== "" || row.length > 0) {
    row.push(field);
    rows.push(row);
  }

  const [headers, ...dataRows] = rows;

  return dataRows
    .filter((dataRow) => dataRow.some((value) => value.trim() !== ""))
    .map((dataRow) =>
      Object.fromEntries(
        headers.map((header, index) => [header.trim(), dataRow[index] ?? ""])
      )
    );
}

// Matching copies only — original CSV values are displayed unchanged.
function normalizeText(value) {
  return String(value || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/\s+/g, " ");
}

function normalizeCompanyNumber(value) {
  return String(value || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
}

// Edit distance with transposition, so "chandka" is close to "chandika"
// and swapped letters count as one mistake.
function editDistance(a, b) {
  const dp = Array.from({ length: a.length + 1 }, (_, i) => [
    i,
    ...Array(b.length).fill(0),
  ]);
  for (let j = 1; j <= b.length; j++) dp[0][j] = j;

  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost
      );
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        dp[i][j] = Math.min(dp[i][j], dp[i - 2][j - 2] + 1);
      }
    }
  }

  return dp[a.length][b.length];
}

function fuzzyLimit(token) {
  if (token.length < 4) return 0;
  if (token.length <= 7) return 1;
  return 2;
}

function bestTokenMatch(queryToken, fieldTokens) {
  let best = { score: 0, usedFuzzy: false };

  for (const token of fieldTokens) {
    let candidate = null;

    if (token === queryToken) {
      candidate = { score: 30, usedFuzzy: false };
    } else if (token.startsWith(queryToken)) {
      candidate = { score: 25, usedFuzzy: false };
    } else if (token.includes(queryToken)) {
      candidate = { score: 20, usedFuzzy: false };
    } else if (queryToken.startsWith(token) && token.length >= 3) {
      candidate = { score: 18, usedFuzzy: false };
    } else {
      const limit = fuzzyLimit(queryToken);
      if (limit > 0 && Math.abs(token.length - queryToken.length) <= limit) {
        const distance = editDistance(queryToken, token);
        if (distance <= limit) {
          candidate = { score: 15 - distance * 3, usedFuzzy: true };
        }
      }
    }

    if (candidate && candidate.score > best.score) {
      best = candidate;
    }
  }

  return best;
}

function scoreTextField(query, fieldValue) {
  const field = normalizeText(fieldValue);
  if (!field) return null;

  if (field === query) return { score: 100, matchType: "exact" };
  if (field.startsWith(query)) return { score: 90, matchType: "starts-with" };

  const fieldTokens = field.split(" ");
  if (fieldTokens.some((token) => token.startsWith(query))) {
    return { score: 80, matchType: "word-starts-with" };
  }
  if (field.includes(query)) return { score: 70, matchType: "substring" };

  const queryTokens = query.split(" ");
  const matches = queryTokens.map((token) =>
    bestTokenMatch(token, fieldTokens)
  );
  if (matches.some((match) => match.score === 0)) return null;

  const average =
    matches.reduce((sum, match) => sum + match.score, 0) / matches.length;
  const usedFuzzy = matches.some((match) => match.usedFuzzy);

  return {
    score: 35 + average,
    matchType: usedFuzzy ? "similar-spelling" : "words-match",
  };
}

function scoreCompanyNumber(rawQuery, companyNumber) {
  const query = normalizeCompanyNumber(rawQuery);
  const number = normalizeCompanyNumber(companyNumber);
  if (!query || !number) return null;

  if (number === query) return { score: 120, matchType: "exact" };
  if (number.startsWith(query)) return { score: 95, matchType: "starts-with" };
  if (number.includes(query)) return { score: 85, matchType: "substring" };
  if (
    query.length >= 6 &&
    Math.abs(number.length - query.length) <= 1 &&
    editDistance(query, number) === 1
  ) {
    return { score: 50, matchType: "similar-spelling" };
  }

  return null;
}

function searchCompanies(rawQuery) {
  const query = normalizeText(rawQuery);
  const results = [];

  for (const company of companies) {
    const candidates = [];

    const nameMatch = scoreTextField(query, company.name);
    if (nameMatch) {
      candidates.push({ ...nameMatch, score: nameMatch.score + 5, field: "name" });
    }

    const oldNameMatch = scoreTextField(query, company.old_name);
    if (oldNameMatch) {
      candidates.push({ ...oldNameMatch, field: "old name" });
    }

    const numberMatch = scoreCompanyNumber(rawQuery, company.company_number);
    if (numberMatch) {
      candidates.push({ ...numberMatch, field: "company number" });
    }

    if (candidates.length === 0) continue;

    candidates.sort((a, b) => b.score - a.score);
    results.push({ company, ...candidates[0] });
  }

  results.sort(
    (a, b) =>
      b.score - a.score ||
      a.company.name.localeCompare(b.company.name) ||
      a.company.company_number.localeCompare(b.company.company_number)
  );

  return results;
}

function matchReason(result) {
  const { company, field, matchType } = result;
  const label = field[0].toUpperCase() + field.slice(1);
  let reason;

  switch (matchType) {
    case "exact":
      reason = `Exact ${field} match`;
      break;
    case "starts-with":
      reason = `${label} starts with your search`;
      break;
    case "word-starts-with":
      reason = `A word in the ${field} starts with your search`;
      break;
    case "substring":
      reason = `${label} contains your search`;
      break;
    case "words-match":
      reason = `Words match the ${field}`;
      break;
    default:
      reason = `Similar spelling in the ${field}`;
  }

  if (field === "old name" && company.old_name) {
    reason += `: ${company.old_name}`;
  }

  return reason;
}

function populateFilter(select, values) {
  const uniqueValues = [...new Set(values.filter(Boolean))].sort((a, b) =>
    a.localeCompare(b)
  );

  for (const value of uniqueValues) {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    select.appendChild(option);
  }

  return uniqueValues;
}

function renderPreview() {
  previewHeading.textContent = "Data preview (first 5)";
  previewList.replaceChildren();

  for (const company of companies.slice(0, 5)) {
    const item = document.createElement("li");
    item.textContent =
      `${company.name} — ${company.company_number} — ` +
      `${company.state} — ${company.status}`;
    previewList.appendChild(item);
  }
}

function renderResults(results, rawQuery) {
  previewHeading.textContent = "Results";
  previewList.replaceChildren();

  if (results.length === 0) {
    message.textContent =
      `No matches for "${rawQuery}". Try fewer letters, one word, ` +
      `the old name, or the company number.`;
    return;
  }

  const shown = results.slice(0, 20);
  message.textContent =
    `${results.length} match${results.length === 1 ? "" : "es"} found` +
    (results.length > shown.length ? ` — showing top ${shown.length}.` : ".");

  for (const result of shown) {
    const { company } = result;
    const item = document.createElement("li");

    const title = document.createElement("strong");
    title.textContent = company.name;

    const meta = document.createElement("div");
    meta.textContent =
      `${company.company_number} · ${company.state} · ` +
      `${company.status} · Incorporated ${company.incorporated}`;

    const reason = document.createElement("div");
    reason.textContent = matchReason(result);

    item.append(title, meta, reason);
    previewList.appendChild(item);
  }
}

function handleSearch() {
  const rawQuery = searchInput.value.trim();

  if (rawQuery === "") {
    message.textContent = loadedMessage;
    renderPreview();
    return;
  }

  if (
    normalizeText(rawQuery).length < 2 &&
    normalizeCompanyNumber(rawQuery).length < 2
  ) {
    previewHeading.textContent = "Results";
    previewList.replaceChildren();
    message.textContent = "Type at least 2 characters to search.";
    return;
  }

  renderResults(searchCompanies(rawQuery), rawQuery);
}

async function loadCompanies() {
  message.textContent = "Loading companies…";
  retryButton.hidden = true;

  try {
    const response = await fetch("companies.csv");
    if (!response.ok) {
      throw new Error(`Could not load companies.csv (HTTP ${response.status})`);
    }

    companies = parseCSV(await response.text());

    const requiredFields = [
      "company_number",
      "name",
      "old_name",
      "state",
      "incorporated",
      "status",
      "paid_up_capital_inr",
    ];
    const missingFields = requiredFields.filter(
      (field) => !(field in (companies[0] || {}))
    );
    if (missingFields.length > 0) {
      throw new Error(`Missing CSV fields: ${missingFields.join(", ")}`);
    }

    const states = populateFilter(
      stateFilter,
      companies.map((company) => company.state)
    );
    const statuses = populateFilter(
      statusFilter,
      companies.map((company) => company.status)
    );

    searchInput.disabled = false;
    stateFilter.disabled = false;
    statusFilter.disabled = false;

    loadedMessage =
      `Loaded ${companies.length} companies · ` +
      `${states.length} states · ${statuses.length} statuses.`;
    message.textContent = loadedMessage;

    renderPreview();
  } catch (error) {
    console.error(error);
    message.textContent =
      "Could not load the company data. Check that companies.csv is in " +
      "the same folder and that you opened the page through the local server.";
    retryButton.hidden = false;
  }
}

searchInput.addEventListener("input", () => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(handleSearch, 120);
});

retryButton.addEventListener("click", loadCompanies);
loadCompanies();
```

Save, refresh Chrome, and test these searches:

- `chandika` — duplicate Chandika companies at the top, distinguishable by company number/state/status
- `CHANDIKA` — same results, same order (case-insensitive)
- `chandka` — still finds Chandika, reason says “Similar spelling”
- `everline` — finds Quillon Agro via old name, reason shows the old name
- `U63241` — finds the company by partial company number
- `chandika textiles` — multi-word match
- `xyzqq` — no matches, with guidance instead of a blank page

Reply with:

```text
After rename: styles.css 200? Loaded message:
chandika: match count + top result
CHANDIKA: same as chandika? Yes/No
chandka: top result + reason
everline: result + reason
U63241: result
xyzqq: message shown
Any console error:
```

## Ansh — 28 Dec 2026, 09:59 PM IST

After rename: page styled in Chrome, search works.
chandika: 20 matches, top Chandika Agro Private Limited, duplicates distinguished by number/state/status.
CHANDIKA: same 20, same order. Yes case-insensitive.
everline: 27 matches showing top 20, top Everline Agro India Private Limited. Old-name match not visible in top results, need check ranking.
U63241: 1 match, Chandika Textiles Private Limited, company number starts with search.
chandika textiles: 5 matches.
xyz: No matches guidance shown.
Console error: none seen.

I still need test chandka misspelling. Next step: Step 8 filters + details, and improve old-name visibility if needed.

## Muse (AI assistant) — 28 Dec 2026, 09:59 PM IST

Search is working. The `everline` result isn’t exactly a bug — companies currently named Everline rank above companies that only match through an old name — but the old-name match should still be visible. Step 8 fixes that by showing up to 50 results, always displaying the old name on the card, and using the matched text as a tie-breaker. It also wires up the filters and adds expandable details.

First, quickly test **`chandka`** before changing code, and note the top result and reason.

### Step 8A: Add a Clear filters button

In `index.html`, insert this after the Status field’s closing `</div>`, before `</section>`:

```html
      <div class="field field-button">
        <button id="clearFiltersButton" type="button" disabled>Clear filters</button>
      </div>
```

In `styles.css`, change the controls grid line to:

```css
  grid-template-columns: 2fr 1fr 1fr auto;
```

Then append this to the end of `styles.css`:

```css
.field-button {
  display: flex;
  align-items: end;
}

.field-button button,
.details-button {
  padding: 11px 14px;
  border: 1px solid #b8c2cc;
  border-radius: 8px;
  background: #fff;
  font: inherit;
  cursor: pointer;
}

.field-button button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.old-name {
  margin-top: 4px;
  color: #52616f;
}

.match-reason {
  margin-top: 6px;
  color: #2563eb;
  font-size: 0.92rem;
}

.status-badge {
  display: inline-block;
  padding: 2px 8px;
  border-radius: 999px;
  background: #e2e8f0;
  font-size: 0.85rem;
  font-weight: 600;
}

.status-active {
  background: #dcfce7;
  color: #166534;
}

.status-strike-off {
  background: #fee2e2;
  color: #991b1b;
}

.details-button {
  margin-top: 10px;
  padding: 7px 12px;
}

.details-panel {
  margin-top: 12px;
  border-top: 1px solid #dbe2ea;
  padding-top: 12px;
}

.details-panel dl {
  display: grid;
  grid-template-columns: 170px 1fr;
  gap: 6px 14px;
  margin: 0;
}

.details-panel dt {
  font-weight: 600;
  color: #52616f;
}

.details-panel dd {
  margin: 0;
  overflow-wrap: anywhere;
}

@media (max-width: 700px) {
  .details-panel dl {
    grid-template-columns: 1fr;
  }
}
```

### Step 8B: Update `app.js`

Add the button reference after the `statusFilter` line:

```js
const clearFiltersButton = document.getElementById("clearFiltersButton");
```

Replace the candidate-building block inside `searchCompanies` with this version — note the exact-name-only bonus and `matchedText` for tie-breaking:

```js
    const nameMatch = scoreTextField(query, company.name);
    if (nameMatch) {
      candidates.push({
        ...nameMatch,
        score: nameMatch.score + (nameMatch.matchType === "exact" ? 5 : 0),
        field: "name",
        matchedText: company.name,
      });
    }

    const oldNameMatch = scoreTextField(query, company.old_name);
    if (oldNameMatch) {
      candidates.push({
        ...oldNameMatch,
        field: "old name",
        matchedText: company.old_name,
      });
    }

    const numberMatch = scoreCompanyNumber(rawQuery, company.company_number);
    if (numberMatch) {
      candidates.push({
        ...numberMatch,
        field: "company number",
        matchedText: company.company_number,
      });
    }
```

Replace the final `results.sort(...)` in `searchCompanies` with:

```js
  results.sort(
    (a, b) =>
      b.score - a.score ||
      normalizeText(a.matchedText).localeCompare(normalizeText(b.matchedText)) ||
      a.company.name.localeCompare(b.company.name) ||
      a.company.company_number.localeCompare(b.company.company_number)
  );
```

Replace the whole `renderResults` function with:

```js
function formatPaidUpCapital(value) {
  const amount = Number(value);
  if (!value || Number.isNaN(amount)) return value || "Not provided";
  return `₹${amount.toLocaleString("en-IN")}`;
}

function renderResults(results, rawQuery, filterText = "") {
  previewHeading.textContent = "Results";
  previewList.replaceChildren();

  if (results.length === 0) {
    message.textContent = filterText
      ? `No matches${rawQuery ? ` for "${rawQuery}"` : ""} with ${filterText}. ` +
        `Try clearing or changing the filters.`
      : `No matches for "${rawQuery}". Try fewer letters, one word, ` +
        `the old name, or the company number.`;
    return;
  }

  const shown = results.slice(0, 50);
  message.textContent =
    `${results.length} match${results.length === 1 ? "" : "es"} found` +
    (filterText ? ` with ${filterText}` : "") +
    (results.length > shown.length ? ` — showing top ${shown.length}.` : ".");

  for (const result of shown) {
    const { company } = result;
    const item = document.createElement("li");

    const title = document.createElement("strong");
    title.textContent = company.name;
    item.appendChild(title);

    if (company.old_name) {
      const oldName = document.createElement("div");
      oldName.className = "old-name";
      oldName.textContent = `Old name: ${company.old_name}`;
      item.appendChild(oldName);
    }

    const meta = document.createElement("div");
    const statusBadge = document.createElement("span");
    statusBadge.className =
      `status-badge status-${normalizeText(company.status).replace(/\s+/g, "-")}`;
    statusBadge.textContent = company.status;
    meta.append(
      `${company.company_number} · ${company.state} · `,
      statusBadge,
      ` · Incorporated ${company.incorporated}`
    );
    item.appendChild(meta);

    if (result.field !== "filter") {
      const reason = document.createElement("div");
      reason.className = "match-reason";
      reason.textContent = matchReason(result);
      item.appendChild(reason);
    }

    const detailsButton = document.createElement("button");
    detailsButton.type = "button";
    detailsButton.className = "details-button";
    detailsButton.textContent = "View details";
    detailsButton.setAttribute("aria-expanded", "false");

    const detailsPanel = document.createElement("div");
    detailsPanel.className = "details-panel";
    detailsPanel.hidden = true;

    const detailsList = document.createElement("dl");
    const detailRows = [
      ["Company number", company.company_number],
      ["Old name", company.old_name || "—"],
      ["State", company.state],
      ["Status", company.status],
      ["Incorporated", company.incorporated],
      ["Paid-up capital", formatPaidUpCapital(company.paid_up_capital_inr)],
    ];
    for (const [label, value] of detailRows) {
      const term = document.createElement("dt");
      term.textContent = label;
      const description = document.createElement("dd");
      description.textContent = value;
      detailsList.append(term, description);
    }
    detailsPanel.appendChild(detailsList);

    detailsButton.addEventListener("click", () => {
      const willShow = detailsPanel.hidden;
      detailsPanel.hidden = !willShow;
      detailsButton.textContent = willShow ? "Hide details" : "View details";
      detailsButton.setAttribute("aria-expanded", String(willShow));
    });

    item.append(detailsButton, detailsPanel);
    previewList.appendChild(item);
  }
}
```

Replace the whole `handleSearch` function with:

```js
function getActiveFilters() {
  return {
    state: stateFilter.value,
    status: statusFilter.value,
  };
}

function describeFilters({ state, status }) {
  const parts = [];
  if (state) parts.push(`state = ${state}`);
  if (status) parts.push(`status = ${status}`);
  return parts.join(", ");
}

function matchesFilters(company, { state, status }) {
  return (!state || company.state === state) &&
    (!status || company.status === status);
}

function handleSearch() {
  const rawQuery = searchInput.value.trim();
  const filters = getActiveFilters();
  const filterText = describeFilters(filters);
  clearFiltersButton.disabled = !filterText;

  if (rawQuery === "" && !filterText) {
    message.textContent = loadedMessage;
    renderPreview();
    return;
  }

  if (rawQuery === "") {
    const filtered = companies
      .filter((company) => matchesFilters(company, filters))
      .sort(
        (a, b) =>
          a.name.localeCompare(b.name) ||
          a.company_number.localeCompare(b.company_number)
      )
      .map((company) => ({ company, score: 0, field: "filter" }));
    renderResults(filtered, "", filterText);
    return;
  }

  if (
    normalizeText(rawQuery).length < 2 &&
    normalizeCompanyNumber(rawQuery).length < 2
  ) {
    previewHeading.textContent = "Results";
    previewList.replaceChildren();
    message.textContent = "Type at least 2 characters to search.";
    return;
  }

  const results = searchCompanies(rawQuery).filter((result) =>
    matchesFilters(result.company, filters)
  );
  renderResults(results, rawQuery, filterText);
}
```

Finally, replace the search-input listener block at the bottom with:

```js
searchInput.addEventListener("input", () => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(handleSearch, 120);
});

stateFilter.addEventListener("change", handleSearch);
statusFilter.addEventListener("change", handleSearch);

clearFiltersButton.addEventListener("click", () => {
  stateFilter.value = "";
  statusFilter.value = "";
  handleSearch();
});
```

### Test Step 8

Save all files, refresh Chrome, then check:

- `chandka` — Chandika found via similar spelling
- `everline` — all 27 shown now; find Quillon Agro with “Old name: Everline Foods Pvt Ltd”
- `everline foods` — Quillon Agro at/near the top via old name
- Search `chandika`, then set State = **Uttar Pradesh** — results narrow and message mentions the filter
- Clear the search, set Status = **Active** — filtered browsing works without a query
- Search `U63241`, set Status = **Active** — no-match message mentions filters; **Clear filters** brings the result back
- Click **View details** on Quillon Agro — old name, state, status, incorporation date, and paid-up capital in Indian format

Reply with:

```text
chandka: top result + reason
everline: Quillon visible? Old name shown?
everline foods: top result
chandika + Uttar Pradesh: match count
Status Active only: match count
U63241 + Active: message, then after Clear filters:
Details panel: fields shown correctly?
Any console error:
```

## Ansh — 28 Dec 2026, 10:07 PM IST

Please always give me the full updated file, not only few lines to change. I will replace whole file in VS Code each step, easier and fewer mistakes.

For Step 8, give full index.html, full styles.css, and full app.js if each changed. Also give test checklist after pasting.

## Muse (AI assistant) — 28 Dec 2026, 10:07 PM IST

Understood — from now on, I’ll always give the **full updated file** for every changed file, so you can replace the whole file in VS Code. Here is Step 8 with all three files complete. I’ve syntax-checked the JavaScript.

### Full `index.html`

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Company Search</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <main class="container">
    <h1>Company Search</h1>
    <p class="subtitle">Search by company name, old name, or company number.</p>

    <section class="controls" aria-label="Search and filters">
      <div class="field field-wide">
        <label for="searchInput">Search</label>
        <input
          id="searchInput"
          type="search"
          placeholder="Try Chandika, Everline, or a company number"
          autocomplete="off"
          disabled
        >
      </div>

      <div class="field">
        <label for="stateFilter">State</label>
        <select id="stateFilter" disabled>
          <option value="">All states</option>
        </select>
      </div>

      <div class="field">
        <label for="statusFilter">Status</label>
        <select id="statusFilter" disabled>
          <option value="">All statuses</option>
        </select>
      </div>

      <div class="field field-button">
        <button id="clearFiltersButton" type="button" disabled>Clear filters</button>
      </div>
    </section>

    <p id="message" class="message" aria-live="polite">Loading companies…</p>
    <button id="retryButton" type="button" hidden>Retry loading data</button>

    <section aria-labelledby="previewHeading">
      <h2 id="previewHeading">Data preview (first 5)</h2>
      <ul id="previewList" class="preview-list"></ul>
    </section>
  </main>

  <script src="app.js"></script>
</body>
</html>
```

### Full `styles.css`

```css
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  background: #f6f7f9;
  color: #17202a;
}

.container {
  max-width: 900px;
  margin: 0 auto;
  padding: 32px 20px 48px;
}

h1 {
  margin: 0 0 8px;
  font-size: 2rem;
}

.subtitle {
  margin: 0 0 24px;
  color: #52616f;
}

.controls {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr auto;
  gap: 16px;
  margin-bottom: 16px;
}

.field label {
  display: block;
  margin-bottom: 6px;
  font-weight: 600;
}

.field input,
.field select {
  width: 100%;
  padding: 11px 12px;
  border: 1px solid #b8c2cc;
  border-radius: 8px;
  background: #fff;
  font: inherit;
}

.field input:focus,
.field select:focus {
  outline: 3px solid #bcd7ff;
  border-color: #2563eb;
}

.field-button {
  display: flex;
  align-items: end;
}

.field-button button,
.details-button {
  padding: 11px 14px;
  border: 1px solid #b8c2cc;
  border-radius: 8px;
  background: #fff;
  font: inherit;
  cursor: pointer;
}

.field-button button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.message {
  min-height: 1.5em;
  color: #334155;
}

.preview-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 10px;
}

.preview-list li {
  background: #fff;
  border: 1px solid #dbe2ea;
  border-radius: 10px;
  padding: 14px 16px;
}

.old-name {
  margin-top: 4px;
  color: #52616f;
}

.match-reason {
  margin-top: 6px;
  color: #2563eb;
  font-size: 0.92rem;
}

.status-badge {
  display: inline-block;
  padding: 2px 8px;
  border-radius: 999px;
  background: #e2e8f0;
  font-size: 0.85rem;
  font-weight: 600;
}

.status-active {
  background: #dcfce7;
  color: #166534;
}

.status-strike-off {
  background: #fee2e2;
  color: #991b1b;
}

.details-button {
  margin-top: 10px;
  padding: 7px 12px;
}

.details-panel {
  margin-top: 12px;
  border-top: 1px solid #dbe2ea;
  padding-top: 12px;
}

.details-panel dl {
  display: grid;
  grid-template-columns: 170px 1fr;
  gap: 6px 14px;
  margin: 0;
}

.details-panel dt {
  font-weight: 600;
  color: #52616f;
}

.details-panel dd {
  margin: 0;
  overflow-wrap: anywhere;
}

@media (max-width: 700px) {
  .controls {
    grid-template-columns: 1fr;
  }

  .details-panel dl {
    grid-template-columns: 1fr;
  }
}
```

### Full `app.js`

```js
const searchInput = document.getElementById("searchInput");
const stateFilter = document.getElementById("stateFilter");
const statusFilter = document.getElementById("statusFilter");
const clearFiltersButton = document.getElementById("clearFiltersButton");
const message = document.getElementById("message");
const retryButton = document.getElementById("retryButton");
const previewHeading = document.getElementById("previewHeading");
const previewList = document.getElementById("previewList");

let companies = [];
let loadedMessage = "";
let searchTimer = null;

// Small CSV parser: handles quoted fields, commas inside quotes,
// escaped quotes ("") and Windows line endings. A naive split(",")
// would break on company names containing commas.
function parseCSV(text) {
  const rows = [];
  let row = [];
  let field = "";
  let inQuotes = false;

  const cleanText = text.replace(/^\uFEFF/, "");

  for (let i = 0; i < cleanText.length; i++) {
    const char = cleanText[i];
    const nextChar = cleanText[i + 1];

    if (inQuotes) {
      if (char === '"' && nextChar === '"') {
        field += '"';
        i++;
      } else if (char === '"') {
        inQuotes = false;
      } else {
        field += char;
      }
    } else if (char === '"' && field === "") {
      inQuotes = true;
    } else if (char === ",") {
      row.push(field);
      field = "";
    } else if (char === "\n") {
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else if (char !== "\r") {
      field += char;
    }
  }

  if (field !== "" || row.length > 0) {
    row.push(field);
    rows.push(row);
  }

  const [headers, ...dataRows] = rows;

  return dataRows
    .filter((dataRow) => dataRow.some((value) => value.trim() !== ""))
    .map((dataRow) =>
      Object.fromEntries(
        headers.map((header, index) => [header.trim(), dataRow[index] ?? ""])
      )
    );
}

// Matching copies only — original CSV values are displayed unchanged.
function normalizeText(value) {
  return String(value || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/\s+/g, " ");
}

function normalizeCompanyNumber(value) {
  return String(value || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
}

// Edit distance with transposition, so "chandka" is close to "chandika"
// and swapped letters count as one mistake.
function editDistance(a, b) {
  const dp = Array.from({ length: a.length + 1 }, (_, i) => [
    i,
    ...Array(b.length).fill(0),
  ]);
  for (let j = 1; j <= b.length; j++) dp[0][j] = j;

  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost
      );
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        dp[i][j] = Math.min(dp[i][j], dp[i - 2][j - 2] + 1);
      }
    }
  }

  return dp[a.length][b.length];
}

function fuzzyLimit(token) {
  if (token.length < 4) return 0;
  if (token.length <= 7) return 1;
  return 2;
}

function bestTokenMatch(queryToken, fieldTokens) {
  let best = { score: 0, usedFuzzy: false };

  for (const token of fieldTokens) {
    let candidate = null;

    if (token === queryToken) {
      candidate = { score: 30, usedFuzzy: false };
    } else if (token.startsWith(queryToken)) {
      candidate = { score: 25, usedFuzzy: false };
    } else if (token.includes(queryToken)) {
      candidate = { score: 20, usedFuzzy: false };
    } else if (queryToken.startsWith(token) && token.length >= 3) {
      candidate = { score: 18, usedFuzzy: false };
    } else {
      const limit = fuzzyLimit(queryToken);
      if (limit > 0 && Math.abs(token.length - queryToken.length) <= limit) {
        const distance = editDistance(queryToken, token);
        if (distance <= limit) {
          candidate = { score: 15 - distance * 3, usedFuzzy: true };
        }
      }
    }

    if (candidate && candidate.score > best.score) {
      best = candidate;
    }
  }

  return best;
}

function scoreTextField(query, fieldValue) {
  const field = normalizeText(fieldValue);
  if (!field) return null;

  if (field === query) return { score: 100, matchType: "exact" };
  if (field.startsWith(query)) return { score: 90, matchType: "starts-with" };

  const fieldTokens = field.split(" ");
  if (fieldTokens.some((token) => token.startsWith(query))) {
    return { score: 80, matchType: "word-starts-with" };
  }
  if (field.includes(query)) return { score: 70, matchType: "substring" };

  const queryTokens = query.split(" ");
  const matches = queryTokens.map((token) =>
    bestTokenMatch(token, fieldTokens)
  );
  if (matches.some((match) => match.score === 0)) return null;

  const average =
    matches.reduce((sum, match) => sum + match.score, 0) / matches.length;
  const usedFuzzy = matches.some((match) => match.usedFuzzy);

  return {
    score: 35 + average,
    matchType: usedFuzzy ? "similar-spelling" : "words-match",
  };
}

function scoreCompanyNumber(rawQuery, companyNumber) {
  const query = normalizeCompanyNumber(rawQuery);
  const number = normalizeCompanyNumber(companyNumber);
  if (!query || !number) return null;

  if (number === query) return { score: 120, matchType: "exact" };
  if (number.startsWith(query)) return { score: 95, matchType: "starts-with" };
  if (number.includes(query)) return { score: 85, matchType: "substring" };
  if (
    query.length >= 6 &&
    Math.abs(number.length - query.length) <= 1 &&
    editDistance(query, number) === 1
  ) {
    return { score: 50, matchType: "similar-spelling" };
  }

  return null;
}

function searchCompanies(rawQuery) {
  const query = normalizeText(rawQuery);
  const results = [];

  for (const company of companies) {
    const candidates = [];

    const nameMatch = scoreTextField(query, company.name);
    if (nameMatch) {
      candidates.push({
        ...nameMatch,
        score: nameMatch.score + (nameMatch.matchType === "exact" ? 5 : 0),
        field: "name",
        matchedText: company.name,
      });
    }

    const oldNameMatch = scoreTextField(query, company.old_name);
    if (oldNameMatch) {
      candidates.push({
        ...oldNameMatch,
        field: "old name",
        matchedText: company.old_name,
      });
    }

    const numberMatch = scoreCompanyNumber(rawQuery, company.company_number);
    if (numberMatch) {
      candidates.push({
        ...numberMatch,
        field: "company number",
        matchedText: company.company_number,
      });
    }

    if (candidates.length === 0) continue;

    candidates.sort((a, b) => b.score - a.score);
    results.push({ company, ...candidates[0] });
  }

  results.sort(
    (a, b) =>
      b.score - a.score ||
      normalizeText(a.matchedText).localeCompare(normalizeText(b.matchedText)) ||
      a.company.name.localeCompare(b.company.name) ||
      a.company.company_number.localeCompare(b.company.company_number)
  );

  return results;
}

function matchReason(result) {
  const { company, field, matchType } = result;
  const label = field[0].toUpperCase() + field.slice(1);
  let reason;

  switch (matchType) {
    case "exact":
      reason = `Exact ${field} match`;
      break;
    case "starts-with":
      reason = `${label} starts with your search`;
      break;
    case "word-starts-with":
      reason = `A word in the ${field} starts with your search`;
      break;
    case "substring":
      reason = `${label} contains your search`;
      break;
    case "words-match":
      reason = `Words match the ${field}`;
      break;
    default:
      reason = `Similar spelling in the ${field}`;
  }

  if (field === "old name" && company.old_name) {
    reason += `: ${company.old_name}`;
  }

  return reason;
}

function populateFilter(select, values) {
  const uniqueValues = [...new Set(values.filter(Boolean))].sort((a, b) =>
    a.localeCompare(b)
  );

  for (const value of uniqueValues) {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    select.appendChild(option);
  }

  return uniqueValues;
}

function renderPreview() {
  previewHeading.textContent = "Data preview (first 5)";
  previewList.replaceChildren();

  for (const company of companies.slice(0, 5)) {
    const item = document.createElement("li");
    item.textContent =
      `${company.name} — ${company.company_number} — ` +
      `${company.state} — ${company.status}`;
    previewList.appendChild(item);
  }
}

function formatPaidUpCapital(value) {
  const amount = Number(value);
  if (!value || Number.isNaN(amount)) return value || "Not provided";
  return `₹${amount.toLocaleString("en-IN")}`;
}

function renderResults(results, rawQuery, filterText = "") {
  previewHeading.textContent = "Results";
  previewList.replaceChildren();

  if (results.length === 0) {
    message.textContent = filterText
      ? `No matches${rawQuery ? ` for "${rawQuery}"` : ""} with ${filterText}. ` +
        `Try clearing or changing the filters.`
      : `No matches for "${rawQuery}". Try fewer letters, one word, ` +
        `the old name, or the company number.`;
    return;
  }

  const shown = results.slice(0, 50);
  message.textContent =
    `${results.length} match${results.length === 1 ? "" : "es"} found` +
    (filterText ? ` with ${filterText}` : "") +
    (results.length > shown.length ? ` — showing top ${shown.length}.` : ".");

  for (const result of shown) {
    const { company } = result;
    const item = document.createElement("li");

    const title = document.createElement("strong");
    title.textContent = company.name;
    item.appendChild(title);

    if (company.old_name) {
      const oldName = document.createElement("div");
      oldName.className = "old-name";
      oldName.textContent = `Old name: ${company.old_name}`;
      item.appendChild(oldName);
    }

    const meta = document.createElement("div");
    const statusBadge = document.createElement("span");
    statusBadge.className =
      `status-badge status-${normalizeText(company.status).replace(/\s+/g, "-")}`;
    statusBadge.textContent = company.status;
    meta.append(
      `${company.company_number} · ${company.state} · `,
      statusBadge,
      ` · Incorporated ${company.incorporated}`
    );
    item.appendChild(meta);

    if (result.field !== "filter") {
      const reason = document.createElement("div");
      reason.className = "match-reason";
      reason.textContent = matchReason(result);
      item.appendChild(reason);
    }

    const detailsButton = document.createElement("button");
    detailsButton.type = "button";
    detailsButton.className = "details-button";
    detailsButton.textContent = "View details";
    detailsButton.setAttribute("aria-expanded", "false");

    const detailsPanel = document.createElement("div");
    detailsPanel.className = "details-panel";
    detailsPanel.hidden = true;

    const detailsList = document.createElement("dl");
    const detailRows = [
      ["Company number", company.company_number],
      ["Old name", company.old_name || "—"],
      ["State", company.state],
      ["Status", company.status],
      ["Incorporated", company.incorporated],
      ["Paid-up capital", formatPaidUpCapital(company.paid_up_capital_inr)],
    ];
    for (const [label, value] of detailRows) {
      const term = document.createElement("dt");
      term.textContent = label;
      const description = document.createElement("dd");
      description.textContent = value;
      detailsList.append(term, description);
    }
    detailsPanel.appendChild(detailsList);

    detailsButton.addEventListener("click", () => {
      const willShow = detailsPanel.hidden;
      detailsPanel.hidden = !willShow;
      detailsButton.textContent = willShow ? "Hide details" : "View details";
      detailsButton.setAttribute("aria-expanded", String(willShow));
    });

    item.append(detailsButton, detailsPanel);
    previewList.appendChild(item);
  }
}

function getActiveFilters() {
  return {
    state: stateFilter.value,
    status: statusFilter.value,
  };
}

function describeFilters({ state, status }) {
  const parts = [];
  if (state) parts.push(`state = ${state}`);
  if (status) parts.push(`status = ${status}`);
  return parts.join(", ");
}

function matchesFilters(company, { state, status }) {
  return (
    (!state || company.state === state) &&
    (!status || company.status === status)
  );
}

function handleSearch() {
  const rawQuery = searchInput.value.trim();
  const filters = getActiveFilters();
  const filterText = describeFilters(filters);
  clearFiltersButton.disabled = !filterText;

  if (rawQuery === "" && !filterText) {
    message.textContent = loadedMessage;
    renderPreview();
    return;
  }

  if (rawQuery === "") {
    const filtered = companies
      .filter((company) => matchesFilters(company, filters))
      .sort(
        (a, b) =>
          a.name.localeCompare(b.name) ||
          a.company_number.localeCompare(b.company_number)
      )
      .map((company) => ({ company, score: 0, field: "filter" }));
    renderResults(filtered, "", filterText);
    return;
  }

  if (
    normalizeText(rawQuery).length < 2 &&
    normalizeCompanyNumber(rawQuery).length < 2
  ) {
    previewHeading.textContent = "Results";
    previewList.replaceChildren();
    message.textContent = "Type at least 2 characters to search.";
    return;
  }

  const results = searchCompanies(rawQuery).filter((result) =>
    matchesFilters(result.company, filters)
  );
  renderResults(results, rawQuery, filterText);
}

async function loadCompanies() {
  message.textContent = "Loading companies…";
  retryButton.hidden = true;

  try {
    const response = await fetch("companies.csv");
    if (!response.ok) {
      throw new Error(`Could not load companies.csv (HTTP ${response.status})`);
    }

    companies = parseCSV(await response.text());

    const requiredFields = [
      "company_number",
      "name",
      "old_name",
      "state",
      "incorporated",
      "status",
      "paid_up_capital_inr",
    ];
    const missingFields = requiredFields.filter(
      (field) => !(field in (companies[0] || {}))
    );
    if (missingFields.length > 0) {
      throw new Error(`Missing CSV fields: ${missingFields.join(", ")}`);
    }

    const states = populateFilter(
      stateFilter,
      companies.map((company) => company.state)
    );
    const statuses = populateFilter(
      statusFilter,
      companies.map((company) => company.status)
    );

    searchInput.disabled = false;
    stateFilter.disabled = false;
    statusFilter.disabled = false;

    loadedMessage =
      `Loaded ${companies.length} companies · ` +
      `${states.length} states · ${statuses.length} statuses.`;
    message.textContent = loadedMessage;

    renderPreview();
  } catch (error) {
    console.error(error);
    message.textContent =
      "Could not load the company data. Check that companies.csv is in " +
      "the same folder and that you opened the page through the local server.";
    retryButton.hidden = false;
  }
}

searchInput.addEventListener("input", () => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(handleSearch, 120);
});

stateFilter.addEventListener("change", handleSearch);
statusFilter.addEventListener("change", handleSearch);

clearFiltersButton.addEventListener("click", () => {
  stateFilter.value = "";
  statusFilter.value = "";
  handleSearch();
});

retryButton.addEventListener("click", loadCompanies);
loadCompanies();
```

### Test checklist after pasting

Replace all three files completely, save, and refresh **http://localhost:8000** in Chrome. Then verify:

- `chandka` — Chandika found via similar spelling
- `everline` — all 27 shown; Quillon Agro visible with “Old name: Everline Foods Pvt Ltd”
- `everline foods` — Quillon Agro at/near the top via old name
- Search `chandika`, set State = **Uttar Pradesh** — results narrow, message mentions the filter
- Clear the search, set Status = **Active** — filtered browsing works without a query
- Search `U63241`, set Status = **Active** — no-match message mentions filters; **Clear filters** brings the result back
- Click **View details** on Quillon Agro — company number, old name, state, status, incorporation date, and paid-up capital in Indian format

Reply with:

```text
chandka: top result + reason
everline: Quillon visible? Old name shown?
everline foods: top result
chandika + Uttar Pradesh: match count
Status Active only: match count
U63241 + Active: message, then after Clear filters:
Details panel: fields shown correctly?
Any console error:
```

## Ansh — 28 Dec 2026, 10:14 PM IST

Step 8 tested:
chandka: 20 matches, top Chandika Agro, reason Similar spelling in the name. Duplicates distinguished.
everline: 27 matches, current Everline names first, old name shown on cards.
everline foods: 1 match Quillon Agro India, old name Everline Foods Pvt Ltd, reason shown. Old-name search works.
State filter: chandika + Uttar Pradesh = 4 matches.
Status filter: Active alone = 339 matches showing top 50.
U63241 + Active filter: No matches guidance to clear/change filters, correct because company is Strike Off.
U63241 clear filters: 1 match Chandika Textiles, View details expands number, old name, state, status, incorporated, paid-up capital ₹1,42,00,000. Hide details works.

Next step: polish + mobile check, then GitHub/deploy. Give full files if changed.

## Muse (AI assistant) — 28 Dec 2026, 10:14 PM IST

Excellent — Step 8 passes every requirement: misspelling, old-name search, state/status filters, filter no-match guidance, and details. Now Step 9 polish: example searches, a proper starting screen, highlighted matches, “Did you mean…?” suggestions on no-match, and mobile layout. Full files for all three, as requested. JavaScript syntax-checked.

### Full `index.html`

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Company Search</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <main class="container">
    <header class="hero">
      <h1>Company Search</h1>
      <p class="subtitle">
        Search by company name, old name, or company number —
        spelling mistakes are okay.
      </p>
    </header>

    <section class="controls" aria-label="Search and filters">
      <div class="field field-wide">
        <label for="searchInput">Search</label>
        <input
          id="searchInput"
          type="search"
          placeholder="Try Chandika, Everline, or a company number"
          autocomplete="off"
          disabled
        >
      </div>

      <div class="field">
        <label for="stateFilter">State</label>
        <select id="stateFilter" disabled>
          <option value="">All states</option>
        </select>
      </div>

      <div class="field">
        <label for="statusFilter">Status</label>
        <select id="statusFilter" disabled>
          <option value="">All statuses</option>
        </select>
      </div>

      <div class="field field-button">
        <button id="clearFiltersButton" type="button" disabled>Clear filters</button>
      </div>
    </section>

    <div class="examples" aria-label="Example searches">
      <span>Try:</span>
      <button type="button" data-example-query="chandika">chandika</button>
      <button type="button" data-example-query="chandka">chandka (misspelled)</button>
      <button type="button" data-example-query="everline foods">everline foods (old name)</button>
      <button type="button" data-example-query="U63241">U63241 (company number)</button>
    </div>

    <p id="message" class="message" aria-live="polite">Loading companies…</p>
    <button id="retryButton" type="button" hidden>Retry loading data</button>

    <section id="suggestionsSection" aria-labelledby="suggestionsHeading" hidden>
      <h2 id="suggestionsHeading">Did you mean…?</h2>
      <div id="suggestionsList" class="suggestions-list"></div>
    </section>

    <section aria-labelledby="previewHeading">
      <h2 id="previewHeading">Start searching</h2>
      <ul id="previewList" class="preview-list"></ul>
    </section>

    <footer class="footer">
      Searches 600 made-up companies provided for this project.
      Search runs entirely in your browser.
    </footer>
  </main>

  <script src="app.js"></script>
</body>
</html>
```

### Full `styles.css`

```css
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  background: #f6f7f9;
  color: #17202a;
  line-height: 1.45;
}

.container {
  max-width: 920px;
  margin: 0 auto;
  padding: 36px 20px 40px;
}

.hero {
  margin-bottom: 24px;
}

h1 {
  margin: 0 0 8px;
  font-size: clamp(1.9rem, 5vw, 2.6rem);
  line-height: 1.1;
}

.subtitle {
  margin: 0;
  color: #52616f;
  font-size: 1.05rem;
}

.controls {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr auto;
  gap: 16px;
  margin-bottom: 14px;
}

.field label {
  display: block;
  margin-bottom: 6px;
  font-weight: 600;
}

.field input,
.field select {
  width: 100%;
  min-height: 46px;
  padding: 11px 12px;
  border: 1px solid #b8c2cc;
  border-radius: 10px;
  background: #fff;
  font: inherit;
}

.field input:focus,
.field select:focus,
button:focus-visible {
  outline: 3px solid #bcd7ff;
  border-color: #2563eb;
}

.field-button {
  display: flex;
  align-items: end;
}

.field-button button,
.details-button,
.examples button,
.suggestion-button {
  min-height: 46px;
  padding: 10px 14px;
  border: 1px solid #b8c2cc;
  border-radius: 10px;
  background: #fff;
  font: inherit;
  cursor: pointer;
}

.field-button button:hover:not(:disabled),
.details-button:hover,
.examples button:hover,
.suggestion-button:hover {
  border-color: #2563eb;
  color: #1d4ed8;
}

.field-button button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.examples {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-bottom: 14px;
  color: #52616f;
}

.examples button,
.suggestion-button {
  min-height: 38px;
  padding: 7px 12px;
  border-radius: 999px;
  font-size: 0.95rem;
}

.message {
  min-height: 1.5em;
  margin: 0 0 16px;
  color: #334155;
  font-weight: 600;
}

h2 {
  font-size: 1.25rem;
  margin: 22px 0 12px;
}

.suggestions-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.preview-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 12px;
}

.preview-list li {
  background: #fff;
  border: 1px solid #dbe2ea;
  border-radius: 14px;
  padding: 16px 18px;
  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);
  overflow-wrap: anywhere;
}

.initial-card {
  border-style: dashed !important;
  color: #334155;
}

.initial-card strong {
  display: block;
  margin-bottom: 6px;
  color: #17202a;
  font-size: 1.05rem;
}

.company-name {
  font-size: 1.08rem;
}

mark {
  background: #fef08a;
  color: inherit;
  padding: 0 1px;
  border-radius: 3px;
}

.old-name {
  margin-top: 4px;
  color: #52616f;
}

.company-meta {
  margin-top: 6px;
  color: #334155;
}

.match-reason {
  margin-top: 6px;
  color: #2563eb;
  font-size: 0.92rem;
}

.status-badge {
  display: inline-block;
  padding: 2px 8px;
  border-radius: 999px;
  background: #e2e8f0;
  font-size: 0.85rem;
  font-weight: 600;
  white-space: nowrap;
}

.status-active {
  background: #dcfce7;
  color: #166534;
}

.status-strike-off {
  background: #fee2e2;
  color: #991b1b;
}

.details-button {
  min-height: 40px;
  margin-top: 12px;
  padding: 8px 13px;
}

.details-panel {
  margin-top: 12px;
  border-top: 1px solid #dbe2ea;
  padding-top: 12px;
}

.details-panel dl {
  display: grid;
  grid-template-columns: 170px 1fr;
  gap: 6px 14px;
  margin: 0;
}

.details-panel dt {
  font-weight: 600;
  color: #52616f;
}

.details-panel dd {
  margin: 0;
  overflow-wrap: anywhere;
}

.footer {
  margin-top: 32px;
  color: #64748b;
  font-size: 0.92rem;
}

@media (max-width: 760px) {
  .container {
    padding: 24px 14px 32px;
  }

  .controls {
    grid-template-columns: 1fr;
    gap: 12px;
  }

  .field-button button {
    width: 100%;
  }

  .preview-list li {
    padding: 14px;
  }

  .details-panel dl {
    grid-template-columns: 1fr;
    gap: 2px;
  }

  .details-panel dd {
    margin-bottom: 8px;
  }
}
```

### Full `app.js`

```js
const searchInput = document.getElementById("searchInput");
const stateFilter = document.getElementById("stateFilter");
const statusFilter = document.getElementById("statusFilter");
const clearFiltersButton = document.getElementById("clearFiltersButton");
const message = document.getElementById("message");
const retryButton = document.getElementById("retryButton");
const previewHeading = document.getElementById("previewHeading");
const previewList = document.getElementById("previewList");
const exampleButtons = document.querySelectorAll("[data-example-query]");
const suggestionsSection = document.getElementById("suggestionsSection");
const suggestionsList = document.getElementById("suggestionsList");

let companies = [];
let loadedMessage = "";
let searchTimer = null;

// Small CSV parser: handles quoted fields, commas inside quotes,
// escaped quotes ("") and Windows line endings. A naive split(",")
// would break on company names containing commas.
function parseCSV(text) {
  const rows = [];
  let row = [];
  let field = "";
  let inQuotes = false;

  const cleanText = text.replace(/^\uFEFF/, "");

  for (let i = 0; i < cleanText.length; i++) {
    const char = cleanText[i];
    const nextChar = cleanText[i + 1];

    if (inQuotes) {
      if (char === '"' && nextChar === '"') {
        field += '"';
        i++;
      } else if (char === '"') {
        inQuotes = false;
      } else {
        field += char;
      }
    } else if (char === '"' && field === "") {
      inQuotes = true;
    } else if (char === ",") {
      row.push(field);
      field = "";
    } else if (char === "\n") {
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else if (char !== "\r") {
      field += char;
    }
  }

  if (field !== "" || row.length > 0) {
    row.push(field);
    rows.push(row);
  }

  const [headers, ...dataRows] = rows;

  return dataRows
    .filter((dataRow) => dataRow.some((value) => value.trim() !== ""))
    .map((dataRow) =>
      Object.fromEntries(
        headers.map((header, index) => [header.trim(), dataRow[index] ?? ""])
      )
    );
}

// Matching copies only — original CSV values are displayed unchanged.
function normalizeText(value) {
  return String(value || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/\s+/g, " ");
}

function normalizeCompanyNumber(value) {
  return String(value || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
}

// Edit distance with transposition, so "chandka" is close to "chandika"
// and swapped letters count as one mistake.
function editDistance(a, b) {
  const dp = Array.from({ length: a.length + 1 }, (_, i) => [
    i,
    ...Array(b.length).fill(0),
  ]);
  for (let j = 1; j <= b.length; j++) dp[0][j] = j;

  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost
      );
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        dp[i][j] = Math.min(dp[i][j], dp[i - 2][j - 2] + 1);
      }
    }
  }

  return dp[a.length][b.length];
}

function fuzzyLimit(token) {
  if (token.length < 4) return 0;
  if (token.length <= 7) return 1;
  return 2;
}

function bestTokenMatch(queryToken, fieldTokens) {
  let best = { score: 0, usedFuzzy: false };

  for (const token of fieldTokens) {
    let candidate = null;

    if (token === queryToken) {
      candidate = { score: 30, usedFuzzy: false };
    } else if (token.startsWith(queryToken)) {
      candidate = { score: 25, usedFuzzy: false };
    } else if (token.includes(queryToken)) {
      candidate = { score: 20, usedFuzzy: false };
    } else if (queryToken.startsWith(token) && token.length >= 3) {
      candidate = { score: 18, usedFuzzy: false };
    } else {
      const limit = fuzzyLimit(queryToken);
      if (limit > 0 && Math.abs(token.length - queryToken.length) <= limit) {
        const distance = editDistance(queryToken, token);
        if (distance <= limit) {
          candidate = { score: 15 - distance * 3, usedFuzzy: true };
        }
      }
    }

    if (candidate && candidate.score > best.score) {
      best = candidate;
    }
  }

  return best;
}

function scoreTextField(query, fieldValue) {
  const field = normalizeText(fieldValue);
  if (!field) return null;

  if (field === query) return { score: 100, matchType: "exact" };
  if (field.startsWith(query)) return { score: 90, matchType: "starts-with" };

  const fieldTokens = field.split(" ");
  if (fieldTokens.some((token) => token.startsWith(query))) {
    return { score: 80, matchType: "word-starts-with" };
  }
  if (field.includes(query)) return { score: 70, matchType: "substring" };

  const queryTokens = query.split(" ");
  const matches = queryTokens.map((token) =>
    bestTokenMatch(token, fieldTokens)
  );
  if (matches.some((match) => match.score === 0)) return null;

  const average =
    matches.reduce((sum, match) => sum + match.score, 0) / matches.length;
  const usedFuzzy = matches.some((match) => match.usedFuzzy);

  return {
    score: 35 + average,
    matchType: usedFuzzy ? "similar-spelling" : "words-match",
  };
}

function scoreCompanyNumber(rawQuery, companyNumber) {
  const query = normalizeCompanyNumber(rawQuery);
  const number = normalizeCompanyNumber(companyNumber);
  if (!query || !number) return null;

  if (number === query) return { score: 120, matchType: "exact" };
  if (number.startsWith(query)) return { score: 95, matchType: "starts-with" };
  if (number.includes(query)) return { score: 85, matchType: "substring" };
  if (
    query.length >= 6 &&
    Math.abs(number.length - query.length) <= 1 &&
    editDistance(query, number) === 1
  ) {
    return { score: 50, matchType: "similar-spelling" };
  }

  return null;
}

function searchCompanies(rawQuery) {
  const query = normalizeText(rawQuery);
  const results = [];

  for (const company of companies) {
    const candidates = [];

    const nameMatch = scoreTextField(query, company.name);
    if (nameMatch) {
      candidates.push({
        ...nameMatch,
        score: nameMatch.score + (nameMatch.matchType === "exact" ? 5 : 0),
        field: "name",
        matchedText: company.name,
      });
    }

    const oldNameMatch = scoreTextField(query, company.old_name);
    if (oldNameMatch) {
      candidates.push({
        ...oldNameMatch,
        field: "old name",
        matchedText: company.old_name,
      });
    }

    const numberMatch = scoreCompanyNumber(rawQuery, company.company_number);
    if (numberMatch) {
      candidates.push({
        ...numberMatch,
        field: "company number",
        matchedText: company.company_number,
      });
    }

    if (candidates.length === 0) continue;

    candidates.sort((a, b) => b.score - a.score);
    results.push({ company, ...candidates[0] });
  }

  results.sort(
    (a, b) =>
      b.score - a.score ||
      normalizeText(a.matchedText).localeCompare(normalizeText(b.matchedText)) ||
      a.company.name.localeCompare(b.company.name) ||
      a.company.company_number.localeCompare(b.company.company_number)
  );

  return results;
}

function matchReason(result) {
  const { company, field, matchType } = result;
  const label = field[0].toUpperCase() + field.slice(1);
  let reason;

  switch (matchType) {
    case "exact":
      reason = `Exact ${field} match`;
      break;
    case "starts-with":
      reason = `${label} starts with your search`;
      break;
    case "word-starts-with":
      reason = `A word in the ${field} starts with your search`;
      break;
    case "substring":
      reason = `${label} contains your search`;
      break;
    case "words-match":
      reason = `Words match the ${field}`;
      break;
    default:
      reason = `Similar spelling in the ${field}`;
  }

  if (field === "old name" && company.old_name) {
    reason += `: ${company.old_name}`;
  }

  return reason;
}

function populateFilter(select, values) {
  const uniqueValues = [...new Set(values.filter(Boolean))].sort((a, b) =>
    a.localeCompare(b)
  );

  for (const value of uniqueValues) {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    select.appendChild(option);
  }

  return uniqueValues;
}

function renderInitial() {
  previewHeading.textContent = "Start searching";
  previewList.replaceChildren();
  suggestionsSection.hidden = true;

  const item = document.createElement("li");
  item.className = "initial-card";

  const title = document.createElement("strong");
  title.textContent = "Find a company even if you only remember part of it.";

  const tips = document.createElement("div");
  tips.textContent =
    "Search by current name, old name, or company number. " +
    "Spelling mistakes are okay — try an example above, or use the " +
    "state and status filters to narrow similar companies.";

  item.append(title, tips);
  previewList.appendChild(item);
}

function appendHighlightedText(element, text, rawQuery) {
  const query = rawQuery.trim();
  if (query.length < 2) {
    element.textContent = text;
    return;
  }

  const lowerText = text.toLowerCase();
  const lowerQuery = query.toLowerCase();
  let start = 0;
  let index = lowerText.indexOf(lowerQuery, start);

  if (index === -1) {
    element.textContent = text;
    return;
  }

  while (index !== -1) {
    element.append(document.createTextNode(text.slice(start, index)));
    const mark = document.createElement("mark");
    mark.textContent = text.slice(index, index + query.length);
    element.appendChild(mark);
    start = index + query.length;
    index = lowerText.indexOf(lowerQuery, start);
  }
  element.append(document.createTextNode(text.slice(start)));
}

function findSuggestions(rawQuery) {
  const queryTokens = normalizeText(rawQuery).split(" ").filter(Boolean);
  if (queryTokens.length === 0) return [];

  const suggestions = [];

  for (const company of companies) {
    const fields = [
      { label: "name", text: company.name },
      { label: "old name", text: company.old_name },
    ];

    for (const field of fields) {
      const fieldTokens = normalizeText(field.text).split(" ").filter(Boolean);
      if (fieldTokens.length === 0) continue;

      const similarities = queryTokens.map((queryToken) =>
        Math.max(
          ...fieldTokens.map((fieldToken) => {
            const distance = editDistance(queryToken, fieldToken);
            return 1 - distance / Math.max(queryToken.length, fieldToken.length);
          })
        )
      );
      const similarity =
        similarities.reduce((sum, value) => sum + value, 0) /
        similarities.length;

      if (similarity >= 0.62) {
        suggestions.push({ company, field, similarity });
      }
    }
  }

  suggestions.sort(
    (a, b) =>
      b.similarity - a.similarity ||
      a.field.text.localeCompare(b.field.text)
  );

  const seen = new Set();
  return suggestions
    .filter((suggestion) => {
      const key = `${suggestion.company.company_number}-${suggestion.field.label}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .slice(0, 5);
}

function renderSuggestions(rawQuery) {
  const suggestions = findSuggestions(rawQuery);
  suggestionsList.replaceChildren();
  suggestionsSection.hidden = suggestions.length === 0;

  for (const suggestion of suggestions) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "suggestion-button";
    button.textContent =
      suggestion.field.label === "old name"
        ? `${suggestion.field.text} (old name of ${suggestion.company.name})`
        : suggestion.field.text;
    button.addEventListener("click", () => {
      searchInput.value = suggestion.field.text;
      handleSearch();
      searchInput.focus();
    });
    suggestionsList.appendChild(button);
  }
}

function formatPaidUpCapital(value) {
  const amount = Number(value);
  if (!value || Number.isNaN(amount)) return value || "Not provided";
  return `₹${amount.toLocaleString("en-IN")}`;
}

function renderResults(results, rawQuery, filterText = "") {
  previewHeading.textContent = "Results";
  previewList.replaceChildren();
  suggestionsSection.hidden = true;

  if (results.length === 0) {
    message.textContent = filterText
      ? `No matches${rawQuery ? ` for "${rawQuery}"` : ""} with ${filterText}. ` +
        `Try clearing or changing the filters.`
      : `No matches for "${rawQuery}". Try fewer letters, one word, ` +
        `the old name, or the company number.`;
    if (!filterText && rawQuery) renderSuggestions(rawQuery);
    return;
  }

  const shown = results.slice(0, 50);
  message.textContent =
    `${results.length} match${results.length === 1 ? "" : "es"} found` +
    (filterText ? ` with ${filterText}` : "") +
    (results.length > shown.length ? ` — showing top ${shown.length}.` : ".");

  for (const result of shown) {
    const { company } = result;
    const item = document.createElement("li");

    const title = document.createElement("strong");
    title.className = "company-name";
    appendHighlightedText(title, company.name, rawQuery);
    item.appendChild(title);

    if (company.old_name) {
      const oldName = document.createElement("div");
      oldName.className = "old-name";
      oldName.append(document.createTextNode("Old name: "));
      appendHighlightedText(oldName, company.old_name, rawQuery);
      item.appendChild(oldName);
    }

    const meta = document.createElement("div");
    meta.className = "company-meta";
    const statusBadge = document.createElement("span");
    statusBadge.className =
      `status-badge status-${normalizeText(company.status).replace(/\s+/g, "-")}`;
    statusBadge.textContent = company.status;
    meta.append(
      `${company.company_number} · ${company.state} · `,
      statusBadge,
      ` · Incorporated ${company.incorporated}`
    );
    item.appendChild(meta);

    if (result.field !== "filter") {
      const reason = document.createElement("div");
      reason.className = "match-reason";
      reason.textContent = matchReason(result);
      item.appendChild(reason);
    }

    const detailsButton = document.createElement("button");
    detailsButton.type = "button";
    detailsButton.className = "details-button";
    detailsButton.textContent = "View details";
    detailsButton.setAttribute("aria-expanded", "false");

    const detailsPanel = document.createElement("div");
    detailsPanel.className = "details-panel";
    detailsPanel.hidden = true;

    const detailsList = document.createElement("dl");
    const detailRows = [
      ["Company number", company.company_number],
      ["Old name", company.old_name || "—"],
      ["State", company.state],
      ["Status", company.status],
      ["Incorporated", company.incorporated],
      ["Paid-up capital", formatPaidUpCapital(company.paid_up_capital_inr)],
    ];
    for (const [label, value] of detailRows) {
      const term = document.createElement("dt");
      term.textContent = label;
      const description = document.createElement("dd");
      description.textContent = value;
      detailsList.append(term, description);
    }
    detailsPanel.appendChild(detailsList);

    detailsButton.addEventListener("click", () => {
      const willShow = detailsPanel.hidden;
      detailsPanel.hidden = !willShow;
      detailsButton.textContent = willShow ? "Hide details" : "View details";
      detailsButton.setAttribute("aria-expanded", String(willShow));
    });

    item.append(detailsButton, detailsPanel);
    previewList.appendChild(item);
  }
}

function getActiveFilters() {
  return {
    state: stateFilter.value,
    status: statusFilter.value,
  };
}

function describeFilters({ state, status }) {
  const parts = [];
  if (state) parts.push(`state = ${state}`);
  if (status) parts.push(`status = ${status}`);
  return parts.join(", ");
}

function matchesFilters(company, { state, status }) {
  return (
    (!state || company.state === state) &&
    (!status || company.status === status)
  );
}

function handleSearch() {
  const rawQuery = searchInput.value.trim();
  const filters = getActiveFilters();
  const filterText = describeFilters(filters);
  clearFiltersButton.disabled = !filterText;

  if (rawQuery === "" && !filterText) {
    message.textContent = loadedMessage;
    renderInitial();
    return;
  }

  if (rawQuery === "") {
    const filtered = companies
      .filter((company) => matchesFilters(company, filters))
      .sort(
        (a, b) =>
          a.name.localeCompare(b.name) ||
          a.company_number.localeCompare(b.company_number)
      )
      .map((company) => ({ company, score: 0, field: "filter" }));
    renderResults(filtered, "", filterText);
    return;
  }

  if (
    normalizeText(rawQuery).length < 2 &&
    normalizeCompanyNumber(rawQuery).length < 2
  ) {
    previewHeading.textContent = "Results";
    previewList.replaceChildren();
    suggestionsSection.hidden = true;
    message.textContent = "Type at least 2 characters to search.";
    return;
  }

  const results = searchCompanies(rawQuery).filter((result) =>
    matchesFilters(result.company, filters)
  );
  renderResults(results, rawQuery, filterText);
}

async function loadCompanies() {
  message.textContent = "Loading companies…";
  retryButton.hidden = true;

  try {
    const response = await fetch("companies.csv");
    if (!response.ok) {
      throw new Error(`Could not load companies.csv (HTTP ${response.status})`);
    }

    companies = parseCSV(await response.text());

    const requiredFields = [
      "company_number",
      "name",
      "old_name",
      "state",
      "incorporated",
      "status",
      "paid_up_capital_inr",
    ];
    const missingFields = requiredFields.filter(
      (field) => !(field in (companies[0] || {}))
    );
    if (missingFields.length > 0) {
      throw new Error(`Missing CSV fields: ${missingFields.join(", ")}`);
    }

    const states = populateFilter(
      stateFilter,
      companies.map((company) => company.state)
    );
    const statuses = populateFilter(
      statusFilter,
      companies.map((company) => company.status)
    );

    searchInput.disabled = false;
    stateFilter.disabled = false;
    statusFilter.disabled = false;

    loadedMessage =
      `Loaded ${companies.length} companies · ` +
      `${states.length} states · ${statuses.length} statuses.`;
    message.textContent = loadedMessage;

    renderInitial();
  } catch (error) {
    console.error(error);
    message.textContent =
      "Could not load the company data. Check that companies.csv is in " +
      "the same folder and that you opened the page through the local server.";
    retryButton.hidden = false;
  }
}

for (const button of exampleButtons) {
  button.addEventListener("click", () => {
    searchInput.value = button.dataset.exampleQuery;
    handleSearch();
    searchInput.focus();
  });
}

searchInput.addEventListener("input", () => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(handleSearch, 120);
});

stateFilter.addEventListener("change", handleSearch);
statusFilter.addEventListener("change", handleSearch);

clearFiltersButton.addEventListener("click", () => {
  stateFilter.value = "";
  statusFilter.value = "";
  handleSearch();
});

retryButton.addEventListener("click", loadCompanies);
loadCompanies();
```

### Test checklist after pasting

Replace all three files, save, refresh Chrome:

- Starting screen shows guidance instead of the first-5 preview
- Click each **Try** example — chandika, chandka, everline foods, U63241 all search correctly
- Matched text is highlighted in company/old names
- Search `chndka` — no direct match expected; “Did you mean…?” suggestions should appear, and clicking one should search it
- Search `xyz` — no-match guidance, no broken layout
- **Mobile check:** press `F12`, click the device-toolbar icon (phone/tablet), choose a phone size, refresh. Controls should stack vertically, example buttons wrap, cards and details fit without sideways scrolling, Clear filters is full width
- Press `Tab` through the page — focus outline should be visible on inputs and buttons

Reply with:

```text
Starting screen + examples: working?
Highlighting: visible?
chndka: suggestions shown? Clicking one works?
Mobile view: any overflow or layout problem?
Any console error:
```

Once this passes, next step is GitHub repo + GitHub Pages deploy, then README, AI-chat export, and video.

## Ansh — 28 Dec 2026, 10:20 PM IST

I don't like the Try/example searches feature, it is useless for me. Remove that feature.

Keep other Step 9 polish: proper starting screen without Try buttons, highlighted matches, Did you mean suggestions, mobile layout.

Give full updated files for any file changed, and test checklist.

## Muse (AI assistant) — 28 Dec 2026, 10:20 PM IST

Done — Try/example searches removed completely. Everything else from Step 9 stays: starting screen, highlighted matches, “Did you mean…?” suggestions, and mobile layout. Full updated files below; JavaScript syntax-checked.

### Full `index.html`

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Company Search</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <main class="container">
    <header class="hero">
      <h1>Company Search</h1>
      <p class="subtitle">
        Search by company name, old name, or company number —
        spelling mistakes are okay.
      </p>
    </header>

    <section class="controls" aria-label="Search and filters">
      <div class="field field-wide">
        <label for="searchInput">Search</label>
        <input
          id="searchInput"
          type="search"
          placeholder="Try Chandika, Everline, or a company number"
          autocomplete="off"
          disabled
        >
      </div>

      <div class="field">
        <label for="stateFilter">State</label>
        <select id="stateFilter" disabled>
          <option value="">All states</option>
        </select>
      </div>

      <div class="field">
        <label for="statusFilter">Status</label>
        <select id="statusFilter" disabled>
          <option value="">All statuses</option>
        </select>
      </div>

      <div class="field field-button">
        <button id="clearFiltersButton" type="button" disabled>Clear filters</button>
      </div>
    </section>

    <p id="message" class="message" aria-live="polite">Loading companies…</p>
    <button id="retryButton" type="button" hidden>Retry loading data</button>

    <section id="suggestionsSection" aria-labelledby="suggestionsHeading" hidden>
      <h2 id="suggestionsHeading">Did you mean…?</h2>
      <div id="suggestionsList" class="suggestions-list"></div>
    </section>

    <section aria-labelledby="previewHeading">
      <h2 id="previewHeading">Start searching</h2>
      <ul id="previewList" class="preview-list"></ul>
    </section>

    <footer class="footer">
      Searches 600 made-up companies provided for this project.
      Search runs entirely in your browser.
    </footer>
  </main>

  <script src="app.js"></script>
</body>
</html>
```

### Full `styles.css`

```css
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  background: #f6f7f9;
  color: #17202a;
  line-height: 1.45;
}

.container {
  max-width: 920px;
  margin: 0 auto;
  padding: 36px 20px 40px;
}

.hero {
  margin-bottom: 24px;
}

h1 {
  margin: 0 0 8px;
  font-size: clamp(1.9rem, 5vw, 2.6rem);
  line-height: 1.1;
}

.subtitle {
  margin: 0;
  color: #52616f;
  font-size: 1.05rem;
}

.controls {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr auto;
  gap: 16px;
  margin-bottom: 14px;
}

.field label {
  display: block;
  margin-bottom: 6px;
  font-weight: 600;
}

.field input,
.field select {
  width: 100%;
  min-height: 46px;
  padding: 11px 12px;
  border: 1px solid #b8c2cc;
  border-radius: 10px;
  background: #fff;
  font: inherit;
}

.field input:focus,
.field select:focus,
button:focus-visible {
  outline: 3px solid #bcd7ff;
  border-color: #2563eb;
}

.field-button {
  display: flex;
  align-items: end;
}

.field-button button,
.details-button,
.suggestion-button {
  min-height: 46px;
  padding: 10px 14px;
  border: 1px solid #b8c2cc;
  border-radius: 10px;
  background: #fff;
  font: inherit;
  cursor: pointer;
}

.field-button button:hover:not(:disabled),
.details-button:hover,
.suggestion-button:hover {
  border-color: #2563eb;
  color: #1d4ed8;
}

.field-button button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.message {
  min-height: 1.5em;
  margin: 0 0 16px;
  color: #334155;
  font-weight: 600;
}

h2 {
  font-size: 1.25rem;
  margin: 22px 0 12px;
}

.suggestions-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.suggestion-button {
  min-height: 38px;
  padding: 7px 12px;
  border-radius: 999px;
  font-size: 0.95rem;
}

.preview-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 12px;
}

.preview-list li {
  background: #fff;
  border: 1px solid #dbe2ea;
  border-radius: 14px;
  padding: 16px 18px;
  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04);
  overflow-wrap: anywhere;
}

.initial-card {
  border-style: dashed !important;
  color: #334155;
}

.initial-card strong {
  display: block;
  margin-bottom: 6px;
  color: #17202a;
  font-size: 1.05rem;
}

.company-name {
  font-size: 1.08rem;
}

mark {
  background: #fef08a;
  color: inherit;
  padding: 0 1px;
  border-radius: 3px;
}

.old-name {
  margin-top: 4px;
  color: #52616f;
}

.company-meta {
  margin-top: 6px;
  color: #334155;
}

.match-reason {
  margin-top: 6px;
  color: #2563eb;
  font-size: 0.92rem;
}

.status-badge {
  display: inline-block;
  padding: 2px 8px;
  border-radius: 999px;
  background: #e2e8f0;
  font-size: 0.85rem;
  font-weight: 600;
  white-space: nowrap;
}

.status-active {
  background: #dcfce7;
  color: #166534;
}

.status-strike-off {
  background: #fee2e2;
  color: #991b1b;
}

.details-button {
  min-height: 40px;
  margin-top: 12px;
  padding: 8px 13px;
}

.details-panel {
  margin-top: 12px;
  border-top: 1px solid #dbe2ea;
  padding-top: 12px;
}

.details-panel dl {
  display: grid;
  grid-template-columns: 170px 1fr;
  gap: 6px 14px;
  margin: 0;
}

.details-panel dt {
  font-weight: 600;
  color: #52616f;
}

.details-panel dd {
  margin: 0;
  overflow-wrap: anywhere;
}

.footer {
  margin-top: 32px;
  color: #64748b;
  font-size: 0.92rem;
}

@media (max-width: 760px) {
  .container {
    padding: 24px 14px 32px;
  }

  .controls {
    grid-template-columns: 1fr;
    gap: 12px;
  }

  .field-button button {
    width: 100%;
  }

  .preview-list li {
    padding: 14px;
  }

  .details-panel dl {
    grid-template-columns: 1fr;
    gap: 2px;
  }

  .details-panel dd {
    margin-bottom: 8px;
  }
}
```

### Full `app.js`

```js
const searchInput = document.getElementById("searchInput");
const stateFilter = document.getElementById("stateFilter");
const statusFilter = document.getElementById("statusFilter");
const clearFiltersButton = document.getElementById("clearFiltersButton");
const message = document.getElementById("message");
const retryButton = document.getElementById("retryButton");
const previewHeading = document.getElementById("previewHeading");
const previewList = document.getElementById("previewList");
const suggestionsSection = document.getElementById("suggestionsSection");
const suggestionsList = document.getElementById("suggestionsList");

let companies = [];
let loadedMessage = "";
let searchTimer = null;

// Small CSV parser: handles quoted fields, commas inside quotes,
// escaped quotes ("") and Windows line endings. A naive split(",")
// would break on company names containing commas.
function parseCSV(text) {
  const rows = [];
  let row = [];
  let field = "";
  let inQuotes = false;

  const cleanText = text.replace(/^\uFEFF/, "");

  for (let i = 0; i < cleanText.length; i++) {
    const char = cleanText[i];
    const nextChar = cleanText[i + 1];

    if (inQuotes) {
      if (char === '"' && nextChar === '"') {
        field += '"';
        i++;
      } else if (char === '"') {
        inQuotes = false;
      } else {
        field += char;
      }
    } else if (char === '"' && field === "") {
      inQuotes = true;
    } else if (char === ",") {
      row.push(field);
      field = "";
    } else if (char === "\n") {
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else if (char !== "\r") {
      field += char;
    }
  }

  if (field !== "" || row.length > 0) {
    row.push(field);
    rows.push(row);
  }

  const [headers, ...dataRows] = rows;

  return dataRows
    .filter((dataRow) => dataRow.some((value) => value.trim() !== ""))
    .map((dataRow) =>
      Object.fromEntries(
        headers.map((header, index) => [header.trim(), dataRow[index] ?? ""])
      )
    );
}

// Matching copies only — original CSV values are displayed unchanged.
function normalizeText(value) {
  return String(value || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/\s+/g, " ");
}

function normalizeCompanyNumber(value) {
  return String(value || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
}

// Edit distance with transposition, so "chandka" is close to "chandika"
// and swapped letters count as one mistake.
function editDistance(a, b) {
  const dp = Array.from({ length: a.length + 1 }, (_, i) => [
    i,
    ...Array(b.length).fill(0),
  ]);
  for (let j = 1; j <= b.length; j++) dp[0][j] = j;

  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost
      );
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        dp[i][j] = Math.min(dp[i][j], dp[i - 2][j - 2] + 1);
      }
    }
  }

  return dp[a.length][b.length];
}

function fuzzyLimit(token) {
  if (token.length < 4) return 0;
  if (token.length <= 7) return 1;
  return 2;
}

function bestTokenMatch(queryToken, fieldTokens) {
  let best = { score: 0, usedFuzzy: false };

  for (const token of fieldTokens) {
    let candidate = null;

    if (token === queryToken) {
      candidate = { score: 30, usedFuzzy: false };
    } else if (token.startsWith(queryToken)) {
      candidate = { score: 25, usedFuzzy: false };
    } else if (token.includes(queryToken)) {
      candidate = { score: 20, usedFuzzy: false };
    } else if (queryToken.startsWith(token) && token.length >= 3) {
      candidate = { score: 18, usedFuzzy: false };
    } else {
      const limit = fuzzyLimit(queryToken);
      if (limit > 0 && Math.abs(token.length - queryToken.length) <= limit) {
        const distance = editDistance(queryToken, token);
        if (distance <= limit) {
          candidate = { score: 15 - distance * 3, usedFuzzy: true };
        }
      }
    }

    if (candidate && candidate.score > best.score) {
      best = candidate;
    }
  }

  return best;
}

function scoreTextField(query, fieldValue) {
  const field = normalizeText(fieldValue);
  if (!field) return null;

  if (field === query) return { score: 100, matchType: "exact" };
  if (field.startsWith(query)) return { score: 90, matchType: "starts-with" };

  const fieldTokens = field.split(" ");
  if (fieldTokens.some((token) => token.startsWith(query))) {
    return { score: 80, matchType: "word-starts-with" };
  }
  if (field.includes(query)) return { score: 70, matchType: "substring" };

  const queryTokens = query.split(" ");
  const matches = queryTokens.map((token) =>
    bestTokenMatch(token, fieldTokens)
  );
  if (matches.some((match) => match.score === 0)) return null;

  const average =
    matches.reduce((sum, match) => sum + match.score, 0) / matches.length;
  const usedFuzzy = matches.some((match) => match.usedFuzzy);

  return {
    score: 35 + average,
    matchType: usedFuzzy ? "similar-spelling" : "words-match",
  };
}

function scoreCompanyNumber(rawQuery, companyNumber) {
  const query = normalizeCompanyNumber(rawQuery);
  const number = normalizeCompanyNumber(companyNumber);
  if (!query || !number) return null;

  if (number === query) return { score: 120, matchType: "exact" };
  if (number.startsWith(query)) return { score: 95, matchType: "starts-with" };
  if (number.includes(query)) return { score: 85, matchType: "substring" };
  if (
    query.length >= 6 &&
    Math.abs(number.length - query.length) <= 1 &&
    editDistance(query, number) === 1
  ) {
    return { score: 50, matchType: "similar-spelling" };
  }

  return null;
}

function searchCompanies(rawQuery) {
  const query = normalizeText(rawQuery);
  const results = [];

  for (const company of companies) {
    const candidates = [];

    const nameMatch = scoreTextField(query, company.name);
    if (nameMatch) {
      candidates.push({
        ...nameMatch,
        score: nameMatch.score + (nameMatch.matchType === "exact" ? 5 : 0),
        field: "name",
        matchedText: company.name,
      });
    }

    const oldNameMatch = scoreTextField(query, company.old_name);
    if (oldNameMatch) {
      candidates.push({
        ...oldNameMatch,
        field: "old name",
        matchedText: company.old_name,
      });
    }

    const numberMatch = scoreCompanyNumber(rawQuery, company.company_number);
    if (numberMatch) {
      candidates.push({
        ...numberMatch,
        field: "company number",
        matchedText: company.company_number,
      });
    }

    if (candidates.length === 0) continue;

    candidates.sort((a, b) => b.score - a.score);
    results.push({ company, ...candidates[0] });
  }

  results.sort(
    (a, b) =>
      b.score - a.score ||
      normalizeText(a.matchedText).localeCompare(normalizeText(b.matchedText)) ||
      a.company.name.localeCompare(b.company.name) ||
      a.company.company_number.localeCompare(b.company.company_number)
  );

  return results;
}

function matchReason(result) {
  const { company, field, matchType } = result;
  const label = field[0].toUpperCase() + field.slice(1);
  let reason;

  switch (matchType) {
    case "exact":
      reason = `Exact ${field} match`;
      break;
    case "starts-with":
      reason = `${label} starts with your search`;
      break;
    case "word-starts-with":
      reason = `A word in the ${field} starts with your search`;
      break;
    case "substring":
      reason = `${label} contains your search`;
      break;
    case "words-match":
      reason = `Words match the ${field}`;
      break;
    default:
      reason = `Similar spelling in the ${field}`;
  }

  if (field === "old name" && company.old_name) {
    reason += `: ${company.old_name}`;
  }

  return reason;
}

function populateFilter(select, values) {
  const uniqueValues = [...new Set(values.filter(Boolean))].sort((a, b) =>
    a.localeCompare(b)
  );

  for (const value of uniqueValues) {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    select.appendChild(option);
  }

  return uniqueValues;
}

function renderInitial() {
  previewHeading.textContent = "Start searching";
  previewList.replaceChildren();
  suggestionsSection.hidden = true;

  const item = document.createElement("li");
  item.className = "initial-card";

  const title = document.createElement("strong");
  title.textContent = "Find a company even if you only remember part of it.";

  const tips = document.createElement("div");
  tips.textContent =
    "Search by current name, old name, or company number. " +
    "Spelling mistakes are okay. Use the state and status " +
    "filters to narrow similar companies.";

  item.append(title, tips);
  previewList.appendChild(item);
}

function appendHighlightedText(element, text, rawQuery) {
  const query = rawQuery.trim();
  if (query.length < 2) {
    element.textContent = text;
    return;
  }

  const lowerText = text.toLowerCase();
  const lowerQuery = query.toLowerCase();
  let start = 0;
  let index = lowerText.indexOf(lowerQuery, start);

  if (index === -1) {
    element.textContent = text;
    return;
  }

  while (index !== -1) {
    element.append(document.createTextNode(text.slice(start, index)));
    const mark = document.createElement("mark");
    mark.textContent = text.slice(index, index + query.length);
    element.appendChild(mark);
    start = index + query.length;
    index = lowerText.indexOf(lowerQuery, start);
  }
  element.append(document.createTextNode(text.slice(start)));
}

function findSuggestions(rawQuery) {
  const queryTokens = normalizeText(rawQuery).split(" ").filter(Boolean);
  if (queryTokens.length === 0) return [];

  const suggestions = [];

  for (const company of companies) {
    const fields = [
      { label: "name", text: company.name },
      { label: "old name", text: company.old_name },
    ];

    for (const field of fields) {
      const fieldTokens = normalizeText(field.text).split(" ").filter(Boolean);
      if (fieldTokens.length === 0) continue;

      const similarities = queryTokens.map((queryToken) =>
        Math.max(
          ...fieldTokens.map((fieldToken) => {
            const distance = editDistance(queryToken, fieldToken);
            return 1 - distance / Math.max(queryToken.length, fieldToken.length);
          })
        )
      );
      const similarity =
        similarities.reduce((sum, value) => sum + value, 0) /
        similarities.length;

      if (similarity >= 0.62) {
        suggestions.push({ company, field, similarity });
      }
    }
  }

  suggestions.sort(
    (a, b) =>
      b.similarity - a.similarity ||
      a.field.text.localeCompare(b.field.text)
  );

  const seen = new Set();
  return suggestions
    .filter((suggestion) => {
      const key = `${suggestion.company.company_number}-${suggestion.field.label}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .slice(0, 5);
}

function renderSuggestions(rawQuery) {
  const suggestions = findSuggestions(rawQuery);
  suggestionsList.replaceChildren();
  suggestionsSection.hidden = suggestions.length === 0;

  for (const suggestion of suggestions) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "suggestion-button";
    button.textContent =
      suggestion.field.label === "old name"
        ? `${suggestion.field.text} (old name of ${suggestion.company.name})`
        : suggestion.field.text;
    button.addEventListener("click", () => {
      searchInput.value = suggestion.field.text;
      handleSearch();
      searchInput.focus();
    });
    suggestionsList.appendChild(button);
  }
}

function formatPaidUpCapital(value) {
  const amount = Number(value);
  if (!value || Number.isNaN(amount)) return value || "Not provided";
  return `₹${amount.toLocaleString("en-IN")}`;
}

function renderResults(results, rawQuery, filterText = "") {
  previewHeading.textContent = "Results";
  previewList.replaceChildren();
  suggestionsSection.hidden = true;

  if (results.length === 0) {
    message.textContent = filterText
      ? `No matches${rawQuery ? ` for "${rawQuery}"` : ""} with ${filterText}. ` +
        `Try clearing or changing the filters.`
      : `No matches for "${rawQuery}". Try fewer letters, one word, ` +
        `the old name, or the company number.`;
    if (!filterText && rawQuery) renderSuggestions(rawQuery);
    return;
  }

  const shown = results.slice(0, 50);
  message.textContent =
    `${results.length} match${results.length === 1 ? "" : "es"} found` +
    (filterText ? ` with ${filterText}` : "") +
    (results.length > shown.length ? ` — showing top ${shown.length}.` : ".");

  for (const result of shown) {
    const { company } = result;
    const item = document.createElement("li");

    const title = document.createElement("strong");
    title.className = "company-name";
    appendHighlightedText(title, company.name, rawQuery);
    item.appendChild(title);

    if (company.old_name) {
      const oldName = document.createElement("div");
      oldName.className = "old-name";
      oldName.append(document.createTextNode("Old name: "));
      appendHighlightedText(oldName, company.old_name, rawQuery);
      item.appendChild(oldName);
    }

    const meta = document.createElement("div");
    meta.className = "company-meta";
    const statusBadge = document.createElement("span");
    statusBadge.className =
      `status-badge status-${normalizeText(company.status).replace(/\s+/g, "-")}`;
    statusBadge.textContent = company.status;
    meta.append(
      `${company.company_number} · ${company.state} · `,
      statusBadge,
      ` · Incorporated ${company.incorporated}`
    );
    item.appendChild(meta);

    if (result.field !== "filter") {
      const reason = document.createElement("div");
      reason.className = "match-reason";
      reason.textContent = matchReason(result);
      item.appendChild(reason);
    }

    const detailsButton = document.createElement("button");
    detailsButton.type = "button";
    detailsButton.className = "details-button";
    detailsButton.textContent = "View details";
    detailsButton.setAttribute("aria-expanded", "false");

    const detailsPanel = document.createElement("div");
    detailsPanel.className = "details-panel";
    detailsPanel.hidden = true;

    const detailsList = document.createElement("dl");
    const detailRows = [
      ["Company number", company.company_number],
      ["Old name", company.old_name || "—"],
      ["State", company.state],
      ["Status", company.status],
      ["Incorporated", company.incorporated],
      ["Paid-up capital", formatPaidUpCapital(company.paid_up_capital_inr)],
    ];
    for (const [label, value] of detailRows) {
      const term = document.createElement("dt");
      term.textContent = label;
      const description = document.createElement("dd");
      description.textContent = value;
      detailsList.append(term, description);
    }
    detailsPanel.appendChild(detailsList);

    detailsButton.addEventListener("click", () => {
      const willShow = detailsPanel.hidden;
      detailsPanel.hidden = !willShow;
      detailsButton.textContent = willShow ? "Hide details" : "View details";
      detailsButton.setAttribute("aria-expanded", String(willShow));
    });

    item.append(detailsButton, detailsPanel);
    previewList.appendChild(item);
  }
}

function getActiveFilters() {
  return {
    state: stateFilter.value,
    status: statusFilter.value,
  };
}

function describeFilters({ state, status }) {
  const parts = [];
  if (state) parts.push(`state = ${state}`);
  if (status) parts.push(`status = ${status}`);
  return parts.join(", ");
}

function matchesFilters(company, { state, status }) {
  return (
    (!state || company.state === state) &&
    (!status || company.status === status)
  );
}

function handleSearch() {
  const rawQuery = searchInput.value.trim();
  const filters = getActiveFilters();
  const filterText = describeFilters(filters);
  clearFiltersButton.disabled = !filterText;

  if (rawQuery === "" && !filterText) {
    message.textContent = loadedMessage;
    renderInitial();
    return;
  }

  if (rawQuery === "") {
    const filtered = companies
      .filter((company) => matchesFilters(company, filters))
      .sort(
        (a, b) =>
          a.name.localeCompare(b.name) ||
          a.company_number.localeCompare(b.company_number)
      )
      .map((company) => ({ company, score: 0, field: "filter" }));
    renderResults(filtered, "", filterText);
    return;
  }

  if (
    normalizeText(rawQuery).length < 2 &&
    normalizeCompanyNumber(rawQuery).length < 2
  ) {
    previewHeading.textContent = "Results";
    previewList.replaceChildren();
    suggestionsSection.hidden = true;
    message.textContent = "Type at least 2 characters to search.";
    return;
  }

  const results = searchCompanies(rawQuery).filter((result) =>
    matchesFilters(result.company, filters)
  );
  renderResults(results, rawQuery, filterText);
}

async function loadCompanies() {
  message.textContent = "Loading companies…";
  retryButton.hidden = true;

  try {
    const response = await fetch("companies.csv");
    if (!response.ok) {
      throw new Error(`Could not load companies.csv (HTTP ${response.status})`);
    }

    companies = parseCSV(await response.text());

    const requiredFields = [
      "company_number",
      "name",
      "old_name",
      "state",
      "incorporated",
      "status",
      "paid_up_capital_inr",
    ];
    const missingFields = requiredFields.filter(
      (field) => !(field in (companies[0] || {}))
    );
    if (missingFields.length > 0) {
      throw new Error(`Missing CSV fields: ${missingFields.join(", ")}`);
    }

    const states = populateFilter(
      stateFilter,
      companies.map((company) => company.state)
    );
    const statuses = populateFilter(
      statusFilter,
      companies.map((company) => company.status)
    );

    searchInput.disabled = false;
    stateFilter.disabled = false;
    statusFilter.disabled = false;

    loadedMessage =
      `Loaded ${companies.length} companies · ` +
      `${states.length} states · ${statuses.length} statuses.`;
    message.textContent = loadedMessage;

    renderInitial();
  } catch (error) {
    console.error(error);
    message.textContent =
      "Could not load the company data. Check that companies.csv is in " +
      "the same folder and that you opened the page through the local server.";
    retryButton.hidden = false;
  }
}

searchInput.addEventListener("input", () => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(handleSearch, 120);
});

stateFilter.addEventListener("change", handleSearch);
statusFilter.addEventListener("change", handleSearch);

clearFiltersButton.addEventListener("click", () => {
  stateFilter.value = "";
  statusFilter.value = "";
  handleSearch();
});

retryButton.addEventListener("click", loadCompanies);
loadCompanies();
```

### Test checklist after pasting

Replace all three files, save, refresh Chrome:

- No Try/example buttons anywhere; starting screen still shows guidance
- `chandika` — results with highlighted match text
- `everline foods` — Quillon Agro via old name, highlighting visible
- `chndka` — “Did you mean…?” suggestions appear; clicking one searches it
- `xyz` — no-match guidance, layout intact
- **Mobile check:** `F12` → device toolbar → phone size → refresh. Controls stack, cards/details fit, no sideways scrolling, Clear filters full width
- `Tab` through controls — focus outline visible

Reply with:

```text
Try buttons removed: Yes/No
Highlighting: visible?
chndka: suggestions shown? Clicking one works?
Mobile view: any overflow or layout problem?
Any console error:
```

## Ansh — 28 Dec 2026, 10:27 PM IST

Everything is working: search, misspelling, old name, company number, state/status filters, details, no-match, Did you mean, mobile view. Try feature removed.

But frontend looks plain. Before GitHub/deploy, improve frontend design: professional clean look, better header, search card, spacing, typography, status badges, result cards, hover/focus states, empty state, mobile. No extra useless features, keep one page simple and fast. Do not change search logic unless needed for design.

Give full updated index.html, styles.css, app.js if changed, and test checklist. After that GitHub + deploy.

## Muse (AI assistant) — 28 Dec 2026, 10:27 PM IST

Yes — functionality is done, now we make it look professional without adding useless features or touching search logic. Only `index.html` and `styles.css` change; **`app.js` stays exactly as it is**, so no need to replace it.

Design direction: dark navy header panel, white search card, cleaner typography and spacing, result cards with hover lift and accent edge, clearer status badges, and a proper empty state. Still one fast page, no libraries.

### Full `index.html`

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta
    name="description"
    content="Search companies by name, old name, or company number, with spelling-tolerant matching and state/status filters."
  >
  <title>Company Search</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <main class="container">
    <header class="hero">
      <p class="eyebrow">Company directory</p>
      <h1>Company Search</h1>
      <p class="subtitle">
        Find a company by its current name, old name, or company number —
        even with spelling mistakes.
      </p>
      <ul class="hero-points" aria-label="Search features">
        <li>600 companies</li>
        <li>Old-name search</li>
        <li>Spelling tolerant</li>
        <li>State &amp; status filters</li>
      </ul>
    </header>

    <section class="search-card" aria-label="Search and filters">
      <div class="controls">
        <div class="field field-wide">
          <label for="searchInput">Search</label>
          <input
            id="searchInput"
            type="search"
            placeholder="Name, old name, or company number"
            autocomplete="off"
            disabled
          >
        </div>

        <div class="field">
          <label for="stateFilter">State</label>
          <select id="stateFilter" disabled>
            <option value="">All states</option>
          </select>
        </div>

        <div class="field">
          <label for="statusFilter">Status</label>
          <select id="statusFilter" disabled>
            <option value="">All statuses</option>
          </select>
        </div>

        <div class="field field-button">
          <button id="clearFiltersButton" type="button" disabled>Clear filters</button>
        </div>
      </div>

      <p id="message" class="message" aria-live="polite">Loading companies…</p>
      <button id="retryButton" type="button" hidden>Retry loading data</button>
    </section>

    <section id="suggestionsSection" aria-labelledby="suggestionsHeading" hidden>
      <h2 id="suggestionsHeading">Did you mean…?</h2>
      <div id="suggestionsList" class="suggestions-list"></div>
    </section>

    <section aria-labelledby="previewHeading">
      <h2 id="previewHeading">Start searching</h2>
      <ul id="previewList" class="preview-list"></ul>
    </section>

    <footer class="footer">
      Searches 600 made-up companies provided for this project.
      Search runs entirely in your browser.
    </footer>
  </main>

  <script src="app.js"></script>
</body>
</html>
```

### Full `styles.css`

```css
:root {
  --navy: #0f2440;
  --navy-2: #16365f;
  --accent: #0e7c86;
  --accent-dark: #0a5f67;
  --ink: #17202a;
  --muted: #5b6b7c;
  --border: #d9e2ec;
  --surface: #ffffff;
  --background: #eef3f8;
  --focus: rgba(14, 124, 134, 0.28);
  --shadow: 0 18px 40px rgba(15, 36, 64, 0.12);
  --shadow-small: 0 4px 14px rgba(15, 36, 64, 0.07);
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: Inter, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  background:
    radial-gradient(circle at top left, rgba(14, 124, 134, 0.14), transparent 34rem),
    linear-gradient(180deg, #e8f0f7 0, var(--background) 22rem);
  color: var(--ink);
  line-height: 1.5;
}

.container {
  max-width: 960px;
  margin: 0 auto;
  padding: 34px 20px 42px;
}

.hero {
  background: linear-gradient(135deg, var(--navy), var(--navy-2));
  color: #fff;
  border-radius: 24px;
  padding: 34px 36px 30px;
  box-shadow: var(--shadow);
}

.eyebrow {
  display: inline-block;
  margin: 0 0 14px;
  padding: 5px 11px;
  border: 1px solid rgba(255, 255, 255, 0.35);
  border-radius: 999px;
  color: #c9e7ea;
  font-size: 0.78rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

h1 {
  margin: 0 0 10px;
  font-size: clamp(2.1rem, 5vw, 3.1rem);
  line-height: 1.05;
  letter-spacing: -0.03em;
}

.subtitle {
  max-width: 680px;
  margin: 0;
  color: #d7e5f2;
  font-size: 1.06rem;
}

.hero-points {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  list-style: none;
  margin: 22px 0 0;
  padding: 0;
}

.hero-points li {
  padding: 6px 11px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.12);
  color: #eef6fb;
  font-size: 0.9rem;
  font-weight: 600;
}

.search-card {
  margin-top: 20px;
  background: var(--surface);
  border: 1px solid rgba(217, 226, 236, 0.9);
  border-radius: 20px;
  padding: 22px;
  box-shadow: var(--shadow-small);
}

.controls {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr auto;
  gap: 16px;
}

.field label {
  display: block;
  margin-bottom: 7px;
  color: var(--navy);
  font-size: 0.82rem;
  font-weight: 750;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.field input,
.field select {
  width: 100%;
  min-height: 50px;
  padding: 12px 14px;
  border: 1px solid #bccbd9;
  border-radius: 12px;
  background: #fbfdff;
  color: var(--ink);
  font: inherit;
  transition: border-color 0.15s ease, box-shadow 0.15s ease, background 0.15s ease;
}

.field input::placeholder {
  color: #8496a9;
}

.field input:focus,
.field select:focus {
  outline: none;
  border-color: var(--accent);
  background: #fff;
  box-shadow: 0 0 0 4px var(--focus);
}

button:focus-visible {
  outline: 3px solid var(--focus);
  outline-offset: 2px;
}

.field-button {
  display: flex;
  align-items: end;
}

.field-button button,
.details-button,
.suggestion-button,
#retryButton {
  min-height: 50px;
  padding: 11px 16px;
  border: 1px solid #bccbd9;
  border-radius: 12px;
  background: #fff;
  color: var(--navy);
  font: inherit;
  font-weight: 650;
  cursor: pointer;
  transition: border-color 0.15s ease, color 0.15s ease, background 0.15s ease,
    transform 0.15s ease;
}

.field-button button:hover:not(:disabled),
.details-button:hover,
.suggestion-button:hover,
#retryButton:hover {
  border-color: var(--accent);
  color: var(--accent-dark);
  background: #f0fafa;
}

.field-button button:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.message {
  min-height: 1.5em;
  margin: 16px 0 0;
  color: #334e68;
  font-weight: 650;
}

#retryButton {
  margin-top: 10px;
}

h2 {
  margin: 28px 0 14px;
  color: var(--navy);
  font-size: 1.35rem;
  letter-spacing: -0.015em;
}

.suggestions-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.suggestion-button {
  min-height: 40px;
  padding: 8px 14px;
  border-radius: 999px;
  font-size: 0.95rem;
}

.preview-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 14px;
}

.preview-list li {
  background: var(--surface);
  border: 1px solid var(--border);
  border-left: 5px solid transparent;
  border-radius: 16px;
  padding: 18px 20px;
  box-shadow: var(--shadow-small);
  overflow-wrap: anywhere;
  transition: border-color 0.15s ease, box-shadow 0.15s ease, transform 0.15s ease;
}

.preview-list li:hover {
  border-left-color: var(--accent);
  box-shadow: 0 10px 26px rgba(15, 36, 64, 0.11);
  transform: translateY(-1px);
}

.initial-card {
  border: 1.5px dashed #a9bfd3 !important;
  background: linear-gradient(135deg, #ffffff, #f2f8fa) !important;
  color: #40566d;
  box-shadow: none !important;
  transform: none !important;
}

.initial-card strong {
  display: block;
  margin-bottom: 6px;
  color: var(--navy);
  font-size: 1.12rem;
}

.company-name {
  color: var(--navy);
  font-size: 1.13rem;
  letter-spacing: -0.01em;
}

mark {
  background: #fde68a;
  color: inherit;
  padding: 0 2px;
  border-radius: 4px;
}

.old-name {
  margin-top: 5px;
  color: var(--muted);
}

.company-meta {
  margin-top: 8px;
  color: #40566d;
  font-size: 0.96rem;
}

.match-reason {
  display: inline-block;
  margin-top: 10px;
  padding: 4px 10px;
  border-radius: 999px;
  background: #e6f4f6;
  color: var(--accent-dark);
  font-size: 0.88rem;
  font-weight: 650;
}

.status-badge {
  display: inline-block;
  padding: 3px 9px;
  border-radius: 999px;
  background: #e2e8f0;
  color: #334155;
  font-size: 0.82rem;
  font-weight: 750;
  white-space: nowrap;
  vertical-align: 1px;
}

.status-active {
  background: #dcfce7;
  color: #166534;
}

.status-strike-off {
  background: #fee2e2;
  color: #991b1b;
}

.details-button {
  display: block;
  min-height: 42px;
  margin-top: 14px;
  padding: 8px 14px;
}

.details-panel {
  margin-top: 14px;
  border-top: 1px solid var(--border);
  background: #f8fbfd;
  border-radius: 0 0 10px 10px;
  padding: 14px 4px 2px;
}

.details-panel dl {
  display: grid;
  grid-template-columns: 180px 1fr;
  gap: 8px 16px;
  margin: 0;
}

.details-panel dt {
  color: var(--muted);
  font-weight: 700;
}

.details-panel dd {
  margin: 0;
  overflow-wrap: anywhere;
}

.footer {
  margin-top: 34px;
  color: #71869b;
  font-size: 0.92rem;
  text-align: center;
}

@media (max-width: 760px) {
  .container {
    padding: 18px 12px 32px;
  }

  .hero {
    border-radius: 20px;
    padding: 26px 22px 24px;
  }

  .search-card {
    border-radius: 18px;
    padding: 18px 16px;
  }

  .controls {
    grid-template-columns: 1fr;
    gap: 13px;
  }

  .field-button button {
    width: 100%;
  }

  .preview-list li {
    padding: 16px;
  }

  .details-panel dl {
    grid-template-columns: 1fr;
    gap: 2px;
  }

  .details-panel dd {
    margin-bottom: 9px;
  }
}

@media (prefers-reduced-motion: reduce) {
  * {
    transition: none !important;
  }

  .preview-list li:hover {
    transform: none;
  }
}
```

### Test checklist after pasting

Replace `index.html` and `styles.css` only, save, refresh Chrome:

- Header looks like a proper product page, not plain text
- Search controls sit inside a white card; focus ring visible when clicking search
- `chandika` — result cards clean, match reason shown as a pill, status badges coloured
- Hover a result card — subtle lift/accent edge, no layout jump
- `everline foods` — old name and highlighting still clear
- `chndka` — Did-you-mean suggestions still work
- Clear search — starting/empty state looks intentional
- Mobile view (`Ctrl + Shift + I`, then `Ctrl + Shift + M`) — header, pills, controls, and cards stack cleanly, no sideways scroll
- Quick regression: state filter, status filter, View details all still work

Reply with:

```text
New design: looks professional? Any part you dislike?
Desktop layout: any spacing/alignment problem?
Mobile layout: any overflow?
Search/filters/details regression: all working?
Any console error:
```

After this, GitHub repo + deploy, then README, AI-chat export, and video.

## Ansh — 28 Dec 2026, 10:33 PM IST

I want another frontend design, not dark navy hero.

Choose light calm ledger-style company directory design: off-white background, white search panel at top, small top bar / title, large search box first, state/status filters beside/below, result count clear, single-column result cards with company name, old name, monospace company number, state, status pill with dot+text, incorporated date, paid-up capital if useful, match reason, View details expand. Clean typography, subtle borders, no gradients/glassmorphism/extra pills/useless features. Professional for CA/lawyer/business owner. Mobile: search first, filters stack, no horizontal scroll.

Keep all working search/filter/details/no-match logic. No Try feature. Give full updated index.html, styles.css, app.js if changed, test checklist.

## Muse (AI assistant) — 28 Dec 2026, 10:34 PM IST

Agreed — light ledger style suits this better: it should feel like a trustworthy company directory a CA, lawyer, or business owner would use, not a marketing landing page. No dark hero, no gradients, no extra pills or features. Search logic unchanged; `app.js` only changes how each result card displays the company number, status, incorporation date, and paid-up capital. Full files below, JavaScript syntax-checked.

### Full `index.html`

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta
    name="description"
    content="Search companies by name, old name, or company number, with spelling-tolerant matching and state/status filters."
  >
  <title>Company Search</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <div class="topbar">
    <div class="topbar-inner">
      <span class="brand">Company Search</span>
      <span class="topbar-note">600 companies</span>
    </div>
  </div>

  <main class="container">
    <header class="page-header">
      <h1>Find a company</h1>
      <p class="subtitle">
        Search by current name, old name, or company number.
        Spelling mistakes are okay.
      </p>
    </header>

    <section class="search-panel" aria-label="Search and filters">
      <div class="controls">
        <div class="field field-search">
          <label for="searchInput">Search companies</label>
          <input
            id="searchInput"
            type="search"
            placeholder="Name, old name, or company number"
            autocomplete="off"
            disabled
          >
        </div>

        <div class="field">
          <label for="stateFilter">State</label>
          <select id="stateFilter" disabled>
            <option value="">All states</option>
          </select>
        </div>

        <div class="field">
          <label for="statusFilter">Status</label>
          <select id="statusFilter" disabled>
            <option value="">All statuses</option>
          </select>
        </div>

        <div class="field field-button">
          <button id="clearFiltersButton" type="button" disabled>Clear filters</button>
        </div>
      </div>

      <p id="message" class="message" aria-live="polite">Loading companies…</p>
      <button id="retryButton" type="button" hidden>Retry loading data</button>
    </section>

    <section id="suggestionsSection" aria-labelledby="suggestionsHeading" hidden>
      <h2 id="suggestionsHeading">Did you mean…?</h2>
      <div id="suggestionsList" class="suggestions-list"></div>
    </section>

    <section aria-labelledby="previewHeading">
      <h2 id="previewHeading">Start searching</h2>
      <ul id="previewList" class="preview-list"></ul>
    </section>

    <footer class="footer">
      Searches 600 made-up companies provided for this project.
      Search runs entirely in your browser.
    </footer>
  </main>

  <script src="app.js"></script>
</body>
</html>
```

### Full `styles.css`

```css
:root {
  --background: #f7f5f0;
  --surface: #ffffff;
  --ink: #1f2933;
  --muted: #5f6b76;
  --faint: #85909b;
  --border: #e0d9cc;
  --border-strong: #c9c0ae;
  --accent: #17635d;
  --accent-dark: #114f4a;
  --accent-soft: #e8f1ef;
  --focus: rgba(23, 99, 93, 0.22);
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  background: var(--background);
  color: var(--ink);
  font-family: Inter, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  line-height: 1.5;
}

.topbar {
  background: var(--surface);
  border-bottom: 1px solid var(--border);
}

.topbar-inner {
  max-width: 920px;
  margin: 0 auto;
  padding: 13px 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.brand {
  font-family: Georgia, "Times New Roman", serif;
  font-size: 1.08rem;
  font-weight: 700;
  letter-spacing: 0.01em;
}

.topbar-note {
  color: var(--muted);
  font-size: 0.9rem;
  white-space: nowrap;
}

.container {
  max-width: 920px;
  margin: 0 auto;
  padding: 38px 20px 44px;
}

.page-header {
  margin-bottom: 24px;
}

h1 {
  margin: 0 0 8px;
  font-family: Georgia, "Times New Roman", serif;
  font-size: clamp(2rem, 5vw, 2.7rem);
  font-weight: 700;
  line-height: 1.12;
  letter-spacing: -0.015em;
}

.subtitle {
  max-width: 640px;
  margin: 0;
  color: var(--muted);
  font-size: 1.02rem;
}

.search-panel {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 12px;
  padding: 22px;
}

.controls {
  display: grid;
  grid-template-columns: 1fr 1fr auto;
  gap: 16px;
}

.field-search {
  grid-column: 1 / -1;
}

.field label {
  display: block;
  margin-bottom: 7px;
  color: #3d4a56;
  font-size: 0.82rem;
  font-weight: 700;
  letter-spacing: 0.055em;
  text-transform: uppercase;
}

.field input,
.field select {
  width: 100%;
  min-height: 48px;
  padding: 12px 14px;
  border: 1px solid var(--border-strong);
  border-radius: 8px;
  background: #fff;
  color: var(--ink);
  font: inherit;
}

.field-search input {
  min-height: 58px;
  padding: 14px 16px;
  font-size: 1.08rem;
}

.field input::placeholder {
  color: var(--faint);
}

.field input:focus,
.field select:focus {
  outline: none;
  border-color: var(--accent);
  box-shadow: 0 0 0 4px var(--focus);
}

button:focus-visible {
  outline: 3px solid var(--focus);
  outline-offset: 2px;
}

.field-button {
  display: flex;
  align-items: end;
}

.field-button button,
.details-button,
.suggestion-button,
#retryButton {
  min-height: 48px;
  padding: 11px 16px;
  border: 1px solid var(--border-strong);
  border-radius: 8px;
  background: #fff;
  color: var(--ink);
  font: inherit;
  font-weight: 650;
  cursor: pointer;
}

.field-button button:hover:not(:disabled),
.details-button:hover,
.suggestion-button:hover,
#retryButton:hover {
  border-color: var(--accent);
  color: var(--accent-dark);
  background: var(--accent-soft);
}

.field-button button:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.message {
  min-height: 1.5em;
  margin: 18px 0 0;
  padding-top: 16px;
  border-top: 1px solid var(--border);
  color: #3d4a56;
  font-weight: 650;
}

#retryButton {
  margin-top: 10px;
}

h2 {
  margin: 30px 0 14px;
  font-family: Georgia, "Times New Roman", serif;
  font-size: 1.4rem;
  line-height: 1.2;
}

.suggestions-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.suggestion-button {
  min-height: 40px;
  padding: 8px 14px;
  border-radius: 999px;
  font-size: 0.95rem;
  font-weight: 600;
}

.preview-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 12px;
}

.preview-list li {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 10px;
  padding: 18px 20px;
  overflow-wrap: anywhere;
}

.preview-list li:hover {
  border-color: var(--border-strong);
}

.initial-card {
  border-style: dashed !important;
  color: var(--muted);
}

.initial-card strong {
  display: block;
  margin-bottom: 6px;
  color: var(--ink);
  font-family: Georgia, "Times New Roman", serif;
  font-size: 1.12rem;
}

.company-name {
  font-size: 1.12rem;
  letter-spacing: -0.01em;
}

mark {
  background: #fde68a;
  color: inherit;
  padding: 0 2px;
  border-radius: 3px;
}

.old-name {
  margin-top: 4px;
  color: var(--muted);
}

.company-meta {
  margin-top: 9px;
  color: #3d4a56;
  font-size: 0.96rem;
}

.company-number {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 0.92rem;
  letter-spacing: 0.01em;
}

.company-submeta {
  margin-top: 3px;
  color: var(--muted);
  font-size: 0.94rem;
}

.match-reason {
  margin-top: 10px;
  color: var(--accent-dark);
  font-size: 0.9rem;
  font-weight: 650;
}

.status-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 3px 9px;
  border-radius: 999px;
  background: #eceff1;
  color: #45545f;
  font-size: 0.82rem;
  font-weight: 700;
  white-space: nowrap;
  vertical-align: 1px;
}

.status-badge::before {
  content: "";
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: currentColor;
}

.status-active {
  background: #e4f2e7;
  color: #1d6b35;
}

.status-strike-off {
  background: #fbe7e4;
  color: #9c2b1e;
}

.details-button {
  display: block;
  min-height: 42px;
  margin-top: 14px;
  padding: 8px 14px;
}

.details-panel {
  margin-top: 14px;
  border-top: 1px solid var(--border);
  padding-top: 14px;
}

.details-panel dl {
  display: grid;
  grid-template-columns: 180px 1fr;
  gap: 8px 16px;
  margin: 0;
}

.details-panel dt {
  color: var(--muted);
  font-weight: 700;
}

.details-panel dd {
  margin: 0;
  overflow-wrap: anywhere;
}

.footer {
  margin-top: 36px;
  padding-top: 18px;
  border-top: 1px solid var(--border);
  color: var(--faint);
  font-size: 0.92rem;
}

@media (max-width: 760px) {
  .topbar-inner {
    padding: 12px 14px;
  }

  .container {
    padding: 28px 14px 36px;
  }

  .search-panel {
    padding: 18px 16px;
  }

  .controls {
    grid-template-columns: 1fr;
    gap: 13px;
  }

  .field-button button {
    width: 100%;
  }

  .preview-list li {
    padding: 16px;
  }

  .details-panel dl {
    grid-template-columns: 1fr;
    gap: 2px;
  }

  .details-panel dd {
    margin-bottom: 9px;
  }
}
```

### Full `app.js`

```js
const searchInput = document.getElementById("searchInput");
const stateFilter = document.getElementById("stateFilter");
const statusFilter = document.getElementById("statusFilter");
const clearFiltersButton = document.getElementById("clearFiltersButton");
const message = document.getElementById("message");
const retryButton = document.getElementById("retryButton");
const previewHeading = document.getElementById("previewHeading");
const previewList = document.getElementById("previewList");
const suggestionsSection = document.getElementById("suggestionsSection");
const suggestionsList = document.getElementById("suggestionsList");

let companies = [];
let loadedMessage = "";
let searchTimer = null;

// Small CSV parser: handles quoted fields, commas inside quotes,
// escaped quotes ("") and Windows line endings. A naive split(",")
// would break on company names containing commas.
function parseCSV(text) {
  const rows = [];
  let row = [];
  let field = "";
  let inQuotes = false;

  const cleanText = text.replace(/^\uFEFF/, "");

  for (let i = 0; i < cleanText.length; i++) {
    const char = cleanText[i];
    const nextChar = cleanText[i + 1];

    if (inQuotes) {
      if (char === '"' && nextChar === '"') {
        field += '"';
        i++;
      } else if (char === '"') {
        inQuotes = false;
      } else {
        field += char;
      }
    } else if (char === '"' && field === "") {
      inQuotes = true;
    } else if (char === ",") {
      row.push(field);
      field = "";
    } else if (char === "\n") {
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else if (char !== "\r") {
      field += char;
    }
  }

  if (field !== "" || row.length > 0) {
    row.push(field);
    rows.push(row);
  }

  const [headers, ...dataRows] = rows;

  return dataRows
    .filter((dataRow) => dataRow.some((value) => value.trim() !== ""))
    .map((dataRow) =>
      Object.fromEntries(
        headers.map((header, index) => [header.trim(), dataRow[index] ?? ""])
      )
    );
}

// Matching copies only — original CSV values are displayed unchanged.
function normalizeText(value) {
  return String(value || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/\s+/g, " ");
}

function normalizeCompanyNumber(value) {
  return String(value || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
}

// Edit distance with transposition, so "chandka" is close to "chandika"
// and swapped letters count as one mistake.
function editDistance(a, b) {
  const dp = Array.from({ length: a.length + 1 }, (_, i) => [
    i,
    ...Array(b.length).fill(0),
  ]);
  for (let j = 1; j <= b.length; j++) dp[0][j] = j;

  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost
      );
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        dp[i][j] = Math.min(dp[i][j], dp[i - 2][j - 2] + 1);
      }
    }
  }

  return dp[a.length][b.length];
}

function fuzzyLimit(token) {
  if (token.length < 4) return 0;
  if (token.length <= 7) return 1;
  return 2;
}

function bestTokenMatch(queryToken, fieldTokens) {
  let best = { score: 0, usedFuzzy: false };

  for (const token of fieldTokens) {
    let candidate = null;

    if (token === queryToken) {
      candidate = { score: 30, usedFuzzy: false };
    } else if (token.startsWith(queryToken)) {
      candidate = { score: 25, usedFuzzy: false };
    } else if (token.includes(queryToken)) {
      candidate = { score: 20, usedFuzzy: false };
    } else if (queryToken.startsWith(token) && token.length >= 3) {
      candidate = { score: 18, usedFuzzy: false };
    } else {
      const limit = fuzzyLimit(queryToken);
      if (limit > 0 && Math.abs(token.length - queryToken.length) <= limit) {
        const distance = editDistance(queryToken, token);
        if (distance <= limit) {
          candidate = { score: 15 - distance * 3, usedFuzzy: true };
        }
      }
    }

    if (candidate && candidate.score > best.score) {
      best = candidate;
    }
  }

  return best;
}

function scoreTextField(query, fieldValue) {
  const field = normalizeText(fieldValue);
  if (!field) return null;

  if (field === query) return { score: 100, matchType: "exact" };
  if (field.startsWith(query)) return { score: 90, matchType: "starts-with" };

  const fieldTokens = field.split(" ");
  if (fieldTokens.some((token) => token.startsWith(query))) {
    return { score: 80, matchType: "word-starts-with" };
  }
  if (field.includes(query)) return { score: 70, matchType: "substring" };

  const queryTokens = query.split(" ");
  const matches = queryTokens.map((token) =>
    bestTokenMatch(token, fieldTokens)
  );
  if (matches.some((match) => match.score === 0)) return null;

  const average =
    matches.reduce((sum, match) => sum + match.score, 0) / matches.length;
  const usedFuzzy = matches.some((match) => match.usedFuzzy);

  return {
    score: 35 + average,
    matchType: usedFuzzy ? "similar-spelling" : "words-match",
  };
}

function scoreCompanyNumber(rawQuery, companyNumber) {
  const query = normalizeCompanyNumber(rawQuery);
  const number = normalizeCompanyNumber(companyNumber);
  if (!query || !number) return null;

  if (number === query) return { score: 120, matchType: "exact" };
  if (number.startsWith(query)) return { score: 95, matchType: "starts-with" };
  if (number.includes(query)) return { score: 85, matchType: "substring" };
  if (
    query.length >= 6 &&
    Math.abs(number.length - query.length) <= 1 &&
    editDistance(query, number) === 1
  ) {
    return { score: 50, matchType: "similar-spelling" };
  }

  return null;
}

function searchCompanies(rawQuery) {
  const query = normalizeText(rawQuery);
  const results = [];

  for (const company of companies) {
    const candidates = [];

    const nameMatch = scoreTextField(query, company.name);
    if (nameMatch) {
      candidates.push({
        ...nameMatch,
        score: nameMatch.score + (nameMatch.matchType === "exact" ? 5 : 0),
        field: "name",
        matchedText: company.name,
      });
    }

    const oldNameMatch = scoreTextField(query, company.old_name);
    if (oldNameMatch) {
      candidates.push({
        ...oldNameMatch,
        field: "old name",
        matchedText: company.old_name,
      });
    }

    const numberMatch = scoreCompanyNumber(rawQuery, company.company_number);
    if (numberMatch) {
      candidates.push({
        ...numberMatch,
        field: "company number",
        matchedText: company.company_number,
      });
    }

    if (candidates.length === 0) continue;

    candidates.sort((a, b) => b.score - a.score);
    results.push({ company, ...candidates[0] });
  }

  results.sort(
    (a, b) =>
      b.score - a.score ||
      normalizeText(a.matchedText).localeCompare(normalizeText(b.matchedText)) ||
      a.company.name.localeCompare(b.company.name) ||
      a.company.company_number.localeCompare(b.company.company_number)
  );

  return results;
}

function matchReason(result) {
  const { company, field, matchType } = result;
  const label = field[0].toUpperCase() + field.slice(1);
  let reason;

  switch (matchType) {
    case "exact":
      reason = `Exact ${field} match`;
      break;
    case "starts-with":
      reason = `${label} starts with your search`;
      break;
    case "word-starts-with":
      reason = `A word in the ${field} starts with your search`;
      break;
    case "substring":
      reason = `${label} contains your search`;
      break;
    case "words-match":
      reason = `Words match the ${field}`;
      break;
    default:
      reason = `Similar spelling in the ${field}`;
  }

  if (field === "old name" && company.old_name) {
    reason += `: ${company.old_name}`;
  }

  return reason;
}

function populateFilter(select, values) {
  const uniqueValues = [...new Set(values.filter(Boolean))].sort((a, b) =>
    a.localeCompare(b)
  );

  for (const value of uniqueValues) {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    select.appendChild(option);
  }

  return uniqueValues;
}

function renderInitial() {
  previewHeading.textContent = "Start searching";
  previewList.replaceChildren();
  suggestionsSection.hidden = true;

  const item = document.createElement("li");
  item.className = "initial-card";

  const title = document.createElement("strong");
  title.textContent = "Find a company even if you only remember part of it.";

  const tips = document.createElement("div");
  tips.textContent =
    "Search by current name, old name, or company number. " +
    "Spelling mistakes are okay. Use the state and status " +
    "filters to narrow similar companies.";

  item.append(title, tips);
  previewList.appendChild(item);
}

function appendHighlightedText(element, text, rawQuery) {
  const query = rawQuery.trim();
  if (query.length < 2) {
    element.textContent = text;
    return;
  }

  const lowerText = text.toLowerCase();
  const lowerQuery = query.toLowerCase();
  let start = 0;
  let index = lowerText.indexOf(lowerQuery, start);

  if (index === -1) {
    element.textContent = text;
    return;
  }

  while (index !== -1) {
    element.append(document.createTextNode(text.slice(start, index)));
    const mark = document.createElement("mark");
    mark.textContent = text.slice(index, index + query.length);
    element.appendChild(mark);
    start = index + query.length;
    index = lowerText.indexOf(lowerQuery, start);
  }
  element.append(document.createTextNode(text.slice(start)));
}

function findSuggestions(rawQuery) {
  const queryTokens = normalizeText(rawQuery).split(" ").filter(Boolean);
  if (queryTokens.length === 0) return [];

  const suggestions = [];

  for (const company of companies) {
    const fields = [
      { label: "name", text: company.name },
      { label: "old name", text: company.old_name },
    ];

    for (const field of fields) {
      const fieldTokens = normalizeText(field.text).split(" ").filter(Boolean);
      if (fieldTokens.length === 0) continue;

      const similarities = queryTokens.map((queryToken) =>
        Math.max(
          ...fieldTokens.map((fieldToken) => {
            const distance = editDistance(queryToken, fieldToken);
            return 1 - distance / Math.max(queryToken.length, fieldToken.length);
          })
        )
      );
      const similarity =
        similarities.reduce((sum, value) => sum + value, 0) /
        similarities.length;

      if (similarity >= 0.62) {
        suggestions.push({ company, field, similarity });
      }
    }
  }

  suggestions.sort(
    (a, b) =>
      b.similarity - a.similarity ||
      a.field.text.localeCompare(b.field.text)
  );

  const seen = new Set();
  return suggestions
    .filter((suggestion) => {
      const key = `${suggestion.company.company_number}-${suggestion.field.label}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .slice(0, 5);
}

function renderSuggestions(rawQuery) {
  const suggestions = findSuggestions(rawQuery);
  suggestionsList.replaceChildren();
  suggestionsSection.hidden = suggestions.length === 0;

  for (const suggestion of suggestions) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "suggestion-button";
    button.textContent =
      suggestion.field.label === "old name"
        ? `${suggestion.field.text} (old name of ${suggestion.company.name})`
        : suggestion.field.text;
    button.addEventListener("click", () => {
      searchInput.value = suggestion.field.text;
      handleSearch();
      searchInput.focus();
    });
    suggestionsList.appendChild(button);
  }
}

function formatPaidUpCapital(value) {
  const amount = Number(value);
  if (!value || Number.isNaN(amount)) return value || "Not provided";
  return `₹${amount.toLocaleString("en-IN")}`;
}

function renderResults(results, rawQuery, filterText = "") {
  previewHeading.textContent = "Results";
  previewList.replaceChildren();
  suggestionsSection.hidden = true;

  if (results.length === 0) {
    message.textContent = filterText
      ? `No matches${rawQuery ? ` for "${rawQuery}"` : ""} with ${filterText}. ` +
        `Try clearing or changing the filters.`
      : `No matches for "${rawQuery}". Try fewer letters, one word, ` +
        `the old name, or the company number.`;
    if (!filterText && rawQuery) renderSuggestions(rawQuery);
    return;
  }

  const shown = results.slice(0, 50);
  message.textContent =
    `${results.length} match${results.length === 1 ? "" : "es"} found` +
    (filterText ? ` with ${filterText}` : "") +
    (results.length > shown.length ? ` — showing top ${shown.length}.` : ".");

  for (const result of shown) {
    const { company } = result;
    const item = document.createElement("li");

    const title = document.createElement("strong");
    title.className = "company-name";
    appendHighlightedText(title, company.name, rawQuery);
    item.appendChild(title);

    if (company.old_name) {
      const oldName = document.createElement("div");
      oldName.className = "old-name";
      oldName.append(document.createTextNode("Old name: "));
      appendHighlightedText(oldName, company.old_name, rawQuery);
      item.appendChild(oldName);
    }

    const meta = document.createElement("div");
    meta.className = "company-meta";

    const companyNumber = document.createElement("span");
    companyNumber.className = "company-number";
    companyNumber.textContent = company.company_number;

    const statusBadge = document.createElement("span");
    statusBadge.className =
      `status-badge status-${normalizeText(company.status).replace(/\s+/g, "-")}`;
    statusBadge.textContent = company.status;

    meta.append(companyNumber, ` · ${company.state} · `, statusBadge);
    item.appendChild(meta);

    const subMeta = document.createElement("div");
    subMeta.className = "company-submeta";
    subMeta.textContent =
      `Incorporated ${company.incorporated} · ` +
      `Paid-up capital ${formatPaidUpCapital(company.paid_up_capital_inr)}`;
    item.appendChild(subMeta);

    if (result.field !== "filter") {
      const reason = document.createElement("div");
      reason.className = "match-reason";
      reason.textContent = matchReason(result);
      item.appendChild(reason);
    }

    const detailsButton = document.createElement("button");
    detailsButton.type = "button";
    detailsButton.className = "details-button";
    detailsButton.textContent = "View details";
    detailsButton.setAttribute("aria-expanded", "false");

    const detailsPanel = document.createElement("div");
    detailsPanel.className = "details-panel";
    detailsPanel.hidden = true;

    const detailsList = document.createElement("dl");
    const detailRows = [
      ["Company number", company.company_number],
      ["Old name", company.old_name || "—"],
      ["State", company.state],
      ["Status", company.status],
      ["Incorporated", company.incorporated],
      ["Paid-up capital", formatPaidUpCapital(company.paid_up_capital_inr)],
    ];
    for (const [label, value] of detailRows) {
      const term = document.createElement("dt");
      term.textContent = label;
      const description = document.createElement("dd");
      description.textContent = value;
      detailsList.append(term, description);
    }
    detailsPanel.appendChild(detailsList);

    detailsButton.addEventListener("click", () => {
      const willShow = detailsPanel.hidden;
      detailsPanel.hidden = !willShow;
      detailsButton.textContent = willShow ? "Hide details" : "View details";
      detailsButton.setAttribute("aria-expanded", String(willShow));
    });

    item.append(detailsButton, detailsPanel);
    previewList.appendChild(item);
  }
}

function getActiveFilters() {
  return {
    state: stateFilter.value,
    status: statusFilter.value,
  };
}

function describeFilters({ state, status }) {
  const parts = [];
  if (state) parts.push(`state = ${state}`);
  if (status) parts.push(`status = ${status}`);
  return parts.join(", ");
}

function matchesFilters(company, { state, status }) {
  return (
    (!state || company.state === state) &&
    (!status || company.status === status)
  );
}

function handleSearch() {
  const rawQuery = searchInput.value.trim();
  const filters = getActiveFilters();
  const filterText = describeFilters(filters);
  clearFiltersButton.disabled = !filterText;

  if (rawQuery === "" && !filterText) {
    message.textContent = loadedMessage;
    renderInitial();
    return;
  }

  if (rawQuery === "") {
    const filtered = companies
      .filter((company) => matchesFilters(company, filters))
      .sort(
        (a, b) =>
          a.name.localeCompare(b.name) ||
          a.company_number.localeCompare(b.company_number)
      )
      .map((company) => ({ company, score: 0, field: "filter" }));
    renderResults(filtered, "", filterText);
    return;
  }

  if (
    normalizeText(rawQuery).length < 2 &&
    normalizeCompanyNumber(rawQuery).length < 2
  ) {
    previewHeading.textContent = "Results";
    previewList.replaceChildren();
    suggestionsSection.hidden = true;
    message.textContent = "Type at least 2 characters to search.";
    return;
  }

  const results = searchCompanies(rawQuery).filter((result) =>
    matchesFilters(result.company, filters)
  );
  renderResults(results, rawQuery, filterText);
}

async function loadCompanies() {
  message.textContent = "Loading companies…";
  retryButton.hidden = true;

  try {
    const response = await fetch("companies.csv");
    if (!response.ok) {
      throw new Error(`Could not load companies.csv (HTTP ${response.status})`);
    }

    companies = parseCSV(await response.text());

    const requiredFields = [
      "company_number",
      "name",
      "old_name",
      "state",
      "incorporated",
      "status",
      "paid_up_capital_inr",
    ];
    const missingFields = requiredFields.filter(
      (field) => !(field in (companies[0] || {}))
    );
    if (missingFields.length > 0) {
      throw new Error(`Missing CSV fields: ${missingFields.join(", ")}`);
    }

    const states = populateFilter(
      stateFilter,
      companies.map((company) => company.state)
    );
    const statuses = populateFilter(
      statusFilter,
      companies.map((company) => company.status)
    );

    searchInput.disabled = false;
    stateFilter.disabled = false;
    statusFilter.disabled = false;

    loadedMessage =
      `Loaded ${companies.length} companies · ` +
      `${states.length} states · ${statuses.length} statuses.`;
    message.textContent = loadedMessage;

    renderInitial();
  } catch (error) {
    console.error(error);
    message.textContent =
      "Could not load the company data. Check that companies.csv is in " +
      "the same folder and that you opened the page through the local server.";
    retryButton.hidden = false;
  }
}

searchInput.addEventListener("input", () => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(handleSearch, 120);
});

stateFilter.addEventListener("change", handleSearch);
statusFilter.addEventListener("change", handleSearch);

clearFiltersButton.addEventListener("click", () => {
  stateFilter.value = "";
  statusFilter.value = "";
  handleSearch();
});

retryButton.addEventListener("click", loadCompanies);
loadCompanies();
```

### Test checklist after pasting

Replace all three files, save, refresh Chrome:

- Light off-white page, small top bar, no dark hero, no Try buttons
- Large search box first; state/status filters below it; result count clear inside the search panel
- `chandika` — cards show name, monospace company number, state, status pill with dot, incorporated date, paid-up capital, match reason
- `everline foods` — Quillon Agro with old name visible and highlighted
- `chandka` and `chndka` — misspelling and Did-you-mean still work
- View details expands; filters and Clear filters still work
- Mobile view (`Ctrl + Shift + I`, then `Ctrl + Shift + M`) — search first, filters stack, no sideways scroll

Reply with:

```text
Ledger design: looks professional? Any part you dislike?
Result cards: number/status/date/capital clear?
Mobile layout: any overflow?
Search/filters/details regression: all working?
Any console error:
```

If you approve this design, next step is GitHub repo + deploy, then README, AI-chat export, and video.

## Ansh — 28 Dec 2026, 10:36 PM IST

New light ledger frontend is good. Everything working, mobile checked.

Next step: GitHub public repo + deploy live page on GitHub Pages. Give exact step-by-step for my Windows laptop/VS Code terminal, full README.md, what files to push, repo name suggestion, how to enable Pages, and how to verify live link in incognito + phone. Include ai-chats folder placeholder for now, export later before final submission.

## Muse (AI assistant) — 28 Dec 2026, 10:36 PM IST

Great — design locked. Now Step 10: public GitHub repo + GitHub Pages live page.

**Repo name:** `filesure-company-search`  
**Expected live URL:** https://anshvishwakarmaaa.github.io/filesure-company-search/

### 1. Create these three extra files

In VS Code, in your `filesure-company-search` folder, create `README.md`, `.gitignore`, and a folder `ai-chats` containing `README.md`.

**Full `README.md`**

````markdown
# Company Search

A one-page company directory that searches 600 made-up companies by
current name, old name, or company number — including when the spelling
is wrong.

**Live page:** https://anshvishwakarmaaa.github.io/filesure-company-search/

## What it does

- Searches by company name, old name, and company number
- Partial and case-insensitive matching
- Spelling-tolerant matching, e.g. `chandka` still finds Chandika
- Exact matches ranked before partial and similar-spelling matches
- Similar and duplicate company names distinguished by company number,
  state, status, incorporation date, and paid-up capital
- Filters by state and status, with a clear-filters action
- Expandable details for every company
- Helpful no-match guidance, including "Did you mean…?" suggestions
- Responsive layout for desktop and mobile

## How search works

The page loads `companies.csv` once in the browser and parses it with a
small CSV parser that handles quoted fields and commas inside quotes.
Original values are displayed unchanged; lowercase, punctuation-stripped
copies are used only for matching.

Each company is scored against the query across three fields: name, old
name, and company number. Ranking is:

1. Exact match
2. Starts-with match
3. Word-starts-with match
4. Substring match
5. Multi-word match
6. Similar-spelling match using edit distance with transposition,
   with the allowed number of mistakes based on word length

Every result shows why it matched, for example "Similar spelling in the
name" or "Old name starts with your search". State and status filters are
applied to the ranked results, and filter options are generated from the
CSV itself rather than hardcoded.

## Data

The provided CSV contains 600 made-up companies with these columns:

```text
company_number, name, old_name, state, incorporated, status,
paid_up_capital_inr
```

The file is about 61 KB, so loading and searching it entirely in the
browser is fast and needs no backend or build step. I checked the actual
project brief and data before choosing the architecture instead of
assuming a much larger dataset that would have needed server-side search
or a prebuilt index.

## Tech

- Plain HTML, CSS, and JavaScript
- No framework, libraries, backend, or build step
- Hosted as a static site on GitHub Pages

## Run locally

From the project folder:

```powershell
py -m http.server 8000
```

Then open http://localhost:8000 in a browser. A local server is needed
because browsers block `fetch("companies.csv")` from a `file://` page.

## Project structure

```text
filesure-company-search/
├── index.html      Page structure
├── styles.css      Ledger-style directory design, responsive layout
├── app.js          CSV parsing, search scoring, filters, rendering
├── companies.csv   Provided company data, unchanged
├── README.md       This file
└── ai-chats/       Exported AI chat transcripts used during the build
```

## Testing done

- `chandika` — duplicate/similar companies distinguished by number,
  state, and status
- `CHANDIKA` — same results and order as lowercase
- `chandka` — misspelling still finds Chandika companies
- `everline foods` — finds Quillon Agro India through its old name
- `U63241` — finds a company by partial company number
- State filter, status filter, and clear filters
- No-match guidance, including suggestions for `chndka`
- Expandable company details
- Mobile layout checked in Chrome device emulation

## AI use

AI tools were used during development, as allowed by the project brief.
The exported AI chats are in the `ai-chats/` folder. Design and
architecture decisions were tested against the actual brief and data;
for example, an early assumption about a much larger dataset was dropped
after checking the project page, and an example-searches feature was
removed because it added clutter without helping the user.

## Limitations and future work

- The dataset is the provided list of 600 made-up companies.
- If the dataset grew to lakhs of rows, I would move search to a
  server-side index or prebuilt search shards instead of loading the
  full CSV in the browser.
- Possible additions: sorting options and shareable search URLs.
````

**Full `.gitignore`**

```gitignore
.DS_Store
Thumbs.db
.vscode/
```

**Full `ai-chats/README.md`** — placeholder for now, because Git does not track empty folders:

```markdown
# AI chats

Exported Markdown transcripts of the AI chats used to build this project
will be added here before final submission.
```

Your folder should now contain exactly these files to push:

```text
index.html
styles.css
app.js
companies.csv
README.md
.gitignore
ai-chats/README.md
```

If an old `style.css` (singular) is still in the folder, delete it — only `styles.css` should exist.

### 2. Create the GitHub repo

1. Go to https://github.com/new and sign in as **anshvishwakarmaaa**.
2. Repository name: `filesure-company-search`
3. Description: `Spelling-tolerant company search by name, old name, or company number`
4. Choose **Public**.
5. Do **not** tick “Add a README file”, `.gitignore`, or license — we already have local files.
6. Click **Create repository**. Leave that page open.

### 3. Push from VS Code terminal

Open a **new** terminal in VS Code (`Terminal → New Terminal`) so it doesn’t disturb your local server terminal, and run these one by one:

```powershell
git --version
git init
git branch -M main
git add index.html styles.css app.js companies.csv README.md .gitignore ai-chats/README.md
git status
```

Check `git status` shows only the seven files above as new. Then:

```powershell
git commit -m "Build company search page"
git remote add origin https://github.com/anshvishwakarmaaa/filesure-company-search.git
git push -u origin main
```

Notes:

- If Git asks you to sign in, complete the browser sign-in. Never paste a password or token into chat.
- If commit fails with “Please tell me who you are”, run the two commands below using the email on your GitHub account, then run the commit command again:

```powershell
git config --global user.name "Ansh Vishwakarma"
git config --global user.email "YOUR_GITHUB_EMAIL"
```

- If `git` is not recognized, install Git for Windows, restart VS Code, and retry.

Refresh the GitHub repo page — all files should be visible, including `ai-chats/README.md`.

### 4. Enable GitHub Pages

1. In the repo, go to **Settings → Pages**.
2. Under **Build and deployment**, set Source to **Deploy from a branch**.
3. Branch: **main**, folder: **/ (root)**. Click **Save**.
4. Wait a minute, refresh the Pages settings page, and open the live URL it shows. It should be https://anshvishwakarmaaa.github.io/filesure-company-search/
5. If it 404s at first, wait another minute and refresh. Also confirm `index.html` is at the repo root, not inside a subfolder.

### 5. Verify the live page

**Incognito:** press `Ctrl + Shift + N`, open the live URL, and check:

- Page loads with “Loaded 600 companies · 10 states · 4 statuses”
- `chandka` finds Chandika companies
- `everline foods` finds Quillon Agro India via old name
- State/status filters, Clear filters, and View details work
- `chndka` shows Did-you-mean suggestions

**Phone:** open the same live URL on your phone browser — not `localhost` — and check layout, search, one filter, and View details. No sideways scrolling.

Don’t submit the project yet — AI-chat export and the video come next, then we push those final files too.

Reply with:

```text
Repo URL:
Files visible on GitHub: Yes/No
Push successful: Yes/No, any error:
Pages live URL:
Incognito test: loaded count + search working?
Phone test: layout/search working?
Any error:
```

---

End of export. Final submission steps discussed after this export are not included in this version.
