let div = document.getElementById("container");

let student = {
    name: "Priyani Panchal",
    age: 19,
    branch: "CSE-AIML",
    year: 3,
    course: "B.Tech",
    techStack: ["HTML", "CSS", "JavaScript", "React", "Blockchain", "Python", "Node.js"]
};

// Heading
let h2 = document.createElement("h2");
h2.textContent = "Student Details";
div.appendChild(h2);

// Table
let table = document.createElement("table");

table.border = "2";
table.style.borderCollapse = "collapse";

// Header
let header = document.createElement("tr");

let th1 = document.createElement("th");
th1.textContent = "Field";

let th2 = document.createElement("th");
th2.textContent = "Details";

header.appendChild(th1);
header.appendChild(th2);

table.appendChild(header);


// Data
let data = [
    ["Name", student.name],
    ["Age", student.age],
    ["Branch", student.branch],
    ["Year", student.year],
    ["Course", student.course],
    ["Tech Stack", student.techStack.join(", ")]
];


// forEach loop
data.forEach(item => {

    let tr = document.createElement("tr");

    let td1 = document.createElement("td");
    td1.textContent = item[0];

    let td2 = document.createElement("td");
    td2.textContent = item[1];

    tr.appendChild(td1);
    tr.appendChild(td2);

    table.appendChild(tr);
});


// Display table
div.appendChild(table);