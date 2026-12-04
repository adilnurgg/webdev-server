import EnrollmentsDao from "./dao";

export default function EnrollmentRoutes(app) {
  const enrollmentsDao = EnrollmentsDao();
  const findEnrollmentsForCurrentUser = async (req, res) => {
    const currentUser = req.session["currentUser"];
    if (!currentUser) {
      res.status(401).json({ message: "You must be signed in." });
      return;
    }
    const enrollments = await enrollmentsDao.findEnrollmentsForUser(currentUser._id);
    res.json(enrollments);
  };
  const enrollUserInCourse = async (req, res) => {
    let { uid, cid } = req.params;
    if (uid === "current") {
      const currentUser = req.session["currentUser"];
      if (!currentUser) {
        res.sendStatus(401);
        return;
      }
      uid = currentUser._id;
    }
    const existing = await enrollmentsDao.findEnrollment(uid, cid);
    if (existing) {
      res.send(existing);
      return;
    }
    const status = await enrollmentsDao.enrollUserInCourse(uid, cid);
    res.send(status);
  };
  const unenrollUserFromCourse = async (req, res) => {
    let { uid, cid } = req.params;
    if (uid === "current") {
      uid = req.session["currentUser"]._id;
    }
    const status = await enrollmentsDao.unenrollUserFromCourse(uid, cid);
    res.send(status);
  };
  app.get("/api/users/current/enrollments", findEnrollmentsForCurrentUser);
  app.post("/api/users/:uid/courses/:cid", enrollUserInCourse);
  app.delete("/api/users/:uid/courses/:cid", unenrollUserFromCourse);
}
