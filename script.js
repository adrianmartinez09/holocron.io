

const loginBtn = document.getElementById("loginBtn");
loginBtn.addEventListener("click", () => {
  if (loginBtn.textContent === "Login") {
    loginBtn.textContent = "Logout";
    alert("Has iniciado sesión en la Fuerza.");
  } else {
    loginBtn.textContent = "Login";
    alert("Has salido del equilibrio de la Fuerza.");
  }
});


let darkLikes = 0;
let lightLikes = 0;

const darkBtn = document.getElementById("darkBtn");
const lightBtn = document.getElementById("lightBtn");

darkBtn.addEventListener("click", () => {
  darkLikes++;
  darkBtn.textContent = `${darkLikes} Likes`;
  darkBtn.style.transform = "scale(1.1)";
  setTimeout(() => darkBtn.style.transform = "scale(1)", 150);
});

lightBtn.addEventListener("click", () => {
  lightLikes++;
  lightBtn.textContent = `${lightLikes} Likes`;
  lightBtn.style.transform = "scale(1.1)";
  setTimeout(() => lightBtn.style.transform = "scale(1)", 150);
});
