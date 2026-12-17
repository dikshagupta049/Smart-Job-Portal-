
const express = require("express");
const Job = require("../models/Job");

const router = express.Router();

// GET ALL JOBS
router.get("/", async (req, res) => {
    try {
        const jobs = await Job.find().sort({ createdAt: -1 });
        res.json(jobs);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// GET JOB BY ID
router.get("/:id", async (req, res) => {
    try {
        const job = await Job.findById(req.params.id);

        if (!job) {
            return res.status(404).json({
                message: "Job not found"
            });
        }

        res.json(job);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
