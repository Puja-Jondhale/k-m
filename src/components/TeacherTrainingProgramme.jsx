import React from "react";
import "./TeacherTrainingProgramme.css";

const TeacherTrainingProgramme = () => {
  return (
  <>
    <section className="TeacherTrainingProgramme-hero">

      <div className="TeacherTrainingProgramme-left">

        <h1>Teacher Training Programme</h1>

        <div className="breadcrumb">
          Home
          <span>|</span>
          Programmes
          <span>|</span>
          Teacher Training Programme
        </div>

      </div>

      <div className="TeacherTrainingProgramme-right">
        <img
          src="/kidz1.jpg"
          alt="TeacherTrainingProgramme"
          className="hero-image"
        />
      </div>
      </section>
          <section className="teacher-training">
      <div className="teacher-container">

        <h2 className="teacher-title">
          Teacher Training Programme
        </h2>

        <p>
          Zee Learn Preschool Teacher Training Programme is a Zee Learn Ltd
          initiative. Kidzee has set unrivalled standards in Early Childhood
          Care & Education and is one of the leading preschool chains in India.
        </p>

        <p>
          With the onset of NEP, preschool teachers are required to be trained
          in Early Childhood Education to be eligible to teach at the
          foundational stage.
        </p>

        <p>
          Our pedagogy nurtures the learning mind of every child. The curriculum
          is designed by experts and helps create world-class preschool
          educators.
        </p>

        <ul className="teacher-list">
          <li>
            Effective classroom techniques based on child development.
          </li>

          <li>
            Hands-on learning experience for better understanding.
          </li>

          <li>
            Early Childhood theories with practical implementation.
          </li>

          <li>
            Guest lectures by industry experts.
          </li>

          <li>
            Job placement assistance based on achievements.
          </li>
        </ul>

        <h3 className="course-heading">
          Course Details
        </h3>

        <ul className="course-list">
          <li>4 Months to 6 Months.</li>
          <li>3 Months Theory + 1 Month Internship.</li>
          <li>15 Participants Per Batch.</li>
          <li>Eligibility: H.S.C Passed & Above 18 Years.</li>
        </ul>

        <div className="course-boxes">

          <div className="course-card">
            <h4>Basic</h4>

            <ul>
              <li>Introduction of ECE</li>
              <li>Attributes of ECED Teacher</li>
              <li>Development & Types</li>
              <li>Pioneers of Child Development</li>
              <li>Health, Hygiene & Safety</li>
            </ul>
          </div>

          <div className="course-card">
            <h4>Advanced</h4>

            <ul>
              <li>Communication Skills</li>
              <li>Behaviour Management</li>
              <li>Teaching Aids</li>
              <li>Story & Rhyme Telling</li>
              <li>Lesson Planning</li>
            </ul>
          </div>

          <div className="course-card">
            <h4>Premium</h4>

            <ul>
              <li>Assessment & Records</li>
              <li>Phonics</li>
              <li>Celebrations</li>
              <li>Parent Connect</li>
            </ul>
          </div>

        </div>

      </div>
    </section>
      </>
  );
};
export default TeacherTrainingProgramme;