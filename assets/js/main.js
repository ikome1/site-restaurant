(function () {
  const yearSpan = document.getElementById("year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear().toString();
  }

  const navLinks = document.querySelectorAll(".nav-links a");
  const navToggle = document.getElementById("nav-toggle");

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navToggle && navToggle.checked) {
        navToggle.checked = false;
      }
    });
  });

  const reservationForm = document.querySelector(".reservation-form");
  if (reservationForm) {
    reservationForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const formData = new FormData(reservationForm);
      const name = formData.get("name");
      const guests = formData.get("guests");
      alert(
        `Merci ${name || "cher client"} ! Nous confirmons la réception de votre demande pour ${guests || "vos"} convive(s). Nous revenons rapidement vers vous.`
      );
      reservationForm.reset();
    });
  }
})();
