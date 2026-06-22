function register() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if (name === "" || email === "" || password === "") {
        document.getElementById("message").innerText = "All fields are required";
        document.getElementById("message").style.color = "red";
        return;
    }

    if (!email.includes("@")) {
        document.getElementById("message").innerText = "Enter valid email";
        document.getElementById("message").style.color = "red";
        return;
    }

    document.getElementById("message").innerText = "Registration successful!";
    document.getElementById("message").style.color = "green";
}
