let todos = [
  { id: 1, title: "Task 1", completed: false, description: "TBA" },
  { id: 2, title: "Task 2", completed: true, description: "TBA" },
  { id: 3, title: "Task 3", completed: false, description: "TBA"  },
  { id: 4, title: "Task 4", completed: true, description: "TBA"  },
];
export default function WorkingWithRemoteArrays(app) {
  const getTodos = (req, res) => {
    const { completed } = req.query;
    if (completed !== undefined) {
      const completedBool = completed === "true";
      res.json(todos.filter((t) => t.completed === completedBool));
      return;
    }
    res.json(todos);
  };
  app.get("/lab5/todos", getTodos);
  const getTodoById = (req, res) => {
    const { id } = req.params;
    const todo = todos.find((t) => t.id === parseInt(id));
    res.json(todo);
  };
  app.get("/lab5/todos", getTodos);
  const createNewTodo = (req, res) => {
    const newTodo = {
      id: new Date().getTime(),
      title: "New Task",
      completed: false,
      description: ""
    };
    todos.push(newTodo);
    res.json(todos);
  };
  app.get("/lab5/todos/create", createNewTodo);
  app.get("/lab5/todos/:id", getTodoById);
  const removeTodo = (req, res) => {
    const { id } = req.params;
    const todoIndex = todos.findIndex((t) => t.id === parseInt(id));
    todos.splice(todoIndex, 1);
    res.json(todos);
  };
  app.get("/lab5/todos/:id/delete", removeTodo);
  const updateTodoTitle = (req, res) => {
    const { id, title } = req.params;
    const todo = todos.find((t) => t.id === parseInt(id));
    todo.title = title;
    res.json(todos);
  };
  const updateCompleted = (req, res) => {
    const { id, completed } = req.params;
    const todo = todos.find((t) => t.id === parseInt(id));
    todo.completed = completed === "true";
    res.json(todos);
  }
  const updateDescription = (req, res) => {
    const {id, description} = req.params;
    const todo = todos.find((t) => t.id === parseInt(id));
    todo.description = description;
    res.json(todos);
  }
  app.get("/lab5/todos/:id/title/:title", updateTodoTitle);
  app.get("/lab5/todos/:id/completed/:completed", updateCompleted);
  app.get("/lab5/todos/:id/description/:description", updateDescription);
}
