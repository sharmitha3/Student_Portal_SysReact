import { Link } from "react-router-dom";

const courses = [
  { id: 1, name: "React Basics" },
  { id: 2, name: "JavaScript" },
  { id: 3, name: "HTML & CSS" },
  { id: 4, name: "Nodejs" },
  { id: 5, name: "MongoDB" },
];

function Course() {
  return (
    <>
      <h2>Courses</h2>
      <ul>
        {courses.map((course) => (
          <li key={course.id}>
            <Link to={`/courses/${course.id}`}>{course.name}</Link>
          </li>
        ))}
      </ul>
    </>
  );
}

export default Course;