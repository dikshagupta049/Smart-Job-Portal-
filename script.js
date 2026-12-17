
const API_URL = "http://localhost:5000/api/auth";

// REGISTER FUNCTION
const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", async function (e) {
        e.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;

        try {
            const response = await fetch(`${API_URL}/register`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    name,
                    email,
                    password
                })
            });

            const data = await response.json();

            if (response.ok) {
                alert("Registration Successful! Please Login.");
                window.location.href = "../login.html";
            } else {
                alert(data.message || "Registration Failed");
            }

        } catch (error) {
            alert("Server connection failed. Please start backend.");
            console.error(error);
        }
    });
}


// LOGIN FUNCTION
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", async function (e) {
        e.preventDefault();

        const email = document.getElementById("loginEmail").value;
        const password = document.getElementById("loginPassword").value;

        try {
            const response = await fetch(`${API_URL}/login`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    email,
                    password
                })
            });

            const data = await response.json();

            if (response.ok) {
                localStorage.setItem("token", data.token);
                localStorage.setItem("user", JSON.stringify(data.user));

                alert("Login Successful!");

                if (data.user.role === "admin") {
                    window.location.href = "frontend/admin-dashboard.html";
                } else {
                    window.location.href = "frontend/dashboard.html";
                }

            } else {
                alert(data.message || "Login Failed");
            }

        } catch (error) {
            alert("Server connection failed. Please start backend.");
            console.error(error);
        }
    });
}
