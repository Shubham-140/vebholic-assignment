# Invoicing App

A simple invoicing app built with React, Vite, and Tailwind CSS.

## Features

- Create invoices with 7 interdependent fields: Qty, Price, Discount %, Discount, Tax %, Tax, and Total Price
- Changing any field automatically recalculates the dependent fields
- Inline edit any row in the invoice table
- Empty state when no invoices exist
- Quantity validation (prevents submitting with qty ≤ 0)
- Percentage clamping (0–100%) and negative value guards
- Responsive design

## Tech Stack

- React 18
- Vite
- Tailwind CSS

## Getting Started

    npm install
    npm run dev

Open http://localhost:5173 in your browser.

## Build

    npm run build

## State Management

The app uses exactly 3 React useState hooks:

1. form — the invoice being created (draft)
2. invoices — all submitted invoices
3. editingRow — the row currently being inline-edited

## Project Structure

    src/
      App.jsx
      main.jsx
      index.css
      utils/
        calculations.js