import mongoose from "mongoose";
import schema from "./schema";
const model = mongoose.model("AssignmentsModel", schema);
export default model;