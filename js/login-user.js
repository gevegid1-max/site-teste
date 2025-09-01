let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

function saveToStorage() {
    localStorage.setItem("usuarios", JSON.stringify(usuarios));
}


