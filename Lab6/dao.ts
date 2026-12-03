import model from "./model";
import { v4 as uuidv4 } from "uuid";

export default function TodosDao() {
  const findAllTodos = () => model.find();

  const findCompletedTodos = () => model.find({ completed: true });

  const findTodoById = (todoId: string) => model.findById(todoId);

  const createTodo = (title: string) => model.create({ title: title, _id: uuidv4(), description: "", completed: false });

  const updateTodo = (todoId: string, completed: boolean) =>
    model.updateOne({ _id: todoId }, { completed: completed });

  const deleteTodo = (todoId: string) => model.deleteOne({ _id: todoId });

  return {
    findAllTodos,
    findCompletedTodos,
    findTodoById,
    createTodo,
    updateTodo,
    deleteTodo,
  };
}
