function showSection(sectionId) {
  // 1. All sections hide pannum
  const sections = document.querySelectorAll(".section");
  sections.forEach(section => {
    section.style.display = "none";
  });

  // 2. Click pannina section mattum show pannum
  document.getElementById(sectionId).style.display = "block";

  // 3. Background color change (light colors)
  changeBackground(sectionId);
}

function changeBackground(sectionId) {
  const body = document.body;

  switch (sectionId) {
    case "about":
      body.style.backgroundColor = "#fde2e4"; // light pink
      break;

    case "education":
      body.style.backgroundColor = "#e0f2fe"; // light blue
      break;

    case "skills":
      body.style.backgroundColor = "#ecfeff"; // cyan
      break;

    case "projects":
      body.style.backgroundColor = "#fef9c3"; // light yellow
      break;

    case "internship":
      body.style.backgroundColor = "#ede9fe"; // lavender
      break;

    case "certifications":
      body.style.backgroundColor = "#dcfce7"; // light green
      break;

    case "contact":
      body.style.backgroundColor = "#ffe4e6"; // rose
      break;

    default:
      body.style.backgroundColor = "#fdecef";
  }
}
