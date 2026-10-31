// Button click
const button = document.querySelector("button");
button.addEventListener("click", function () {
    alert("Button clicked!");
});

// Fetch projects
fetch("/api/projects")
    .then(response => response.json())
    .then(data => {
        const container = document.getElementById("projects-container");

        data.forEach(project => {
            const projectDiv = document.createElement("div");
            projectDiv.className = "project";

            projectDiv.innerHTML = `
                <h3>${project.name}</h3>
                <p>${project.description}</p>
                <a href="${project.link}" target="_blank">View Project</a>
            `;

            container.appendChild(projectDiv);
        });
    })
    .catch(error => {
        console.error("Error fetching projects:", error);
    });
