const feedbackForms = document.querySelectorAll(".feedback-form");

feedbackForms.forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    alert("Thanks for your feedback! We will use it to improve the store.");
    form.reset();
  });
});
