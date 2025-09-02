import { speakText, setVoiceStatus, convertWordsToNumbers } from "./utils.js";
import { getMockSearchResults } from "./mock-data.js";

/* ---------- name normalization helpers ---------- */
function normalize(s = "") {
  return s.toString().trim().toLowerCase();
}

function normalizeName(name = "") {
  return name
    .toLowerCase()
    .replace(/[^\w\s]/g, "")
    .trim();
}

function singularize(word = "") {
  const w = normalize(word);
  if (w.endsWith("ies")) return w.slice(0, -3) + "y"; // berries -> berry
  if (w.endsWith("ses")) return w.slice(0, -2); // classes -> class
  if (w.endsWith("es")) return w.slice(0, -2); // tomatoes -> tomato
  if (w.endsWith("s")) return w.slice(0, -1); // apples -> apple
  return w;
}

function sameItem(a, b) {
  const A = normalize(a),
    B = normalize(b);
  return A === B || singularize(A) === singularize(B);
}

function titleCase(s = "") {
  return s.trim().replace(/\b\w/g, (l) => l.toUpperCase());
}

function findIndexByName(items, name) {
  return items.findIndex((it) => sameItem(it.name, name));
}

/* ---------- initial render ---------- */
export function setupShoppingList(appState) {
  if (appState.renderFunctions) {
    appState.renderFunctions.renderShoppingList(appState);
    appState.renderFunctions.renderSuggestions(appState);
    appState.renderFunctions.renderHistory(appState);
  }
}

