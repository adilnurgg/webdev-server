import QuizAttemptsDao from "./dao";
import QuizzesDao from "../Quizzes/dao";

export default function QuizAttemptRoutes(app) {
  const dao = QuizAttemptsDao();
  const quizzesDao = QuizzesDao();

  const findMyAttempts = async (req, res) => {
    const currentUser = req.session["currentUser"];
    if (!currentUser) {
      res.status(401).json({ message: "You must be signed in." });
      return;

    }
    const attempts = await dao.findAttemptsForQuiz(req.params.qid, currentUser._id);

    res.json(attempts);
  };

  const submitAttempt = async (req, res) => {
    const currentUser = req.session["currentUser"];
    if (!currentUser) {
      res.status(401).json({ message: "You must be signed in." });

      return;
    }
    const quiz = await quizzesDao.findQuizById(req.params.qid);
    if (!quiz.published) {
      res.status(404).json({ message: "Quiz not found." });
      return;
    }
    const attempts = await dao.findAttemptsForQuiz(quiz._id, currentUser._id);
    const limit = quiz.multipleAttempts ? quiz.allowedAttempts : 1;

    if (attempts.length >= limit) {
      
      res.status(403).json({ message: "You have no attempts left for this quiz." });
      return;
    }
    const attempt = await dao.createAttempt({
      quiz: quiz._id,
      user: currentUser._id,
      answers: req.body.answers,
      score: req.body.score,
    });

    res.json(attempt);
  };

  app.get("/api/quizzes/:qid/attempts", findMyAttempts);
  app.post("/api/quizzes/:qid/attempts", submitAttempt);
}
