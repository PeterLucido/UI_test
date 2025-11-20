# Rewards Program UI (React)

A small React app that calculates and displays customer reward points based on transaction history over a three‑month period.

## Rules

For each **individual transaction**:

- **2 points per $1 spent over $100**
- **1 point per $1 spent between $50 and $100**
- $50 or less earns **0 points**

Example:

A $120 purchase earns:

- Over $100: 20 × 2 = 40
- Between $50–$100: 50 × 1 = 50  
**Total = 90 points**

---

## Features

- React JS (no TypeScript)
- Simulated asynchronous API call (fake fetch with `setTimeout`)
- No Redux
- Demonstration dataset covering 3 months with edge cases
- Reward points per customer:
  - per month
  - total across all months
- Expandable, scrollable, **draggable‑resizable** Transactions panel
- Inline breakdown for each transaction (shows how points were calculated)
- Custom favicon / tab icon

---

## Tech Stack

- React (Vite)
- Plain JavaScript
- CSS (no frameworks)

---

## Project Structure

```text
src/
  api/
    rewardsApi.js          # Fake async API + transaction dataset
  utils/
    rewards.js             # Reward calculation + monthly report logic
  components/
    RewardsTable.jsx       # Monthly + total points table
    TransactionsPanel.jsx  # Resizable scroll panel with breakdown
  App.jsx                  # Fetch data, build report, render UI
  main.jsx
public/
  favicon.svg              # App icon
index.html

```

## How It Works

1. **Transactions are fetched asynchronously**
   - `fetchTransactions()` returns a Promise after a delay.
2. **Each transaction is scored**
   - `calcPoints(amount)` computes reward points per transaction.
   - `calcBreakdown(amount)` returns readable breakdown parts.
3. **Transactions are grouped**
   - By **customer**
   - By **month**
4. UI renders:
   - One row per customer
   - One column per month
   - A final total column

---

## Running Locally

### 1. Install dependencies

npm install

### 2. Start dev server

npm run dev

Open:

http://localhost:5173

---

## Dataset Notes

The demo dataset includes:

- Multiple customers
- Multiple transactions per month
- Edge cases:
  - under $50
  - exactly $50
  - exactly $100
  - just over $100
  - large purchases

This ensures the rules are clearly demonstrated.

---

## Assumptions

- Reward points are awarded **per transaction**, not per monthly total.
- Month grouping uses the transaction date `"YYYY-MM"`.

---

## Possible Enhancements

- Sorting customers by month or total points
- Filter transactions by customer
- Chart summary per month
- Persist data via real API

---

## Author

Built for the UI Developer coding challenge.
