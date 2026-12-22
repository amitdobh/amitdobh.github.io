document.addEventListener("DOMContentLoaded", () => {
  const notifyBtn = document.getElementById("notify-btn");
  const statusMsg = document.getElementById("status-msg");

  if (notifyBtn && statusMsg) {
    notifyBtn.addEventListener("click", () => {
      statusMsg.textContent = "Thanks! Check back soon for DelveGrid updates.";
      notifyBtn.disabled = true;
      notifyBtn.style.opacity = "0.6";
      notifyBtn.textContent = "Subscribed";
    });
  }
});
