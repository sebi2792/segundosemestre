

// Creamos la función login
function login() {

    // Captura la info del imput del email:
    let email = document.getElementById("email").value;

    // Capturamos la info del pasword
    let password = document.getElementById("password").value;

    // Imprimo el dato
    console.log(email)
    console.log(password);



    // Verificamos si el email y el password son correctos
    if(email == "antonio09121800@gmail.com" && password == "Anto_peña06") {
     alert("Te vas a logear");

    // ireccionamos a la pagina perfil.html
     locaction.href = "error.html";
    }else{
        alert("Email o Password incorrecto")
    }
}








