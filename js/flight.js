 // Sample data (replace with backend data if needed)
  const flights = [
  // --- Cebu City → Palawan City ---
  { date: "2025-10-14", time: "06:30", from: "Cebu City", to: "Palawan City", price: 3400, seats: 12, flightNo: "5J 550", hours: "1h 45m", fare: "Promo Fare" },
  { date: "2025-10-14", time: "08:00", from: "Cebu City", to: "Palawan City", price: 3500, seats: 8, flightNo: "5J 560", hours: "1h 45m", fare: "" },
  { date: "2025-10-14", time: "12:15", from: "Cebu City", to: "Palawan City", price: 3850, seats: 10, flightNo: "5J 562", hours: "1h 40m", fare: "" },
  { date: "2025-10-14", time: "15:00", from: "Cebu City", to: "Palawan City", price: 4000, seats: 6, flightNo: "5J 561", hours: "1h 40m", fare: "Promo Fare" },
  { date: "2025-10-14", time: "18:45", from: "Cebu City", to: "Palawan City", price: 4100, seats: 4, flightNo: "5J 563", hours: "1h 50m", fare: "" },

  // --- Palawan City → Cebu City ---
  { date: "2025-10-20", time: "07:10", from: "Palawan City", to: "Cebu City", price: 3500, seats: 9, flightNo: "5J 570", hours: "1h 45m", fare: "" },
  { date: "2025-10-20", time: "10:30", from: "Palawan City", to: "Cebu City", price: 3550, seats: 9, flightNo: "5J 571", hours: "1h 45m", fare: "" },
  { date: "2025-10-20", time: "13:15", from: "Palawan City", to: "Cebu City", price: 3900, seats: 7, flightNo: "5J 572", hours: "1h 40m", fare: "Promo Fare" },
  { date: "2025-10-20", time: "17:00", from: "Palawan City", to: "Cebu City", price: 4200, seats: 5, flightNo: "5J 573", hours: "1h 50m", fare: "" },

  // --- Manila → Cebu City ---
  { date: "2025-10-16", time: "05:45", from: "Manila", to: "Cebu City", price: 2800, seats: 15, flightNo: "PR 2841", hours: "1h 25m", fare: "Promo Fare" },
  { date: "2025-10-16", time: "09:30", from: "Manila", to: "Cebu City", price: 3100, seats: 10, flightNo: "5J 575", hours: "1h 30m", fare: "" },
  { date: "2025-10-16", time: "14:20", from: "Manila", to: "Cebu City", price: 3400, seats: 6, flightNo: "PR 2843", hours: "1h 25m", fare: "" },
  { date: "2025-10-16", time: "19:00", from: "Manila", to: "Cebu City", price: 3600, seats: 12, flightNo: "5J 580", hours: "1h 35m", fare: "Promo Fare" },

  // --- Cebu City → Manila ---
  { date: "2025-10-21", time: "06:00", from: "Cebu City", to: "Manila", price: 2900, seats: 10, flightNo: "5J 585", hours: "1h 25m", fare: "" },
  { date: "2025-10-21", time: "11:20", from: "Cebu City", to: "Manila", price: 3200, seats: 8, flightNo: "PR 2844", hours: "1h 30m", fare: "Promo Fare" },
  { date: "2025-10-21", time: "15:45", from: "Cebu City", to: "Manila", price: 3500, seats: 5, flightNo: "5J 590", hours: "1h 40m", fare: "" },
  { date: "2025-10-21", time: "20:30", from: "Cebu City", to: "Manila", price: 3750, seats: 11, flightNo: "PR 2845", hours: "1h 25m", fare: "" },

  // --- Davao → Manila ---
  { date: "2025-10-18", time: "07:15", from: "Davao", to: "Manila", price: 4200, seats: 9, flightNo: "5J 620", hours: "1h 50m", fare: "" },
  { date: "2025-10-18", time: "11:45", from: "Davao", to: "Manila", price: 4400, seats: 10, flightNo: "PR 2801", hours: "1h 55m", fare: "Promo Fare" },
  { date: "2025-10-18", time: "17:10", from: "Davao", to: "Manila", price: 4600, seats: 7, flightNo: "5J 625", hours: "1h 50m", fare: "" },

  // --- Manila → Davao ---
  { date: "2025-10-23", time: "06:45", from: "Manila", to: "Davao", price: 4000, seats: 13, flightNo: "5J 630", hours: "1h 55m", fare: "" },
  { date: "2025-10-23", time: "12:10", from: "Manila", to: "Davao", price: 4250, seats: 10, flightNo: "PR 2805", hours: "2h 00m", fare: "Promo Fare" },
  { date: "2025-10-23", time: "18:40", from: "Manila", to: "Davao", price: 4500, seats: 6, flightNo: "5J 635", hours: "1h 55m", fare: "" }
];


  // Get booking info (from booking.html)
  const booking = JSON.parse(localStorage.getItem("booking")) || {
    from: "Cebu City",
    to: "Palawan City",
    departDate: "2025-10-14",
    passengers: 1
  };

  // Display route info
  const routeInfo = document.getElementById("routeInfo");
  routeInfo.innerHTML = `
    <strong>${booking.from} → ${booking.to}</strong><br>
    Depart: ${booking.departDate} | Passengers: ${booking.passengers}
  `;

  const flightList = document.getElementById("flightList");
  const noFlightsMsg = document.getElementById("noFlightsMsg");
  const continueBtn = document.getElementById("continueBtn");

  const availableFlights = flights.filter(f =>
    f.date === booking.departDate && f.from === booking.from && f.to === booking.to
  );

  let selectedFlight = null;

  function renderFlights(list) {
    flightList.innerHTML = "";
    if (list.length === 0) {
      noFlightsMsg.style.display = "block";
      continueBtn.style.display = "none";
      return;
    }

    noFlightsMsg.style.display = "none";
    list.forEach(f => {
      const card = document.createElement("div");
      card.className = "flight-item";
      card.innerHTML = `
        <div class="flight-details">
          <span class="flight-no">${f.flightNo}</span>
          <span>${f.time}, ${f.date}</span>
          <span>${f.from} → ${f.to}</span>
          <span>₱${f.price.toLocaleString()} | ${f.seats} seats | ${f.hours}</span>
          ${f.fare ? `<span class="promo">${f.fare}</span>` : ""}
        </div>
      `;
      card.addEventListener("click", () => selectFlight(f, card));
      flightList.appendChild(card);
    });
  }

  function selectFlight(flight, element) {
    document.querySelectorAll(".flight-item").forEach(el => el.classList.remove("selected"));
    element.classList.add("selected");
    selectedFlight = flight;
    continueBtn.style.display = "block";
  }

  continueBtn.addEventListener("click", () => {
    if (!selectedFlight) {
      alert("Please select a flight first.");
      return;
    }

    localStorage.setItem("selectedFlight", JSON.stringify(selectedFlight));
    window.location.href = "passenger.html";
  });

  renderFlights(availableFlights);