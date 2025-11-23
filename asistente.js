// Mostrar / ocultar el popup
const chatbotBtn = document.getElementById("chatbotBtn");
const chatbotPopup = document.getElementById("chatbotPopup");
const closeChatbot = document.getElementById("closeChatbot");

chatbotBtn.addEventListener("click", () => {
  chatbotPopup.style.display = "flex";
  chatbotBtn.style.display = "none";
});

closeChatbot.addEventListener("click", () => {
  chatbotPopup.style.display = "none";
  chatbotBtn.style.display = "flex";
});
// Manejo del chat
const chatBox = document.getElementById("chatBox");
const userInput = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");

// Enviar mensaje
sendBtn.addEventListener("click", sendMessage);
userInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") sendMessage();
});

async function sendMessage() {
  const message = userInput.value.trim();
  if (!message) return;

  // Mostrar mensaje del usuario
  appendMessage("user", message);
  userInput.value = "";

  // Mostrar mensaje de carga
  appendMessage("bot", "🎬 Pensando en la mejor opción para ti...");

  try {
    const response = await fetch("chatgpt.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt: message }),
    });

    const data = await response.json();
    document.querySelectorAll(".bot-msg:last-child")[0].remove(); // eliminar mensaje de carga
    appendMessage("bot", data.reply);
  } catch (error) {
    appendMessage("bot", "❌ Error al conectar con el asistente. Intenta nuevamente.");
    console.error(error);
  }
}

function appendMessage(sender, text) {
  const msgDiv = document.createElement("div");
  msgDiv.classList.add(sender === "user" ? "user-msg" : "bot-msg");
  msgDiv.textContent = text;
  chatBox.appendChild(msgDiv);
  chatBox.scrollTop = chatBox.scrollHeight;
}
