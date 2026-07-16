const quoteForm = document.querySelector("#quoteForm");
const formNote = document.querySelector("#formNote");

quoteForm.addEventListener("submit", (event) => {
  formNote.textContent = "Sending your quote request...";
});
