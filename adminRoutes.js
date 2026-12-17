
const express = require("express");
const Application = require("../models/Application");
const Job = require("../models/Job");
const User = require("../models/User");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// ADMIN ANALYTICS
router.get("/analytics", authMiddleware, async (req, res) => {
    try {
        if (req.user.role !== "admin") {
            return res.status(403).json({
                message: "Admin access required"
            });
        }

        const totalStudents = await User.countDocuments({
            role: "student"
        });

        const totalJobs = await Job.countDocuments();

        const totalApplications = await Application.countDocuments();

        const pendingApplications = await Application.countDocuments({
            status: "Pending"
        });

        const selectedApplications = await Application.countDocuments({
            status: "Selected"
        });

        const reviewedApplications = await Application.countDocuments({
            status: "Reviewed"
        });

        const rejectedApplications = await Application.countDocuments({
            status: "Rejected"
        });

        res.json({
            totalStudents,
            totalJobs,
            totalApplications,
            pendingApplications,
            selectedApplications,
            reviewedApplications,
            rejectedApplications
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


// GET ALL APPLICATIONS (ADMIN)
router.get("/applications", authMiddleware, async (req, res) => {
    try {
        if (req.user.role !== "admin") {
            return res.status(403).json({
                message: "Admin access required"
            });
        }

        const applications = await Application.find()
            .populate("student", "name email")
            .populate("job")
            .sort({ createdAt: -1 });

        res.json(applications);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


// UPDATE APPLICATION STATUS
router.put("/applications/:id/status", authMiddleware, async (req, res) => {
    try {
        if (req.user.role !== "admin") {
            return res.status(403).json({
                message: "Admin access required"
            });
        }

        const { status } = req.body;

        const allowedStatuses = [
            "Pending",
            "Reviewed",
            "Selected",
            "Rejected"
        ];

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({
                message: "Invalid application status"
            });
        }

        const application = await Application.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true, runValidators: true }
        );

        if (!application) {
            return res.status(404).json({
                message: "Application not found"
            });
        }

        res.json({
            message: "Application status updated successfully!",
            application
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
