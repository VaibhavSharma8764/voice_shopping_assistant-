// suggestions.js - Enhanced with multilingual support
export function generateSmartSuggestions(appState) {
  const suggestions = [];
  const now = new Date();
  const month = now.getMonth();
  const langCode = appState.currentLang.split("-")[0]; // Get language code

  // 1. Frequently bought items (based on history)
  const frequencyMap = {};
  appState.shoppingHistory.forEach((item) => {
    frequencyMap[item] = (frequencyMap[item] || 0) + 1;
  });

  const frequentItems = Object.entries(frequencyMap)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([item]) => item);

  suggestions.push(...frequentItems);

  // 2. Seasonal items - language specific
  const seasonalItems = {
    en: {
      0: ["oranges", "grapefruit", "winter squash", "kale"],
      1: ["broccoli", "cauliflower", "leeks", "potatoes"],
      2: ["asparagus", "spinach", "peas", "lettuce"],
      3: ["artichokes", "carrots", "radishes", "spring onions"],
      4: ["strawberries", "cherries", "rhubarb", "apricots"],
      5: ["blueberries", "corn", "zucchini", "cucumbers"],
      6: ["tomatoes", "peaches", "cucumbers", "bell peppers"],
      7: ["watermelon", "berries", "eggplant", "green beans"],
      8: ["apples", "grapes", "pumpkins", "squash"],
      9: ["pears", "mushrooms", "sweet potatoes", "cauliflower"],
      10: ["cranberries", "brussels sprouts", "turnips", "parsnips"],
      11: ["potatoes", "onions", "winter greens", "cabbage"],
    },
    es: {
      0: ["naranjas", "pomelos", "calabaza de invierno", "col rizada"],
      1: ["brócoli", "coliflor", "puerros", "patatas"],
      2: ["espárragos", "espinacas", "guisantes", "lechuga"],
      3: ["alcachofas", "zanahorias", "rábanos", "cebolletas"],
      4: ["fresas", "cerezas", "ruibarbo", "albaricoques"],
      5: ["arándanos", "maíz", "calabacín", "pepinos"],
      6: ["tomates", "melocotones", "pepinos", "pimientos"],
      7: ["sandía", "bayas", "berenjena", "judías verdes"],
      8: ["manzanas", "uvas", "calabazas", "calabacín"],
      9: ["peras", "champiñones", "batatas", "coliflor"],
      10: ["arándanos rojos", "coles de bruselas", "nabos", "chirivías"],
      11: ["patatas", "cebollas", "verduras de invierno", "repollo"],
    },
    fr: {
      0: ["oranges", "pamplemousses", "courge d'hiver", "chou frisé"],
      1: ["brocoli", "chou-fleur", "poireaux", "pommes de terre"],
      2: ["asperges", "épinards", "petits pois", "laitue"],
      3: ["artichauts", "carottes", "radis", "oignons nouveaux"],
      4: ["fraises", "cerises", "rhubarbe", "abricots"],
      5: ["myrtilles", "maïs", "courgettes", "concombres"],
      6: ["tomates", "pêches", "concombres", "poivrons"],
      7: ["pastèque", "baies", "aubergine", "haricots verts"],
      8: ["pommes", "raisins", "citrouilles", "courges"],
      9: ["poires", "champignons", "patates douces", "chou-fleur"],
      10: ["canneberges", "choux de Bruxelles", "navets", "panais"],
      11: ["pommes de terre", "oignons", "légumes d'hiver", "chou"],
    },
    de: {
      0: ["Orangen", "Grapefruits", "Winterkürbis", "Grünkohl"],
      1: ["Brokkoli", "Blumenkohl", "Lauch", "Kartoffeln"],
      2: ["Spargel", "Spinat", "Erbsen", "Kopfsalat"],
      3: ["Artischocken", "Karotten", "Radieschen", "Frühlingszwiebeln"],
      4: ["Erdbeeren", "Kirschen", "Rhabarber", "Aprikosen"],
      5: ["Blaubeeren", "Mais", "Zucchini", "Gurken"],
      6: ["Tomaten", "Pfirsiche", "Gurken", "Paprika"],
      7: ["Wassermelone", "Beeren", "Aubergine", "Grüne Bohnen"],
      8: ["Äpfel", "Trauben", "Kürbisse", "Squash"],
      9: ["Birnen", "Pilze", "Süßkartoffeln", "Blumenkohl"],
      10: ["Preiselbeeren", "Rosenkohl", "Rüben", "Pastinaken"],
      11: ["Kartoffeln", "Zwiebeln", "Wintergemüse", "Kohl"],
    },
    hi: {
      0: ["संतरे", "चकोतरा", "सर्दियों की कद्दू", "गोभी"],
      1: ["ब्रोकोली", "फूलगोभी", "लीक", "आलू"],
      2: ["शतावरी", "पालक", "मटर", "सलाद पत्ता"],
      3: ["आटिचोक", "गाजर", "मूली", "हरा प्याज"],
      4: ["स्ट्रॉबेरी", "चेरी", "रूबर्ब", "खुबानी"],
      5: ["ब्लूबेरी", "मक्का", "तोरी", "खीरे"],
      6: ["टमाटर", "आड़ू", "खीरे", "शिमला मिर्च"],
      7: ["तरबूज", "जामुन", "बैंगन", "हरी बीन्स"],
      8: ["सेब", "अंगूर", "कद्दू", "स्क्वाश"],
      9: ["नाशपाती", "मशरूम", "शकरकंद", "फूलगोभी"],
      10: ["क्रैनबेरी", "ब्रसेल्स स्प्राउट", "शलजम", "पार्सनिप"],
      11: ["आलू", "प्याज", "सर्दियों की सब्जियां", "गोभी"],
    },
  };

  // Get seasonal items for current language or fallback to English
  const langSeasonal = seasonalItems[langCode] || seasonalItems["en"];
  suggestions.push(
    ...langSeasonal[month].filter(
      (item) =>
        !suggestions.includes(item) &&
        !appState.items.some((i) => i.name.toLowerCase() === item.toLowerCase())
    )
  );

  // 3. Complementary items (if user has certain items)
  const complements = {
    pasta: ["pasta sauce", "parmesan cheese", "garlic bread"],
    coffee: ["cream", "sugar", "filters"],
    cereal: ["milk", "bananas", "berries"],
    "pancake mix": ["syrup", "butter", "berries"],
    bread: ["butter", "jam", "cheese"],
    rice: ["beans", "soy sauce", "vegetables"],
    tea: ["honey", "lemon", "biscuits"],
    eggs: ["bacon", "toast", "cheese"],
  };

  appState.items.forEach((item) => {
    const itemName = item.name.toLowerCase();
    if (complements[itemName]) {
      complements[itemName].forEach((complement) => {
        if (
          !suggestions.includes(complement) &&
          !appState.items.some(
            (i) => i.name.toLowerCase() === complement.toLowerCase()
          )
        ) {
          suggestions.push(complement);
        }
      });
    }
  });

  // 4. Substitute suggestions
  Object.keys(appState.substitutes).forEach((item) => {
    if (
      appState.items.some((i) => i.name.toLowerCase() === item.toLowerCase()) &&
      !suggestions.includes(appState.substitutes[item]) &&
      !appState.items.some(
        (i) => i.name.toLowerCase() === appState.substitutes[item].toLowerCase()
      )
    ) {
      suggestions.push(appState.substitutes[item]);
    }
  });

  return [...new Set(suggestions)].slice(0, 6); // Remove duplicates and limit to 6
}

