function checkPassword() {
    let password = document.getElementById("password").value;

    if(password === "void17") {
        window.location.href = "secret.html";
    } else {
        document.getElementById("result").innerText = "Erişim Reddedildi";
    }
}
