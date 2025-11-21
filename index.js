function verificarLogin(event) {
    event.preventDefault();
    var emailDigitado = document.getElementById("lg").value;
    var senhaDigitada = document.getElementById("psw").value;

    if (emailDigitado === "admin" && senhaDigitada === "12345") {
        alert("Bem-vindo!");
        window.location.href = "pagina_home.html"; 
    } else {
        alert("Senha incorreta!");
    }
}

