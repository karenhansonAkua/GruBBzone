
document.addEventListener("DOMContentLoaded", function() {
  const statusBtn = document.getElementById("toggleStatus");
  let isAvailable = true;

  statusBtn.addEventListener("click", () => {
    isAvailable = !isAvailable;
    statusBtn.textContent = isAvailable ? "Available" : "Busy";
    statusBtn.style.backgroundColor = isAvailable ? "#28a745" : "#dc3545";
  });
});
