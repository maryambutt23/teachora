import "./Home.css";

import { useNavigate } from "react-router-dom";

function Home() {

  const navigate = useNavigate();

  return (

    <div className="home">

      <div className="hero-section">

        <h1>
          Learn From The Best Teachers
        </h1>

        <p>
          Modern online teaching platform.
        </p>

        <div className="hero-buttons">

          <button
            className="btn-primary"
            onClick={() => navigate("/courses")}
          >
            Explore Courses
          </button>

          <button
            className="btn-secondary"
            onClick={() => navigate("/teachers")}
          >
            Find Teacher
          </button>

        </div>

      </div>

    </div>
  );
}

export default Home;