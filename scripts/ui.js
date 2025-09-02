import { getCategory, getCategoryIcon } from "./categories.js";
import { speakText, setVoiceStatus } from "./utils.js";
import {
  generateSmartSuggestions,
  getSeasonalItemsForMonth,
} from "./suggestions.js";

export function setupUI(appState) {
  console.log("setupUI: Setting up UI");
  updateUI(appState);

  // Setup event listeners for remove buttons
  document.querySelectorAll(".remove-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      console.log("Remove button clicked for:", btn.getAttribute("data-item"));
      if (
        appState.shoppingListFunctions &&
        appState.shoppingListFunctions.removeItem
      ) {
        appState.shoppingListFunctions.removeItem(
          btn.getAttribute("data-item"),
          appState
        );
      } else {
        console.log("Remove item function not available");
      }
    });
  });

  console.log("setupUI: UI setup completed");
}

export function updateUI(appState) {
  console.log("updateUI: Updating UI for language:", appState.currentLang);

  const trans = appState.translations[appState.currentLang];
  console.log("updateUI: Translations loaded:", trans);

  // Update all text elements with translations
  const appTitle = document.getElementById("appTitle");
  const listTitle = document.getElementById("listTitle");
  const suggestionsTitle = document.getElementById("suggestionsTitle");
  const historyTitle = document.getElementById("historyTitle");
  const seasonalTitle = document.getElementById("seasonalTitleText");

  if (appTitle) appTitle.textContent = trans.title;
  if (listTitle && listTitle.firstChild) {
    listTitle.firstChild.textContent = trans.listTitle + " ";
  }
  if (suggestionsTitle) suggestionsTitle.textContent = trans.suggestionsTitle;
  if (historyTitle) historyTitle.textContent = trans.historyTitle;
  if (seasonalTitle)
    seasonalTitle.textContent = trans.seasonalItemsTitle || "Seasonal Items";

  const voiceStatus = document.getElementById("voiceStatus");
  if (voiceStatus) {
    voiceStatus.textContent = trans.pressToSpeak;
  } else {
    console.log("updateUI: voiceStatus element not found");
  }

  // Update the language selector to show the current language
  const languageSelect = document.getElementById("languageSelect");
  if (languageSelect) {
    languageSelect.value = appState.currentLang;
    console.log("updateUI: Language select updated to:", appState.currentLang);
  } else {
    console.log("updateUI: languageSelect element not found");
  }

  // Re-render all components
  renderShoppingList(appState);
  renderSuggestions(appState);
  renderSeasonalItems(appState);
  renderHistory(appState);

  console.log("updateUI: UI update completed");
}

