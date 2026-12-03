import mongoose from "mongoose";

const schema = new mongoose.Schema(
  {
    _id: String,
    title: String,
    completed: {
      type: Boolean,
      default: false,
    },
    description: String,
  },
  { collection: "todos" },
);

export default schema;
