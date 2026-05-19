const { randomUUID } = require("crypto");

const tasks = [];

exports.list = () => tasks;

exports.findById = (id) =>
  tasks.find((t) => t.id === id);

exports.create = ({ title }) => {

  const task = {
    id: randomUUID(),
    title,
    done: false,
    createdAt: Date.now()
  };

  tasks.unshift(task);

  return task;
};
