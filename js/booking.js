function toggleFlightType() {
  const roundDates = document.getElementById('roundTripDates');
  const oneWayDates = document.getElementById('oneWayDates');
  const roundRadio = document.querySelector('input[name="flightType"][value="round"]');
  if (roundRadio.checked) {
    roundDates.classList.remove('hidden');
    oneWayDates.classList.add('hidden');
    document.getElementById('departDate').required = true;
    document.getElementById('returnDate').required = true;
    document.getElementById('onewayDepartDate').required = false;
  } else {
    roundDates.classList.add('hidden');
    oneWayDates.classList.remove('hidden');
    document.getElementById('departDate').required = false;
    document.getElementById('returnDate').required = false;
    document.getElementById('onewayDepartDate').required = true;
  }
}

document.getElementById("searchForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const from = document.getElementById("from").value.trim();
  const to = document.getElementById("to").value.trim();
  const passengers = document.getElementById("passengerCount").value;
  const roundTrip = document.querySelector('input[name="flightType"][value="round"]').checked;
  const depart = roundTrip ? document.getElementById("departDate").value : document.getElementById("onewayDepartDate").value;
  const ret = roundTrip ? document.getElementById("returnDate").value : "";

  // basic validation
  if (!from || !to) {
    alert("Please fill in both From and To.");
    return;
  }
  if (!depart) {
    alert("Please select a departure date.");
    return;
  }
  if (roundTrip && !ret) {
    alert("Please select a return date for round trip.");
    return;
  }
  if (roundTrip && ret < depart) {
    alert("Return date cannot be earlier than depart date.");
    return;
  }

  // Save booking info to localStorage (for next page)
  const booking = { from, to, passengers, departDate: depart, returnDate: ret, flightType: roundTrip ? "Round Trip" : "One Way" };
  localStorage.setItem("booking", JSON.stringify(booking));

  alert("Searching flights for " + from + " → " + to);

  window.location.href = "flight.html";
});