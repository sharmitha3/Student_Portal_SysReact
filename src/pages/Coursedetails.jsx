import { useParams } from "react-router-dom";

const courseDetails = {
  1: "React Basics - Learn components and hooks.",
  2: "JavaScript - Core JavaScript concepts.",
  3: "HTML & CSS - Build beautiful websites.",
  4: "Nodejs - Backend development.",
  5: "MongoDB - Database management.",
};

function CourseDetails() {
  const { id } = useParams();
  return (
    <>
      <h2>Course Details</h2>
      <p>{courseDetails[id]}</p>
    </>
  );
}

export default CourseDetails;