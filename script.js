document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("inquiry-form");
  const statusMsg = document.getElementById("form-status");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const service = document.getElementById("service").value;
      const details = document.getElementById("details").value.trim();

      const recipient = "contact@delvegrid.com"; // Update with your email address
      const subject = encodeURIComponent(`DelveGrid Inquiry: ${service}`);
      const body = encodeURIComponent(
        `Name: ${name}\nWork Email: ${email}\nService: ${service}\n\nProject Details:\n${details}`
      );

      statusMsg.textContent = "Opening your email client with your pre-filled project details...";
      window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
    });
  }
});
