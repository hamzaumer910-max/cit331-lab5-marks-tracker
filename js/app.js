const elements = {
  count: document.querySelector("#stat-count"),
  average: document.querySelector("#stat-average"),
  best: document.querySelector("#stat-best"),
  passed: document.querySelector("#stat-passed"),
  recordsBody: document.querySelector("#records-body"),
  emptyMessage: document.querySelector("#empty-message"),
};

const courseSelect = document.querySelector("#filter-course");
const sortSelect = document.querySelector("#sort-by");
const body = elements.recordsBody;

let records = loadRecords() ?? [...sampleData];   // saved data, or a copy of the sample
const view = { course: "all", sort: "newest" };

const sorters = {
  newest: (a, b) => b.date.localeCompare(a.date),
  highest: (a, b) => percent(b.obtained, b.total) - percent(a.obtained, a.total),
  lowest: (a, b) => percent(a.obtained, a.total) - percent(b.obtained, b.total),
  course: (a, b) => a.course.localeCompare(b.course),
};

function visibleRecords() {
  const filtered = view.course === "all"
    ? records
    : records.filter((record) => record.course === view.course);
  const compare = sorters[view.sort];
  return [...filtered].sort(compare);
}

function makeCell(value) {
  const cell = document.createElement("td");
  cell.textContent = String(value);
  return cell;
}

function renderRow(record) {
  const row = document.createElement("tr");
  const pct = percent(record.obtained, record.total);
  const grade = letterGrade(pct);
  const gradeCell = document.createElement("td");
  const badge = document.createElement("span");
  const actionCell = document.createElement("td");
  const removeButton = document.createElement("button");

  badge.className = "badge";
  badge.dataset.grade = grade;
  badge.textContent = grade;
  gradeCell.append(badge);

  removeButton.type = "button";
  removeButton.className = "remove";
  removeButton.dataset.id = String(record.id);
  removeButton.textContent = "Remove";
  removeButton.setAttribute("aria-label", `Remove ${record.course} ${record.type}`);
  actionCell.append(removeButton);

  row.append(
    makeCell(record.course),
    makeCell(record.type),
    makeCell(`${record.obtained} / ${record.total}`),
    makeCell(`${Math.round(pct)}%`),
    gradeCell,
    makeCell(record.date),
    actionCell
  );
  return row;
}

function renderStats() {
  const summary = summarise(records);
  elements.count.textContent = String(summary.count);
  elements.average.textContent = `${Math.round(summary.average)}%`;
  elements.best.textContent = `${Math.round(summary.best)}%`;
  elements.passed.textContent = String(summary.passed);
}

function renderCourseOptions() {
  const selectedCourse = view.course;
  const allCoursesOption = document.createElement("option");
  allCoursesOption.value = "all";
  allCoursesOption.textContent = "All courses";
  courseSelect.replaceChildren(allCoursesOption);

  const courses = [...new Set(records.map((record) => record.course))].sort();
  for (const course of courses) {
    const option = document.createElement("option");
    option.value = course;
    option.textContent = course;
    courseSelect.append(option);
  }

  view.course = courses.includes(selectedCourse) ? selectedCourse : "all";
  courseSelect.value = view.course;
}

function render() {
  renderStats();
  renderCourseOptions();
  const rows = visibleRecords().map(renderRow);
  body.replaceChildren(...rows);
  elements.emptyMessage.hidden = rows.length > 0;
}

courseSelect.addEventListener("change", () => {
  view.course = courseSelect.value;
  render();
});

sortSelect.addEventListener("change", () => {
  view.sort = sortSelect.value;
  render();
});

// ===== TASK 5: form code goes below this line =====
// ---------- The form ----------
const form = document.querySelector("#record-form");
const formMessage = document.querySelector("#form-message");
const fields = ["course", "type", "obtained", "total", "date"];

function showError(field, message) {
  const input = form.elements[field];
  document.querySelector("#" + field + "-error").textContent = message;
  input.setAttribute("aria-invalid", message ? "true" : "false");
}

function nextId() {
  return records.reduce((max, r) => Math.max(max, r.id), 0) + 1;
}

// Check each field when the user leaves it
fields.forEach(field => {
  form.elements[field].addEventListener("blur", () => {
    showError(field, rules[field](form.elements[field].value));
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(form));

  const errors = validateRecord(data);
  fields.forEach(field => showError(field, errors[field] ?? ""));

  const firstBad = fields.find(field => errors[field]);
  if (firstBad) {
    formMessage.textContent = "";
    form.elements[firstBad].focus();
    return;
  }

  records.push({
    id: nextId(),
    course: data.course.trim().toUpperCase(),
    type: data.type,
    obtained: Number(data.obtained),
    total: Number(data.total),
    date: data.date,
  });

  saveRecords(records);
  form.reset();
  formMessage.textContent = "Record added.";
  render();
});

// ===== TASK 6: storage and data tools go below this line =====
// ---------- Remove, clear, export and import ----------
body.addEventListener("click", (event) => {
  const button = event.target.closest(".remove");
  if (!button) return;
  const id = Number(button.dataset.id);
  records = records.filter(r => r.id !== id);
  saveRecords(records);
  render();
});

const jsonBox = document.querySelector("#json-box");
const dataMessage = document.querySelector("#data-message");

document.querySelector("#export-json").addEventListener("click", () => {
  jsonBox.value = JSON.stringify(records, null, 2);
  dataMessage.textContent = `Exported ${records.length} records.`;
});

document.querySelector("#import-json").addEventListener("click", () => {
  const result = parseImport(jsonBox.value);
  dataMessage.textContent = result.message;
  if (!result.ok) return;
  records = result.records;
  saveRecords(records);
  render();
});

document.querySelector("#reset-sample").addEventListener("click", () => {
  records = [...sampleData];
  saveRecords(records);
  render();
  dataMessage.textContent = "Sample data loaded.";
});

document.querySelector("#clear-all").addEventListener("click", () => {
  if (!confirm("Delete all records?")) return;
  records = [];
  saveRecords(records);
  render();
  dataMessage.textContent = "All records deleted.";
});

render();
