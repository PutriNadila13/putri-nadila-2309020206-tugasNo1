const { randomUUID } = require("crypto");

const notes = [];

exports.list = () => notes;

exports.findById = (id) => {
  return notes.find((note) => note.id === id);
};

exports.create = ({ title }) => {
  const note = {
    id: randomUUID(),
    title,
    createdAt: Date.now(),
  };

  notes.unshift(note);

  return note;
};

exports.update = (id, payload) => {
  const note = notes.find((item) => item.id === id);

  if (!note) {
    return null;
  }

  if (payload.title !== undefined) {
    note.title = payload.title;
  }

  return note;
};

exports.remove = (id) => {
  const index = notes.findIndex((item) => item.id === id);

  if (index === -1) {
    return null;
  }

  return notes.splice(index, 1)[0];
};