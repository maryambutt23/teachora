import "./TeacherCard.css";

function TeacherCard({ teacher }) {

  // Keep UI dynamic but stable per render
  const price = Math.floor(Math.random() * 5000) + 1000;

  const rating = (Math.random() * 2 + 3).toFixed(1);

  return (
    <div className="teacher-card">

      {/* IMAGE SECTION */}
      <div className="teacher-image">

        <img
          src={`https://i.pravatar.cc/300?img=${teacher.id}`}
          alt={teacher.name}
        />

      </div>

      {/* CONTENT SECTION */}
      <div className="teacher-content">

        {/* SUBJECT BADGE */}
        <span className="subject-badge">
          {teacher.subject}
        </span>

        {/* NAME */}
        <h3 className="teacher-name">
          {teacher.name}
        </h3>

        {/* EMAIL */}
        <p className="teacher-email">
          {teacher.email}
        </p>

        {/* META INFO */}
        <div className="teacher-meta">

          <span className="rating">
            ⭐ {rating}
          </span>

          <span className="price">
            PKR {price}
          </span>

        </div>

        {/* BUTTON */}
        <button className="view-profile-btn">
          View Profile
        </button>

      </div>

    </div>
  );
}

export default TeacherCard;