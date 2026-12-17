
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const User = require("./models/User");

async function createAdmin() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        const name = process.env.ADMIN_NAME;
        const email = process.env.ADMIN_EMAIL;
        const password = process.env.ADMIN_PASSWORD;

        if (!name || !email || !password) {
            throw new Error("Please add ADMIN_NAME, ADMIN_EMAIL and ADMIN_PASSWORD in .env");
        }

        if (password.length < 8) {
            throw new Error("Admin password must contain at least 8 characters");
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            existingUser.role = "admin";
            await existingUser.save();
            console.log("Existing account promoted to Admin!");
        } else {
            await User.create({
                name,
                email,
                password: hashedPassword,
                role: "admin"
            });

            console.log("Admin account created successfully!");
        }

    } catch (error) {
        console.log("Error:", error.message);
    } finally {
        await mongoose.disconnect();
    }
}

createAdmin();
