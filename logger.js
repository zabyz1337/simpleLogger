const fs = require("fs");

function logMessage(message) {
  const currentDate = new Date().toLocaleString();

  const log = `[${currentDate}] ${message}\n`;

  fs.appendFile("log.txt", log, (err) => {
    if (err) {
      console.log("Error writing log:", err);
      return;
    }

    console.log("Message saved");
  });
}

module.exports = logMessage;