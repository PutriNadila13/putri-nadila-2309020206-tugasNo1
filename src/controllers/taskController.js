const taskService = require("../services/taskService");
const { AppError } = require("../utils/AppError");

exports.list = (req, res, next) => {
  try {
    const tasks = taskService.list();

    res.json({ data: tasks });

  } catch (err) {
    next(err);
  }
};

exports.detail = (req, res, next) => {
  try {

    const task = taskService.findById(req.params.id);

    if (!task) {
      throw new AppError(404, "Task tidak ditemukan");
    }

    res.json({ data: task });

  } catch (err) {
    next(err);
  }
};

exports.create = (req, res, next) => {
  try {

    // CEK BODY DARI POSTMAN
    console.log(req.body);

    const title = String(req.body.title || "").trim();

    if (!title) {
      throw new AppError(400, "title wajib diisi");
    }

    if (title.length > 120) {
      throw new AppError(400, "title maksimal 120 karakter");
    }

    const task = taskService.create({ title });

    res.status(201).json({
      message: "Task dibuat",
      data: task
    });

  } catch (err) {
    next(err);
  }
};
