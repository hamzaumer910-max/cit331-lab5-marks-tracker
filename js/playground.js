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
