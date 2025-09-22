const tagInput = document.getElementById("tag-input");
const tagsList = document.getElementById("tags");
const suggestionsBox = document.getElementById("suggestions");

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

// A dedicated function to handle tag removal with animation.
function removeTag(tagElement) {
  // 1. Add the 'removing' class to trigger the CSS transition.
  tagElement.classList.add("removing");

  // 2. Listen for the transition to end.
  tagElement.addEventListener("transitionend", () => {
    // 3. Once the animation is done, remove the element from the DOM.
    tagElement.remove();
  });
}

function createTag(text) {
  const li = document.createElement("li");
  li.classList.add("tag");
  li.innerHTML = `${text} <span class="remove">&times;</span>`;

  // Use the new removeTag function for mouse clicks.
  li.querySelector(".remove").addEventListener("click", () => {
    removeTag(li);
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

  // Handle deleting the last tag with Backspace
  if (e.key === "Backspace" && tagInput.value === "") {
    const lastTag = tagsList.lastElementChild;
    if (lastTag) {
      // Use the new removeTag function for keyboard deletion.
      removeTag(lastTag);
    }
    return;
  }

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
