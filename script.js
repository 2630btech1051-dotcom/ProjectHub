const projectForm = document.getElementById("projectForm");
const projectList = document.getElementById("projectList");

let projects = JSON.parse(localStorage.getItem("projects")) || [];

// Save projects in browser storage
function saveProjects() {
    localStorage.setItem("projects", JSON.stringify(projects));
}

// Display projects on screen
function displayProjects() {
    projectList.innerHTML = "";

    projects.forEach((project, index) => {
        const card = document.createElement("div");
        card.className = "project-card";

        card.innerHTML = `
            <h3>${project.title}</h3>
            <p><strong>Course:</strong> ${project.course}</p>
            <p><strong>Faculty:</strong> ${project.faculty}</p>
            <p><strong>Type:</strong> ${project.type}</p>
            <p><strong>Description:</strong> ${project.description}</p>
            <p><strong>File:</strong> ${project.file || "No file selected"}</p>
            <span class="status">${project.status}</span>
            <br>
            <button class="delete-btn" onclick="deleteProject(${index})">
                Delete Project
            </button>
        `;

        projectList.appendChild(card);
    });

    updateDashboard();
}

// Update dashboard statistics
function updateDashboard() {
    document.getElementById("totalProjects").textContent = projects.length;

    const reviewCount = projects.filter(
        project => project.status === "Under Review"
    ).length;

    const approvedCount = projects.filter(
        project => project.status === "Approved"
    ).length;

    document.getElementById("reviewProjects").textContent = reviewCount;
    document.getElementById("approvedProjects").textContent = approvedCount;
}

// Submit project
projectForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const fileInput = document.getElementById("projectFile");

    const newProject = {
        title: document.getElementById("title").value,
        course: document.getElementById("course").value,
        faculty: document.getElementById("faculty").value,
        type: document.getElementById("projectType").value,
        description: document.getElementById("description").value,
        file: fileInput.files.length > 0
            ? fileInput.files[0].name
            : "",
        status: "Under Review"
    };

    projects.push(newProject);

    saveProjects();
    displayProjects();

    projectForm.reset();

    alert("Project submitted successfully!");
});

// Delete project
function deleteProject(index) {
    if (confirm("Are you sure you want to delete this project?")) {
        projects.splice(index, 1);
        saveProjects();
        displayProjects();
    }
}

// Load projects when page opens
displayProjects();