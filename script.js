// LOGIN
function login(username, role) {
  localStorage.setItem("currentUser", JSON.stringify({ username, role }));
  alert("Logged in as " + role);
}

// ================= PATIENT =================
const patientForm = document.getElementById("patientForm");

if (patientForm) {
  patientForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const age = document.getElementById("age").value;

    let patients = JSON.parse(localStorage.getItem("patients")) || [];

    patients.push({ name, age });

    localStorage.setItem("patients", JSON.stringify(patients));

    loadPatients();
  });
}

function loadPatients() {
  const list = document.getElementById("patientList");
  if (!list) return;

  let patients = JSON.parse(localStorage.getItem("patients")) || [];

  list.innerHTML = "";

  patients.forEach(p => {
    list.innerHTML += `<div class="card">${p.name} (${p.age})</div>`;
  });
}

loadPatients();


// ================= APPOINTMENTS =================
const appointmentForm = document.getElementById("appointmentForm");

if (appointmentForm) {
  appointmentForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const user = JSON.parse(localStorage.getItem("currentUser"));
    const date = document.getElementById("appointmentDate").value;

    let appointments = JSON.parse(localStorage.getItem("appointments")) || [];

    appointments.push({
      id: Date.now(),
      patient: user.username,
      date,
      status: "Pending"
    });

    localStorage.setItem("appointments", JSON.stringify(appointments));

    loadAppointments();
  });
}

function loadAppointments() {
  const list = document.getElementById("appointmentsList");
  if (!list) return;

  let appointments = JSON.parse(localStorage.getItem("appointments")) || [];

  list.innerHTML = "";

  appointments.forEach(a => {
    list.innerHTML += `
      <div class="card">
        ${a.patient} - ${a.date} - ${a.status}
        <button onclick="updateStatus(${a.id}, 'Approved')">✔</button>
        <button onclick="updateStatus(${a.id}, 'Declined')">❌</button>
      </div>
    `;
  });
}

function updateStatus(id, status) {
  let appointments = JSON.parse(localStorage.getItem("appointments"));

  appointments = appointments.map(a => {
    if (a.id === id) a.status = status;
    return a;
  });

  localStorage.setItem("appointments", JSON.stringify(appointments));

  loadAppointments();
}

loadAppointments();


// ================= CHAT =================
function loadChat() {
  const chatBox = document.getElementById("chatBox");
  if (!chatBox) return;

  const user = JSON.parse(localStorage.getItem("currentUser"));
  let messages = JSON.parse(localStorage.getItem("messages")) || {};

  let userMsgs = messages[user.username] || [];

  chatBox.innerHTML = "";

  userMsgs.forEach(m => {
    chatBox.innerHTML += `<p><b>${m.sender}:</b> ${m.text}</p>`;
  });
}

function sendMessage() {
  const input = document.getElementById("messageInput");
  const user = JSON.parse(localStorage.getItem("currentUser"));

  let messages = JSON.parse(localStorage.getItem("messages")) || {};

  if (!messages[user.username]) {
    messages[user.username] = [];
  }

  messages[user.username].push({
    sender: user.role,
    text: input.value
  });

  localStorage.setItem("messages", JSON.stringify(messages));

  input.value = "";
  loadChat();
}

loadChat();


// ================= REPORT =================
function generateReport() {
  let appointments = JSON.parse(localStorage.getItem("appointments")) || [];

  let total = appointments.length;
  let approved = appointments.filter(a => a.status === "Approved").length;
  let declined = appointments.filter(a => a.status === "Declined").length;

  document.getElementById("report").innerHTML = `
    <div class="card">
      Total: ${total} <br>
      Approved: ${approved} <br>
      Declined: ${declined}
    </div>
  `;
}

function loadDashboard() {
  let patients = JSON.parse(localStorage.getItem("patients")) || [];
  let appointments = JSON.parse(localStorage.getItem("appointments")) || [];

  document.getElementById("totalPatients").innerText = patients.length;
  document.getElementById("totalAppointments").innerText = appointments.length;

  let approved = appointments.filter(a => a.status === "Approved").length;
  let pending = appointments.filter(a => a.status === "Pending").length;

  document.getElementById("approvedAppointments").innerText = approved;
  document.getElementById("pendingAppointments").innerText = pending;

  let table = document.getElementById("appointmentTable");
  if (!table) return;

  table.innerHTML = "";

  appointments.slice(-5).forEach(a => {
    table.innerHTML += `
      <tr>
        <td>${a.patient}</td>
        <td>${a.date}</td>
        <td>${a.status}</td>
      </tr>
    `;
  });
}

loadDashboard();