export function renderShoppingList(appState) {
  const shoppingItems = document.getElementById("shoppingItems");
  const itemsCount = document.getElementById("itemsCount");
  const trans = appState.translations[appState.currentLang];

  if (!shoppingItems || !itemsCount) {
    console.log(
      "renderShoppingList: Shopping items or items count element not found"
    );
    return;
  }

  itemsCount.textContent = `(${appState.items.length} ${
    appState.items.length === 1 ? trans.itemSingular : trans.itemPlural
  })`;

  shoppingItems.innerHTML = "";

  if (appState.items.length === 0) {
    shoppingItems.innerHTML = `
      <li class="list-item text-gray-500 p-3 text-center">
        <i class="fas fa-shopping-cart text-2xl mb-2 opacity-50"></i>
        <div>${trans.emptyList}</div>
      </li>`;
    return;
  }

  // Group items by category
  const itemsByCategory = {};
  appState.items.forEach((item) => {
    const category = getCategory(item.name, appState.currentLang.split("-")[0]);
    if (!itemsByCategory[category]) {
      itemsByCategory[category] = [];
    }
    itemsByCategory[category].push(item);
  });

  console.log("renderShoppingList: Items by category:", itemsByCategory);

  // Render each category with its items
  Object.entries(itemsByCategory).forEach(([category, items]) => {
    const categoryHeader = document.createElement("div");
    categoryHeader.className = "category-header flex items-center mt-4 mb-2";
    categoryHeader.innerHTML = `
      <span class="text-lg font-semibold text-gray-700 mr-2">${getCategoryIcon(
        category
      )} ${category}</span>
      <div class="flex-grow h-px bg-gray-300"></div>
    `;
    shoppingItems.appendChild(categoryHeader);

    items.forEach((item, index) => {
      const li = document.createElement("li");
      li.className =
        "list-item flex justify-between items-center p-3 bg-white rounded-lg shadow-sm";
      li.style.animationDelay = `${index * 0.1}s`;
      li.innerHTML = `
      <div class="item-info flex items-center">
        <span class="quantity-badge bg-blue-100 text-blue-800 text-xs font-semibold mr-2 px-2 py-1 rounded">${
          item.quantity
        }</span>
        <div class="item-name font-medium text-gray-800">${item.name}</div>
      </div>
      <div class="item-actions flex space-x-2">
        <button class="remove-btn text-red-500 hover:text-red-700 focus:outline-none" data-item="${
          item.name
        }" aria-label="${appState.translations[appState.currentLang].remove} ${
        item.name
      }">
          <i class="fas fa-trash"></i>
        </button>
      </div>`;
      shoppingItems.appendChild(li);
    });
  });

  // Reattach event listeners
  document.querySelectorAll(".remove-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (appState.shoppingListFunctions?.removeItem) {
        appState.shoppingListFunctions.removeItem(
          btn.getAttribute("data-item"),
          appState
        );
      }
    });
  });

  // Add decrease quantity buttons
  document.querySelectorAll(".decrease-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (appState.shoppingListFunctions?.modifyQuantity) {
        const itemName = btn.getAttribute("data-item");
        const itemIndex = findIndexByName(appState.items, itemName);
        if (itemIndex !== -1 && appState.items[itemIndex].quantity > 1) {
          appState.shoppingListFunctions.modifyQuantity(
            itemName,
            appState.items[itemIndex].quantity - 1,
            appState
          );
        }
      }
    });
  });

  console.log("renderShoppingList: Shopping list rendering completed");
}
export function renderSeasonalItems(appState) {
  console.log("renderSeasonalItems: Rendering seasonal items");

  const seasonalContainer = document.getElementById("seasonalItems");
  if (!seasonalContainer) {
    console.log("renderSeasonalItems: Seasonal items container not found");
    return;
  }

  seasonalContainer.innerHTML = "";

  // Get current month (0-11)
  const currentMonth = new Date().getMonth();

  // Get language code (e.g., "en" from "en-US")
  const langCode = appState.currentLang.split("-")[0];

  // Get seasonal items for current month and language
  const seasonalItems = getSeasonalItemsForMonth(currentMonth, langCode);

  // Get translations
  const trans = appState.translations[appState.currentLang];

  // Filter out items already in the shopping list
  const availableSeasonalItems = seasonalItems.filter(
    (item) =>
      !appState.items.some((i) => i.name.toLowerCase() === item.toLowerCase())
  );

  console.log(
    "renderSeasonalItems: Available seasonal items:",
    availableSeasonalItems
  );

  if (availableSeasonalItems.length === 0) {
    seasonalContainer.innerHTML = `
      <div class="col-span-2 text-center text-gray-500 py-4">
        <i class="fas fa-seedling text-2xl mb-2 opacity-50"></i>
        <div>${
          trans.noSeasonalItems || "No seasonal items available this month"
        }</div>
      </div>
    `;
    return;
  }

  // Display up to 4 seasonal items
  availableSeasonalItems.slice(0, 4).forEach((item, index) => {
    const category = getCategory(item, langCode);
    const icon = getCategoryIcon(category);

    const div = document.createElement("div");
    div.className =
      "seasonal-card p-3 cursor-pointer text-center text-gray-800 font-medium bg-green-50 border border-green-200 rounded-lg";
    div.style.animationDelay = `${index * 0.1}s`;
    div.innerHTML = `
      <div class="text-2xl mb-1">${icon}</div>
      <div class="text-sm font-semibold text-green-800">${item.replace(
        /\b\w/g,
        (l) => l.toUpperCase()
      )}</div>
      <div class="text-xs text-green-600 mt-1">${
        trans.seasonal || "Seasonal"
      }</div>
    `;
    div.addEventListener("click", () => {
      if (
        !appState.items.some((i) => i.name.toLowerCase() === item.toLowerCase())
      ) {
        if (appState.shoppingListFunctions?.addItem) {
          appState.shoppingListFunctions.addItem(item, 1, appState);
        }
      } else {
        speakText(
          trans.alreadyInList.replace("{item}", item),
          appState.currentLang
        );
      }
    });
    seasonalContainer.appendChild(div);
  });

  console.log("renderSeasonalItems: Seasonal items rendering completed");
}
export function renderSuggestions(appState) {
  console.log("renderSuggestions: Rendering suggestions");

  const suggestions = document.getElementById("suggestions");
  if (!suggestions) {
    console.log("renderSuggestions: Suggestions element not found");
    return;
  }

  suggestions.innerHTML = "";

  // Use the smart suggestions generator
  const suggestionItems = generateSmartSuggestions(appState);

  console.log("renderSuggestions: Suggestion items:", suggestionItems);

  suggestionItems.forEach((item, index) => {
    const category = getCategory(item, appState.currentLang.split("-")[0]);
    const icon = getCategoryIcon(category);

    const div = document.createElement("div");
    div.className =
      "suggestion-card p-3 cursor-pointer text-center text-gray-800 font-medium bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow";
    div.setAttribute("data-item", item);
    div.style.animationDelay = `${index * 0.1}s`;
    div.innerHTML = `
      <div class="text-2xl mb-1">${icon}</div>
      <div>${item.replace(/\b\w/g, (l) => l.toUpperCase())}</div>
    `;
    div.addEventListener("click", () => {
      console.log("Suggestion clicked:", item);
      if (
        !appState.items.some((i) => i.name.toLowerCase() === item.toLowerCase())
      ) {
        if (
          appState.shoppingListFunctions &&
          appState.shoppingListFunctions.addItem
        ) {
          appState.shoppingListFunctions.addItem(item, 1, appState);
        } else {
          console.log("Add item function not available");
        }
      } else {
        speakText(
          appState.translations[appState.currentLang].alreadyInList.replace(
            "{item}",
            item
          ),
          appState.currentLang
        );
      }
    });
    suggestions.appendChild(div);
  });

  console.log("renderSuggestions: Suggestions rendering completed");
}

