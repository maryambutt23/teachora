import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import TeacherCard from "../../components/cards/TeacherCard";

import "./Teachers.css";

function Teachers() {

  const [teachers, setTeachers] = useState([]);
  const [filteredTeachers, setFilteredTeachers] = useState([]);

  // SEARCH + FILTER STATES
  const [search, setSearch] = useState("");
  const [priceFilter, setPriceFilter] = useState("");
  const [ratingFilter, setRatingFilter] = useState("");

  const navigate = useNavigate();

  // FETCH TEACHERS
  useEffect(() => {
    fetchTeachers();
  }, []);

  // FILTER LOGIC
  useEffect(() => {

    let updatedTeachers = [...teachers];

    // SEARCH BY SUBJECT
    if (search) {
      updatedTeachers = updatedTeachers.filter((teacher) =>
        teacher.subject
          .toLowerCase()
          .includes(search.toLowerCase())
      );
    }

    // FILTER BY PRICE
    if (priceFilter === "low") {
      updatedTeachers = updatedTeachers.filter(
        (teacher) => teacher.price < 3000
      );
    }

    if (priceFilter === "high") {
      updatedTeachers = updatedTeachers.filter(
        (teacher) => teacher.price >= 3000
      );
    }

    // FILTER BY RATING
    if (ratingFilter === "4+") {
      updatedTeachers = updatedTeachers.filter(
        (teacher) => teacher.rating >= 4
      );
    }

    if (ratingFilter === "4.5+") {
      updatedTeachers = updatedTeachers.filter(
        (teacher) => teacher.rating >= 4.5
      );
    }

    setFilteredTeachers(updatedTeachers);

  }, [search, priceFilter, ratingFilter, teachers]);

  // FETCH API
  const fetchTeachers = async () => {

    try {

      const res = await axios.get(
        "https://jsonplaceholder.typicode.com/users"
      );

      // SUBJECTS ARRAY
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

      // FORMAT DATA
      const formatted = res.data.map((user, index) => ({

        id: user.id,
        name: user.name,
        email: user.email,
        company: user.company?.name,

        // SUBJECT
        subject: subjects[index % subjects.length],

        // RANDOM PRICE
        price:
          Math.floor(Math.random() * 5000) + 1000,

        // RANDOM RATING
        rating:
          Number(
            (Math.random() * 2 + 3).toFixed(1)
          ),

      }));

      setTeachers(formatted);
      setFilteredTeachers(formatted);

    } catch (error) {
      console.log(error);
    }
  };

  return (

    <div className="teachers-page">

      {/* HEADER */}
      <div className="teachers-header">

        <h1>Explore Teachers</h1>

        <p>
          Find professional teachers for your learning journey.
        </p>

      </div>

      {/* SEARCH + FILTERS */}
      <div className="filters-section">

        {/* SEARCH */}
        <input
          type="text"
          placeholder="Search by subject..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* PRICE FILTER */}
        <select
          value={priceFilter}
          onChange={(e) => setPriceFilter(e.target.value)}
        >
          <option value="">
            Filter By Price
          </option>

          <option value="low">
            Under PKR 3000
          </option>

          <option value="high">
            Above PKR 3000
          </option>

        </select>

        {/* RATING FILTER */}
        <select
          value={ratingFilter}
          onChange={(e) => setRatingFilter(e.target.value)}
        >
          <option value="">
            Filter By Rating
          </option>

          <option value="4+">
            4+ Rating
          </option>

          <option value="4.5+">
            4.5+ Rating
          </option>

        </select>

      </div>

      {/* TEACHERS GRID */}
      <div className="teachers-grid">

        {filteredTeachers.map((teacher) => (

          <div
            key={teacher.id}
            onClick={() =>
              navigate(`/teachers/${teacher.id}`)
            }
          >

            <TeacherCard teacher={teacher} />

          </div>

        ))}

      </div>

    </div>
  );
}

export default Teachers;