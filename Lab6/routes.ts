import mongoose from "mongoose";
import TodosDao from "./dao";

export default function TodoRoutes(app: any) {
  const dao = TodosDao();

  const getStatus = (req, res) => {
    const connected = mongoose.connection.readyState === 1;
    res.json({
      mongo: connected,
      database: connected ? mongoose.connection.name : "disconnected",
      note: connected
        ? "Connected to MongoDB."
        : "DATABASE_CONNECTION_STRING is set, but the server is not connected.",
    });
  };

  const findAllTodos = async (req, res) => {
    const todos =
      req.query.completed === "true"
        ? await dao.findCompletedTodos()
        : await dao.findAllTodos();
    res.json(todos);
  };

  const findTodoById = async (req, res) => {
    const todo = await dao.findTodoById(req.params.id);
    res.json(todo);
  };

  const createTodo = async (req, res) => {
    const todo = await dao.createTodo(req.body.title);
    res.json(todo);
  };

  const updateTodo = async (req, res) => {
    const completed = req.body.completed;
    const status = await dao.updateTodo(
      req.params.id,
      completed === true || completed === "true"
    );
    res.json(status);
  };

  const deleteTodo = async (req, res) => {
    const status = await dao.deleteTodo(req.params.id);
    res.json(status);
  };

  app.get("/lab6/status", getStatus);
  app.get("/lab6/todos", findAllTodos);
  app.get("/lab6/todos/:id", findTodoById);
  app.post("/lab6/todos", createTodo);
  app.put("/lab6/todos/:id", updateTodo);
  app.delete("/lab6/todos/:id", deleteTodo);
}
