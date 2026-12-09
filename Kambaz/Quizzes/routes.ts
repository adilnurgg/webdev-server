import QuizzesDao from "./dao";
import QuizAttemptsDao from "../QuizAttempts/dao";

export default function QuizRoutes(app) {
  const dao = QuizzesDao();
  const attemptsDao = QuizAttemptsDao();

  const findQuizzesForCourse = async (req, res) => {
    const currentUser = req.session["currentUser"];
    if (!currentUser) {
      res.status(401).json({ message: "You must be signed in." });
      return;
    }
    const quizzes = await dao.findQuizzesForCourse(req.params.cid);
    if (currentUser.role === "FACULTY") {
      res.json(quizzes);
    } else {
      const attempts = await attemptsDao.findAttemptsForUser(currentUser._id);
      const published = quizzes.filter((quiz) => quiz.published);
      res.json(
        published.map((quiz) => {
          const latest = attempts.find((attempt) => attempt.quiz === quiz._id);
          return { ...quiz.toObject(), lastScore: latest?.score };
        }),
      );
    }
  };

  const createQuizForCourse = async (req, res) => {
    if (req.session["currentUser"]?.role !== "FACULTY") {
      res.status(403).json({ message: "Only faculty can do this." });
      return;
    }
    const quiz = await dao.createQuiz({ ...req.body, course: req.params.cid });
    res.json(quiz);
  };

  const updateQuiz = async (req, res) => {
    if (req.session["currentUser"]?.role !== "FACULTY") {
      res.status(403).json({ message: "Only faculty can do this." });
      return;
    }
    const status = await dao.updateQuiz(req.params.qid, req.body);
    res.json(status);
  };

  const deleteQuiz = async (req, res) => {
    if (req.session["currentUser"]?.role !== "FACULTY") {
      res.status(403).json({ message: "Only faculty can do this." });
      return;
    }
    await dao.deleteQuiz(req.params.qid);
    await attemptsDao.deleteAttemptsForQuiz(req.params.qid);
    res.sendStatus(200);
  };

  const findQuiz = async (req, res) => {
    const currentUser = req.session["currentUser"];
    if (!currentUser) {
      res.status(401).json({ message: "You must be signed in." });
      return;
    }
    const quiz = await dao.findQuizById(req.params.qid);
    if (!quiz.published && currentUser.role !== "FACULTY") {
      res.status(404).json({ message: "Quiz not found." });
      return;
    }
    res.json(quiz);
  };

  app.get("/api/courses/:cid/quizzes", findQuizzesForCourse);
  app.post("/api/courses/:cid/quizzes", createQuizForCourse);
  app.put("/api/quizzes/:qid", updateQuiz);
  app.delete("/api/quizzes/:qid", deleteQuiz);
  app.get("/api/quizzes/:qid", findQuiz);
}
