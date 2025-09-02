import {
  translations,
  commandKeywords,
  separators,
  priceKeywords,
} from "./translations.js";

// Language-specific default data
const languageDefaults = {
  "en-US": {
    shoppingHistory: ["milk", "bread", "apples", "eggs", "cheese"],
    seasonalItems: ["watermelon", "berries", "corn", "zucchini"],
    substitutes: {
      milk: "almond milk",
      bread: "whole grain bread",
      apples: "pears",
      eggs: "tofu",
      cheese: "vegan cheese",
    },
  },
  "es-ES": {
    shoppingHistory: ["leche", "pan", "manzanas", "huevos", "queso"],
    seasonalItems: ["sandía", "bayas", "maíz", "calabacín"],
    substitutes: {
      leche: "leche de almendras",
      pan: "pan integral",
      manzanas: "peras",
      huevos: "tofu",
      queso: "que so vegano",
    },
  },
  "fr-FR": {
    shoppingHistory: ["lait", "pain", "pommes", "œufs", "fromage"],
    seasonalItems: ["pastèque", "baies", "maïs", "courgette"],
    substitutes: {
      lait: "lait d'amande",
      pain: "pain complet",
      pommes: "poires",
      œufs: "tofu",
      fromage: "fromage vegan",
    },
  },
  "de-DE": {
    shoppingHistory: ["milch", "brot", "äpfel", "eier", "käse"],
    seasonalItems: ["wassermelone", "beeren", "mais", "zucchini"],
    substitutes: {
      milch: "mandelmilch",
      brot: "vollkornbrot",
      äpfel: "birnen",
      eier: "tofu",
      käse: "veganer käse",
    },
  },
  "hi-IN": {
    shoppingHistory: ["दूध", "रोटी", "सेब", "अंडे", "पनीर"],
    seasonalItems: ["तरबूज", "जामुन", "मक्का", "तोरी"],
    substitutes: {
      दूध: "बादाम दूध",
      रोटी: "साबुत अनाज की रोटी",
      सेब: "नाशपाती",
      अंडे: "टोफू",
      पनीर: "शाकाहारी पनीर",
    },
  },
};

export function initializeApp() {
  console.log("initializeApp: Starting app initialization");

  // Get saved language or default to English
  const savedLang = localStorage.getItem("preferredLanguage") || "en-US";
  console.log("initializeApp: Saved language from localStorage:", savedLang);

  // Get defaults for the saved language
  const defaults = languageDefaults[savedLang] || languageDefaults["en-US"];
  console.log("initializeApp: Loaded defaults for language:", defaults);

  // Get shopping history from localStorage or use defaults
  const storedHistory = JSON.parse(localStorage.getItem("shoppingHistory"));
  console.log("initializeApp: Stored shopping history:", storedHistory);

  return {
    items: [],
    shoppingHistory: storedHistory || defaults.shoppingHistory,
    seasonalItems: defaults.seasonalItems,
    substitutes: defaults.substitutes,
    currentLang: savedLang,
    translations,
    commandKeywords,
    separators,
    priceKeywords,
    // These will be populated by app.js
    shoppingListFunctions: null,
    renderFunctions: null,
  };
}

export function speakText(text, lang) {
  console.log("speakText: Speaking text:", text, "in language:", lang);
  if ("speechSynthesis" in window) {
    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = lang;
    speech.volume = 1;
    speech.rate = 1;
    speech.pitch = 1;
    window.speechSynthesis.speak(speech);
  }
}

// New function to change language and reset data
export function changeLanguage(newLang, appState) {
  console.log("changeLanguage: Changing to language:", newLang);
  console.log("changeLanguage: Current appState:", appState);

  // Clear localStorage completely
  localStorage.clear();
  console.log("changeLanguage: localStorage cleared");

  // Set the new language preference
  localStorage.setItem("preferredLanguage", newLang);
  console.log("changeLanguage: Saved new language preference:", newLang);

  // Get defaults for the new language
  const defaults = languageDefaults[newLang] || languageDefaults["en-US"];
  console.log("changeLanguage: Loaded defaults for new language:", defaults);

  // Reset app state with language-specific data
  appState.items = [];
  appState.shoppingHistory = defaults.shoppingHistory;
  appState.seasonalItems = defaults.seasonalItems;
  appState.substitutes = defaults.substitutes;
  appState.currentLang = newLang;

  console.log("changeLanguage: Updated appState:", appState);

  // Save the new shopping history to localStorage
  localStorage.setItem(
    "shoppingHistory",
    JSON.stringify(defaults.shoppingHistory)
  );
  console.log("changeLanguage: Saved new shopping history to localStorage");

  // Show language-specific confirmation message
  const trans = appState.translations[newLang];
  const message = trans.languageChanged.replace(
    "{language}",
    trans.languageName
  );
  console.log("changeLanguage: Confirmation message:", message);

  // Update UI status and speak confirmation
  setVoiceStatus(message);
  speakText(message, newLang);

  // Re-render the UI with the new language
  if (appState.renderFunctions) {
    console.log("changeLanguage: Calling render functions");
    appState.renderFunctions.renderShoppingList(appState);
    appState.renderFunctions.renderSuggestions(appState);
    appState.renderFunctions.renderHistory(appState);
    appState.renderFunctions.updateUI(appState);
  } else {
    console.log("changeLanguage: No render functions available");
  }

  return message;
}

// Helper function to set voice status
export function setVoiceStatus(text) {
  console.log("setVoiceStatus: Setting voice status to:", text);
  const el = document.getElementById("voiceStatus");
  if (el) {
    el.textContent = text;
  } else {
    console.log("setVoiceStatus: voiceStatus element not found");
  }
}

export function convertWordsToNumbers(text) {
  const numberWords = {
    zero: 0,
    one: 1,
    two: 2,
    three: 3,
    four: 4,
    five: 5,
    six: 6,
    seven: 7,
    eight: 8,
    nine: 9,
    ten: 10,
    eleven: 11,
    twelve: 12,
    thirteen: 13,
    fourteen: 14,
    fifteen: 15,
    sixteen: 16,
    seventeen: 17,
    eighteen: 18,
    nineteen: 19,
    twenty: 20,
    thirty: 30,
    forty: 40,
    fifty: 50,
    sixty: 60,
    seventy: 70,
    eighty: 80,
    ninety: 90,
    hundred: 100,
    to: 2,
    too: 2,
    for: 4,
    tree: 3,
    free: 3,
  };

  // Convert common misrecognitions
  text = text
    .toLowerCase()
    .replace(/\bto\b/g, "2")
    .replace(/\btoo\b/g, "2")
    .replace(/\bfor\b/g, "4")
    .replace(/\btree\b/g, "3")
    .replace(/\bfree\b/g, "3");

  // Convert number words to digits
  const words = text.split(/\s+/);
  let result = [];
  let currentNumber = 0;
  let tempNumber = 0;

  for (let i = 0; i < words.length; i++) {
    const word = words[i].replace(/[^\w]/g, "");

    if (numberWords[word] !== undefined) {
      const num = numberWords[word];

      if (num === 100) {
        tempNumber *= num;
      } else if (num >= 100) {
        tempNumber += num;
      } else {
        tempNumber = num;
      }
    } else {
      if (tempNumber > 0) {
        result.push(tempNumber.toString());
        tempNumber = 0;
      }
      result.push(words[i]);
    }
  }

  if (tempNumber > 0) {
    result.push(tempNumber.toString());
  }

  return result.join(" ");
}

// Make changeLanguage available globally for UI events
window.changeLanguage = changeLanguage;
