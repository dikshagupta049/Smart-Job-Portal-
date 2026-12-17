const express = require("express");
const Application = require("../models/Application");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/:jobId", authMiddleware, async (req, res) => {
    try {
        if (req.user.role !== "student") {
            return res.status(403).json({ message: "Only students can apply for jobs" });
        }

        const existingApplication = await Application.findOne({
            student: req.user.id,
            job: req.params.jobId
        });

        if (existingApplication) {
            return res.status(400).json({ message: "You have already applied for this job" });
        }

        const application = await Application.create({
            student: req.user.id,
            job: req.params.jobId
        });

        res.status(201).json({
            message: "Job application submitted successfully!",
            application
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

router.get("/my-applications", authMiddleware, async (req, res) => {
    try {
        const applications = await Application.find({
            student: req.user.id
        }).populate("job");

        res.json(applications);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
