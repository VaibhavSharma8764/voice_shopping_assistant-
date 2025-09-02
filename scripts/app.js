import { initializeApp, changeLanguage } from "./utils.js";
import { setupSpeechRecognition } from "./speech-recognition.js";
import {
  setupShoppingList,
  addItem,
  removeItem,
  modifyItem,
  processVoiceCommand,
  modifyQuantity,
} from "./shopping-list.js";
import {
  setupUI,
  updateUI,
  renderShoppingList,
  renderSuggestions,
  renderHistory,
} from "./ui.js";

document.addEventListener("DOMContentLoaded", function () {
  console.log("DOMContentLoaded: Starting app initialization");

  const appState = initializeApp();
  console.log("DOMContentLoaded: App state initialized:", appState);

  // Create function objects to pass between modules
  const shoppingListFunctions = {
    addItem,
    removeItem,
    modifyItem,
    modifyQuantity,
    processVoiceCommand,
  };
  const renderFunctions = {
    renderShoppingList,
    renderSuggestions,
    renderHistory,
    updateUI,
  };

  // Store functions in appState for cross-module access
  appState.shoppingListFunctions = shoppingListFunctions;
  appState.renderFunctions = renderFunctions;

  console.log("DOMContentLoaded: Functions added to appState");

  // Setup modules with required functions
  setupUI(appState);
  console.log("DOMContentLoaded: UI setup completed");

  setupSpeechRecognition(appState);
  console.log("DOMContentLoaded: Speech recognition setup completed");

  setupShoppingList(appState);
  console.log("DOMContentLoaded: Shopping list setup completed");

  // Set up the existing language selector
  const languageSelect = document.getElementById("languageSelect");
  console.log("DOMContentLoaded: Language select element:", languageSelect);

  if (languageSelect) {
    // Set the current language
    languageSelect.value = appState.currentLang;

    // Add change event listener
    languageSelect.addEventListener("change", (e) => {
      console.log("Language select changed to:", e.target.value);
      const newLang = e.target.value;
      changeLanguage(newLang, appState);
    });

    console.log("DOMContentLoaded: Language selector setup completed");
  } else {
    console.log("DOMContentLoaded: Language select element not found");
  }

  console.log("DOMContentLoaded: App initialization completed");
});
// Update the showSearchResults function in app.js
window.showSearchResults = function (
  itemName,
  results,
  appState,
  maxPrice = null,
  brand = null
) {
  const popup = document.getElementById("searchPopup");
  const popupTitle = document.getElementById("searchPopupTitle");
  const resultsList = document.getElementById("searchResultsList");
  const closeButton = document.querySelector(".search-popup-close");
  const trans = appState.translations[appState.currentLang];

  if (!popup || !popupTitle || !resultsList) {
    console.error("Popup elements not found");
    return;
  }

  // Update popup title with filters
  let titleText = `Results for "${itemName}"`;
  if (maxPrice) titleText += ` under $${maxPrice}`;
  if (brand) titleText += ` from ${brand}`;
  popupTitle.textContent = titleText;

  // Clear previous results
  resultsList.innerHTML = "";

  if (results.length === 0) {
    const substitute =
      appState.substitutes[normalize(itemName)] || trans.noSubstitute;

    let noResultsMessage = `No results found for "${itemName}"`;
    if (maxPrice) noResultsMessage += ` under $${maxPrice}`;
    if (brand) noResultsMessage += ` from ${brand}`;

    resultsList.innerHTML = `
      <div class="no-results-message">
        <i class="fas fa-search"></i>
        <h3>${noResultsMessage}</h3>
        <div class="substitute-suggestion">
          <h4>Try this instead:</h4>
          <div class="substitute-item">${substitute}</div>
        </div>
        <div class="search-filters">
          <h4>Try adjusting your filters:</h4>
          <button class="filter-btn" data-action="removePrice">Remove price filter</button>
          <button class="filter-btn" data-action="removeBrand">Remove brand filter</button>
        </div>
      </div>
    `;

    // Add event listeners to filter buttons
    document.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const action = e.target.getAttribute("data-action");
        if (action === "removePrice") {
          searchItem(itemName, null, brand, appState);
        } else if (action === "removeBrand") {
          searchItem(itemName, maxPrice, null, appState);
        }
      });
    });
  } else {
    // Add filter summary
    if (maxPrice || brand) {
      const filterSummary = document.createElement("div");
      filterSummary.className = "filter-summary";
      filterSummary.innerHTML = `
        <div class="active-filters">
          ${
            maxPrice ? `<span class="filter-tag">Under $${maxPrice}</span>` : ""
          }
          ${brand ? `<span class="filter-tag">Brand: ${brand}</span>` : ""}
        </div>
      `;
      resultsList.appendChild(filterSummary);

      // Add clear filters functionality
      const clearFiltersBtn = filterSummary.querySelector(".clear-filters");
      if (clearFiltersBtn) {
        clearFiltersBtn.addEventListener("click", () => {
          searchItem(itemName, null, null, appState);
        });
      }
    }

    // Add sort options
    const sortOptions = document.createElement("div");
    sortOptions.className = "sort-options";
    sortOptions.innerHTML = `
      <span>Sort by:</span>
      <select id="searchSort">
        <option value="price-asc">Price: Low to High</option>
        <option value="price-desc">Price: High to Low</option>
        <option value="name">Name</option>
        <option value="brand">Brand</option>
      </select>
    `;
    resultsList.appendChild(sortOptions);

    // Create results container
    const resultsContainer = document.createElement("div");
    resultsContainer.id = "searchResultsContainer";
    resultsList.appendChild(resultsContainer);

    // Sort and display results
    const sortResults = (sortBy) => {
      let sortedResults = [...results];
      switch (sortBy) {
        case "price-asc":
          sortedResults.sort((a, b) => a.price - b.price);
          break;
        case "price-desc":
          sortedResults.sort((a, b) => b.price - a.price);
          break;
        case "name":
          sortedResults.sort((a, b) => a.name.localeCompare(b.name));
          break;
        case "brand":
          sortedResults.sort((a, b) =>
            (a.brand || "").localeCompare(b.brand || "")
          );
          break;
      }

      // Display sorted results
      resultsContainer.innerHTML = "";
      sortedResults.forEach((result) => {
        const resultItem = document.createElement("div");
        resultItem.className = "search-result-item";
        resultItem.innerHTML = `
          <div class="result-item-header">
            <div class="result-item-name">${result.name}</div>
            <div class="result-item-price">$${result.price.toFixed(2)}</div>
          </div>
          <div class="result-item-details">
            <div class="result-item-brand">
              <i class="fas fa-tag"></i>
              ${result.brand || "Unknown Brand"}
            </div>
            <div class="result-item-store">
              <i class="fas fa-store"></i>
              ${result.store}
            </div>
          </div>
          <div class="result-item-actions">
            <button class="add-to-list-btn" data-item="${
              result.name
            }" data-price="${result.price}" data-brand="${result.brand}">
              <i class="fas fa-cart-plus"></i> Add to List
            </button>
          </div>
        `;
        resultsContainer.appendChild(resultItem);
      });

      // Add event listeners to add-to-list buttons
      document.querySelectorAll(".add-to-list-btn").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          const itemName = btn.getAttribute("data-item");
          if (appState.shoppingListFunctions?.addItem) {
            appState.shoppingListFunctions.addItem(itemName, 1, appState);
            // Close the popup after adding
            setTimeout(() => {
              popup.classList.remove("active");
            }, 1000);
          }
        });
      });
    };

    // Initial sort
    sortResults("price-asc");

    // Add sort functionality
    const sortSelect = document.getElementById("searchSort");
    if (sortSelect) {
      sortSelect.addEventListener("change", (e) => {
        sortResults(e.target.value);
      });
    }
  }

  // Show popup
  popup.classList.add("active");

  // Hide popup function
  function hideSearchResults() {
    popup.classList.remove("active");
  }

  // Add event listeners (once)
  if (closeButton) {
    closeButton.onclick = hideSearchResults;
  }

  // Close popup when clicking outside content
  popup.addEventListener("click", (e) => {
    if (e.target === popup) {
      hideSearchResults();
    }
  });

  // Close with Escape key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && popup.classList.contains("active")) {
      hideSearchResults();
    }
  });
};
