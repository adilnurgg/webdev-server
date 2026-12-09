import express from "express";
import "dotenv/config";
import mongoose from "mongoose";
import Hello from "./Hello";
import Lab5 from "./Lab5/index";
import cors from "cors";
import db from "./Kambaz/Database";
import "dotenv/config";
import session, { SessionOptions } from "express-session";
import UserRoutes from "./Kambaz/Users/routes";
import CourseRoutes from "./Kambaz/Courses/routes";
import ModulesRoutes from "./Kambaz/Modules/routes";
import EnrollmentRoutes from "./Kambaz/Enrollments/routes";
import AssignmentRoutes from "./Kambaz/Assignments/routes";
import TodoRoutes from "./Lab6/routes";
import QuizRoutes from "./Kambaz/Quizzes/routes";
import QuizAttemptRoutes from "./Kambaz/QuizAttempts/routes";
const CONNECTION_STRING =
  process.env.DATABASE_CONNECTION_STRING ||
  "mongodb://127.0.0.1:27017/kambaz";
await mongoose.connect(CONNECTION_STRING);
const app = express();
app.use(cors({
  credentials: true,
  origin: process.env.CLIENT_URL || "http://localhost:3000",
}));
const sessionOptions: SessionOptions = {
  secret: process.env.SESSION_SECRET || "kambaz",
  resave: false,
  saveUninitialized: false,
};
if (process.env.SERVER_ENV !== "development") {
  sessionOptions.proxy = true;
  sessionOptions.cookie = {
    sameSite: "none",
    secure: true,
    domain: process.env.SERVER_URL,
  };
}
app.use(session(sessionOptions));
app.use(express.json());
UserRoutes(app);
CourseRoutes(app);
ModulesRoutes(app);
EnrollmentRoutes(app);
AssignmentRoutes(app);
TodoRoutes(app);
QuizRoutes(app);
QuizAttemptRoutes(app);
Lab5(app);
Hello(app);
app.listen(process.env.PORT || 4000);