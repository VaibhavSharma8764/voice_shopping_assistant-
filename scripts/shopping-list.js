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
  if (w.endsWith("ies")) return w.slice(0, -3) + "y";
  if (w.endsWith("ses")) return w.slice(0, -2);
  if (w.endsWith("es")) return w.slice(0, -2);
  if (w.endsWith("s")) return w.slice(0, -1);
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
    let cleanTranscript = transcript.trim().replace(/[.,!?]$/, "");
    const convertedTranscript = convertWordsToNumbers(cleanTranscript);
    const trans = appState.translations[appState.currentLang];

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

    for (const [type, typePatterns] of Object.entries(patterns)) {
      for (const pattern of typePatterns) {
        const match = convertedTranscript.match(pattern);
        if (match) {
          switch (type) {
            case "add":
              let itemsToProcess = [];

              if (match[1] && match[2]) {
                const quantity = parseInt(match[1]) || 1;
                const itemContent = match[2].trim();
                const separators = appState.separators[appState.currentLang];
                const sepRegex = new RegExp(
                  `\\s*(?:${separators.join("|")})\\s*`
                );
                const items = itemContent
                  .split(sepRegex)
                  .map((item) => item.trim())
                  .filter(Boolean);

                items.forEach((item) => {
                  const quantityMatch = item.match(/^(\d+)\s+(.+)/);
                  if (quantityMatch) {
                    itemsToProcess.push({
                      quantity: parseInt(quantityMatch[1]),
                      name: quantityMatch[2].trim(),
                    });
                  } else {
                    itemsToProcess.push({
                      quantity: quantity,
                      name: item,
                    });
                  }
                });
              } else if (match[2]) {
                const content = match[2].trim();
                const multiItemRegex =
                  /(\d+)\s+([a-zA-Z][a-zA-Z\s]+?)(?=\s+\d+\s+[a-zA-Z]|\s*$|\,|\sand\s)/gi;
                let multiMatch;

                while ((multiMatch = multiItemRegex.exec(content)) !== null) {
                  itemsToProcess.push({
                    quantity: parseInt(multiMatch[1]),
                    name: multiMatch[2].trim(),
                  });
                }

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
                      quantity: 1,
                      name: item,
                    });
                  });
                }
              }

              if (itemsToProcess.length > 0) {
                itemsToProcess.forEach((item) => {
                  addItem(item.name, item.quantity, appState);
                });
                return;
              }
              break;

            case "remove":
              if (match[1]) {
                let itemToRemove = match[1].trim();
                const removeFromListPattern = /\s+from\s+(?:my\s+)?list$/i;
                if (removeFromListPattern.test(itemToRemove)) {
                  itemToRemove = itemToRemove.replace(
                    removeFromListPattern,
                    ""
                  );
                }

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
                let searchQuery = match[1].trim();

                const pricePattern = /\s+under\s+\$\d+$|\s+below\s+\$\d+$/i;
                if (pricePattern.test(searchQuery)) {
                  searchQuery = searchQuery.replace(pricePattern, "");
                }

                const brandPattern =
                  /\s+from\s+[a-zA-Z\s]+$|\s+by\s+[a-zA-Z\s]+$/i;
                if (brandPattern.test(searchQuery)) {
                  searchQuery = searchQuery.replace(brandPattern, "");
                }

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

    const keywords = appState.commandKeywords[appState.currentLang];
    let commandType = null;
    let matchKeyword = "";

    const modifyMatch = convertedTranscript.match(
      /(change|replace|modify)\s+(.+?)\s+(?:2|with)\s+(.+)/i
    );
    if (modifyMatch) {
      const oldItem = modifyMatch[2].trim();
      const newItem = modifyMatch[3].trim();
      modifyItem(oldItem, newItem, 1, appState);
      return;
    }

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
  }
}

/* ---------- Enhanced list operations ---------- */
export function addItem(itemName, quantity = 1, appState) {
  const displayName = titleCase(itemName);
  const existingIdx = findIndexByName(appState.items, displayName);
  const trans = appState.translations[appState.currentLang];

  if (existingIdx !== -1) {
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
  const cleanName = itemName.replace(/[^\w\s]/g, "").trim();
  const normalizedName = normalizeName(cleanName);
  const trans = appState.translations[appState.currentLang];

  const resultsList = document.getElementById("searchResultsList");
  if (resultsList) {
    resultsList.innerHTML = `
      <div class="search-loading">
        <i class="fas fa-spinner"></i>
        <p>${trans.searching.replace("{item}", cleanName)}</p>
      </div>
    `;
  }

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

  let speakMessage = trans.searching.replace("{item}", cleanName);
  if (maxPrice) speakMessage += ` under $${maxPrice}`;
  if (brand) speakMessage += ` from ${brand}`;
  speakText(speakMessage, appState.currentLang);

  setTimeout(() => {
    const mockResults = getMockSearchResults(normalizedName);

    let filteredResults = mockResults;
    if (maxPrice) {
      filteredResults = filteredResults.filter(
        (item) => item.price <= maxPrice
      );
    }

    if (brand) {
      const brandLower = brand.toLowerCase();
      filteredResults = filteredResults.filter(
        (item) => item.brand && item.brand.toLowerCase().includes(brandLower)
      );
    }

    if (window.showSearchResults) {
      window.showSearchResults(
        cleanName,
        filteredResults,
        appState,
        maxPrice,
        brand
      );
    }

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
      message += ` found.`;

      setTimeout(() => speakText(message, appState.currentLang), 300);
    }
  }, 1500);
}
