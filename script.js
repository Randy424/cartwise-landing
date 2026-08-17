document.querySelectorAll(".waitlist-form").forEach((form) => {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const status = document.getElementById("form-status");
    const button = form.querySelector("button");
    const originalLabel = button.textContent;

    button.disabled = true;
    button.textContent = "Joining…";

    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });

      if (response.ok) {
        form.reset();
        if (status) status.textContent = "You're on the list! 🦉";
      } else {
        if (status) status.textContent = "Something went wrong — please try again.";
      }
    } catch (err) {
      if (status) status.textContent = "Something went wrong — please try again.";
    } finally {
      button.disabled = false;
      button.textContent = originalLabel;
    }
  });
});
