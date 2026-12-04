"use strict";

function show(label, value) {
  const results = document.querySelector("#results");
  if (!results) {
    throw new Error("The playground results container was not found.");
  }

  const entry = document.createElement("article");
  const heading = document.createElement("h3");
  const output = document.createElement("pre");

  heading.textContent = label;
  const formattedValue = JSON.stringify(value, null, 2);
  output.textContent = formattedValue === undefined ? String(value) : formattedValue;
  entry.append(heading, output);
  results.append(entry);
}

// Section A — Function declarations
function addMarks(first, second) {
  return first + second;
}

show("A1 — addMarks(18, 22)", addMarks(18, 22));

// Section B — Parameters and return values
function makeGreeting(name) {
  return `Hello, ${name}!`;
}

show("B1 — makeGreeting('CIT331')", makeGreeting("CIT331"));

// Section C — Function expressions
const calculateAverage = function (first, second) {
  return (first + second) / 2;
};

show("C1 — calculateAverage(72, 84)", calculateAverage(72, 84));
show("C2 — calculateAverage(60, 90)", calculateAverage(60, 90));
show("C3 — calculateAverage(0, 100)", calculateAverage(0, 100));
show("C4 — calculateAverage(45, 55)", calculateAverage(45, 55));
show("C5 — calculateAverage(88, 92)", calculateAverage(88, 92));

// Section D — Arrow functions and callbacks
const marks = [12, 18, 24, 30, 36];
const doubledMarks = marks.map((mark) => mark * 2);
const passingMarks = marks.filter((mark) => mark >= 20);
const totalMarks = marks.reduce((total, mark) => total + mark, 0);

show("D1 — Original marks", marks);
show("D2 — Doubled marks", doubledMarks);
show("D3 — Marks at least 20", passingMarks);
show("D4 — Total marks", totalMarks);
show("D5 — Number of marks", marks.length);

// ---------- E. Objects ----------
const record = {
  id: 1,
  course: "CIT331",
  type: "Quiz",
  obtained: 8,
  total: 10,
  tags: ["web"],
  meta: { room: "Lab 2" },
};

show("E1", record.course);
record.obtained = 9;
record.date = "2026-11-02";
delete record.tags;
show("E2", record);

const key = "type";
show("E3", record[key]);
show("E4", "tags" in record);

// ---------- F. Methods and this ----------
const student = {
  name: "Ayesha",
  marks: [],
  addMark(mark) {
    this.marks.push(mark);
    return this;
  },
  average() {
    let sum = 0;
    for (const m of this.marks) sum += m;
    return sum / this.marks.length;
  },
};

student.addMark(80).addMark(90);
show("F1", student.average());

const broken = {
  label: "arrow",
  read: () => this.label,
};
show("F2", broken.read());

// ---------- G. Destructuring and spread ----------
const { course, obtained: got, remark = "none" } = record;
show("G1", `${course} ${got} ${remark}`);

const copy = { ...record, obtained: 10 };
show("G2", record.obtained + " vs " + copy.obtained);

const same = record;
same.obtained = 1;
show("G3", record.obtained);

// ---------- H. Optional chaining and ?? ----------
show("H1", record.meta?.room);
show("H2", record.owner?.name);
show("H3", 0 || "default");
show("H4", 0 ?? "default");

// ---------- I. JSON ----------
const text = JSON.stringify(record);
show("I1", text);

const back = JSON.parse(text);
show("I2", back.course);

try {
  JSON.parse("{'bad': 1}");
} catch (error) {
  show("I3", error.name);
}

const prices = { tea: 120, coffee: 250 };
for (const [item, price] of Object.entries(prices)) {
  show("I4 " + item, price);
}
