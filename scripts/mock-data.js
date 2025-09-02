// mock-data.js - Enhanced mock data for search results
export const getMockSearchResults = (itemName) => {
  const formattedName = itemName.toLowerCase();

  // Category-specific mock data
  const mockData = {
    // Fruits
    apple: [
      {
        name: "Red Delicious Apples",
        price: 3.99,
        store: "Local Market",
        brand: "nature's pick",
      },
      {
        name: "Granny Smith Apples",
        price: 4.49,
        store: "Super Center",
        brand: "green harvest",
      },
      {
        name: "Organic Gala Apples",
        price: 5.99,
        store: "Health Store",
        brand: "earth's best",
      },
      {
        name: "Fuji Apples",
        price: 4.29,
        store: "Farmers Market",
        brand: "sunshine farms",
      },
      {
        name: "Honeycrisp Apples",
        price: 6.99,
        store: "Gourmet Grocery",
        brand: "premium select",
      },
    ],
    banana: [
      {
        name: "Organic Bananas",
        price: 2.49,
        store: "Health Store",
        brand: "earth's best",
      },
      {
        name: "Conventional Bananas",
        price: 1.99,
        store: "Super Center",
        brand: "tropical sun",
      },
      {
        name: "Fair Trade Bananas",
        price: 3.29,
        store: "Local Market",
        brand: "equal exchange",
      },
      {
        name: "Baby Bananas",
        price: 4.99,
        store: "Specialty Store",
        brand: "exotic fruits",
      },
    ],
    orange: [
      {
        name: "Navel Oranges",
        price: 4.99,
        store: "Local Market",
        brand: "citrus grove",
      },
      {
        name: "Valencia Oranges",
        price: 5.49,
        store: "Super Center",
        brand: "sunshine farms",
      },
      {
        name: "Blood Oranges",
        price: 6.99,
        store: "Gourmet Grocery",
        brand: "mediterranean select",
      },
      {
        name: "Organic Oranges",
        price: 5.99,
        store: "Health Store",
        brand: "nature's promise",
      },
    ],
    mango: [
      {
        name: "Alphonso Mangoes",
        price: 8.99,
        store: "Specialty Store",
        brand: "indian king",
      },
      {
        name: "Ataulfo Mangoes",
        price: 7.49,
        store: "Local Market",
        brand: "tropical gold",
      },
      {
        name: "Tommy Atkins Mangoes",
        price: 5.99,
        store: "Super Center",
        brand: "caribbean sun",
      },
      {
        name: "Organic Mangoes",
        price: 9.99,
        store: "Health Store",
        brand: "earth's best",
      },
    ],
    watermelon: [
      {
        name: "Seedless Watermelon",
        price: 6.99,
        store: "Local Market",
        brand: "summer sweet",
      },
      {
        name: "Mini Watermelon",
        price: 4.99,
        store: "Super Center",
        brand: "personal size",
      },
      {
        name: "Organic Watermelon",
        price: 8.49,
        store: "Health Store",
        brand: "nature's promise",
      },
      {
        name: "Yellow Watermelon",
        price: 7.99,
        store: "Specialty Store",
        brand: "golden sweet",
      },
    ],

    // Vegetables
    tomato: [
      {
        name: "Vine-Ripened Tomatoes",
        price: 3.99,
        store: "Local Market",
        brand: "garden fresh",
      },
      {
        name: "Organic Cherry Tomatoes",
        price: 4.99,
        store: "Health Store",
        brand: "earth's best",
      },
      {
        name: "Heirloom Tomatoes",
        price: 6.99,
        store: "Farmers Market",
        brand: "heritage farms",
      },
      {
        name: "Roma Tomatoes",
        price: 3.49,
        store: "Super Center",
        brand: "italia select",
      },
    ],
    carrot: [
      {
        name: "Organic Baby Carrots",
        price: 2.99,
        store: "Health Store",
        brand: "earth's best",
      },
      {
        name: "Rainbow Carrots",
        price: 4.49,
        store: "Specialty Store",
        brand: "colorful harvest",
      },
      {
        name: "Conventional Carrots",
        price: 1.99,
        store: "Super Center",
        brand: "farm fresh",
      },
      {
        name: "Bunched Carrots with Tops",
        price: 3.29,
        store: "Farmers Market",
        brand: "local grower",
      },
    ],
    broccoli: [
      {
        name: "Organic Broccoli",
        price: 3.99,
        store: "Health Store",
        brand: "earth's best",
      },
      {
        name: "Broccoli Crowns",
        price: 2.99,
        store: "Super Center",
        brand: "fresh select",
      },
      {
        name: "Broccoli Florets",
        price: 4.49,
        store: "Local Market",
        brand: "ready to cook",
      },
      {
        name: "Broccolini",
        price: 5.99,
        store: "Specialty Store",
        brand: "gourmet greens",
      },
    ],

    // Dairy
    milk: [
      {
        name: "Organic Whole Milk",
        price: 5.99,
        store: "Health Store",
        brand: "organic valley",
      },
      {
        name: "2% Reduced Fat Milk",
        price: 4.49,
        store: "Super Center",
        brand: "dairy pure",
      },
      {
        name: "Lactose-Free Milk",
        price: 6.49,
        store: "Local Market",
        brand: "lactaid",
      },
      {
        name: "Almond Milk",
        price: 3.99,
        store: "Health Store",
        brand: "almond breeze",
      },
      {
        name: "Oat Milk",
        price: 4.99,
        store: "Specialty Store",
        brand: "oatly",
      },
    ],

    // ... (continue converting brand values to lowercase for all categories)
  };

  // Return specific mock data if available, otherwise generic results
  if (mockData[formattedName]) {
    return mockData[formattedName];
  }

  // Generic mock results for items not in our specific list
  return [
    {
      name: `${itemName}`,
      price: Math.floor(Math.random() * 10) + 1,
      store: "Local Market",
      brand: "local brand",
    },
    {
      name: `${itemName}`,
      price: Math.floor(Math.random() * 10) + 3,
      store: "Super Center",
      brand: "national brand",
    },
    {
      name: `${itemName}`,
      price: Math.floor(Math.random() * 10) + 5,
      store: "Health Store",
      brand: "earth's best",
    },
    {
      name: `Premium ${itemName}`,
      price: Math.floor(Math.random() * 15) + 8,
      store: "Gourmet Grocery",
      brand: "premium select",
    },
    {
      name: `Budget ${itemName}`,
      price: Math.floor(Math.random() * 5) + 1,
      store: "Discount Store",
      brand: "value choice",
    },
  ];
};
