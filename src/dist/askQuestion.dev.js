"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.askQuestion = askQuestion;
exports.noMoreQuestions = noMoreQuestions;

var _nodeReadline = _interopRequireDefault(require("node:readline"));

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { "default": obj }; }

// Create readline interface
var rl = _nodeReadline["default"].createInterface({
  input: process.stdin,
  output: process.stdout
}); // Wrap `rl.question` in a promise


function askQuestion(query) {
  return new Promise(function (resolve) {
    rl.question(query, resolve);
  });
}
/** Call this function when you don't need to ask more questions.
 * It will close the readline interface and allow the process to end.
 */


function noMoreQuestions() {
  rl.close();
}