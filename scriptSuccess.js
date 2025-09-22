window.addEventListener('DOMContentLoaded', () => {
    // 1. Leemos el valor guardado con la llave 'emailConfirmacion'.
    const emailUsuario = localStorage.getItem('EmailConfirmacion');
    const nombreEmail=document.getElementById("variableEmail");

    if (emailUsuario && nombreEmail) {
        // 2. Lo insertamos en la página.
        nombreEmail.textContent = emailUsuario;

        // 3. (Opcional, pero recomendado) Limpiamos el dato para no dejarlo guardado para siempre.
        localStorage.removeItem('EmailConfirmacion');
    }
});

