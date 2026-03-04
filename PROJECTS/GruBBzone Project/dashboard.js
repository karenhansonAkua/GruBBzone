
// Simulated data
const orders = [
  { id: 1, customer: "Jeff", food: "Jollof Rice", status: "New", vendor: "Kenkey Joint", rider: "Kwame" },
  { id: 2, customer: "Ama", food: "Pizza", status: "Preparing", vendor: "Pizza Place", rider: "Kwame" },
  { id: 3, customer: "Kojo", food: "Fried Rice", status: "Ready", vendor: "Kenkey Joint", rider: "Akosua" }
];

// Render orders with interactions
function renderOrders(containerId, role) {
  const container = document.getElementById(containerId);
  const user = role === "vendor" ? localStorage.getItem("vendorName") : localStorage.getItem("riderName");
  const relevantOrders = orders.filter(o => o[role] === user);

  container.innerHTML = relevantOrders.map(order => `
    <div class="card fade-in" style="margin-bottom: 16px;">
      <p><strong>Customer:</strong> ${order.customer}</p>
      <p><strong>Food:</strong> ${order.food}</p>
      <p><strong>Status:</strong> <span class="badge">${order.status}</span></p>
      ${role === "rider" 
        ? `<button onclick="notifyCustomer('${order.customer}')">On My Way</button>
           <button onclick="confirmDelivery(${order.id}, '${order.customer}')">Mark Delivered</button>`
        : `<button onclick="updateStatus(${order.id})">Update Status</button>`}
    </div>
  `).join("");
}

// Status updates
function updateStatus(orderId) {
  alert("Order #" + orderId + " status updated (mock).");
}

function confirmDelivery(orderId, customer) {
  alert("Order #" + orderId + " marked as delivered.");
  alert("Message sent to " + customer + ": 'Your order has been delivered. Thank you for using GruBBzone!'");
}

function notifyCustomer(name) {
  alert("Message sent to " + name + ": 'Hey, your food is on the way! 🛵🍱'");
}

function toggleAvailability(el) {
  const status = el.checked ? "Available" : "Busy";
  document.getElementById("statusLabel").innerText = status;
  alert("Rider is now marked as: " + status);
}

// Init
if (document.getElementById("vendor-orders")) {
  renderOrders("vendor-orders", "vendor");
} else if (document.getElementById("rider-orders")) {
  renderOrders("rider-orders", "rider");
}
