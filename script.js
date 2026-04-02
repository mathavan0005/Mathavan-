let students = JSON.parse(localStorage.getItem("students")) || [];

function displayStudents() {
  let list = document.getElementById("studentList");
  list.innerHTML = "";

  students.forEach((student, index) => {
    let li = document.createElement("li");
    li.innerHTML = `
      ${student.name} | ${student.email} | ${student.course}
      <button onclick="deleteStudent(${index})">Delete</button>
    `;
    list.appendChild(li);
  });
}

function addStudent() {
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let course = document.getElementById("course").value;

  if (name === "" || email === "" || course === "") {
    alert("Please fill all fields");
    return;
  }

  students.push({ name, email, course });
  localStorage.setItem("students", JSON.stringify(students));

  displayStudents();

  document.getElementById("name").value = "";
  document.getElementById("email").value = "";
  document.getElementById("course").value = "";
}

function deleteStudent(index) {
  students.splice(index, 1);
  localStorage.setItem("students", JSON.stringify(students));
  displayStudents();
}

window.onload = displayStudents;