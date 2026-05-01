// ── Change this if your server runs on a different port ──
const API_BASE = "/api";

const list     = document.getElementById("studentList");
const statusEl = document.getElementById("status");
const addedBox = document.getElementById("addedBox");

// ── Fetch & display all students from backend ────────────────────
async function loadStudents() {
    statusEl.textContent = "Loading...";
    statusEl.className = "status";

    try {
        const res  = await fetch(`${API_BASE}/students`);
        const json = await res.json();

        if (!json.success) throw new Error(json.message);

        displayStudents(json.data);
        statusEl.textContent = `${json.count} student(s) found`;
    } catch (err) {
        statusEl.textContent = "❌ Could not connect to server. Is it running?";
        statusEl.className = "status error";
        console.error(err);
    }
}

// ── Render student list ──────────────────────────────────────────
function displayStudents(students) {
    list.innerHTML = "";

    if (students.length === 0) {
        list.innerHTML = "<li style='background:#f5f5f5; color:#888;'>No students yet. Add one below!</li>";
        return;
    }

    students.forEach(s => {
        const li = document.createElement("li");
        li.innerHTML = `
            <span class="student-info"><b>${s.name}</b> — ${s.company}</span>
            <button class="delete-btn" onclick="deleteStudent('${s._id}')">🗑 Delete</button>
        `;
        list.appendChild(li);
    });
}

// ── Add a new student via POST ───────────────────────────────────
async function addStudent() {
    const name    = document.getElementById("name").value.trim();
    const company = document.getElementById("company").value.trim();

    if (!name || !company) {
        alert("Please fill in both fields.");
        return;
    }

    try {
        const res  = await fetch(`${API_BASE}/students`, {
            method:  "POST",
            headers: { "Content-Type": "application/json" },
            body:    JSON.stringify({ name, company }),
        });
        const json = await res.json();

        if (!json.success) throw new Error(json.message);

        addedBox.style.display = "block";
        addedBox.innerHTML = `
            <b>✅ Student Added!</b><br>
            Name: ${json.data.name}<br>
            Company: ${json.data.company}
        `;

        document.getElementById("name").value    = "";
        document.getElementById("company").value = "";

        loadStudents(); // refresh list
    } catch (err) {
        alert("Error adding student: " + err.message);
        console.error(err);
    }
}

// ── Delete a student by ID via DELETE ───────────────────────────
async function deleteStudent(id) {
    if (!confirm("Delete this student?")) return;

    try {
        const res  = await fetch(`${API_BASE}/students/${id}`, { method: "DELETE" });
        const json = await res.json();

        if (!json.success) throw new Error(json.message);

        loadStudents(); // refresh list
    } catch (err) {
        alert("Error deleting student: " + err.message);
        console.error(err);
    }
}

// ── Initial load on page open ────────────────────────────────────
loadStudents();
