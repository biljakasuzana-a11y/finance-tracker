// Jednostavna aplikacija za praćenje ličnih finansija
// Podaci se čuvaju u localStorage (lokalno u browseru)

const STORAGE_KEY = "personal-finance-transactions-v1";

/** @typedef {{id:string,date:string,type:'income'|'expense',category:string,amount:number,note:string}} Transaction */

/** @returns {Transaction[]} */
function loadTransactions() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.map((t) => ({
      id: String(t.id ?? crypto.randomUUID?.() ?? Date.now()),
      date: t.date,
      type: t.type === "income" ? "income" : "expense",
      category: t.category ?? "",
      amount: Number(t.amount) || 0,
      note: t.note ?? "",
    }));
  } catch {
    return [];
  }
}

/** @param {Transaction[]} transactions */
function saveTransactions(transactions) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
}

/** @param {HTMLFormElement} form */
function resetForm(form) {
  form.reset();
  const dateInput = document.getElementById("date");
  if (dateInput instanceof HTMLInputElement) {
    dateInput.valueAsDate = new Date();
  }
}

/** @param {Transaction[]} transactions */
function renderTransactions(transactions) {
  const tbody = document.getElementById("transaction-table-body");
  const searchInput = document.getElementById("search");
  if (!(tbody instanceof HTMLElement)) return;

  const searchTerm =
    searchInput instanceof HTMLInputElement ? searchInput.value.trim().toLowerCase() : "";

  let filtered = transactions;
  if (searchTerm) {
    filtered = transactions.filter((t) => {
      return (
        t.category.toLowerCase().includes(searchTerm) ||
        t.note.toLowerCase().includes(searchTerm)
      );
    });
  }

  tbody.innerHTML = "";

  if (!filtered.length) {
    const tr = document.createElement("tr");
    const td = document.createElement("td");
    td.colSpan = 6;
    td.className = "empty-state";
    td.textContent = searchTerm
      ? "Nema transakcija koje odgovaraju pretrazi."
      : "Još nema unosa. Dodajte prvi unos iznad.";
    tr.appendChild(td);
    tbody.appendChild(tr);
    return;
  }

  filtered
    .slice()
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0))
    .forEach((t) => {
      const tr = document.createElement("tr");

      const dateTd = document.createElement("td");
      dateTd.textContent = t.date;

      const typeTd = document.createElement("td");
      const typeSpan = document.createElement("span");
      typeSpan.textContent = t.type === "income" ? "Prihod" : "Trošak";
      typeSpan.className = t.type === "income" ? "tag-income" : "tag-expense";
      typeTd.appendChild(typeSpan);

      const categoryTd = document.createElement("td");
      categoryTd.textContent = t.category || "-";

      const amountTd = document.createElement("td");
      amountTd.textContent = (t.type === "income" ? "+" : "-") + t.amount.toFixed(2);
      amountTd.className = t.type === "income" ? "amount-income" : "amount-expense";

      const noteTd = document.createElement("td");
      noteTd.textContent = t.note || "";

      const actionTd = document.createElement("td");
      const delBtn = document.createElement("button");
      delBtn.className = "btn-icon";
      delBtn.title = "Obriši unos";
      delBtn.innerHTML = "✕";
      delBtn.addEventListener("click", () => {
        const all = loadTransactions().filter((x) => x.id !== t.id);
        saveTransactions(all);
        render(all);
      });
      actionTd.appendChild(delBtn);

      tr.appendChild(dateTd);
      tr.appendChild(typeTd);
      tr.appendChild(categoryTd);
      tr.appendChild(amountTd);
      tr.appendChild(noteTd);
      tr.appendChild(actionTd);

      tbody.appendChild(tr);
    });
}

