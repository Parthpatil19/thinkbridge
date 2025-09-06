// Data
const htmlKeywords = [
  { name: "div", description: "Defines a container element." },
  { name: "p", description: "Defines a paragraph." },
  { name: "a", description: "Defines a hyperlink." }
];

const cssKeywords = [
  { name: "color", description: "Sets the text color." },
  { name: "margin", description: "Sets the margin space." },
  { name: "padding", description: "Sets the inner spacing." }
];

const jsKeywords = [
  { name: "let", description: "Declares a variable." },
  { name: "function", description: "Defines a function." },
  { name: "if", description: "Conditional statement." }
];

// Render lists
function renderList(id, data) {
  const container = document.getElementById(id);
  container.innerHTML = "";
  data.forEach(item => {
    const div = document.createElement("div");
    div.className = "keyword";
    div.textContent = item.name + " – " + item.description;
    container.appendChild(div);
  });
}

// Show tabs
function showTab(tabName) {
  document.querySelectorAll(".tab").forEach(tab => tab.style.display = "none");
  document.getElementById(tabName).style.display = "block";
}

// Init
renderList("html-list", htmlKeywords);
renderList("css-list", cssKeywords);
renderList("js-list", jsKeywords);
