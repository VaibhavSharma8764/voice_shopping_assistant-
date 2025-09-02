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
  const savedLang = localStorage.getItem("preferredLanguage") || "en-US";
  const defaults = languageDefaults[savedLang] || languageDefaults["en-US"];
  const storedHistory = JSON.parse(localStorage.getItem("shoppingHistory"));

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
    shoppingListFunctions: null,
    renderFunctions: null,
  };
}

export function speakText(text, lang) {
  if ("speechSynthesis" in window) {
    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = lang;
    speech.volume = 1;
    speech.rate = 1;
    speech.pitch = 1;
    window.speechSynthesis.speak(speech);
  }
}

export function changeLanguage(newLang, appState) {
  localStorage.clear();
  localStorage.setItem("preferredLanguage", newLang);

  const defaults = languageDefaults[newLang] || languageDefaults["en-US"];

  appState.items = [];
  appState.shoppingHistory = defaults.shoppingHistory;
  appState.seasonalItems = defaults.seasonalItems;
  appState.substitutes = defaults.substitutes;
  appState.currentLang = newLang;

  localStorage.setItem(
    "shoppingHistory",
    JSON.stringify(defaults.shoppingHistory)
  );

  const trans = appState.translations[newLang];
  const message = trans.languageChanged.replace(
    "{language}",
    trans.languageName
  );

  setVoiceStatus(message);
  speakText(message, newLang);

  if (appState.renderFunctions) {
    appState.renderFunctions.renderShoppingList(appState);
    appState.renderFunctions.renderSuggestions(appState);
    appState.renderFunctions.renderHistory(appState);
    appState.renderFunctions.updateUI(appState);
  }

  return message;
}

export function setVoiceStatus(text) {
  const el = document.getElementById("voiceStatus");
  if (el) {
    el.textContent = text;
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

  text = text
    .toLowerCase()
    .replace(/\bto\b/g, "2")
    .replace(/\btoo\b/g, "2")
    .replace(/\bfor\b/g, "4")
    .replace(/\btree\b/g, "3")
    .replace(/\bfree\b/g, "3");

  const words = text.split(/\s+/);
  let result = [];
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

window.changeLanguage = changeLanguage;
