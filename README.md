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