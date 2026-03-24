let userId = null;

async function login() {
  const username = document.getElementById("username").value;

  const res = await fetch("http://localhost:3000/auth/login", {
    method: "POST",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify({ username })
  });

  const data = await res.json();
  userId = data.userId;
}

function add(text) {
  const div = document.createElement("div");
  div.innerText = text;
  document.getElementById("chat").appendChild(div);
}

async function send() {
  const input = document.getElementById("input").value;

  add("Tú: " + input);

  const res = await fetch("http://localhost:3000/chat", {
    method: "POST",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify({ message: input, userId })
  });

  const data = await res.json();

  if (data.type === "text") add("AI: " + data.content);

  if (data.type === "image") {
    const img = document.createElement("img");
    img.src = "data:image/png;base64," + data.content;
    document.getElementById("chat").appendChild(img);
  }
}