(() => {
  const form = document.querySelector("#contact-form");
  if (!form) return;
  const status = document.querySelector("#form-status");
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) {
      status.textContent = "Please check the highlighted fields and try again.";
      status.setAttribute("role", "alert");
      return;
    }
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    status.textContent = `Thank you, ${name}! The form is validated. To receive messages, connect this form to a backend or form service.`;
    status.setAttribute("role", "status");
    form.reset();
  });
})();
