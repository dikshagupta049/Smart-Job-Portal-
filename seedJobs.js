
require("dotenv").config();
const mongoose = require("mongoose");
const Job = require("./models/Job");

const sampleJobs = [
    {
        title: "Full Stack Developer",
        company: "Tech Solutions",
        location: "Jaipur",
        salary: "3-5 LPA",
        description: "Work on frontend and backend web development.",
        skills: ["HTML", "CSS", "JavaScript", "React", "Node.js"],
        jobType: "Full Time"
    },
    {
        title: "Frontend Developer",
        company: "WebTech",
        location: "Remote",
        salary: "2-4 LPA",
        description: "Develop modern and responsive user interfaces.",
        skills: ["HTML", "CSS", "JavaScript", "React"],
        jobType: "Full Time"
    },
    {
        title: "Java Developer",
        company: "CodeWorks",
        location: "Delhi",
        salary: "3-6 LPA",
        description: "Develop applications using Java.",
        skills: ["Java", "OOP", "SQL"],
        jobType: "Full Time"
    },
    {
        title: "Backend Developer",
        company: "Digital Hub",
        location: "Jaipur",
        salary: "3-5 LPA",
        description: "Build backend APIs and database systems.",
        skills: ["Node.js", "Express", "MongoDB"],
        jobType: "Full Time"
    }
];

async function addJobs() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        for (const job of sampleJobs) {
            await Job.findOneAndUpdate(
                { title: job.title, company: job.company },
                job,
                { upsert: true, new: true }
            );
        }

        console.log("Sample jobs added successfully!");
    } catch (error) {
        console.log("Error:", error.message);
    } finally {
        await mongoose.disconnect();
    }
}

addJobs();
