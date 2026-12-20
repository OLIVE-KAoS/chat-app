const socket = io(); // connect to the server

const loginScreen = document.getElementById("login");
const chatScreen = document.getElementById("chat");
const usernameInput = document.getElementById("username-input");
const joinBtn = document.getElementById("join-btn");
const messages = document.getElementById("messages");
const messageInput = document.getElementById("message-input");
const sendBtn = document.getElementById("send-btn");

let username = "";

// --- Joining ---
function join() {
  const name = usernameInput.value.trim();
  if (!name) return;

  username = name;
  loginScreen.classList.add("hidden");
  chatScreen.classList.remove("hidden");
  messageInput.focus();
}

joinBtn.addEventListener("click", join);
usernameInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") join();
});

// --- Sending ---
function sendMessage() {
  const text = messageInput.value.trim();
  if (!text) return;

  socket.emit("chat message", { user: username, text: text });
  messageInput.value = "";
}

sendBtn.addEventListener("click", sendMessage);
messageInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") sendMessage();
});

// --- Receiving ---
socket.on("chat message", (data) => {
  const li = document.createElement("li");
  li.classList.add("message");
  if (data.user === username) li.classList.add("mine");

  const author = document.createElement("div");
  author.classList.add("author");
  author.textContent = data.user;

  const body = document.createElement("div");
  body.textContent = data.text;

  li.append(author, body);
  messages.appendChild(li);
  messages.scrollTop = messages.scrollHeight; // scroll to newest
});