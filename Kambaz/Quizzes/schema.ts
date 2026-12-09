import mongoose from "mongoose";

const questionSchema = new mongoose.Schema({
  _id: String,
  type: String,
  title: String,
  points: Number,
  prompt: String,
  choices: [{ _id: String, text: String }],
  correctChoiceId: String,
  correctBoolean: Boolean,
  acceptedAnswers: [String],
});


const quizSchema = new mongoose.Schema(
  {
    _id: String,
    course: String,
    title: String,
    description: String,
    published: Boolean,
    quizType: String,
    assignmentGroup: String,
    shuffleAnswers: Boolean,
    timeLimit: Number,
    multipleAttempts: Boolean,
    allowedAttempts: Number,
    showCorrectAnswers: String,
    accessCode: String,
    oneQuestionAtATime: Boolean,
    webcamRequired: Boolean,
    lockQuestionsAfterAnswering: Boolean,
    dueDate: String,
    availableDate: String,
    untilDate: String,
    questions: [questionSchema],
  },
  { collection: "quizzes" },
);

export default quizSchema;
