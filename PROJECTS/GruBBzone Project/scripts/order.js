
// Simulated Order Status Update with Notification
function updateOrderStatus(orderId, status) {
  const orderElement = document.getElementById(`order-${orderId}`);
  if (orderElement) {
    orderElement.querySelector('.status').innerText = status;
    notifyUser(`Order ${orderId} is now ${status}`);
  }
}

// Simulated Push Notification (Web only)
function notifyUser(message) {
  if (Notification.permission === "granted") {
    new Notification("GruBBzone", {
      body: message,
      icon: "assets/logo.png"
    });
  } else {
    alert(message);
  }
}

// Request permission on load
document.addEventListener("DOMContentLoaded", () => {
  if ("Notification" in window && Notification.permission !== "granted") {
    Notification.requestPermission();
  }
});

// GruBBcoin Wallet Stub (Local only)
function getWalletBalance() {
  return localStorage.getItem("grubbcoin") || 0;
}
function updateWallet(amount) {
  let current = parseInt(getWalletBalance());
  let updated = current + amount;
  localStorage.setItem("grubbcoin", updated);
  document.getElementById("walletDisplay").innerText = updated + " GruBBcoin";
}
