import { v4 as uuidv4 } from "uuid";
import model from "./model";
export default function EnrollmentsDao() {
  function findEnrollmentsForUser(userId) {
    return model.find({ user: userId });
  }
  async function findCoursesForUser(userId) {
    const enrollments = await model.find({ user: userId }).populate("course");
    return enrollments.map((enrollment) => enrollment.course);
  }
  function unenrollAllUsersFromCourse(courseId) {
    return model.deleteMany({ course: courseId });
  }
  function enrollUserInCourse(userId, courseId) {
    return model.create({
      user: userId,
      course: courseId,
      _id: `${userId}-${courseId}`,
    });
  }
  function findEnrollment(user, course) {
    return model.findOne({ user, course });
  }
  function unenrollUserFromCourse(user, course) {
    return model.deleteOne({ user, course });
  }
  async function findUsersForCourse(courseId) {
    const enrollments = await model.find({ course: courseId }).populate("user");
    return enrollments.map((enrollment) => enrollment.user);
  }
  return {
    enrollUserInCourse,
    findEnrollment,
    unenrollUserFromCourse,
    findEnrollmentsForUser,
    findCoursesForUser,
    unenrollAllUsersFromCourse,
    findUsersForCourse,
  };
}
