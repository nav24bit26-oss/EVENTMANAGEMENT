// Sample Event Data
const events = [
  {
    name: "Tech Fest 2025",
    description: "Innovate and showcase your tech talents.",
    img: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7"
  },
  {
    name: "Cultural Day",
    description: "A celebration of colors, culture, and creativity.",
    img: "https://images.unsplash.com/photo-1515169067865-5387ec356754"
  },
  {
    name: "Sports Meet",
    description: "Run, jump, and cheer! Let’s celebrate sportsmanship.",
    img: "https://images.unsplash.com/photo-1505842465776-3d90f616310d"
  }
];

// Load Events
const container = document.getElementById("eventContainer");
events.forEach(e => {
  const card = document.createElement("div");
  card.classList.add("event-card");
  card.innerHTML = `
    <img src="${e.img}" alt="${e.name}">
    <h3>${e.name}</h3>
    <p>${e.description}</p>
    <button onclick="selectEvent('${e.name}')">Register</button>
  `;
  container.appendChild(card);
});

// Select Event for Registration
function selectEvent(name) {
  document.getElementById("eventName").value = name;
  document.getElementById("register").scrollIntoView({ behavior: "smooth" });
}

// Form Submission & LocalStorage Save
document.getElementById("registrationForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const dept = document.getElementById("dept").value.trim();
  const email = document.getElementById("email").value.trim();
  const eventName = document.getElementById("eventName").value.trim();
  const msg = document.getElementById("msg");

  if (!name || !dept || !email || !eventName) {
    msg.style.color = "red";
    msg.textContent = "⚠ Please fill all fields and select an event.";
    return;
  }

  const registration = { name, dept, email, eventName };
  const saved = JSON.parse(localStorage.getItem("registrations")) || [];
  saved.push(registration);
  localStorage.setItem("registrations", JSON.stringify(saved));

  msg.style.color = "green";
  msg.textContent = ✅ Registered successfully for ${eventName}!;
  this.reset();
  loadRegistrations();
});

// Load Registrations in Admin Section
function loadRegistrations() {
  const list = document.getElementById("registrationList");
  list.innerHTML = "";
  const data = JSON.parse(localStorage.getItem("registrations")) || [];
  data.forEach(r => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${r.name}</td>
      <td>${r.dept}</td>
      <td>${r.email}</td>
      <td>${r.eventName}</td>
    `;
    list.appendChild(row);
  });
}

// Clear All Records
function clearAll() {
  if (confirm("Are you sure you want to clear all registrations?")) {
    localStorage.removeItem("registrations");
    loadRegistrations();
  }
}

loadRegistrations();