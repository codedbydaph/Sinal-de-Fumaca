function mudarAba(tipo) {
    const loginOverlay = document.querySelector('.login-overlay');
    const formCivil = document.getElementById('form-civil');
    const formGov = document.getElementById('form-gov');
    const tabCivil = document.getElementById('tab-civil');
    const tabGov = document.getElementById('tab-gov');

    tabCivil.classList.remove('active');
    tabGov.classList.remove('active');
    
    if (tipo === 'civil') {
        formCivil.style.display = 'block';
        formGov.style.display = 'none';
        tabCivil.classList.add('active');

        loginOverlay.classList.remove('gov-theme');
        loginOverlay.classList.add('civil-theme');
    } else {
        formCivil.style.display = 'none';
        formGov.style.display = 'block';
        tabGov.classList.add('active');

        loginOverlay.classList.remove('civil-theme');
        loginOverlay.classList.add('gov-theme');
    }
}

function realizarLogin(event, tipo) {
    event.preventDefault();
    
    const btn = event.target.querySelector('button');

    btn.innerText = "AUTENTICANDO...";
    btn.style.opacity = "0.7";
    btn.disabled = true;

    setTimeout(() => {
        localStorage.setItem('usuarioLogado', 'true');
        localStorage.setItem('tipoUsuario', tipo);
        
        if (tipo === 'civil') {
            const tel = document.getElementById('civil-tel').value;
            const org = document.getElementById('civil-org').value || "Voluntário";
            localStorage.setItem('nomeUsuario', org);
        } else {
            localStorage.setItem('nomeUsuario', "Comandante Operacional");
        }

        window.location.href = "index.html"; 
        
    }, 1500);
}