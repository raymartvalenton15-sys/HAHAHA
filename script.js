document.getElementById("loginForm").addEventListener("submit", function(event) {

    event.preventDefault();

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    let correctUsername = "raymart";
    let correctPassword = "12345";

    if (username === correctUsername && password === correctPassword) {

        document.getElementById("loginBox").style.display = "none";

        document.getElementById("profile").style.display = "block";

    } else {

        document.getElementById("message").textContent =
            "Incorrect username or password.";

        document.getElementById("message").style.color = "red";
    }
});


function logout() {

    document.getElementById("profile").style.display = "none";

    document.getElementById("loginBox").style.display = "block";

    document.getElementById("username").value = "";
    document.getElementById("password").value = "";

    document.getElementById("message").textContent = "";
}