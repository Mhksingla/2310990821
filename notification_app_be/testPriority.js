const { sortNotifications } = require("./priority");

const data = [
  { type: "Event", message: "Fest" },
  { type: "Placement", message: "Amazon Hiring" },
  { type: "Result", message: "Exam result out" },
];

const result = sortNotifications(data);

console.log(result);