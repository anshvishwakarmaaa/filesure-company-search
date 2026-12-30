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
    .replace(/\s+/g, " ")
    .replace(/\bpvt\b/g, "private")
    .replace(/\bltd\b/g, "limited")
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