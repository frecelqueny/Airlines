 // Retrieve stored data
  const booking = JSON.parse(localStorage.getItem('booking') || '{}');
  const selectedFlight = JSON.parse(localStorage.getItem('selectedFlight') || '{}');
  const passengers = JSON.parse(localStorage.getItem('passengers') || '[]');

  function generateBookingInfo() {
    if (!booking.from) return "<p>No booking data found.</p>";

    return `
      <h3 style="color:#0a6ebd;">Booking Details</h3>
      <table>
        <tr><th>From</th><td>${booking.from}</td></tr>
        <tr><th>To</th><td>${booking.to}</td></tr>
        <tr><th>Flight Type</th><td>${booking.flightType || 'N/A'}</td></tr>
        <tr><th>Depart Date</th><td>${booking.departDate || 'N/A'}</td></tr>
        <tr><th>Return Date</th><td>${booking.returnDate || 'N/A'}</td></tr>
        <tr><th>Passengers</th><td>${booking.passengers || passengers.length}</td></tr>
      </table>
    `;
  }

  function generateFlightInfo() {
    if (!selectedFlight.flightNo) return "<p>No flight selected.</p>";

    return `
      <h3 style="color:#0a6ebd;">Flight Information</h3>
      <table>
        <tr><th>Flight No</th><td>${selectedFlight.flightNo}</td></tr>
        <tr><th>Time</th><td>${selectedFlight.time}</td></tr>
        <tr><th>From</th><td>${selectedFlight.from}</td></tr>
        <tr><th>To</th><td>${selectedFlight.to}</td></tr>
        <tr><th>Duration</th><td>${selectedFlight.hours || 'N/A'}</td></tr>
        <tr><th>Price</th><td>₱${selectedFlight.price?.toLocaleString() || 'N/A'}</td></tr>
        <tr><th>Fare Type</th><td>${selectedFlight.fare || 'Standard'}</td></tr>
      </table>
    `;
  }

  function generatePassengerTable() {
    if (!passengers.length) return "<p>No passenger data found.</p>";

    let html = `
      <h3 style="color:#0a6ebd;">Passenger Details</h3>
      <table>
        <tr><th>Full Name</th><th>Age</th><th>Passport</th></tr>
    `;
    passengers.forEach(p => {
      html += `<tr><td>${p.fullName}</td><td>${p.age}</td><td>${p.passport}</td></tr>`;
    });
    html += `</table>`;
    return html;
  }

  function loadSummary() {
    const summary = generateBookingInfo() + generateFlightInfo() + generatePassengerTable();
    document.getElementById("summaryDetails").innerHTML = summary;
  }

  document.getElementById("bookNowBtn").addEventListener("click", () => {
    const btn = document.getElementById("bookNowBtn");
    btn.disabled = true;
    btn.style.backgroundColor = "#ccc";

    const message = document.getElementById("successMessage");
    message.textContent = "Booking successful! Redirecting to Home...";
    
    // Clear stored data
    localStorage.removeItem("booking");
    localStorage.removeItem("selectedFlight");
    localStorage.removeItem("passengers");

    // Redirect after 2 seconds
    setTimeout(() => {
      window.location.href = "home.html";
    }, 2000);
  });

  loadSummary();