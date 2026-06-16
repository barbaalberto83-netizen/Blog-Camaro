document.getElementById("loginform").addEventListener("submit", function(e) {
    e.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if (username === "Alberto" && password === "12345") {
        window.location.href = "Dashboard.html";
    } else {
        alert("Usuario o contraseña incorrectos.");
    }
});