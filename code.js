
let usersList = []; // global variable

window.onload = function() {
    const loginForm = document.getElementById("loginForm");

    loginForm.addEventListener("submit", function(e) {
        e.preventDefault();

        const username = this.querySelector('input[type="text"]').value;
        const password = this.querySelector('input[type="password"]').value;

        if (username.length !== 9) {
            alert("Username must be exactly 9 characters!");
            return;
        }

        if (password.length !== 9) {
            alert("Password must be exactly 9 characters!");
            return;
        }

        usersList.push({ username, password });

        alert("User saved! ✅");
        console.log(usersList);

        this.reset();
    });
};
function toggleDarkMode() {
  const body = document.body;
  const text = document.getElementById("modeText");
  const toggle = document.getElementById("modeToggle");

  body.classList.toggle("dark-mode");

  if (toggle.checked) {
    text.textContent = "DARK MODE";
  } else {
    text.textContent = "LIGHT MODE";
  }
}

const form = document.getElementById("loginForm");

form.addEventListener("submit", function(e) {
  e.preventDefault(); // prevent page reload
  // Optional: validate inputs here
  window.location.href = "welcome.html"; // redirect to new page
});

