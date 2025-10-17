// Project database
const projectDatabase = {
  Python: [
    "Automate a daily expense tracker",
    "Build a simple calculator app",
    "Scrape weather data from a website"
  ],
  Design: [
    "Create a poster for a local NGO",
    "Design a mobile app screen",
    "Create social media templates"
  ],
  Writing: [
    "Write a 3-sentence story",
    "Blog post about your favorite hobby",
    "Draft a short newsletter"
  ],
  JavaScript: [
    "Build a to-do list app",
    "Simple quiz app",
    "Weather widget"
  ],
  DataScience: [
    "Analyze dataset in Excel/Google Sheets",
    "Visualize COVID-19 data",
    "Predict student scores using simple stats"
  ],
  Photography: [
    "Capture 5 themed photos",
    "Edit images with filters",
    "Make a mini portfolio"
  ],
  Video_Editing: [
    "Create 1-min Instagram reel",
    "Edit travel video",
    "Make tutorial clip"
  ],
  Marketing: [
    "Design social media campaign",
    "Write ad copy",
    "Research target audience trends"
  ],
  Music: [
    "Compose a 30-sec jingle",
    "Record podcast intro",
    "Make simple beat using software"
  ],
  Language: [
    "Translate a short story",
    "Record pronunciation exercises",
    "Write 5 dialogues in new language"
  ]
};

// Skills list
const allSkills = ["Python","Design","Writing","JavaScript","DataScience","Photography","Video_Editing","Marketing","Music","Language"];
let selectedSkills = [];

// Search dropdown
function filterSkills() {
  const input = document.getElementById("skillSearch").value.toLowerCase();
  const dropdown = document.getElementById("skillDropdown");
  dropdown.innerHTML = "";

  const filtered = allSkills.filter(skill => skill.toLowerCase().includes(input) && !selectedSkills.includes(skill));
  
  filtered.forEach(skill => {
    const div = document.createElement("div");
    div.innerText = skill;
    div.onclick = () => selectSkill(skill);
    dropdown.appendChild(div);
  });
}

// Select skill
function selectSkill(skill) {
  selectedSkills.push(skill);
  document.getElementById("skillSearch").value = "";
  document.getElementById("skillDropdown").innerHTML = "";
  updateSelectedSkillsUI();
}

// Show selected skills
function updateSelectedSkillsUI() {
  let container = document.getElementById("selectedSkills");
  container.innerHTML = "Selected Skills: " + selectedSkills.join(", ");
  container.style.animation = 'none';
  container.offsetHeight;
  container.style.animation = 'slideDown 0.3s forwards';
}

// Show projects with Mark as Done (no line-through)
function getProjects() {
  const projectDiv = document.getElementById("projects");
  projectDiv.innerHTML = "";

  selectedSkills.forEach(skill => {
    if (projectDatabase[skill]) {
      projectDatabase[skill].forEach((project, index) => {
        const card = document.createElement("div");
        card.className = "project-card";
        card.style.animationDelay = `${index * 0.1}s`;

        const textSpan = document.createElement("span");
        textSpan.innerText = `${skill}: ${project}`;

        const doneBtn = document.createElement("button");
        doneBtn.innerText = "Mark as Done";
        doneBtn.onclick = () => {
          card.style.backgroundColor = "#d4edda"; // green background
          doneBtn.innerText = "Done ✅";
          doneBtn.disabled = true; // disable after marking done
        };

        card.appendChild(textSpan);
        card.appendChild(doneBtn);
        projectDiv.appendChild(card);
      });
    }
  });

  if (projectDiv.innerHTML === "") {
    projectDiv.innerHTML = "<p>No projects found for selected skills.</p>";
  }
}