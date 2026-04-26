# Movie Ticket Booking System 🍿

A backend logic simulation for a movie ticket booking application like BookMyShow. It calculates available seats, expected revenue, and premium seat availability.

## 🚀 Features
- Filters out already booked seats to find available ones.
- Calculates the total expected revenue from available seats using `reduce()`.
- Checks if any premium seats (price > 150) are still available using `some()`.
- Merges movie details with the final booking report using the Spread Operator.

## 🧠 Concepts Used
- Array Methods (`filter`, `reduce`, `some`)
- Arrow Functions
- Object Spread Operator (`...`)

## 🛠️ How to Run
Run the JavaScript file using Node.js:
```bash
node app.js
