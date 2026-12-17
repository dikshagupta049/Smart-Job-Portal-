import { useState } from "react";
import { Search, Users, Building2, Briefcase } from "lucide-react";
import JobCard from "./components/JobCard";

const jobs = [
  {
    title: "Frontend Developer",
    company: "Tech Solutions",
    location: "Jaipur",
    type: "Full Time",
    experience: "Fresher",
    salary: "₹3-5 LPA"
  },
  {
    title: "Java Developer",
    company: "CodeTech",
    location: "Bangalore",
    type: "Full Time",
    experience: "0-1 Year",
    salary: "₹4-6 LPA"
  },
  {
    title: "MERN Stack Developer",
    company: "Digital World",
    location: "Remote",
    type: "Remote",
    experience: "Fresher",
    salary: "₹3-5 LPA"
  }
];

function Home() {
  const [search, setSearch] = useState("");

  const filteredJobs = jobs.filter((job) =>
    `${job.title} ${job.company} ${job.location}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <span className="hero-tag">YOUR CAREER STARTS HERE</span>

          <h1>
            Find Your <span>Dream Job</span>
            <br /> Build Your Future.
          </h1>

          <p>
            Discover exciting career opportunities and connect
            with companies that match your skills.
          </p>

          <div className="search-box">
            <Search size={21} />
            <input
              type="text"
              placeholder="Search job, company or location..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button onClick={() =>
              document.getElementById("jobs").scrollIntoView({
                behavior: "smooth"
              })
            }>
              Search Jobs
            </button>
          </div>
        </div>
      </section>

      <section className="stats">
        <div><Briefcase /><h2>500+</h2><p>Job Opportunities</p></div>
        <div><Building2 /><h2>100+</h2><p>Companies</p></div>
        <div><Users /><h2>1000+</h2><p>Job Seekers</p></div>
      </section>

      <section className="jobs-section" id="jobs">
        <div className="section-heading">
          <span>CAREER OPPORTUNITIES</span>
          <h2>Latest Job Openings</h2>
          <p>Explore opportunities that match your career goals.</p>
        </div>

        <div className="job-grid">
          {filteredJobs.length > 0 ? (
            filteredJobs.map((job, index) => (
              <JobCard key={index} job={job} />
            ))
          ) : (
            <p>No matching jobs found.</p>
          )}
        </div>
      </section>

      <footer>
        <h3>JobConnect</h3>
        <p>Connecting talent with opportunities.</p>
        <p>© 2026 JobConnect. All rights reserved.</p>
      </footer>
    </>
  );
}

export default Home;