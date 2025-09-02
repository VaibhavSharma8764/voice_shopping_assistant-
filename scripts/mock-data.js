// mock-data.js - Enhanced mock data for search results
export const getMockSearchResults = (itemName) => {
  const formattedName = itemName.toLowerCase();

  // Category-specific mock data
  const mockData = {
    // Fruits
    apple: [
      {
        name: "red delicious apples",
        price: 3.99,
        store: "local market",
        brand: "nature's pick",
      },
      {
        name: "granny smith apples",
        price: 4.49,
        store: "super center",
        brand: "green harvest",
      },
      {
        name: "organic gala apples",
        price: 5.99,
        store: "health store",
        brand: "earth's best",
      },
      {
        name: "fuji apples",
        price: 4.29,
        store: "farmers market",
        brand: "sunshine farms",
      },
    ],
    banana: [
      {
        name: "organic bananas",
        price: 2.49,
        store: "health store",
        brand: "earth's best",
      },
      {
        name: "conventional bananas",
        price: 1.99,
        store: "super center",
        brand: "tropical sun",
      },
      {
        name: "fair trade bananas",
        price: 3.29,
        store: "local market",
        brand: "equal exchange",
      },
      {
        name: "baby bananas",
        price: 4.99,
        store: "specialty store",
        brand: "exotic fruits",
      },
    ],
    orange: [
      {
        name: "navel oranges",
        price: 4.99,
        store: "local market",
        brand: "citrus grove",
      },
      {
        name: "valencia oranges",
        price: 5.49,
        store: "super center",
        brand: "sunshine farms",
      },
      {
        name: "blood oranges",
        price: 6.99,
        store: "gourmet grocery",
        brand: "mediterranean select",
      },
      {
        name: "organic oranges",
        price: 5.99,
        store: "health store",
        brand: "nature's promise",
      },
    ],
    mango: [
      {
        name: "alphonso mangoes",
        price: 8.99,
        store: "specialty store",
        brand: "indian king",
      },
      {
        name: "ataulfo mangoes",
        price: 7.49,
        store: "local market",
        brand: "tropical gold",
      },
      {
        name: "tommy atkins mangoes",
        price: 5.99,
        store: "super center",
        brand: "caribbean sun",
      },
      {
        name: "organic mangoes",
        price: 9.99,
        store: "health store",
        brand: "earth's best",
      },
    ],
    watermelon: [
      {
        name: "seedless watermelon",
        price: 6.99,
        store: "local market",
        brand: "summer sweet",
      },
      {
        name: "mini watermelon",
        price: 4.99,
        store: "super center",
        brand: "personal size",
      },
      {
        name: "organic watermelon",
        price: 8.49,
        store: "health store",
        brand: "nature's promise",
      },
      {
        name: "yellow watermelon",
        price: 7.99,
        store: "specialty store",
        brand: "golden sweet",
      },
    ],
    pineapple: [
      {
        name: "golden pineapple",
        price: 5.49,
        store: "local market",
        brand: "tropical delight",
      },
      {
        name: "organic pineapple",
        price: 6.99,
        store: "health store",
        brand: "earth's best",
      },
      {
        name: "baby pineapple",
        price: 4.79,
        store: "super center",
        brand: "sweet mini",
      },
      {
        name: "del monte pineapple",
        price: 5.99,
        store: "gourmet grocery",
        brand: "premium tropics",
      },
    ],
    strawberry: [
      {
        name: "organic strawberries",
        price: 4.99,
        store: "health store",
        brand: "earth's best",
      },
      {
        name: "conventional strawberries",
        price: 3.49,
        store: "super center",
        brand: "berry fresh",
      },
      {
        name: "wild strawberries",
        price: 6.49,
        store: "specialty store",
        brand: "forest pick",
      },
      {
        name: "local strawberries",
        price: 5.29,
        store: "farmers market",
        brand: "homegrown",
      },
    ],
    blueberry: [
      {
        name: "organic blueberries",
        price: 5.99,
        store: "health store",
        brand: "earth's best",
      },
      {
        name: "wild blueberries",
        price: 6.49,
        store: "specialty store",
        brand: "northern harvest",
      },
      {
        name: "conventional blueberries",
        price: 4.29,
        store: "super center",
        brand: "berry burst",
      },
      {
        name: "local blueberries",
        price: 5.49,
        store: "farmers market",
        brand: "blue fields",
      },
    ],
    grape: [
      {
        name: "red seedless grapes",
        price: 4.49,
        store: "local market",
        brand: "vine fresh",
      },
      {
        name: "green seedless grapes",
        price: 4.29,
        store: "super center",
        brand: "sweet vine",
      },
      {
        name: "organic concord grapes",
        price: 5.99,
        store: "health store",
        brand: "earth's best",
      },
      {
        name: "black grapes",
        price: 5.49,
        store: "gourmet grocery",
        brand: "premium vine",
      },
    ],
    peach: [
      {
        name: "yellow peaches",
        price: 4.99,
        store: "local market",
        brand: "orchard sweet",
      },
      {
        name: "white peaches",
        price: 5.29,
        store: "super center",
        brand: "soft delight",
      },
      {
        name: "organic peaches",
        price: 6.49,
        store: "health store",
        brand: "nature's best",
      },
      {
        name: "donut peaches",
        price: 5.99,
        store: "specialty store",
        brand: "unique fruit",
      },
    ],
    pear: [
      {
        name: "bartlett pears",
        price: 3.99,
        store: "local market",
        brand: "orchard pick",
      },
      {
        name: "anjou pears",
        price: 4.29,
        store: "super center",
        brand: "sweet harvest",
      },
      {
        name: "organic bosc pears",
        price: 5.49,
        store: "health store",
        brand: "earth's best",
      },
      {
        name: "asian pears",
        price: 5.99,
        store: "specialty store",
        brand: "crisp delight",
      },
    ],
    cherry: [
      {
        name: "bing cherries",
        price: 6.99,
        store: "local market",
        brand: "sweet red",
      },
      {
        name: "rainier cherries",
        price: 7.49,
        store: "gourmet grocery",
        brand: "golden blush",
      },
      {
        name: "organic cherries",
        price: 6.49,
        store: "health store",
        brand: "earth's best",
      },
      {
        name: "sour cherries",
        price: 5.99,
        store: "farmers market",
        brand: "tart pick",
      },
    ],
    kiwi: [
      {
        name: "green kiwi",
        price: 3.49,
        store: "local market",
        brand: "tropical zest",
      },
      {
        name: "golden kiwi",
        price: 4.29,
        store: "super center",
        brand: "sweet gold",
      },
      {
        name: "organic kiwi",
        price: 4.99,
        store: "health store",
        brand: "earth's best",
      },
      {
        name: "baby kiwi",
        price: 5.49,
        store: "specialty store",
        brand: "mini zest",
      },
    ],
    avocado: [
      {
        name: "hass avocados",
        price: 2.99,
        store: "local market",
        brand: "creamy green",
      },
      {
        name: "organic avocados",
        price: 3.99,
        store: "health store",
        brand: "earth's best",
      },
      {
        name: "fuerte avocados",
        price: 3.49,
        store: "super center",
        brand: "smooth pick",
      },
      {
        name: "mini avocados",
        price: 4.29,
        store: "specialty store",
        brand: "tiny green",
      },
    ],
    pomegranate: [
      {
        name: "red pomegranates",
        price: 4.99,
        store: "local market",
        brand: "jewel fruit",
      },
      {
        name: "organic pomegranates",
        price: 5.99,
        store: "health store",
        brand: "earth's best",
      },
      {
        name: "white pomegranates",
        price: 6.49,
        store: "specialty store",
        brand: "rare seed",
      },
      {
        name: "sweet pomegranates",
        price: 5.49,
        store: "super center",
        brand: "ruby sweet",
      },
    ],
    // vegetables
    tomato: [
      {
        name: "vine-ripened tomatoes",
        price: 3.99,
        store: "local market",
        brand: "garden fresh",
      },
      {
        name: "organic cherry tomatoes",
        price: 4.99,
        store: "health store",
        brand: "earth's best",
      },
      {
        name: "heirloom tomatoes",
        price: 6.99,
        store: "farmers market",
        brand: "heritage farms",
      },
      {
        name: "roma tomatoes",
        price: 3.49,
        store: "super center",
        brand: "italia select",
      },
    ],
    carrot: [
      {
        name: "organic baby carrots",
        price: 2.99,
        store: "health store",
        brand: "earth's best",
      },
      {
        name: "rainbow carrots",
        price: 4.49,
        store: "specialty store",
        brand: "colorful harvest",
      },
      {
        name: "conventional carrots",
        price: 1.99,
        store: "super center",
        brand: "farm fresh",
      },
      {
        name: "bunched carrots",
        price: 3.29,
        store: "farmers market",
        brand: "local grower",
      },
    ],
    broccoli: [
      {
        name: "organic broccoli",
        price: 3.99,
        store: "health store",
        brand: "earth's best",
      },
      {
        name: "broccoli crowns",
        price: 2.99,
        store: "super center",
        brand: "fresh select",
      },
      {
        name: "broccoli florets",
        price: 4.49,
        store: "local market",
        brand: "ready to cook",
      },
      {
        name: "broccolini",
        price: 5.99,
        store: "specialty store",
        brand: "gourmet greens",
      },
    ],
    cucumber: [
      {
        name: "english cucumbers",
        price: 2.49,
        store: "local market",
        brand: "crisp green",
      },
      {
        name: "organic cucumbers",
        price: 3.29,
        store: "health store",
        brand: "earth's best",
      },
      {
        name: "persian cucumbers",
        price: 3.99,
        store: "specialty store",
        brand: "mini crisp",
      },
      {
        name: "conventional cucumbers",
        price: 1.99,
        store: "super center",
        brand: "fresh pick",
      },
    ],
    spinach: [
      {
        name: "organic spinach",
        price: 3.49,
        store: "health store",
        brand: "earth's best",
      },
      {
        name: "baby spinach",
        price: 2.99,
        store: "super center",
        brand: "tender greens",
      },
      {
        name: "flat-leaf spinach",
        price: 3.29,
        store: "local market",
        brand: "green harvest",
      },
      {
        name: "bunched spinach",
        price: 3.99,
        store: "farmers market",
        brand: "local grow",
      },
    ],
    lettuce: [
      {
        name: "romaine lettuce",
        price: 2.99,
        store: "local market",
        brand: "crisp leaf",
      },
      {
        name: "organic butter lettuce",
        price: 3.99,
        store: "health store",
        brand: "earth's best",
      },
      {
        name: "iceberg lettuce",
        price: 2.49,
        store: "super center",
        brand: "fresh crunch",
      },
      {
        name: "red leaf lettuce",
        price: 3.49,
        store: "farmers market",
        brand: "colorful greens",
      },
    ],
    potato: [
      {
        name: "russet potatoes",
        price: 2.49,
        store: "super center",
        brand: "farm staple",
      },
      {
        name: "organic yukon gold potatoes",
        price: 3.99,
        store: "health store",
        brand: "earth's best",
      },
      {
        name: "red potatoes",
        price: 2.99,
        store: "local market",
        brand: "ruby harvest",
      },
      {
        name: "fingerling potatoes",
        price: 4.49,
        store: "specialty store",
        brand: "gourmet spud",
      },
    ],
    onion: [
      {
        name: "yellow onions",
        price: 1.99,
        store: "super center",
        brand: "farm fresh",
      },
      {
        name: "organic red onions",
        price: 2.99,
        store: "health store",
        brand: "earth's best",
      },
      {
        name: "sweet onions",
        price: 2.49,
        store: "local market",
        brand: "mild flavor",
      },
      {
        name: "white onions",
        price: 2.29,
        store: "farmers market",
        brand: "crisp bite",
      },
    ],
    zucchini: [
      {
        name: "green zucchini",
        price: 2.49,
        store: "local market",
        brand: "fresh green",
      },
      {
        name: "organic zucchini",
        price: 3.49,
        store: "health store",
        brand: "earth's best",
      },
      {
        name: "yellow zucchini",
        price: 2.99,
        store: "specialty store",
        brand: "golden veggie",
      },
      {
        name: "baby zucchini",
        price: 3.29,
        store: "farmers market",
        brand: "tiny harvest",
      },
    ],
    bellpepper: [
      {
        name: "red bell peppers",
        price: 3.49,
        store: "local market",
        brand: "sweet reds",
      },
      {
        name: "organic green bell peppers",
        price: 3.99,
        store: "health store",
        brand: "earth's best",
      },
      {
        name: "yellow bell peppers",
        price: 3.79,
        store: "super center",
        brand: "colorful crunch",
      },
      {
        name: "orange bell peppers",
        price: 3.99,
        store: "specialty store",
        brand: "vibrant pick",
      },
    ],
    // dairy
    milk: [
      {
        name: "organic whole milk",
        price: 5.99,
        store: "health store",
        brand: "organic valley",
      },
      {
        name: "2% reduced fat milk",
        price: 4.49,
        store: "super center",
        brand: "dairy pure",
      },
      {
        name: "lactose-free milk",
        price: 6.49,
        store: "local market",
        brand: "lactaid",
      },
      {
        name: "almond milk",
        price: 3.99,
        store: "health store",
        brand: "almond breeze",
      },
    ],
    cheese: [
      {
        name: "cheddar cheese",
        price: 4.99,
        store: "super center",
        brand: "dairy delight",
      },
      {
        name: "organic mozzarella cheese",
        price: 5.99,
        store: "health store",
        brand: "earth's best",
      },
      {
        name: "parmesan cheese",
        price: 6.49,
        store: "gourmet grocery",
        brand: "italian select",
      },
      {
        name: "gouda cheese",
        price: 5.49,
        store: "specialty store",
        brand: "creamy wheel",
      },
    ],
    yogurt: [
      {
        name: "greek yogurt plain",
        price: 3.99,
        store: "health store",
        brand: "greek gods",
      },
      {
        name: "strawberry yogurt",
        price: 2.99,
        store: "super center",
        brand: "fruit blend",
      },
      {
        name: "organic vanilla yogurt",
        price: 4.49,
        store: "health store",
        brand: "earth's best",
      },
      {
        name: "probiotic yogurt",
        price: 4.99,
        store: "local market",
        brand: "healthy gut",
      },
    ],
    butter: [
      {
        name: "salted butter",
        price: 3.99,
        store: "super center",
        brand: "creamy spread",
      },
      {
        name: "organic unsalted butter",
        price: 5.49,
        store: "health store",
        brand: "earth's best",
      },
      {
        name: "clarified butter",
        price: 6.49,
        store: "gourmet grocery",
        brand: "pure ghee",
      },
      {
        name: "herb-infused butter",
        price: 5.99,
        store: "specialty store",
        brand: "flavored delight",
      },
    ],
    cream: [
      {
        name: "heavy cream",
        price: 4.49,
        store: "super center",
        brand: "dairy rich",
      },
      {
        name: "organic whipping cream",
        price: 5.99,
        store: "health store",
        brand: "earth's best",
      },
      {
        name: "sour cream",
        price: 3.49,
        store: "local market",
        brand: "creamy dip",
      },
      {
        name: "creme fraiche",
        price: 6.49,
        store: "gourmet grocery",
        brand: "french touch",
      },
    ],
    // meat
    chicken: [
      {
        name: "chicken breast",
        price: 6.99,
        store: "super center",
        brand: "farm fresh",
      },
      {
        name: "organic chicken thighs",
        price: 8.49,
        store: "health store",
        brand: "earth's best",
      },
      {
        name: "free-range chicken wings",
        price: 7.49,
        store: "local market",
        brand: "open range",
      },
      {
        name: "chicken drumsticks",
        price: 5.99,
        store: "farmers market",
        brand: "pasture pick",
      },
    ],
    beef: [
      {
        name: "ground beef",
        price: 7.99,
        store: "super center",
        brand: "meat masters",
      },
      {
        name: "organic beef sirloin",
        price: 12.99,
        store: "health store",
        brand: "earth's best",
      },
      {
        name: "ribeye steak",
        price: 14.99,
        store: "gourmet grocery",
        brand: "prime cut",
      },
      {
        name: "beef chuck roast",
        price: 9.99,
        store: "local market",
        brand: "farm select",
      },
    ],
    pork: [
      {
        name: "pork chops",
        price: 6.49,
        store: "super center",
        brand: "farm fresh",
      },
      {
        name: "organic pork tenderloin",
        price: 9.99,
        store: "health store",
        brand: "earth's best",
      },
      {
        name: "pork belly",
        price: 8.49,
        store: "gourmet grocery",
        brand: "savory cut",
      },
      {
        name: "pork ribs",
        price: 7.99,
        store: "local market",
        brand: "bbq delight",
      },
    ],
    fish: [
      {
        name: "atlantic salmon",
        price: 12.99,
        store: "gourmet grocery",
        brand: "ocean catch",
      },
      {
        name: "wild cod fillet",
        price: 10.49,
        store: "local market",
        brand: "sea fresh",
      },
      {
        name: "organic tilapia",
        price: 9.99,
        store: "health store",
        brand: "earth's best",
      },
      {
        name: "tuna steak",
        price: 13.99,
        store: "specialty store",
        brand: "deep sea",
      },
    ],
    shrimp: [
      {
        name: "jumbo shrimp",
        price: 14.99,
        store: "gourmet grocery",
        brand: "ocean delight",
      },
      {
        name: "wild shrimp",
        price: 12.49,
        store: "local market",
        brand: "sea catch",
      },
      {
        name: "organic shrimp",
        price: 13.99,
        store: "health store",
        brand: "earth's best",
      },
      {
        name: "peeled shrimp",
        price: 11.99,
        store: "super center",
        brand: "easy prep",
      },
    ],
    // bakery
    bread: [
      {
        name: "whole wheat bread",
        price: 3.49,
        store: "super center",
        brand: "baker's choice",
      },
      {
        name: "organic sourdough bread",
        price: 5.99,
        store: "health store",
        brand: "earth's best",
      },
      {
        name: "artisan ciabatta",
        price: 4.99,
        store: "gourmet grocery",
        brand: "rustic loaf",
      },
      {
        name: "rye bread",
        price: 4.49,
        store: "local market",
        brand: "old world",
      },
    ],
    bagel: [
      {
        name: "plain bagels",
        price: 3.99,
        store: "super center",
        brand: "baker's dozen",
      },
      {
        name: "organic everything bagels",
        price: 5.49,
        store: "health store",
        brand: "earth's best",
      },
      {
        name: "sesame bagels",
        price: 4.29,
        store: "local market",
        brand: "crisp crust",
      },
      {
        name: "cinnamon raisin bagels",
        price: 4.99,
        store: "gourmet grocery",
        brand: "sweet bite",
      },
    ],
    muffin: [
      {
        name: "blueberry muffins",
        price: 4.49,
        store: "super center",
        brand: "morning bake",
      },
      {
        name: "organic chocolate chip muffins",
        price: 5.99,
        store: "health store",
        brand: "earth's best",
      },
      {
        name: "bran muffins",
        price: 4.29,
        store: "local market",
        brand: "healthy start",
      },
      {
        name: "lemon poppyseed muffins",
        price: 4.99,
        store: "gourmet grocery",
        brand: "zesty bake",
      },
    ],
    croissant: [
      {
        name: "butter croissants",
        price: 3.99,
        store: "super center",
        brand: "flaky delight",
      },
      {
        name: "organic almond croissants",
        price: 5.49,
        store: "health store",
        brand: "earth's best",
      },
      {
        name: "chocolate croissants",
        price: 4.99,
        store: "gourmet grocery",
        brand: "sweet pastry",
      },
      {
        name: "plain croissants",
        price: 3.49,
        store: "local market",
        brand: "classic bake",
      },
    ],
    cookie: [
      {
        name: "chocolate chip cookies",
        price: 3.49,
        store: "super center",
        brand: "sweet treats",
      },
      {
        name: "organic oatmeal raisin cookies",
        price: 4.99,
        store: "health store",
        brand: "earth's best",
      },
      {
        name: "sugar cookies",
        price: 3.99,
        store: "local market",
        brand: "classic sweets",
      },
      {
        name: "peanut butter cookies",
        price: 4.49,
        store: "gourmet grocery",
        brand: "nutty delight",
      },
    ],
    // beverages
    coffee: [
      {
        name: "dark roast coffee",
        price: 8.99,
        store: "super center",
        brand: "morning brew",
      },
      {
        name: "organic fair trade coffee",
        price: 10.99,
        store: "health store",
        brand: "earth's best",
      },
      {
        name: "decaf coffee",
        price: 9.49,
        store: "local market",
        brand: "smooth sip",
      },
      {
        name: "espresso beans",
        price: 11.99,
        store: "gourmet grocery",
        brand: "bold roast",
      },
    ],
    tea: [
      {
        name: "green tea",
        price: 4.99,
        store: "super center",
        brand: "pure leaf",
      },
      {
        name: "organic chamomile tea",
        price: 5.99,
        store: "health store",
        brand: "earth's best",
      },
      {
        name: "black tea",
        price: 4.49,
        store: "local market",
        brand: "classic brew",
      },
      {
        name: "herbal tea",
        price: 5.49,
        store: "gourmet grocery",
        brand: "calm blend",
      },
    ],
    juice: [
      {
        name: "orange juice",
        price: 3.99,
        store: "super center",
        brand: "fresh squeeze",
      },
      {
        name: "organic apple juice",
        price: 5.49,
        store: "health store",
        brand: "earth's best",
      },
      {
        name: "cranberry juice",
        price: 4.99,
        store: "local market",
        brand: "tart delight",
      },
      {
        name: "pomegranate juice",
        price: 6.49,
        store: "gourmet grocery",
        brand: "ruby sip",
      },
    ],
    soda: [
      {
        name: "cola soda",
        price: 2.99,
        store: "super center",
        brand: "fizzy pop",
      },
      {
        name: "organic ginger ale",
        price: 4.49,
        store: "health store",
        brand: "earth's best",
      },
      {
        name: "lemon lime soda",
        price: 3.49,
        store: "local market",
        brand: "citrus fizz",
      },
      {
        name: "root beer",
        price: 3.99,
        store: "gourmet grocery",
        brand: "classic fizz",
      },
    ],
    water: [
      {
        name: "spring water",
        price: 1.99,
        store: "super center",
        brand: "pure flow",
      },
      {
        name: "organic mineral water",
        price: 2.99,
        store: "health store",
        brand: "earth's best",
      },
      {
        name: "sparkling water",
        price: 2.49,
        store: "local market",
        brand: "bubbly spring",
      },
      {
        name: "flavored sparkling water",
        price: 3.49,
        store: "gourmet grocery",
        brand: "zesty bubbles",
      },
    ],
    // snacks
    chips: [
      {
        name: "potato chips",
        price: 2.99,
        store: "super center",
        brand: "crisp bite",
      },
      {
        name: "organic tortilla chips",
        price: 3.99,
        store: "health store",
        brand: "earth's best",
      },
      {
        name: "kettle chips",
        price: 3.49,
        store: "local market",
        brand: "crunchy delight",
      },
      {
        name: "bbq chips",
        price: 3.29,
        store: "gourmet grocery",
        brand: "smoky flavor",
      },
    ],
    nuts: [
      {
        name: "roasted almonds",
        price: 5.99,
        store: "super center",
        brand: "nutty crunch",
      },
      {
        name: "organic cashews",
        price: 7.99,
        store: "health store",
        brand: "earth's best",
      },
      {
        name: "mixed nuts",
        price: 6.49,
        store: "local market",
        brand: "nut mix",
      },
      {
        name: "pistachios",
        price: 6.99,
        store: "gourmet grocery",
        brand: "green gems",
      },
    ],
    popcorn: [
      {
        name: "butter popcorn",
        price: 2.99,
        store: "super center",
        brand: "pop delight",
      },
      {
        name: "organic kettle corn",
        price: 3.99,
        store: "health store",
        brand: "earth's best",
      },
      {
        name: "cheese popcorn",
        price: 3.49,
        store: "local market",
        brand: "savory pop",
      },
      {
        name: "caramel popcorn",
        price: 4.49,
        store: "gourmet grocery",
        brand: "sweet pop",
      },
    ],
    crackers: [
      {
        name: "whole grain crackers",
        price: 3.49,
        store: "super center",
        brand: "crisp bite",
      },
      {
        name: "organic rice crackers",
        price: 4.49,
        store: "health store",
        brand: "earth's best",
      },
      {
        name: "cheese crackers",
        price: 3.99,
        store: "local market",
        brand: "savory crunch",
      },
      {
        name: "herb crackers",
        price: 4.29,
        store: "gourmet grocery",
        brand: "flavored crisp",
      },
    ],
    pretzels: [
      {
        name: "salted pretzels",
        price: 2.99,
        store: "super center",
        brand: "twist crunch",
      },
      {
        name: "organic honey wheat pretzels",
        price: 4.49,
        store: "health store",
        brand: "earth's best",
      },
      {
        name: "mini pretzels",
        price: 3.49,
        store: "local market",
        brand: "tiny twist",
      },
      {
        name: "chocolate pretzels",
        price: 4.99,
        store: "gourmet grocery",
        brand: "sweet twist",
      },
    ],
    // frozen
    pizza: [
      {
        name: "pepperoni pizza",
        price: 6.99,
        store: "super center",
        brand: "frosty slice",
      },
      {
        name: "organic margherita pizza",
        price: 8.99,
        store: "health store",
        brand: "earth's best",
      },
      {
        name: "cheese pizza",
        price: 5.99,
        store: "local market",
        brand: "classic crust",
      },
      {
        name: "veggie pizza",
        price: 7.49,
        store: "gourmet grocery",
        brand: "green pie",
      },
    ],
    icecream: [
      {
        name: "vanilla ice cream",
        price: 4.99,
        store: "super center",
        brand: "creamy scoop",
      },
      {
        name: "organic chocolate ice cream",
        price: 6.49,
        store: "health store",
        brand: "earth's best",
      },
      {
        name: "strawberry ice cream",
        price: 5.49,
        store: "local market",
        brand: "berry chill",
      },
      {
        name: "mint chip ice cream",
        price: 5.99,
        store: "gourmet grocery",
        brand: "cool mint",
      },
    ],
    fries: [
      {
        name: "crinkle cut fries",
        price: 3.49,
        store: "super center",
        brand: "crisp fry",
      },
      {
        name: "organic sweet potato fries",
        price: 4.99,
        store: "health store",
        brand: "earth's best",
      },
      {
        name: "shoestring fries",
        price: 3.99,
        store: "local market",
        brand: "thin crisp",
      },
      {
        name: "waffle fries",
        price: 4.49,
        store: "gourmet grocery",
        brand: "grid crunch",
      },
    ],
    nuggets: [
      {
        name: "chicken nuggets",
        price: 4.99,
        store: "super center",
        brand: "crisp bite",
      },
      {
        name: "organic chicken nuggets",
        price: 6.49,
        store: "health store",
        brand: "earth's best",
      },
      {
        name: "spicy nuggets",
        price: 5.49,
        store: "local market",
        brand: "hot crunch",
      },
      {
        name: "veggie nuggets",
        price: 5.99,
        store: "gourmet grocery",
        brand: "green bite",
      },
    ],
    vegetables: [
      {
        name: "frozen peas",
        price: 2.99,
        store: "super center",
        brand: "frosty green",
      },
      {
        name: "organic mixed vegetables",
        price: 3.99,
        store: "health store",
        brand: "earth's best",
      },
      {
        name: "frozen corn",
        price: 2.49,
        store: "local market",
        brand: "sweet kernel",
      },
      {
        name: "frozen spinach",
        price: 3.49,
        store: "gourmet grocery",
        brand: "green freeze",
      },
    ],
    // pantry
    pasta: [
      {
        name: "spaghetti pasta",
        price: 2.49,
        store: "super center",
        brand: "italian staple",
      },
      {
        name: "organic penne pasta",
        price: 3.99,
        store: "health store",
        brand: "earth's best",
      },
      {
        name: "fusilli pasta",
        price: 2.99,
        store: "local market",
        brand: "twist delight",
      },
      {
        name: "ravioli pasta",
        price: 4.49,
        store: "gourmet grocery",
        brand: "filled bite",
      },
    ],
    rice: [
      {
        name: "basmati rice",
        price: 3.99,
        store: "super center",
        brand: "aromatic grain",
      },
      {
        name: "organic brown rice",
        price: 4.99,
        store: "health store",
        brand: "earth's best",
      },
      {
        name: "jasmine rice",
        price: 3.49,
        store: "local market",
        brand: "fragrant grain",
      },
      {
        name: "wild rice",
        price: 5.99,
        store: "gourmet grocery",
        brand: "nutty blend",
      },
    ],
    beans: [
      {
        name: "black beans",
        price: 2.49,
        store: "super center",
        brand: "hearty pick",
      },
      {
        name: "organic kidney beans",
        price: 3.49,
        store: "health store",
        brand: "earth's best",
      },
      {
        name: "pinto beans",
        price: 2.99,
        store: "local market",
        brand: "savory bean",
      },
      {
        name: "chickpeas",
        price: 3.29,
        store: "gourmet grocery",
        brand: "nutty legume",
      },
    ],
    oil: [
      {
        name: "olive oil",
        price: 6.99,
        store: "super center",
        brand: "mediterranean gold",
      },
      {
        name: "organic coconut oil",
        price: 8.49,
        store: "health store",
        brand: "earth's best",
      },
      {
        name: "avocado oil",
        price: 7.99,
        store: "gourmet grocery",
        brand: "green essence",
      },
      {
        name: "canola oil",
        price: 5.49,
        store: "local market",
        brand: "light fry",
      },
    ],
    flour: [
      {
        name: "all-purpose flour",
        price: 2.99,
        store: "super center",
        brand: "baker's base",
      },
      {
        name: "organic whole wheat flour",
        price: 4.49,
        store: "health store",
        brand: "earth's best",
      },
      {
        name: "almond flour",
        price: 6.99,
        store: "gourmet grocery",
        brand: "nutty bake",
      },
      {
        name: "bread flour",
        price: 3.99,
        store: "local market",
        brand: "strong rise",
      },
    ],
    // condiments
    ketchup: [
      {
        name: "classic ketchup",
        price: 2.99,
        store: "super center",
        brand: "tangy sauce",
      },
      {
        name: "organic ketchup",
        price: 3.99,
        store: "health store",
        brand: "earth's best",
      },
      {
        name: "spicy ketchup",
        price: 3.49,
        store: "local market",
        brand: "hot kick",
      },
      {
        name: "no-sugar ketchup",
        price: 4.49,
        store: "gourmet grocery",
        brand: "pure tomato",
      },
    ],
    mustard: [
      {
        name: "yellow mustard",
        price: 2.49,
        store: "super center",
        brand: "classic spread",
      },
      {
        name: "organic dijon mustard",
        price: 3.99,
        store: "health store",
        brand: "earth's best",
      },
      {
        name: "spicy brown mustard",
        price: 3.29,
        store: "local market",
        brand: "bold flavor",
      },
      {
        name: "honey mustard",
        price: 3.49,
        store: "gourmet grocery",
        brand: "sweet zing",
      },
    ],
    mayo: [
      {
        name: "classic mayonnaise",
        price: 3.49,
        store: "super center",
        brand: "creamy spread",
      },
      {
        name: "organic avocado mayo",
        price: 4.99,
        store: "health store",
        brand: "earth's best",
      },
      {
        name: "spicy mayo",
        price: 3.99,
        store: "local market",
        brand: "hot cream",
      },
      {
        name: "vegan mayo",
        price: 4.49,
        store: "gourmet grocery",
        brand: "plant spread",
      },
    ],
    salsa: [
      {
        name: "mild salsa",
        price: 3.49,
        store: "super center",
        brand: "fiesta dip",
      },
      {
        name: "organic medium salsa",
        price: 4.99,
        store: "health store",
        brand: "earth's best",
      },
      {
        name: "spicy salsa",
        price: 3.99,
        store: "local market",
        brand: "hot fiesta",
      },
      {
        name: "pineapple salsa",
        price: 4.49,
        store: "gourmet grocery",
        brand: "tropical dip",
      },
    ],
    sauce: [
      {
        name: "soy sauce",
        price: 3.49,
        store: "super center",
        brand: "asian flavor",
      },
      {
        name: "organic teriyaki sauce",
        price: 4.99,
        store: "health store",
        brand: "earth's best",
      },
      {
        name: "hot sauce",
        price: 3.99,
        store: "local market",
        brand: "fiery kick",
      },
      {
        name: "bbq sauce",
        price: 4.49,
        store: "gourmet grocery",
        brand: "smoky glaze",
      },
    ],
    // household
    detergent: [
      {
        name: "laundry detergent",
        price: 6.99,
        store: "super center",
        brand: "clean wash",
      },
      {
        name: "organic dish detergent",
        price: 4.99,
        store: "health store",
        brand: "earth's best",
      },
      {
        name: "scented detergent",
        price: 7.49,
        store: "local market",
        brand: "fresh clean",
      },
      {
        name: "hypoallergenic detergent",
        price: 8.49,
        store: "gourmet grocery",
        brand: "gentle wash",
      },
    ],
    soap: [
      {
        name: "hand soap",
        price: 2.99,
        store: "super center",
        brand: "soft touch",
      },
      {
        name: "organic bar soap",
        price: 3.99,
        store: "health store",
        brand: "earth's best",
      },
      {
        name: "liquid dish soap",
        price: 3.49,
        store: "local market",
        brand: "sparkle clean",
      },
      {
        name: "lavender soap",
        price: 4.49,
        store: "gourmet grocery",
        brand: "aroma wash",
      },
    ],
    tissue: [
      {
        name: "facial tissue",
        price: 2.49,
        store: "super center",
        brand: "soft touch",
      },
      {
        name: "organic tissue",
        price: 3.49,
        store: "health store",
        brand: "earth's best",
      },
      {
        name: "toilet tissue",
        price: 4.99,
        store: "local market",
        brand: "comfort roll",
      },
      {
        name: "recycled tissue",
        price: 3.99,
        store: "gourmet grocery",
        brand: "eco soft",
      },
    ],
    towel: [
      {
        name: "paper towels",
        price: 3.99,
        store: "super center",
        brand: "absorb plus",
      },
      {
        name: "organic cotton towels",
        price: 5.99,
        store: "health store",
        brand: "earth's best",
      },
      {
        name: "kitchen towels",
        price: 4.49,
        store: "local market",
        brand: "clean swipe",
      },
      {
        name: "recycled paper towels",
        price: 4.99,
        store: "gourmet grocery",
        brand: "eco wipe",
      },
    ],
    sponge: [
      {
        name: "kitchen sponge",
        price: 2.49,
        store: "super center",
        brand: "scrub easy",
      },
      {
        name: "organic cellulose sponge",
        price: 3.49,
        store: "health store",
        brand: "earth's best",
      },
      {
        name: "non-scratch sponge",
        price: 2.99,
        store: "local market",
        brand: "gentle scrub",
      },
      {
        name: "heavy duty sponge",
        price: 3.99,
        store: "gourmet grocery",
        brand: "tough clean",
      },
    ],
    // personal care
    shampoo: [
      {
        name: "hydrating shampoo",
        price: 5.99,
        store: "super center",
        brand: "soft locks",
      },
      {
        name: "organic herbal shampoo",
        price: 7.99,
        store: "health store",
        brand: "earth's best",
      },
      {
        name: "dandruff shampoo",
        price: 6.49,
        store: "local market",
        brand: "clear scalp",
      },
      {
        name: "volumizing shampoo",
        price: 6.99,
        store: "gourmet grocery",
        brand: "full hair",
      },
    ],
    conditioner: [
      {
        name: "moisturizing conditioner",
        price: 5.99,
        store: "super center",
        brand: "silky touch",
      },
      {
        name: "organic conditioner",
        price: 7.99,
        store: "health store",
        brand: "earth's best",
      },
      {
        name: "repair conditioner",
        price: 6.49,
        store: "local market",
        brand: "healthy hair",
      },
      {
        name: "color-safe conditioner",
        price: 6.99,
        store: "gourmet grocery",
        brand: "vibrant lock",
      },
    ],
    toothpaste: [
      {
        name: "whitening toothpaste",
        price: 3.99,
        store: "super center",
        brand: "bright smile",
      },
      {
        name: "organic herbal toothpaste",
        price: 5.49,
        store: "health store",
        brand: "earth's best",
      },
      {
        name: "fluoride toothpaste",
        price: 3.49,
        store: "local market",
        brand: "clean teeth",
      },
      {
        name: "sensitive toothpaste",
        price: 4.99,
        store: "gourmet grocery",
        brand: "gentle care",
      },
    ],
    lotion: [
      {
        name: "moisturizing lotion",
        price: 4.99,
        store: "super center",
        brand: "soft skin",
      },
      {
        name: "organic aloe lotion",
        price: 6.49,
        store: "health store",
        brand: "earth's best",
      },
      {
        name: "scented lotion",
        price: 5.49,
        store: "local market",
        brand: "aroma glow",
      },
      {
        name: "unscented lotion",
        price: 5.99,
        store: "gourmet grocery",
        brand: "pure care",
      },
    ],
    deodorant: [
      {
        name: "roll-on deodorant",
        price: 3.99,
        store: "super center",
        brand: "fresh day",
      },
      {
        name: "organic deodorant",
        price: 5.49,
        store: "health store",
        brand: "earth's best",
      },
      {
        name: "spray deodorant",
        price: 4.49,
        store: "local market",
        brand: "cool mist",
      },
      {
        name: "natural deodorant",
        price: 5.99,
        store: "gourmet grocery",
        brand: "pure scent",
      },
    ],
    // baby products
    diapers: [
      {
        name: "newborn diapers",
        price: 8.99,
        store: "super center",
        brand: "soft care",
      },
      {
        name: "organic diapers",
        price: 10.99,
        store: "health store",
        brand: "earth's best",
      },
      {
        name: "overnight diapers",
        price: 9.49,
        store: "local market",
        brand: "sleep tight",
      },
      {
        name: "pull-up diapers",
        price: 9.99,
        store: "gourmet grocery",
        brand: "easy fit",
      },
    ],
    wipes: [
      {
        name: "baby wipes",
        price: 3.99,
        store: "super center",
        brand: "gentle clean",
      },
      {
        name: "organic baby wipes",
        price: 5.49,
        store: "health store",
        brand: "earth's best",
      },
      {
        name: "sensitive wipes",
        price: 4.49,
        store: "local market",
        brand: "soft touch",
      },
      {
        name: "flushable wipes",
        price: 4.99,
        store: "gourmet grocery",
        brand: "easy flush",
      },
    ],
    formula: [
      {
        name: "infant formula",
        price: 19.99,
        store: "super center",
        brand: "baby nourish",
      },
      {
        name: "organic formula",
        price: 24.99,
        store: "health store",
        brand: "earth's best",
      },
      {
        name: "sensitive formula",
        price: 22.49,
        store: "local market",
        brand: "gentle feed",
      },
      {
        name: "soy formula",
        price: 21.99,
        store: "gourmet grocery",
        brand: "plant nourish",
      },
    ],
    babyfood: [
      {
        name: "apple puree",
        price: 2.49,
        store: "super center",
        brand: "tiny bites",
      },
      {
        name: "organic carrot puree",
        price: 3.49,
        store: "health store",
        brand: "earth's best",
      },
      {
        name: "banana puree",
        price: 2.99,
        store: "local market",
        brand: "sweet spoon",
      },
      {
        name: "pea puree",
        price: 3.29,
        store: "gourmet grocery",
        brand: "green bite",
      },
    ],
    lotion: [
      {
        name: "baby lotion",
        price: 4.99,
        store: "super center",
        brand: "soft baby",
      },
      {
        name: "organic baby lotion",
        price: 6.49,
        store: "health store",
        brand: "earth's best",
      },
      {
        name: "calming lotion",
        price: 5.49,
        store: "local market",
        brand: "gentle touch",
      },
      {
        name: "sensitive baby lotion",
        price: 5.99,
        store: "gourmet grocery",
        brand: "pure care",
      },
    ],
    // pet supplies
    dogfood: [
      {
        name: "dry dog food",
        price: 12.99,
        store: "super center",
        brand: "happy pup",
      },
      {
        name: "organic dog food",
        price: 16.99,
        store: "health store",
        brand: "earth's best",
      },
      {
        name: "wet dog food",
        price: 14.49,
        store: "local market",
        brand: "tasty bite",
      },
      {
        name: "grain-free dog food",
        price: 15.99,
        store: "gourmet grocery",
        brand: "pure pet",
      },
    ],
    catfood: [
      {
        name: "dry cat food",
        price: 11.99,
        store: "super center",
        brand: "feline feast",
      },
      {
        name: "organic cat food",
        price: 15.99,
        store: "health store",
        brand: "earth's best",
      },
      {
        name: "wet cat food",
        price: 13.49,
        store: "local market",
        brand: "purr delight",
      },
      {
        name: "grain-free cat food",
        price: 14.99,
        store: "gourmet grocery",
        brand: "pure feline",
      },
    ],
    treats: [
      {
        name: "dog treats",
        price: 4.99,
        store: "super center",
        brand: "happy chew",
      },
    ],
  };

  // Return specific mock data if available, otherwise generic results
  if (mockData[formattedName]) {
    return mockData[formattedName];
  }

  // Generic mock results for items not in our specific list
  return [];
};