export function renderHistory(appState) {
  console.log("renderHistory: Rendering history");

  const history = document.getElementById("history");
  if (!history) {
    console.log("renderHistory: History element not found");
    return;
  }

  const trans = appState.translations[appState.currentLang];
  history.innerHTML = "";

  if (appState.shoppingHistory.length === 0) {
    history.innerHTML = `<div class="text-gray-500 p-3 text-center">${trans.listEmpty}</div>`;
    console.log("renderHistory: Empty history rendered");
    return;
  }

  // Group history items by category
  const historyByCategory = {};
  appState.shoppingHistory
    .slice(-5)
    .reverse()
    .forEach((item) => {
      const category = getCategory(item, appState.currentLang.split("-")[0]);
      if (!historyByCategory[category]) {
        historyByCategory[category] = [];
      }
      historyByCategory[category].push(item);
    });

  console.log("renderHistory: History by category:", historyByCategory);

  // Render history items with category icons
  Object.entries(historyByCategory).forEach(([category, items]) => {
    const icon = getCategoryIcon(category);

    items.forEach((item, index) => {
      const div = document.createElement("div");
      div.className =
        "history-item flex items-center text-sm text-gray-700 bg-white p-2 rounded mb-1 shadow-sm";
      div.style.animationDelay = `${index * 0.1}s`;
      div.innerHTML = `
        <span class="mr-2">${icon}</span>
        <span>${item.replace(/\b\w/g, (l) => l.toUpperCase())}</span>
      `;
      div.addEventListener("click", () => {
        if (
          !appState.items.some(
            (i) => i.name.toLowerCase() === item.toLowerCase()
          )
        ) {
          if (appState.shoppingListFunctions?.addItem) {
            appState.shoppingListFunctions.addItem(item, 1, appState);
          }
        }
      });
      history.appendChild(div);
    });
  });

  console.log("renderHistory: History rendering completed");
}

// Helper function to find item index by name
function findIndexByName(items, name) {
  return items.findIndex((it) => {
    const itemName = it.name.toLowerCase();
    const searchName = name.toLowerCase();
    return (
      itemName === searchName ||
      itemName === searchName + "s" ||
      itemName + "s" === searchName
    );
  });
}
