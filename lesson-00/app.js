let msg = "external"

"use strict";

const _DATE = new Date(2026, 10, 25);

function checkScreen() {
  if (window.innerWidth < 600) {
    document.getElementById("screenMsg").textContent = "Small screen: turn your device sideways";
  } else {
    document.getElementById("screenMsg").textContent = "Window width: " + window.innerWidth + "px";
  }
}

function startApp() {
  checkScreen();
}
function getDomain(objective) {
  switch (objective.charAt(0)) {
    case "1":
      return "Operators, Methods, and Keywords";
    case "2":
      return "Variables, Data Types, and Functions";
    case "3":
      return "Decisions and Loops";
    case "4":
      return "Document Object Model";
    case "5":
      return "HTML Forms";
    default:
      return "Unknown domain";
  }
}
function Card(question, answer, objective) {
  this.question = question;
  this.answer = answer;
  this.objective = objective;}



  this.getLabel = function () {
    return "Obj " + this.objective + " | " + getDomain(this.objective);
  };

const deck = [
  new Card(
    'What does "5" + 3 evaluate to?',
    '"53" -- the + operator links strings when one operand is a string',
    "1.1"
  ),
  new Card(
    "What does a++ do?",
    "Post-increment -- returns the current value of a, then adds 1",
    "1.1"
  ),
  new Card(
    "What does typeof null return?",
    '"object" -- a well-known historical bug in JavaScript',
    "2.1"
  ),
  new Card(
    "What does typeof NaN return?",
    '"number" -- NaN means Not-a-Number',
    "2.1"
  ),
  new Card(
    'What does "5" == 5 evaluate to?',
    "true -- loose equality (==) converts types before comparing",
    "3.1"
  ),
  new Card(
    'What does "5" === 5 evaluate to?',
    "false -- strict equality (===) checks both value and data type",
    "3.1"
  ),
  new Card(
    "What does NaN === NaN evaluate to?",
    "false -- NaN is never equal to anything, including itself",
    "3.1"
  ),
  new Card(
    ""
  )];