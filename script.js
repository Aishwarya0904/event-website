
let events = JSON.parse(localStorage.getItem("events")) || [];

function addEvent() {
  const title = document.getElementById("title").value;
  const date = document.getElementById("date").value;
  const venue = document.getElementById("venue").value;
  const desc = document.getElementById("desc").value;

  if(title && date && venue && desc) {
    events.push({ title, date, venue, desc });
    localStorage.setItem("events", JSON.stringify(events));
    displayEvents();
    alert("Event Added Successfully!");
  } else {
    alert("Please fill all fields");
  }
}

function displayEvents() {
  const list = document.getElementById("eventList");
  list.innerHTML = "";

  events.forEach((event, index) => {
    list.innerHTML += `
      <div class="card">
        <h3>${event.title}</h3>
        <p><strong>Date:</strong> ${event.date}</p>
        <p><strong>Venue:</strong> ${event.venue}</p>
        <p>${event.desc}</p>
        <button onclick="register(${index})">Register</button>
      </div>
    `;
  });
}

function register(index) {
  alert("Registered for " + events[index].title);
}

window.onload = displayEvents;
