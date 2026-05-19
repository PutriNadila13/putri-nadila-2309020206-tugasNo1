const noteService = require("../services/noteService");
const { AppError } = require("../utils/AppError");

exports.list = (req, res, next) => {
  try {
    const notes = noteService.list();

    res.json({
      data: notes,
    });
  } catch (err) {
    next(err);
  }
};

exports.detail = (req, res, next) => {
  try {
    const note = noteService.findById(req.params.id);

    if (!note) {
      throw new AppError(404, "Note tidak ditemukan");
    }

    res.json({
      data: note,
    });
  } catch (err) {
    next(err);
  }
};

exports.create = (req, res, next) => {
  try {
    const title = String(req.body.title || "").trim();

    if (!title) {
      throw new AppError(400, "Title wajib diisi");
    }

    const note = noteService.create({ title });

    res.status(201).json({
      message: "Note berhasil dibuat",
      data: note,
    });
  } catch (err) {
    next(err);
  }
};

exports.update = (req, res, next) => {
  try {
    const payload = {};

    if (req.body.title !== undefined) {
      const title = String(req.body.title).trim();

      if (!title) {
        throw new AppError(400, "Title wajib diisi");
      }

      payload.title = title;
    }

    const note = noteService.update(req.params.id, payload);

    if (!note) {
      throw new AppError(404, "Note tidak ditemukan");
    }

    res.json({
      message: "Note berhasil diupdate",
      data: note,
    });
  } catch (err) {
    next(err);
  }
};

exports.remove = (req, res, next) => {
  try {
    const note = noteService.remove(req.params.id);

    if (!note) {
      throw new AppError(404, "Note tidak ditemukan");
    }

    res.json({
      message: "Note berhasil dihapus",
      data: note,
    });
  } catch (err) {
    next(err);
  }
};