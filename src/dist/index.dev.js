"use strict";

var _askQuestion = require("./askQuestion.js");

/** write your main application code in this file and add files
 * as necessary to make your code structure more testable and
 * easy to understand
 *
 * Remove the code in this file when you have tested and got working:
 * - npm start
 * - docker build --no-cache -t bth-a1 . && docker run --rm -it bth-a1
 * */
function run() {
  var answer;
  return regeneratorRuntime.async(function run$(_context) {
    while (1) {
      switch (_context.prev = _context.next) {
        case 0:
          _context.next = 2;
          return regeneratorRuntime.awrap((0, _askQuestion.askQuestion)('Can you see this message? Then type "yes" and press Enter.'));

        case 2:
          answer = _context.sent;
          console.log("You entered: ", answer);
          (0, _askQuestion.noMoreQuestions)();

        case 5:
        case "end":
          return _context.stop();
      }
    }
  });
}

run();