/** @param {Transaction[]} transactions */
function renderSummary(transactions) {
  const viewModeSelect = document.getElementById("view-mode");
  const monthSelector = document.getElementById("month-selector");
  const yearSelector = document.getElementById("year-selector");
  const incomeEl = document.getElementById("income-total");
  const expenseEl = document.getElementById("expense-total");
  const balanceEl = document.getElementById("balance-total");

  if (
    !(
      viewModeSelect instanceof HTMLSelectElement &&
      monthSelector instanceof HTMLInputElement &&
      yearSelector instanceof HTMLInputElement &&
      incomeEl &&
      expenseEl &&
      balanceEl
    )
  ) {
    return;
  }

  const mode = viewModeSelect.value;

  const now = new Date();
  let targetYear = now.getFullYear();
  let targetMonth = now.getMonth() + 1;
  let targetDay = now.getDate();

  if (mode === "month" && monthSelector.value) {
    const [y, m] = monthSelector.value.split("-").map(Number);
    if (!isNaN(y) && !isNaN(m)) {
      targetYear = y;
      targetMonth = m;
    }
  }

  if ((mode === "month" || mode === "year") && yearSelector.value) {
    const y = Number(yearSelector.value);
    if (!isNaN(y)) targetYear = y;
  }

  /** @param {Transaction} t */
  function matches(t) {
    const [y, m, d] = t.date.split("-").map(Number);
    if (isNaN(y) || isNaN(m) || isNaN(d)) return false;

    if (mode === "day") {
      return y === targetYear && m === targetMonth && d === targetDay;
    }
    if (mode === "month") {
      return y === targetYear && m === targetMonth;
    }
    return y === targetYear;
  }

  const relevant = transactions.filter(matches);

  const income = relevant
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);
  const expense = relevant
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);
  const balance = income - expense;

  incomeEl.textContent = income.toFixed(2);
  expenseEl.textContent = expense.toFixed(2);
  balanceEl.textContent = balance.toFixed(2);
}

/** @param {Transaction[]} transactions */
function render(transactions) {
  renderTransactions(transactions);
  renderSummary(transactions);
}

window.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("transaction-form");
  const dateInput = document.getElementById("date");
  const typeInput = document.getElementById("type");
  const categoryInput = document.getElementById("category");
  const amountInput = document.getElementById("amount");
  const noteInput = document.getElementById("note");
  const viewModeSelect = document.getElementById("view-mode");
  const monthSelector = document.getElementById("month-selector");
  const yearSelector = document.getElementById("year-selector");
  const searchInput = document.getElementById("search");
  const clearAllBtn = document.getElementById("clear-all");

  if (
    !(
      form instanceof HTMLFormElement &&
      dateInput instanceof HTMLInputElement &&
      typeInput instanceof HTMLSelectElement &&
      categoryInput instanceof HTMLInputElement &&
      amountInput instanceof HTMLInputElement &&
      noteInput instanceof HTMLInputElement
    )
  ) {
    return;
  }

  // Inicijalizacija datuma/mjeseca/godine
  const now = new Date();
  dateInput.valueAsDate = now;

  if (monthSelector instanceof HTMLInputElement) {
    const monthValue = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
    monthSelector.value = monthValue;
  }

  if (yearSelector instanceof HTMLInputElement) {
    yearSelector.value = String(now.getFullYear());
  }

  let transactions = loadTransactions();
  render(transactions);

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const date = dateInput.value;
    const type = typeInput.value === "income" ? "income" : "expense";
    const category = categoryInput.value.trim();
    const amount = Number(amountInput.value);
    const note = noteInput.value.trim();

    if (!date || isNaN(amount) || amount <= 0) {
      alert("Molimo unesite ispravan datum i iznos.");
      return;
    }

    const tx = {
      id: crypto.randomUUID?.() ?? String(Date.now()),
      date,
      type,
      category,
      amount,
      note,
    };

    transactions = [...transactions, tx];
    saveTransactions(transactions);
    render(transactions);
    resetForm(form);
  });

  [viewModeSelect, monthSelector, yearSelector].forEach((el) => {
    if (!el) return;
    el.addEventListener("change", () => renderSummary(transactions));
  });

  if (searchInput instanceof HTMLInputElement) {
    searchInput.addEventListener("input", () => renderTransactions(transactions));
  }

  if (clearAllBtn instanceof HTMLButtonElement) {
    clearAllBtn.addEventListener("click", () => {
      if (confirm("Da li ste sigurni da želite obrisati sve transakcije?")) {
        transactions = [];
        saveTransactions(transactions);
        render(transactions);
      }
    });
  }
});
