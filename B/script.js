document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("searchInput");
  const searchButton = document.getElementById("searchButton");
  const suggestionsBox = document.getElementById("suggestionsBox");
  const resultsContainer = document.getElementById("results");
  const paragraphs = resultsContainer.querySelectorAll("p");

  let activeSuggestionIndex = -1; // For keyboard navigation

  // --- 1. DYNAMICALLY GENERATE SUGGESTIONS ---
  // Read all text, find unique words, and use them as suggestions.
  const allText = Array.from(paragraphs)
    .map((p) => p.textContent)
    .join(" ");
  // Use a Set to automatically handle uniqueness.
  const suggestions = [
    ...new Set(allText.match(/\b\w{3,}\b/g).map((word) => word.toLowerCase())),
  ].sort(); // Get unique words of 3+ letters and sort them.

  const originalParagraphs = Array.from(paragraphs).map((p) => p.innerHTML);

  // --- Main Highlighting Function ---
  const highlightResults = (keyword) => {
    const term = keyword.trim();
    paragraphs.forEach((p, index) => {
      let originalText = originalParagraphs[index];
      p.innerHTML = originalText; // Reset to original

      if (term) {
        const escapedTerm = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
        const regex = new RegExp(`(${escapedTerm})`, "gi");
        p.innerHTML = originalText.replace(
          regex,
          `<span class="highlight">$1</span>`
        );
      }
    });
  };

  // --- Show/Hide & Filter Suggestions on input ---
  searchInput.addEventListener("input", () => {
    const query = searchInput.value.trim().toLowerCase();
    suggestionsBox.innerHTML = "";
    activeSuggestionIndex = -1; // Reset selection

    if (query.length === 0) {
      suggestionsBox.style.display = "none";
      return;
    }

    // Changed from startsWith to includes for better matching
    const filteredSuggestions = suggestions.filter((item) =>
      item.toLowerCase().includes(query)
    );

    if (filteredSuggestions.length > 0) {
      filteredSuggestions.forEach((itemText) => {
        const item = document.createElement("div");
        item.classList.add("suggestion-item");
        item.textContent = itemText;

        item.addEventListener("click", () => {
          searchInput.value = itemText;
          suggestionsBox.style.display = "none";
          highlightResults(itemText);
        });
        suggestionsBox.appendChild(item);
      });
      suggestionsBox.style.display = "block";
    } else {
      suggestionsBox.style.display = "none";
    }
  });

  // --- 2. KEYBOARD NAVIGATION ---
  searchInput.addEventListener("keydown", (e) => {
    const items = suggestionsBox.querySelectorAll(".suggestion-item");
    if (items.length === 0) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      activeSuggestionIndex = (activeSuggestionIndex + 1) % items.length;
      updateActiveSuggestion(items);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      activeSuggestionIndex =
        (activeSuggestionIndex - 1 + items.length) % items.length;
      updateActiveSuggestion(items);
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (activeSuggestionIndex > -1) {
        items[activeSuggestionIndex].click(); // Trigger click on active item
      } else {
        suggestionsBox.style.display = "none";
        highlightResults(searchInput.value); // Fallback to manual search
      }
    } else if (e.key === "Escape") {
      suggestionsBox.style.display = "none";
    }
  });

  const updateActiveSuggestion = (items) => {
    items.forEach((item) => item.classList.remove("active"));
    if (activeSuggestionIndex > -1) {
      items[activeSuggestionIndex].classList.add("active");
    }
  };

  // --- Other Triggers ---
  searchButton.addEventListener("click", () => {
    suggestionsBox.style.display = "none";
    highlightResults(searchInput.value);
  });

  document.addEventListener("click", (event) => {
    if (!event.target.closest(".search-container")) {
      suggestionsBox.style.display = "none";
    }
  });
});
