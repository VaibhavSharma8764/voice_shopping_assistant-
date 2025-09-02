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
  const appState = initializeApp();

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

  appState.shoppingListFunctions = shoppingListFunctions;
  appState.renderFunctions = renderFunctions;

  setupUI(appState);
  setupSpeechRecognition(appState);
  setupShoppingList(appState);

  const languageSelect = document.getElementById("languageSelect");
  if (languageSelect) {
    languageSelect.value = appState.currentLang;
    languageSelect.addEventListener("change", (e) => {
      const newLang = e.target.value;
      changeLanguage(newLang, appState);
    });
  }
});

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

  if (!popup || !popupTitle || !resultsList) return;

  let titleText = `Results for "${itemName}"`;
  if (maxPrice) titleText += ` under $${maxPrice}`;
  if (brand) titleText += ` from ${brand}`;
  popupTitle.textContent = titleText;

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
    `;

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
    }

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

    const resultsContainer = document.createElement("div");
    resultsContainer.id = "searchResultsContainer";
    resultsList.appendChild(resultsContainer);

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
            <button class="add-to-list-btn" data-item="${result.name}">
              <i class="fas fa-cart-plus"></i> Add to List
            </button>
          </div>
        `;
        resultsContainer.appendChild(resultItem);
      });

      document.querySelectorAll(".add-to-list-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const itemName = btn.getAttribute("data-item");
          if (appState.shoppingListFunctions?.addItem) {
            appState.shoppingListFunctions.addItem(itemName, 1, appState);
            setTimeout(() => {
              popup.classList.remove("active");
            }, 1000);
          }
        });
      });
    };

    sortResults("price-asc");

    const sortSelect = document.getElementById("searchSort");
    if (sortSelect) {
      sortSelect.addEventListener("change", (e) => {
        sortResults(e.target.value);
      });
    }
  }

  popup.classList.add("active");

  function hideSearchResults() {
    popup.classList.remove("active");
  }

  if (closeButton) {
    closeButton.onclick = hideSearchResults;
  }

  popup.addEventListener("click", (e) => {
    if (e.target === popup) {
      hideSearchResults();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && popup.classList.contains("active")) {
      hideSearchResults();
    }
  });
};

function normalize(s = "") {
  return s.toString().trim().toLowerCase();
}
