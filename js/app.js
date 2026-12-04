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

let records = [...sampleData];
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

  badge.className = "badge";
  badge.dataset.grade = grade;
  badge.textContent = grade;
  gradeCell.append(badge);

  row.append(
    makeCell(record.course),
    makeCell(record.type),
    makeCell(`${record.obtained} / ${record.total}`),
    makeCell(`${Math.round(pct)}%`),
    gradeCell,
    makeCell(record.date),
    makeCell("")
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
  elements.recordsBody.replaceChildren(...rows);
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

// TASK 5: add the record form behavior here.

// TASK 6: add the backup and restore behavior here.

render();
