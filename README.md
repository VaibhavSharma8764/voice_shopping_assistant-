# 🛒 Voice Command Shopping Assistant

A **voice-enabled shopping assistant** that allows users to **search, add, remove, and manage shopping list items** using natural language commands. Built using **Web Speech API** for voice recognition.

---

## ✅ Features

- 🎤 **Voice Commands** – Search, add, remove, and clear items using speech.
- 🔍 **Price Filters** – Search products with conditions like `under 5`, `below 10`.
- 🛍 **Shopping List Management** – Add, view, and remove items easily.
- 📦 **Mock Product Data** – Large dataset in `mock-data.js` with 4 store types.
- 💾 **Persistent Storage** – Shopping list stored in **LocalStorage**.

---

## ✅ Tech Stack

- **HTML**, **CSS**, **JavaScript**
- **Web Speech API** (Voice Recognition)
- **LocalStorage** (Shopping History)
- **Custom Mock Data** (`mock-data.js`)
- **Custom Categories Data** (`categories-data.js`)

---

## ✅ Project Structure

project-root/
│
├── index.html # Main UI
├── style.css # Styling
├── app.js # Core logic
├── mock-data.js # Mock product dataset
├── translations.js # Language support (optional)
└── utils.js # Helper functions (voice status, speak)

---

## ✅ How It Works (Approach)

1. **Voice Input** – The user speaks a command like:
   - `find milk under 5`
   - `add apples to my list`
2. **Speech Recognition** – Converts speech to text using **Web Speech API**.
3. **Command Processing**:
   - Detects **action** (`find`, `add`, `remove`, `show`, `clear`).
   - Extracts **item name** (e.g., `milk`, `apples`).
   - Identifies **price filter** (`under 5`, `below 10`).
4. **Search in Mock Data**:
   - Looks for matching items in `mock-data.js`.
   - Applies price filtering if specified.
5. **Output Display**:
   - Shows product results or updates shopping list.
6. **Persistent Storage**:
   - Shopping list is saved in **LocalStorage** for future sessions.

---

## ✅ All Possible Voice Commands

### **🔍 Search Commands**

- `find milk`
- `search for apples`
- `show me bananas under 5`
- `find bread below 10`
- `search for cheese under 15`

### **➕ Add to List**

- `add milk to my list`
- `add 2 apples to my shopping list`
- `put bananas in my list`
- `add bread`
- `add chocolate under 5 to list`

### **➖ Remove from List**

- `remove milk`
- `delete apples from my list`
- `take out bread`
- `remove bananas from shopping list`

### **📜 Show List**

- `show my shopping list`
- `display all items`
- `what's in my cart`
- `read my shopping list`

### **🗑 Clear List**

- `clear my list`
- `empty shopping list`
- `remove everything from my list`

---

## ✅ Mock Data Format

Stored in `mock-data.js`:

```javascript
{
  apple: [
    { name: "red delicious apples", price: 3.99, store: "local market", brand: "nature's pick" },
    { name: "granny smith apples", price: 4.49, store: "super center", brand: "green harvest" }
  ],
  banana: [
    { name: "organic bananas", price: 2.49, store: "health store", brand: "earth's best" }
  ]
}
```
