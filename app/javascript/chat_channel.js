import consumer from "consumer"

consumer.subscriptions.create("ChatChannel", {
  connected() {
    console.log("Connected to Chat Channel")

    const status = document.getElementById("chat-status")

    if (status) {
      status.textContent = "🟢 Connected"
      status.className = "badge bg-success"
    }
  },

  disconnected() {
    console.log("Disconnected from Chat Channel")

    const status = document.getElementById("chat-status")

    if (status) {
      status.textContent = "🔴 Disconnected"
      status.className = "badge bg-danger"
    }
  },

  received(data) {
    const messagesContainer =
      document.getElementById("messages-container")

    const currentUserIdEl =
      document.getElementById("current-user-id")

    if (!messagesContainer || !currentUserIdEl) return

    const currentUserId =
      parseInt(currentUserIdEl.value)

    const isCurrentUser =
      data.user_id === currentUserId

    const messageHTML = `
      <div style="margin-bottom:10px;">
        <strong>${escapeHtml(data.username)}</strong>:
        ${escapeHtml(data.content)}
        <small style="margin-left:10px;color:gray;">
          ${data.created_at}
        </small>
      </div>
    `

    messagesContainer.insertAdjacentHTML(
      "beforeend",
      messageHTML
    )

    scrollToBottom()

    const input =
      document.getElementById("message-input")

    if (input) input.value = ""
  }
})

document.addEventListener("DOMContentLoaded", () => {
  const form =
    document.getElementById("message-form")

  const input =
    document.getElementById("message-input")

  const sendBtn =
    document.getElementById("send-btn")

  if (!form) return

  form.addEventListener("submit", (e) => {
    e.preventDefault()

    const content = input.value.trim()

    if (!content) return

    sendBtn.disabled = true

    const token =
      document.querySelector(
        'meta[name="csrf-token"]'
      ).content

    fetch("/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-CSRF-Token": token
      },
      body: JSON.stringify({
        message: {
          content: content
        }
      })
    })
      .then(() => {
        sendBtn.disabled = false
      })
      .catch((error) => {
        console.error(error)
        sendBtn.disabled = false
      })
  })

  scrollToBottom()
})

function scrollToBottom() {
  const container =
    document.getElementById("messages-container")

  if (container) {
    container.scrollTop =
      container.scrollHeight
  }
}

function escapeHtml(text) {
  const div = document.createElement("div")

  div.appendChild(
    document.createTextNode(text)
  )

  return div.innerHTML
}