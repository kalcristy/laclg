const form = document.getElementById("studentForm");
const list = document.getElementById("studentList");
const errorMsg = document.getElementById("errorMsg");

const API = "/api/students";

// Load students
async function fetchStudents() {
    const res = await fetch(API);
    const data = await res.json();

    list.innerHTML = "";
    data.forEach(s => {
        const li = document.createElement("li");
        li.innerHTML = `
            ${s.name} (${s.email}, ${s.age})
            <button onclick="deleteStudent('${s._id}')">Delete</button>
        `;
        list.appendChild(li);
    });
}

// Add student
form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const age = document.getElementById("age").value;

    // Frontend Validation
    if (name.length < 3) {
        return showError("Name must be at least 3 characters");
    }

    if (!email.includes("@")) {
        return showError("Invalid email");
    }

    if (age < 18 || age > 60) {
        return showError("Age must be between 18 and 60");
    }

    try {
        const res = await fetch(API, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, email, age })
        });

        const data = await res.json();

        if (!res.ok) throw new Error(data.error);

        form.reset();
        fetchStudents();
        showError("");
    } catch (err) {
        showError(err.message);
    }
});

// Delete student
async function deleteStudent(id) {
    try {
        const res = await fetch(`${API}/${id}`, { method: "DELETE" });
        const data = await res.json();

        if (!res.ok) throw new Error(data.error);

        fetchStudents();
    } catch (err) {
        showError(err.message);
    }
}

// Error display
function showError(msg) {
    errorMsg.textContent = msg;
}

// Initial load
fetchStudents();
