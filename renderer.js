// renderer.js
const db = require("./db");
const axios = require("axios");

function updateStatus() {
  document.getElementById("status").innerText =
    navigator.onLine ? "Online" : "Offline";
}

setInterval(updateStatus, 1000);

function addProduct() {
  let name = document.getElementById("name").value;
  let qty = document.getElementById("qty").value;
  let price = document.getElementById("price").value;

  db.run(
    `INSERT INTO products(name, quantity, price, synced) VALUES(?,?,?,0)`,
    [name, qty, price]
  );

  alert("Saved Locally");
}

function loadProducts() {
  db.all("SELECT * FROM products", [], (err, rows) => {
    let list = document.getElementById("list");
    list.innerHTML = "";

    rows.forEach((item) => {
      list.innerHTML += `
        <li>${item.name} | Qty: ${item.quantity} | ₹${item.price} | Synced: ${item.synced}</li>
      `;
    });
  });
}

async function syncData() {
  if (!navigator.onLine) return;

  db.all("SELECT * FROM products WHERE synced = 0", [], async (err, rows) => {
    for (let item of rows) {
      try {
        await axios.post("http://localhost:5000/products", item);

        db.run("UPDATE products SET synced = 1 WHERE id = ?", [item.id]);
      } catch (error) {
        console.log("Sync Failed");
      }
    }
  });
}

setInterval(syncData, 10000);