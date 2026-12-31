let studentForm = document.getElementById("studentForm");
let studentList = document.getElementById("studentList");
let search = document.getElementById("search");

let students = JSON.parse(localStorage.getItem("students")) || [];
let editIndex = -1;

function saveStudents() {
    localStorage.setItem("students", JSON.stringify(students));
}

function displayStudents() {
    studentList.innerHTML = "";

    let searchText = search.value.toLowerCase();

    students.forEach(function(student, index) {

        if (
            student.name.toLowerCase().includes(searchText) ||
            student.roll.toLowerCase().includes(searchText) ||
            student.department.toLowerCase().includes(searchText)
        ) {
            let row = document.createElement("tr");

            row.innerHTML = `
                <td>${student.name}</td>
                <td>${student.roll}</td>
                <td>${student.department}</td>
                <td>${student.email}</td>
                <td>
                    <button onclick="editStudent(${index})">Edit</button>
                    <button onclick="deleteStudent(${index})">Delete</button>
                </td>
            `;

            studentList.appendChild(row);
        }
    });
}

studentForm.addEventListener("submit", function(event) {
    event.preventDefault();

    let name = document.getElementById("studentName").value.trim();
    let roll = document.getElementById("rollNo").value.trim();
    let department = document.getElementById("department").value.trim();
    let email = document.getElementById("email").value.trim();

    if (name === "" || roll === "" || department === "" || email === "") {
        alert("Please fill all fields");
        return;
    }

    let student = {
        name: name,
        roll: roll,
        department: department,
        email: email
    };

    if (editIndex === -1) {
        students.push(student);
        alert("Student added successfully");
    } else {
        students[editIndex] = student;
        editIndex = -1;
        alert("Student updated successfully");
    }

    saveStudents();
    displayStudents();
    studentForm.reset();
});

function editStudent(index) {
    let student = students[index];

    document.getElementById("studentName").value = student.name;
    document.getElementById("rollNo").value = student.roll;
    document.getElementById("department").value = student.department;
    document.getElementById("email").value = student.email;

    editIndex = index;
    window.scrollTo(0, 0);
}

function deleteStudent(index) {
    if (confirm("Are you sure you want to delete this student?")) {
        students.splice(index, 1);

        saveStudents();
        displayStudents();

        alert("Student deleted successfully");
    }
}

search.addEventListener("input", displayStudents);

displayStudents();