document.getElementById("studentForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let valid = true;

    // Clear errors
    document.querySelectorAll(".error").forEach(el => el.textContent = "");
    document.getElementById("successMsg").textContent = "";

    let id = document.getElementById("studentId").value.trim();
    let last = document.getElementById("lastName").value.trim();
    let first = document.getElementById("firstName").value.trim();
    let email = document.getElementById("email").value.trim();

    // ---------------- VALIDATION ----------------

    // Student ID
    if (id === "" || !/^[0-9]+$/.test(id)) {
        document.getElementById("idError").textContent = "ID must contain only numbers.";
        valid = false;
    }

    // Last Name
    if (last === "" || !/^[A-Za-z]+$/.test(last)) {
        document.getElementById("lastError").textContent = "Last name must contain only letters.";
        valid = false;
    }

    // First Name
    if (first === "" || !/^[A-Za-z]+$/.test(first)) {
        document.getElementById("firstError").textContent = "First name must contain only letters.";
        valid = false;
    }

    // Email
    if (email === "" || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
        document.getElementById("emailError").textContent = "Invalid email format.";
        valid = false;
    }

    if (!valid) return;

    // ---------------- ADD TO TABLE ----------------
    let table = document.getElementById("attendanceTable");
    let row = table.insertRow(-1);

    row.insertCell(0).textContent = id;
    row.insertCell(1).textContent = last;
    row.insertCell(2).textContent = first;

    // Insert empty columns for sessions + participation
    for (let i = 0; i < 12; i++) {
        row.insertCell(3 + i).textContent = "";
    }

    // Default Absences + Participation
    row.insertCell(15).textContent = "0";
    row.insertCell(16).textContent = "0";

    // Success message
    document.getElementById("successMsg").textContent =
        "Student added successfully!";

    // Reset form
    document.getElementById("studentForm").reset();
});
