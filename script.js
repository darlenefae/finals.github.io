
let currentUser = null;
let cart = [];
let total = 0;


window.onload = () => {
  showSection("home");
  document.getElementById("authModal").style.display = "flex";

  let savedUser = localStorage.getItem("currentUser");
  if (savedUser) {
    currentUser = savedUser;
    document.getElementById("authModal").style.display = "none";
    document.getElementById("logoutBtn").style.display = "inline";
    displayHistory();
  }
};


function showSection(id) {
  document.querySelectorAll("section").forEach(sec => {
    sec.style.display = "none";
    sec.classList.remove("active");
  });

  let section = document.getElementById(id);
  if (section) {
    section.style.display = "block";
    section.classList.add("active");
  }

  if (id === "history") displayHistory();
}


function showSignUp() {
  document.getElementById("signinBox").style.display = "none";
  document.getElementById("signupBox").style.display = "block";
}

function showSignIn() {
  document.getElementById("signupBox").style.display = "none";
  document.getElementById("signinBox").style.display = "block";
}

function signUp() {
  let user = newUser.value.trim();
  let email = newEmail.value.trim();
  let pass = newPass.value;
if (!user || !email || !pass) {
  alert("Fill all fields");
  return;
}

if (!email.endsWith("@gmail.com")) {
  alert("Use @gmail.com");
  return;
}

if (pass.length < 6) {
  alert("Password must be 6+ characters");
  return;
}

let users = JSON.parse(localStorage.getItem("users") || "{}");

if (users[user]) {
  alert("Username already exists");
  return;
}

users[user] = { password: pass, orders: [] };
localStorage.setItem("users", JSON.stringify(users));

alert("Account created!");
showSignIn();
}
function signIn() {
  let user = username.value.trim();
  let pass = password.value;

  let users = JSON.parse(localStorage.getItem("users") || "{}");

  if (!users[user] || users[user].password !== pass)
    return alert("Invalid credentials");

  currentUser = user;
  localStorage.setItem("currentUser", user);

  document.getElementById("authModal").style.display = "none";
  document.getElementById("logoutBtn").style.display = "inline";

  alert("Welcome, " + user);
  displayHistory();
}

function signOut() {
  localStorage.removeItem("currentUser");
  currentUser = null;
  cart = [];
  total = 0;
  updateCart();

  document.getElementById("logoutBtn").style.display = "none";
  document.getElementById("authModal").style.display = "flex";

  showSection("home");
}


function order(name, price) {
  if (!currentUser) {
    alert("Please sign in first");
    return;
  }

  cart.push({ name, price });
  total += price;
  updateCart();
}

function removeItem(index) {
  total -= cart[index].price;
  cart.splice(index, 1);
  updateCart();
}

function updateCart() {
  let list = document.getElementById("cartList");
  let totalEl = document.getElementById("cartTotal");

  list.innerHTML = "";

  cart.forEach((item, i) => {
    let li = document.createElement("li");
    li.innerHTML = `
      ${item.name} - ₱${item.price}
      <button onclick="removeItem(${i})">❌</button>
    `;
    list.appendChild(li);
  });

  totalEl.textContent = total;
}

function checkout() {
  if (!currentUser) return alert("Sign in first");
  if (cart.length === 0) return alert("Cart is empty");

  let users = JSON.parse(localStorage.getItem("users"));
  users[currentUser].orders.push({
    items: [...cart],
    total,
    date: new Date().toLocaleString()
  });

  localStorage.setItem("users", JSON.stringify(users));

  alert("Order successful!");
  cart = [];
  total = 0;
  updateCart();
  showSection("history");
}


function displayHistory() {
  let container = document.getElementById("orderHistory");
  container.innerHTML = "";

  if (!currentUser) return;

  let users = JSON.parse(localStorage.getItem("users"));
  let orders = users[currentUser].orders;

  if (orders.length === 0) {
    container.textContent = "No orders yet.";
    return;
  }

   orders.forEach(order => {
    let box = document.createElement("div");
    box.className = "order-box";

    box.innerHTML = `
      <div class="order-header">
        <span class="order-date">${order.date}</span>
      </div>

      <ul class="order-items">
        ${order.items.map(i => `
          <li>${i.name} <span>₱${i.price}</span></li>
        `).join("")}
      </ul>

      <div class="order-total">
        Total: ₱${order.total}
      </div>
    `;

    container.appendChild(box);
  });
}

function filterMenu(category) {
  let items = document.querySelectorAll("#staticMenu .item");
  let buttons = document.querySelectorAll(".filter-btn");

  buttons.forEach(btn => btn.classList.remove("active"));
  event.target.classList.add("active");

  items.forEach(item => {
    let cats = item.dataset.category.split(" ");
    item.style.display =
      category === "all" || cats.includes(category) ? "block" : "none";
  });
}


function searchMenu() {
  let query = document.getElementById("searchInput").value.toLowerCase();
  let items = document.querySelectorAll("#staticMenu .item");

  items.forEach(item => {
    let name = item.querySelector("h3").innerText.toLowerCase();
    item.style.display = name.includes(query) ? "block" : "none";
  });
}


function togglePassword(id) {
  let input = document.getElementById(id);
  input.type = input.type === "password" ? "text" : "password";
}

