const Taks = require("../models/Task");

module.exports = class TaskController {
  static createTaks(req, res) {
    res.render("tasks/create");
  }
};