export function getSeasonalItemsForMonth(month, langCode = "en") {
  // Seasonal items by month (0-11) and language
  const seasonalItems = {
    en: {
      0: [
        "oranges",
        "grapefruit",
        "winter squash",
        "kale",
        "potatoes",
        "celery",
      ],
      1: ["broccoli", "cauliflower", "leeks", "potatoes", "celery", "beets"],
      2: [
        "asparagus",
        "spinach",
        "peas",
        "lettuce",
        "radishes",
        "spring onions",
      ],
      3: ["artichokes", "carrots", "radishes", "spring onions", "peas", "kale"],
      4: ["strawberries", "cherries", "rhubarb", "apricots", "peas", "lettuce"],
      5: [
        "blueberries",
        "corn",
        "zucchini",
        "cucumbers",
        "tomatoes",
        "peaches",
      ],
      6: [
        "tomatoes",
        "peaches",
        "cucumbers",
        "bell peppers",
        "berries",
        "melon",
      ],
      7: [
        "watermelon",
        "berries",
        "eggplant",
        "green beans",
        "corn",
        "tomatoes",
      ],
      8: ["apples", "grapes", "pumpkins", "squash", "pears", "sweet potatoes"],
      9: [
        "pears",
        "mushrooms",
        "sweet potatoes",
        "cauliflower",
        "apples",
        "pumpkins",
      ],
      10: [
        "cranberries",
        "brussels sprouts",
        "turnips",
        "parsnips",
        "potatoes",
        "winter squash",
      ],
      11: [
        "potatoes",
        "onions",
        "winter greens",
        "cabbage",
        "carrots",
        "beets",
      ],
    },
    es: {
      0: [
        "naranjas",
        "pomelos",
        "calabaza de invierno",
        "col rizada",
        "patatas",
        "apio",
      ],
      1: ["brócoli", "coliflor", "puerros", "patatas", "apio", "remolachas"],
      2: [
        "espárragos",
        "espinacas",
        "guisantes",
        "lechuga",
        "rábanos",
        "cebolletas",
      ],
      3: [
        "alcachofas",
        "zanahorias",
        "rábanos",
        "cebolletas",
        "guisantes",
        "col rizada",
      ],
      4: [
        "fresas",
        "cerezas",
        "ruibarbo",
        "albaricoques",
        "guisantes",
        "lechuga",
      ],
      5: [
        "arándanos",
        "maíz",
        "calabacín",
        "pepinos",
        "tomates",
        "melocotones",
      ],
      6: ["tomates", "melocotones", "pepinos", "pimientos", "bayas", "melón"],
      7: ["sandía", "bayas", "berenjena", "judías verdes", "maíz", "tomates"],
      8: ["manzanas", "uvas", "calabazas", "calabacín", "peras", "batatas"],
      9: [
        "peras",
        "champiñones",
        "batatas",
        "coliflor",
        "manzanas",
        "calabazas",
      ],
      10: [
        "arándanos rojos",
        "coles de bruselas",
        "nabos",
        "chirivías",
        "patatas",
        "calabaza de invierno",
      ],
      11: [
        "patatas",
        "cebollas",
        "verduras de invierno",
        "repollo",
        "zanahorias",
        "remolachas",
      ],
    },
    fr: {
      0: [
        "oranges",
        "pamplemousses",
        "courge d'hiver",
        "chou frisé",
        "pommes de terre",
        "céleri",
      ],
      1: [
        "brocoli",
        "chou-fleur",
        "poireaux",
        "pommes de terre",
        "céleri",
        "betteraves",
      ],
      2: [
        "asperges",
        "épinards",
        "petits pois",
        "laitue",
        "radis",
        "oignons nouveaux",
      ],
      3: [
        "artichauts",
        "carottes",
        "radis",
        "oignons nouveaux",
        "petits pois",
        "chou frisé",
      ],
      4: [
        "fraises",
        "cerises",
        "rhubarbe",
        "abricots",
        "petits pois",
        "laitue",
      ],
      5: ["myrtilles", "maïs", "courgettes", "concombres", "tomates", "pêches"],
      6: ["tomates", "pêches", "concombres", "poivrons", "baies", "melon"],
      7: [
        "pastèque",
        "baies",
        "aubergine",
        "haricots verts",
        "maïs",
        "tomates",
      ],
      8: [
        "pommes",
        "raisins",
        "citrouilles",
        "courges",
        "poires",
        "patates douces",
      ],
      9: [
        "poires",
        "champignons",
        "patates douces",
        "chou-fleur",
        "pommes",
        "citrouilles",
      ],
      10: [
        "canneberges",
        "choux de Bruxelles",
        "navets",
        "panais",
        "pommes de terre",
        "courge d'hiver",
      ],
      11: [
        "pommes de terre",
        "oignons",
        "légumes d'hiver",
        "chou",
        "carottes",
        "betteraves",
      ],
    },
    de: {
      0: [
        "Orangen",
        "Grapefruits",
        "Winterkürbis",
        "Grünkohl",
        "Kartoffeln",
        "Sellerie",
      ],
      1: ["Brokkoli", "Blumenkohl", "Lauch", "Kartoffeln", "Sellerie", "Rüben"],
      2: [
        "Spargel",
        "Spinat",
        "Erbsen",
        "Kopfsalat",
        "Radieschen",
        "Frühlingszwiebeln",
      ],
      3: [
        "Artischocken",
        "Karotten",
        "Radieschen",
        "Frühlingszwiebeln",
        "Erbsen",
        "Grünkohl",
      ],
      4: [
        "Erdbeeren",
        "Kirschen",
        "Rhabarber",
        "Aprikosen",
        "Erbsen",
        "Kopfsalat",
      ],
      5: ["Blaubeeren", "Mais", "Zucchini", "Gurken", "Tomaten", "Pfirsiche"],
      6: ["Tomaten", "Pfirsiche", "Gurken", "Paprika", "Beeren", "Melone"],
      7: [
        "Wassermelone",
        "Beeren",
        "Aubergine",
        "Grüne Bohnen",
        "Mais",
        "Tomaten",
      ],
      8: ["Äpfel", "Trauben", "Kürbisse", "Squash", "Birnen", "Süßkartoffeln"],
      9: [
        "Birnen",
        "Pilze",
        "Süßkartoffeln",
        "Blumenkohl",
        "Äpfel",
        "Kürbisse",
      ],
      10: [
        "Preiselbeeren",
        "Rosenkohl",
        "Rüben",
        "Pastinaken",
        "Kartoffeln",
        "Winterkürbis",
      ],
      11: [
        "Kartoffeln",
        "Zwiebeln",
        "Wintergemüse",
        "Kohl",
        "Karotten",
        "Rüben",
      ],
    },
    hi: {
      0: ["संतरे", "चकोतरा", "सर्दियों की कद्दू", "गोभी", "आलू", "अजवाइन"],
      1: ["ब्रोकोली", "फूलगोभी", "लीक", "आलू", "अजवाइन", "चुकंदर"],
      2: ["शतावरी", "पालक", "मटर", "सलाद पत्ता", "मूली", "हरा प्याज"],
      3: ["आटिचोक", "गाजर", "मूली", "हरा प्याज", "मटर", "गोभी"],
      4: ["स्ट्रॉबेरी", "चेरी", "रूबर्ब", "खुबानी", "मटर", "सलाद पत्ता"],
      5: ["ब्लूबेरी", "मक्का", "तोरी", "खीरे", "टमाटर", "आड़ू"],
      6: ["टमाटर", "आड़ू", "खीरे", "शिमला मिर्च", "जामुन", "तरबूज"],
      7: ["तरबूज", "जामुन", "बैंगन", "हरी बीन्स", "मक्का", "टमाटर"],
      8: ["सेब", "अंगूर", "कद्दू", "स्क्वाश", "नाशपाती", "शकरकंद"],
      9: ["नाशपाती", "मशरूम", "शकरकंद", "फूलगोभी", "सेब", "कद्दू"],
      10: [
        "क्रैनबेरी",
        "ब्रसेल्स स्प्राउट",
        "शलजम",
        "पार्सनिप",
        "आलू",
        "सर्दियों की कद्दू",
      ],
      11: ["आलू", "प्याज", "सर्दियों की सब्जियां", "गोभी", "गाजर", "चुकंदर"],
    },
  };

  // Get seasonal items for current language or fallback to English
  return seasonalItems[langCode] && seasonalItems[langCode][month]
    ? seasonalItems[langCode][month]
    : seasonalItems["en"][month] || [];
}
