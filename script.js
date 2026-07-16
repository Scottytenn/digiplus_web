const quoteForm = document.querySelector("#quoteForm");
const formNote = document.querySelector("#formNote");

quoteForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = new FormData(quoteForm);
  const name = data.get("name");
  const phone = data.get("phone");
  const email = data.get("email");
  const suburb = data.get("suburb") || "Not provided";
  const message = data.get("message");

  const subject = encodeURIComponent(`Quote request from ${name}`);
  const body = encodeURIComponent(
    `New quote request from the website\n\n` +
      `Name: ${name}\n` +
      `Phone: ${phone}\n` +
      `Email: ${email}\n` +
      `Suburb: ${suburb}\n\n` +
      `Job Details:\n${message}`
  );

  formNote.textContent = "Opening an email draft...";
  window.location.href = `mailto:quotes@digiplus.net.au?subject=${subject}&body=${body}`;
});
