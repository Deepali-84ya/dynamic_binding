const API_URL = "http://localhost:5000/api/feedback";

const form = document.getElementById("feedbackForm");
const statusMessage = document.getElementById("statusMessage");
const feedbackList = document.getElementById("feedbackList");

form.addEventListener("submit", async function (event) {
  event.preventDefault();

  const feedbackData = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    course: document.getElementById("course").value,
    message: document.getElementById("message").value
  };

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(feedbackData)
    });

    const result = await response.json();

    if (response.ok) {
      statusMessage.style.color = "green";
      statusMessage.textContent = result.message;
      form.reset();
      loadFeedback();
    } else {
      statusMessage.style.color = "red";
      statusMessage.textContent = result.error;
    }
  } catch (error) {
    statusMessage.style.color = "red";
    statusMessage.textContent = "Backend server is not running.";
  }
});

async function loadFeedback() {
  try {
    const response = await fetch(API_URL);
    const data = await response.json();

    feedbackList.innerHTML = "";

    if (data.length === 0) {
      feedbackList.innerHTML = "<p>No feedback found.</p>";
      return;
    }

    data.forEach((item) => {
      const div = document.createElement("div");
      div.className = "feedback-item";

      div.innerHTML = `
        <h3>${item.name}</h3>
        <p><strong>Email:</strong> ${item.email}</p>
        <p><strong>Course:</strong> ${item.course}</p>
        <p><strong>Message:</strong> ${item.message}</p>
      `;

      feedbackList.appendChild(div);
    });
  } catch (error) {
    feedbackList.innerHTML = "<p>Unable to load data. Start backend server first.</p>";
  }
}

loadFeedback();
