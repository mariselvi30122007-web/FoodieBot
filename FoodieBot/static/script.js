const input = document.getElementById("userInput");
const messages = document.getElementById("messages");
const sendBtn = document.getElementById("sendBtn");

async function sendMessage() {

    const message = input.value.trim();

    if (message === "") {
        return;
    }

    const userDiv = document.createElement("div");
    userDiv.className = "user-message";
    userDiv.textContent = message;

    messages.appendChild(userDiv);

    input.value = "";
    sendBtn.disabled = true;
    sendBtn.textContent = "Loading...";

    try {

        const response = await fetch("/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message: message
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.reply || "Request failed");
        }

        const botDiv = document.createElement("div");
        botDiv.className = "bot-message";
        botDiv.textContent = data.reply;

        messages.appendChild(botDiv);

    } catch (error) {

        const errorDiv = document.createElement("div");
        errorDiv.className = "bot-message";
        errorDiv.textContent =
            "Unable to connect. Please check the server and try again.";

        messages.appendChild(errorDiv);

    } finally {

        sendBtn.disabled = false;
        sendBtn.textContent = "Send";
        messages.scrollTop = messages.scrollHeight;
        input.focus();

    }
}

sendBtn.addEventListener("click", sendMessage);

input.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        sendMessage();
    }
});