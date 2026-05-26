import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

import "./TeacherDetails.css";

function TeacherDetails() {

  const { id } = useParams();

  const [teacher, setTeacher] = useState(null);
  const [enrolled, setEnrolled] = useState(false);

  const STORAGE_KEY = "enrollments";

  useEffect(() => {
    setTeacher(null);
    setEnrolled(false);
  }, [id]);

  useEffect(() => {
    fetchTeacher();
  }, [id]);

  const fetchTeacher = async () => {

    try {

      const res = await axios.get(
        `https://jsonplaceholder.typicode.com/users/${id}`
      );

      const subjects = [
        "React JS",
        "UI UX Design",
        "Mathematics",
        "Physics",
        "English",
        "Graphic Design",
        "Programming",
        "Web Development",
      ];

      const formatted = {

        id: Number(res.data.id),

        name: res.data.name,

        email: res.data.email,

        phone: res.data.phone,

        website: res.data.website,

        company: res.data.company?.name,

        subject:
          subjects[
            res.data.id % subjects.length
          ],

        price:
          Math.floor(Math.random() * 5000) + 1000,

        rating:
          Number(
            (Math.random() * 2 + 3).toFixed(1)
          ),

        bio:
          "Professional instructor with modern teaching experience in web development and programming.",

        courses: [
          "React Basics",
          "Advanced React",
          "JavaScript Mastery",
          "Frontend Projects",
        ],
      };

      setTeacher(formatted);

      checkEnrollment(formatted.id);

    } catch (err) {
      console.log(err);
    }
  };

  const checkEnrollment = (teacherId) => {

    const stored =
      localStorage.getItem(STORAGE_KEY);

    if (!stored) return;

    let list = [];

    try {

      list = JSON.parse(stored);

      if (!Array.isArray(list)) {
        list = [];
      }

    } catch {
      list = [];
    }

    const exists = list.some(
      (item) =>
        item.teacherId === teacherId
    );

    setEnrolled(exists);
  };

  const handleEnroll = () => {

    if (!teacher) return;

    const studentName =
      prompt("Enter Student Name");

    if (!studentName) return;

    const studentEmail =
      prompt("Enter Student Email");

    if (!studentEmail) return;

    const studentPhone =
      prompt("Enter Contact Number");

    if (!studentPhone) return;

    const studentAddress =
      prompt("Enter Address");

    if (!studentAddress) return;

    const stored =
      localStorage.getItem(STORAGE_KEY);

    let list = [];

    try {

      list = stored
        ? JSON.parse(stored)
        : [];

      if (!Array.isArray(list)) {
        list = [];
      }

    } catch {
      list = [];
    }

    const exists = list.some(
      (item) =>
        item.teacherId === teacher.id &&
        item.studentEmail === studentEmail
    );

    if (exists) {

      alert("Already Enrolled");

      setEnrolled(true);

      return;
    }

    const newEnrollment = {

      type: "teacher",

      teacherId: teacher.id,

      teacherName: teacher.name,

      subject: teacher.subject,

      studentName,
      studentEmail,
      studentPhone,
      studentAddress,

      time: new Date().toISOString()

    };

    list.push(newEnrollment);

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(list)
    );

    setEnrolled(true);

    alert("Enrollment Successful!");
  };

  if (!teacher) {

    return (
      <h2
        style={{
          padding: "30px",
          color: "#fff"
        }}
      >
        Loading Teacher...
      </h2>
    );
  }

  return (

    <div className="teacher-details">

      <div className="details-header">

        <div className="avatar">
          {teacher.name.charAt(0)}
        </div>

        <div>

          <h1>{teacher.name}</h1>

          <p>{teacher.email}</p>

          <span className="badge">
            {teacher.subject}
          </span>

        </div>

      </div>

      <div className="details-grid">

        <div className="details-card">

          <h2>About Teacher</h2>

          <p>{teacher.bio}</p>

          <div className="info-box">

            <div>
              <h3>⭐ Rating</h3>
              <p>{teacher.rating}</p>
            </div>

            <div>
              <h3>💰 Price</h3>
              <p>PKR {teacher.price}</p>
            </div>

          </div>

          <div className="contact-box">

            <p>📞 {teacher.phone}</p>

            <p>🌐 {teacher.website}</p>

            <p>🏢 {teacher.company}</p>

          </div>

          <button
            className={`enroll-btn ${
              enrolled ? "enrolled" : ""
            }`}
            onClick={handleEnroll}
          >
            {enrolled
              ? "Already Enrolled"
              : "Enroll Now"}
          </button>

        </div>

        <div className="details-card">

          <h2>Courses</h2>

          <ul>

            {teacher.courses.map(
              (course, i) => (
                <li key={i}>
                  📘 {course}
                </li>
              )
            )}

          </ul>

        </div>

      </div>

    </div>
  );
}

export default TeacherDetails;