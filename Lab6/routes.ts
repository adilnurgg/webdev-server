import TodosDao from "./dao";

export default function TodoRoutes(app: any) {
  const dao = TodosDao();

  app.get("/lab6/findAll", async (req, res) => {
    const todos = await dao.findAllTodos();
    res.json(todos);
  });

  app.get("/lab6/findCompleted", async (req, res) => {
    const todos = await dao.findCompletedTodos();
    res.json(todos);
  });

  app.get("/lab6/findById/:id", async (req, res) => {
    const todo = await dao.findTodoById(req.params.id);
    res.json(todo);
  });

  app.post("/lab6/create/:title", async (req, res) => {
    const todo = await dao.createTodo(req.params.title);
    res.json(todo);
  });

  app.put("/lab6/update/:id/:completed", async (req, res) => {
    const status = await dao.updateTodo(
      req.params.id,
      req.params.completed === "true"
    );
    res.json(status);
  });

  app.delete("/lab6/delete/:id", async (req, res) => {
    const status = await dao.deleteTodo(req.params.id);
    res.json(status);
  });
}