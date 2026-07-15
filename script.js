// Base URL of the backend API — change if your backend runs elsewhere
const API_URL = "http://localhost:5000/api/products";

const form = document.getElementById("product-form");
const productIdField = document.getElementById("product-id");
const nameField = document.getElementById("name");
const descriptionField = document.getElementById("description");
const priceField = document.getElementById("price");
const quantityField = document.getElementById("quantity");
const submitBtn = document.getElementById("submit-btn");
const cancelBtn = document.getElementById("cancel-btn");
const formTitle = document.getElementById("form-title");
const productsList = document.getElementById("products-list");
const statusMessage = document.getElementById("status-message");

// Fetch and display all products
async function fetchProducts() {
  try {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error("Failed to fetch products");
    const products = await res.json();
    renderProducts(products);
  } catch (err) {
    showMessage(err.message, "error");
  }
}

// Render products dynamically into the grid
function renderProducts(products) {
  productsList.innerHTML = "";

  if (products.length === 0) {
    productsList.innerHTML = "<p>No products yet. Add one above.</p>";
    return;
  }

  products.forEach((product) => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <h3>${escapeHtml(product.name)}</h3>
      <p>${escapeHtml(product.description || "No description")}</p>
      <p class="price">$${product.price.toFixed(2)}</p>
      <p>Quantity: ${product.quantity}</p>
      <div class="card-actions">
        <button class="edit-btn" data-id="${product._id}">Edit</button>
        <button class="delete-btn" data-id="${product._id}">Delete</button>
      </div>
    `;
    productsList.appendChild(card);
  });

  // Attach event listeners for edit/delete buttons
  document.querySelectorAll(".edit-btn").forEach((btn) => {
    btn.addEventListener("click", () => startEdit(btn.dataset.id, products));
  });
  document.querySelectorAll(".delete-btn").forEach((btn) => {
    btn.addEventListener("click", () => deleteProduct(btn.dataset.id));
  });
}

// Handle form submission (create or update)
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const productData = {
    name: nameField.value.trim(),
    description: descriptionField.value.trim(),
    price: parseFloat(priceField.value),
    quantity: parseInt(quantityField.value) || 0,
  };

  const id = productIdField.value;

  try {
    let res;
    if (id) {
      res = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(productData),
      });
    } else {
      res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(productData),
      });
    }

    if (!res.ok) {
      const errData = await res.json();
      throw new Error(errData.error || "Something went wrong");
    }

    showMessage(id ? "Product updated successfully" : "Product added successfully", "success");
    resetForm();
    fetchProducts();
  } catch (err) {
    showMessage(err.message, "error");
  }
});

// Populate form with existing product data for editing
function startEdit(id, products) {
  const product = products.find((p) => p._id === id);
  if (!product) return;

  productIdField.value = product._id;
  nameField.value = product.name;
  descriptionField.value = product.description;
  priceField.value = product.price;
  quantityField.value = product.quantity;

  formTitle.textContent = "Edit Product";
  submitBtn.textContent = "Update Product";
  cancelBtn.classList.remove("hidden");
}

// Cancel edit mode and reset the form
cancelBtn.addEventListener("click", resetForm);

function resetForm() {
  form.reset();
  productIdField.value = "";
  formTitle.textContent = "Add New Product";
  submitBtn.textContent = "Add Product";
  cancelBtn.classList.add("hidden");
}

// Delete a product
async function deleteProduct(id) {
  if (!confirm("Are you sure you want to delete this product?")) return;

  try {
    const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    if (!res.ok) throw new Error("Failed to delete product");
    showMessage("Product deleted successfully", "success");
    fetchProducts();
  } catch (err) {
    showMessage(err.message, "error");
  }
}

// Show a status message
function showMessage(msg, type) {
  statusMessage.textContent = msg;
  statusMessage.className = type;
  setTimeout(() => {
    statusMessage.textContent = "";
    statusMessage.className = "";
  }, 3000);
}

// Basic HTML escaping to prevent injection when rendering text
function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

// Initial load
fetchProducts();
