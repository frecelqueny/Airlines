document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("passengerForm");
  const btn = document.getElementById("submitPassenger");

  btn.addEventListener("click", () => {
    if (form.checkValidity()) {
      const passenger = {
        fullName: form.fullName.value.trim(),
        age: form.age.value.trim(),
        passport: form.passport.value.trim()
      };

      // Save passenger info
      let passengers = JSON.parse(localStorage.getItem('passengers') || '[]');
      passengers.push(passenger);
      localStorage.setItem('passengers', JSON.stringify(passengers));

      alert("Passenger information saved successfully!");
      window.location.href = "summary.html";
    } else {
      form.reportValidity();
    }
  });
});