const studentForm = document.getElementById("studentForm");
const studentNameInput = document.getElementById("studentName");
const studentEmailInput = document.getElementById("studentEmail");
const studentCourseInput = document.getElementById("studentCourse");
const searchInput = document.getElementById("searchInput");
const studentList = document.getElementById("studentList");
const totalStudents = document.getElementById("totalStudents");

let students = [];

try {
    students = JSON.parse(localStorage.getItem("students")) || [];
} catch {
    students = [];
}

let editIndex = -1;

function saveStudents() {
    localStorage.setItem("students", JSON.stringify(students));
}

function renderStudents(searchText = "") {
    studentList.innerHTML = "";

    const search = searchText.toLowerCase();

    students.forEach((student, index) => {
        const matches =
            student.name.toLowerCase().includes(search) ||
            student.email.toLowerCase().includes(search) ||
            student.course.toLowerCase().includes(search);

        if (!matches) return;

        const row = document.createElement("tr");

        [student.name, student.email, student.course].forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.addEventListener("click", () => {
            studentNameInput.value = student.name;
            studentEmailInput.value = student.email;
            studentCourseInput.value = student.course;
            editIndex = index;
            studentForm.querySelector('button[type="submit"]').textContent =
                "Update Student";
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.addEventListener("click", () => {
            students.splice(index, 1);
            editIndex = -1;
            studentForm.reset();
            studentForm.querySelector('button[type="submit"]').textContent =
                "Add Student";
            saveStudents();
            renderStudents(searchInput.value);
        });

        actionCell.append(editButton, deleteButton);
        row.appendChild(actionCell);
        studentList.appendChild(row);
    });

    totalStudents.textContent = students.length;
}

studentForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const student = {
        name: studentNameInput.value.trim(),
        email: studentEmailInput.value.trim(),
        course: studentCourseInput.value.trim()
    };

    if (!student.name || !student.email || !student.course) return;

    if (editIndex === -1) {
        students.push(student);
    } else {
        students[editIndex] = student;
        editIndex = -1;
    }

    saveStudents();
    studentForm.reset();
    studentForm.querySelector('button[type="submit"]').textContent =
        "Add Student";
    renderStudents(searchInput.value);
});

searchInput.addEventListener("input", function() {
    renderStudents(searchInput.value);
});

renderStudents();