/* ---------- Enhanced voice command parser with NLP ---------- */
export function processVoiceCommand(transcript, appState) {
  try {
    console.log("Processing voice command:", transcript);
    const convertedTranscript = convertWordsToNumbers(transcript);
    console.log("Converted transcript:", convertedTranscript);

    const trans = appState.translations[appState.currentLang];

    // Enhanced NLP patterns for better understanding
    const patterns = {
      add: [
        /(?:add|buy|get|need|want|i'd like|i would like)\s+(?:(\d+)\s+)?(.+)/i,
        /(?:(\d+)\s+)?(.+?)(?:\s+please|\s+add to (?:my )?list)/i,
      ],
      remove: [
        /(?:remove|delete|take off|eliminate)\s+(.+?)(?:\s+from\s+(?:my\s+)?list)?$/i,
        /(?:don'?t\s+need|don'?t\s+want|no\s+longer\s+need)\s+(.+)$/i,
      ],
      modify: [
        /(?:change|replace|modify|switch)\s+(.+?)\s+(?:to|with|for)\s+(.+)/i,
        /(?:update|adjust)\s+(.+?)\s+(?:to|as)\s+(\d+)/i,
      ],
      search: [
        /(?:search|find|look for)\s+(.+?)(?:\s+(?:under|below)\s+(?:\$?(\d+)(?:\s*dollars?)?))?(?:\s+from\s+([a-zA-Z\s]+))?$/i,
        /(?:where can i find|show me|find me)\s+(.+?)(?:\s+(?:below|under)\s+(?:\$?(\d+)(?:\s*dollars?)?))?(?:\s+by\s+([a-zA-Z\s]+))?$/i,
        /(?:search|find)\s+(.+?)(?:\s+from\s+([a-zA-Z\s]+))?(?:\s+(?:under|below)\s+(?:\$?(\d+)(?:\s*dollars?)?))?$/i,
      ],
      clear: [/(?:clear|empty|erase)\s+(?:my )?list/i, /start over|remove all/],
    };

    // Try to match patterns for each command type
    for (const [type, typePatterns] of Object.entries(patterns)) {
      for (const pattern of typePatterns) {
        const match = convertedTranscript.match(pattern);
        if (match) {
          console.log(`Matched ${type} pattern:`, match);

          switch (type) {
            case "add":
              let itemsToProcess = [];

              if (match[1] && match[2]) {
                // Pattern with quantity: "add 5 mangoes"
                const quantity = parseInt(match[1]) || 1;
                const itemContent = match[2].trim();

                // Now parse the items - the conversion is already done
                const separators = appState.separators[appState.currentLang];
                const sepRegex = new RegExp(
                  `\\s*(?:${separators.join("|")})\\s*`
                );
                const items = itemContent
                  .split(sepRegex)
                  .map((item) => item.trim())
                  .filter(Boolean);

                // Process each item to extract quantity if specified
                items.forEach((item) => {
                  // Check if item starts with a number (e.g., "2 apples")
                  const quantityMatch = item.match(/^(\d+)\s+(.+)/);
                  if (quantityMatch) {
                    itemsToProcess.push({
                      quantity: parseInt(quantityMatch[1]),
                      name: quantityMatch[2].trim(),
                    });
                  } else {
                    // Use the initial quantity for this item
                    itemsToProcess.push({
                      quantity: quantity,
                      name: item,
                    });
                  }
                });
              } else if (match[2]) {
                // Pattern without initial quantity: "add mangoes"
                const content = match[2].trim();

                // Parse items that might have individual quantities
                const multiItemRegex =
                  /(\d+)\s+([a-zA-Z][a-zA-Z\s]+?)(?=\s+\d+\s+[a-zA-Z]|\s*$|\,|\sand\s)/gi;
                let multiMatch;

                while ((multiMatch = multiItemRegex.exec(content)) !== null) {
                  itemsToProcess.push({
                    quantity: parseInt(multiMatch[1]),
                    name: multiMatch[2].trim(),
                  });
                }

                // Handle any remaining items without explicit quantities
                const remainingContent = content
                  .replace(multiItemRegex, "")
                  .trim();
                if (remainingContent) {
                  const separators = appState.separators[appState.currentLang];
                  const sepRegex = new RegExp(
                    `\\s*(?:${separators.join("|")})\\s*`
                  );
                  const remainingItems = remainingContent
                    .split(sepRegex)
                    .map((item) => item.trim())
                    .filter(Boolean);

                  remainingItems.forEach((item) => {
                    itemsToProcess.push({
                      quantity: 1, // Default quantity
                      name: item,
                    });
                  });
                }
              }

              // Process all items
              if (itemsToProcess.length > 0) {
                itemsToProcess.forEach((item) => {
                  addItem(item.name, item.quantity, appState);
                });
                return;
              }
              break;

            case "remove":
              if (match[1]) {
                // Clean up the item name - remove any trailing "from my list" text
                let itemToRemove = match[1].trim();

                // Remove phrases like "from my list", "from list", etc.
                const removeFromListPattern = /\s+from\s+(?:my\s+)?list$/i;
                if (removeFromListPattern.test(itemToRemove)) {
                  itemToRemove = itemToRemove.replace(
                    removeFromListPattern,
                    ""
                  );
                }

                // Remove phrases like "please", "thanks", etc.
                const politePattern =
                  /\s+(?:please|thanks|thank you|pls|plz)$/i;
                if (politePattern.test(itemToRemove)) {
                  itemToRemove = itemToRemove.replace(politePattern, "");
                }

                if (itemToRemove) {
                  removeItem(itemToRemove.trim(), appState);
                  return;
                }
              }
              break;

            case "modify":
              if (match[1] && match[2]) {
                // Check if it's a quantity modification
                if (!isNaN(match[2])) {
                  modifyQuantity(match[1].trim(), parseInt(match[2]), appState);
                } else {
                  modifyItem(match[1].trim(), match[2].trim(), 1, appState);
                }
                return;
              }
              break;

            case "search":
              if (match[1]) {
                const maxPrice = match[2] ? parseInt(match[2]) : null;
                const brand = match[3] ? match[3].trim() : null;

                // Clean up the search query
                let searchQuery = match[1].trim();

                // Remove any trailing price-related text that might have been partially captured
                const pricePattern = /\s+under\s+\$\d+$|\s+below\s+\$\d+$/i;
                if (pricePattern.test(searchQuery)) {
                  searchQuery = searchQuery.replace(pricePattern, "");
                }

                // Remove brand-related text
                const brandPattern =
                  /\s+from\s+[a-zA-Z\s]+$|\s+by\s+[a-zA-Z\s]+$/i;
                if (brandPattern.test(searchQuery)) {
                  searchQuery = searchQuery.replace(brandPattern, "");
                }

                // Remove polite words
                const politePattern =
                  /\s+(?:please|thanks|thank you|pls|plz)$/i;
                if (politePattern.test(searchQuery)) {
                  searchQuery = searchQuery.replace(politePattern, "");
                }

                if (searchQuery) {
                  searchItem(searchQuery, maxPrice, brand, appState);
                  return;
                }
              }
              break;

            case "clear":
              clearList(appState);
              return;
          }
        }
      }
    }

    // ... rest of the fallback processing remains the same

    // Fallback to original keyword-based processing
    const keywords = appState.commandKeywords[appState.currentLang];
    let commandType = null;
    let matchKeyword = "";

    // Check for modify command (change X to Y)
    const modifyMatch = convertedTranscript.match(
      /(change|replace|modify)\s+(.+?)\s+(?:to|with)\s+(.+)/i
    );
    if (modifyMatch) {
      const oldItem = modifyMatch[2].trim();
      const newItem = modifyMatch[3].trim();
      modifyItem(oldItem, newItem, 1, appState);
      return;
    }

    // detect other commands
    for (const type in keywords) {
      for (const kw of keywords[type]) {
        if (convertedTranscript.includes(kw)) {
          commandType = type;
          matchKeyword = kw;
          break;
        }
      }
      if (commandType) break;
    }

    if (commandType === "add") {
      const itemPart = convertedTranscript.split(matchKeyword)[1]?.trim() || "";

      // Parse multiple items with improved logic
      const items = [];
      const multiItemRegex =
        /(\d+)\s+([a-zA-Z][a-zA-Z\s]*?)(?=\s+\d+\s+[a-zA-Z]|\s*$|\,|\sand\s)/gi;
      let match;
      let remainingText = itemPart;

      while ((match = multiItemRegex.exec(itemPart)) !== null) {
        items.push({
          quantity: parseInt(match[1]),
          name: match[2].trim(),
        });
        remainingText = remainingText.replace(match[0], "").trim();
      }

      // Process any remaining items
      if (remainingText) {
        const separators = appState.separators[appState.currentLang];
        const sepRegex = new RegExp(`\\s*(?:${separators.join("|")})\\s*`);
        const remainingItems = remainingText
          .split(sepRegex)
          .map((item) => item.trim())
          .filter(Boolean);

        remainingItems.forEach((item) => {
          const quantityMatch = item.match(/^(\d+)\s+(.+)/);
          if (quantityMatch) {
            items.push({
              quantity: parseInt(quantityMatch[1]),
              name: quantityMatch[2].trim(),
            });
          } else {
            items.push({
              quantity: 1,
              name: item,
            });
          }
        });
      }

      // Add all items
      if (items.length > 0) {
        items.forEach((item) => {
          addItem(item.name, item.quantity, appState);
        });
        return;
      }
      setVoiceStatus(trans.specifyAdd);
      speakText(trans.specifyAdd, appState.currentLang);
    } else if (commandType === "remove") {
      const itemPart = convertedTranscript.split(matchKeyword)[1]?.trim() || "";
      if (itemPart) {
        removeItem(itemPart, appState);
      } else {
        setVoiceStatus(trans.specifyRemove);
        speakText(trans.specifyRemove, appState.currentLang);
      }
    } else if (commandType === "clear") {
      clearList(appState);
    } else if (commandType === "list") {
      if (appState.items.length > 0) {
        const itemList = appState.items
          .map((i) => `${i.quantity} ${i.name}`)
          .join(", ");
        speakText(
          trans.listContains.replace("{list}", itemList),
          appState.currentLang
        );
      } else {
        speakText(trans.listEmpty, appState.currentLang);
      }
    } else if (commandType === "search") {
      const priceKw = appState.priceKeywords[appState.currentLang];
      const searchRegex = new RegExp(
        `(?:${keywords.search.join(
          "|"
        )})\\s+(.+?)(?:\\s+${priceKw}\\s+\\$(\\d+))?$`
      );
      const searchMatch = convertedTranscript.match(searchRegex);
      if (searchMatch && searchMatch[1]) {
        const item = searchMatch[1].trim();
        const maxPrice = searchMatch[2] ? parseInt(searchMatch[2]) : null;
        searchItem(item, maxPrice, appState);
      } else {
        setVoiceStatus(trans.specifySearch);
        speakText(trans.specifySearch, appState.currentLang);
      }
    } else {
      const msg = trans.commandNot.replace("{transcript}", transcript);
      setVoiceStatus(msg);
      speakText(msg, appState.currentLang);
    }
  } catch (error) {
    const trans = appState.translations[appState.currentLang];
    setVoiceStatus(trans.errorProcess);
    console.error("Command processing error:", error);
  }
}

/* ---------- Enhanced list operations ---------- */
export function addItem(itemName, quantity = 1, appState) {
  const displayName = titleCase(itemName);
  const existingIdx = findIndexByName(appState.items, displayName);
  const trans = appState.translations[appState.currentLang];

  if (existingIdx !== -1) {
    // If item exists, increase quantity
    appState.items[existingIdx].quantity += quantity;
    speakText(
      trans.quantityIncreased
        .replace("{quantity}", quantity)
        .replace("{item}", displayName)
        .replace("{total}", appState.items[existingIdx].quantity),
      appState.currentLang
    );
  } else {
    appState.items.push({ name: displayName, quantity });
    speakText(
      trans.added
        .replace("{quantity}", quantity)
        .replace("{item}", displayName),
      appState.currentLang
    );
  }

  // Update shopping history
  appState.shoppingHistory.push(normalize(itemName));
  localStorage.setItem(
    "shoppingHistory",
    JSON.stringify(appState.shoppingHistory)
  );

  if (appState.renderFunctions) {
    appState.renderFunctions.renderShoppingList(appState);
    appState.renderFunctions.renderSuggestions(appState);
    appState.renderFunctions.renderHistory(appState);
  }
}

export function removeItem(itemName, appState) {
  const idx = findIndexByName(appState.items, itemName);
  const trans = appState.translations[appState.currentLang];

  if (idx !== -1) {
    const removed = appState.items.splice(idx, 1)[0];

    if (appState.renderFunctions) {
      appState.renderFunctions.renderShoppingList(appState);
      appState.renderFunctions.renderSuggestions(appState);
      appState.renderFunctions.renderHistory(appState);
    }

    speakText(
      trans.removed.replace("{item}", removed.name),
      appState.currentLang
    );
  } else {
    const msg = trans.notFound.replace("{item}", titleCase(itemName));
    setVoiceStatus(msg);
    speakText(msg, appState.currentLang);
  }
}

export function modifyItem(oldItemName, newItemName, quantity = 1, appState) {
  console.log(
    "[modifyItem] Old:",
    oldItemName,
    "New:",
    newItemName,
    "Qty:",
    quantity
  );

  const oldLower = normalizeName(oldItemName);
  const formattedNewName = newItemName
    .trim()
    .replace(/\b\w/g, (l) => l.toUpperCase());

  const index = appState.items.findIndex(
    (item) => normalizeName(item.name) === oldLower
  );

  const trans = appState.translations[appState.currentLang];

  if (index !== -1) {
    appState.items[index] = { name: formattedNewName, quantity };

    // Update history
    const historyIndex = appState.shoppingHistory.indexOf(oldLower);
    if (historyIndex !== -1) {
      appState.shoppingHistory[historyIndex] = formattedNewName.toLowerCase();
    } else {
      appState.shoppingHistory.push(formattedNewName.toLowerCase());
    }

    localStorage.setItem(
      "shoppingHistory",
      JSON.stringify(appState.shoppingHistory)
    );

    if (appState.renderFunctions) {
      appState.renderFunctions.renderShoppingList(appState);
      appState.renderFunctions.renderSuggestions(appState);
      appState.renderFunctions.renderHistory(appState);
    }

    speakText(
      trans.modified
        .replace("{oldItem}", oldItemName)
        .replace("{newItem}", formattedNewName),
      appState.currentLang
    );
  } else {
    setVoiceStatus(trans.notFound.replace("{item}", oldItemName));
    speakText(
      trans.notFound.replace("{item}", oldItemName),
      appState.currentLang
    );
  }
}

export function modifyQuantity(itemName, newQuantity, appState) {
  const index = findIndexByName(appState.items, itemName);
  const trans = appState.translations[appState.currentLang];

  if (index !== -1) {
    appState.items[index].quantity = newQuantity;

    if (appState.renderFunctions) {
      appState.renderFunctions.renderShoppingList(appState);
    }

    speakText(
      trans.quantityUpdated
        .replace("{item}", appState.items[index].name)
        .replace("{quantity}", newQuantity),
      appState.currentLang
    );
  } else {
    setVoiceStatus(trans.notFound.replace("{item}", itemName));
    speakText(trans.notFound.replace("{item}", itemName), appState.currentLang);
  }
}

export function clearList(appState) {
  appState.items = [];
  if (appState.renderFunctions) {
    appState.renderFunctions.renderShoppingList(appState);
    appState.renderFunctions.renderSuggestions(appState);
    appState.renderFunctions.renderHistory(appState);
  }
  const trans = appState.translations[appState.currentLang];
  speakText(trans.cleared, appState.currentLang);
}

export function searchItem(itemName, maxPrice = null, brand = null, appState) {
  const cleanName = itemName.replace(/[^\w\s]/g, "").trim(); // Remove punctuation
  const normalizedName = normalizeName(cleanName); // For matching
  const trans = appState.translations[appState.currentLang];

  // Show loading in popup
  const resultsList = document.getElementById("searchResultsList");
  if (resultsList) {
    resultsList.innerHTML = `
      <div class="search-loading">
        <i class="fas fa-spinner"></i>
        <p>${trans.searching.replace("{item}", cleanName)}</p>
      </div>
    `;
  }

  // Show popup immediately
  const popup = document.getElementById("searchPopup");
  if (popup) {
    popup.classList.add("active");
  }

  const popupTitle = document.getElementById("searchPopupTitle");
  if (popupTitle) {
    let titleText = `Searching for "${cleanName}"`;
    if (maxPrice) titleText += ` under $${maxPrice}`;
    if (brand) titleText += ` from ${brand}`;
    popupTitle.textContent = titleText;
  }

  // Speak the searching message
  let speakMessage = trans.searching.replace("{item}", cleanName);
  if (maxPrice) speakMessage += ` under $${maxPrice}`;
  if (brand) speakMessage += ` from ${brand}`;
  speakText(speakMessage, appState.currentLang);

  // Simulate API call or database lookup
  setTimeout(() => {
    // Get mock results with cleaned name
    const mockResults = getMockSearchResults(normalizedName); // Use normalized name for better matching

    // Filter by max price if specified
    let filteredResults = mockResults;
    if (maxPrice) {
      filteredResults = filteredResults.filter(
        (item) => item.price <= maxPrice
      );
    }

    // Filter by brand if specified
    if (brand) {
      const brandLower = brand.toLowerCase();
      filteredResults = filteredResults.filter(
        (item) => item.brand && item.brand.toLowerCase().includes(brandLower)
      );
    }

    // Display results
    if (window.showSearchResults) {
      window.showSearchResults(
        cleanName,
        filteredResults,
        appState,
        maxPrice,
        brand
      );
    }

    // Speak results
    if (filteredResults.length > 0) {
      let speechMessage = `Found ${filteredResults.length} options for ${cleanName}. `;
      if (maxPrice) speechMessage += `under $${maxPrice} `;
      if (brand) speechMessage += `from ${brand} `;

      filteredResults.forEach((result) => {
        speechMessage += `${result.name} by ${
          result.brand || "unknown brand"
        } for $${result.price.toFixed(2)} at ${result.store}. `;
      });

      setTimeout(() => speakText(speechMessage, appState.currentLang), 300);
    } else {
      const substitute =
        appState.substitutes[normalizedName] || trans.noSubstitute;
      let message = `No ${cleanName}`;
      if (maxPrice) message += ` under $${maxPrice}`;
      if (brand) message += ` from ${brand}`;
      message += ` found. How about ${substitute} instead?`;

      setTimeout(() => speakText(message, appState.currentLang), 300);
    }
  }, 1500);
}
