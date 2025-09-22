//Expresion regular email 
 emailRegex = /^[-\w.%+]{1,64}@(?:[A-Z0-9-]{1,63}\.){1,125}[A-Z]{2,63}$/i;

//Seleccionar el elemento a manipular con el DOM
const email=document.getElementById("email");
const enlace=document.getElementById("enlace");
const nombreEmail=document.getElementById("variableEmail");

//Crear etiqueta P de warning
//<p>valid email requerided </p>
const mensaje=document.createElement("p");
mensaje.classList.add("warning");
mensaje.textContent="valid email requeried";

//Crear el evento click
enlace.addEventListener("click",(e)=>{
    e.preventDefault();
    enlace.href="#"
    if(!emailRegex.test(email.value)){
        email.classList.add("error");
        email.before(mensaje)
    }else{
        console.log("Esta lleno")
        window.location.href="success.html"
        enlace.href="success.html";
        const emailValido=email.value
        localStorage.setItem("EmailConfirmacion",emailValido)
        
    }
    setTimeout(()=>{
        email.classList.remove("error");
        mensaje.remove()
        email.value=""

    },2000)

})

