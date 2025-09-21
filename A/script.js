const tagInput = document.getElementById("tag-input");
const tagsList = document.getElementById("tags");
const suggestionsBox = document.getElementById("suggestions");

// Expanded suggestions
const suggestions = [
  "JavaScript",
  "HTML",
  "CSS",
  "React",
  "Node.js",
  "Python",
  "Django",
  "Vue",
  "Angular",
  "TypeScript",
  "Tailwind",
  "Bootstrap",
  "Sass",
  "GraphQL",
  "Next.js",
  "Nuxt.js",
  "Java",
  "Spring Boot",
  "Kotlin",
  "Swift",
  "C#",
  ".NET",
  "PHP",
  "Laravel",
  "Ruby on Rails",
  "Go",
  "Rust",
  "C++",
  "SQL",
  "MongoDB",
  "Firebase",
  "Docker",
  "Kubernetes",
  "AWS",
  "Azure",
];
let selectedIndex = -1;

function createTag(text) {
  const li = document.createElement("li");
  li.classList.add("tag");
  li.innerHTML = `${text} <span class="remove">&times;</span>`;

  li.querySelector(".remove").addEventListener("click", () => {
    li.remove();
  });

  tagsList.appendChild(li);
}

function showSuggestions(value) {
  const filtered = suggestions.filter((item) =>
    item.toLowerCase().startsWith(value.toLowerCase())
  );
  suggestionsBox.innerHTML = "";
  selectedIndex = -1;

  if (filtered.length) {
    filtered.forEach((s) => {
      const li = document.createElement("li");
      li.textContent = s;
      li.addEventListener("click", () => {
        createTag(s);
        tagInput.value = "";
        suggestionsBox.style.display = "none";
      });
      suggestionsBox.appendChild(li);
    });
    suggestionsBox.style.display = "block";
  } else {
    suggestionsBox.style.display = "none";
  }
}

tagInput.addEventListener("input", (e) => {
  const value = e.target.value.trim();
  if (value) {
    showSuggestions(value);
  } else {
    suggestionsBox.style.display = "none";
  }
});

tagInput.addEventListener("keydown", (e) => {
  const items = suggestionsBox.querySelectorAll("li");
  if (!items.length) return;

  if (e.key === "ArrowDown") {
    e.preventDefault();
    selectedIndex = (selectedIndex + 1) % items.length;
  } else if (e.key === "ArrowUp") {
    e.preventDefault();
    selectedIndex = (selectedIndex - 1 + items.length) % items.length;
  } else if (e.key === "Enter") {
    e.preventDefault();
    if (selectedIndex >= 0) {
      items[selectedIndex].click();
    } else {
      createTag(tagInput.value.trim());
      tagInput.value = "";
      suggestionsBox.style.display = "none";
    }
  }

  items.forEach((item, i) =>
    item.classList.toggle("active", i === selectedIndex)
  );
});
