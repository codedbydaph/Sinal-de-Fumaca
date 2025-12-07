var map = L.map('map', {zoomControl: false, attributionControl: false});

map.setView([-15.793889, -47.882778], 13);

// modos
const darkTiles = 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png';
const lightTiles = 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png';
var layer = L.tileLayer(darkTiles, { maxZoom: 20 }).addTo(map);

let isDark = true;
function toggleTheme() {
    isDark = !isDark;
    document.body.classList.toggle('light-mode');
    const icon = document.getElementById('theme-icon');
    
    if(isDark) {
        layer.setUrl(darkTiles);
        icon.innerHTML = '<circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>';
    } else {
        layer.setUrl(lightTiles);
        icon.innerHTML = '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>';
    }
}

map.locate({setView: true, maxZoom: 14, enableHighAccuracy: true});

function onLocationFound(e) {
    var radius = e.accuracy / 2;
    var userIcon = L.divIcon({
        className: 'user-location-marker',
        html: '<div class="user-pulse"></div><div class="user-core"></div>',
        iconSize: [20, 20]
    });

    L.marker(e.latlng, {icon: userIcon}).addTo(map)
        .bindPopup(`
            <strong>Você está aqui</strong>
            <div class="popup-detail">Conectado via GPS</div>
        `);

    /* L.circle(e.latlng, {
        color: '#00ffcc',
        fillColor: '#00ffcc',
        fillOpacity: 0.1,
        radius: radius
    }).addTo(map);
    */
   
    carregarBrigadasProximas(e.latlng.lat, e.latlng.lng);
}

function onLocationError(e) {
    console.warn("GPS não autorizado ou indisponível. Usando Brasília.");
    carregarBrigadasProximas(-15.793, -47.882);
}

map.on('locationfound', onLocationFound);
map.on('locationerror', onLocationError);

function carregarBrigadasProximas(lat, lng) {
    const brigadas = [
        { nome: "Brigada Voluntária Alpha", lat: lat + 0.008, lng: lng + 0.008 },
        { nome: "Base Avançada ICMBio", lat: lat - 0.012, lng: lng - 0.005 },
        { nome: "Ponto de Apoio - ONG Verde", lat: lat + 0.005, lng: lng - 0.015 }
    ];

    var helmetIcon = L.divIcon({
        className: 'brigade-icon-wrapper',
        html: '<div class="helmet-container">⛑️</div>',
        iconSize: [32, 32],
        iconAnchor: [16, 16]
    });

    brigadas.forEach(b => {
        L.marker([b.lat, b.lng], {icon: helmetIcon}).addTo(map)
            .bindPopup(`
                <strong>${b.nome}</strong>
                <div class="popup-detail">Brigada Aliada • Online</div>
            `);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    const usuario = localStorage.getItem('tipoUsuario');
    const nome = localStorage.getItem('nomeUsuario');

    if (usuario === 'gov') {
        document.documentElement.style.setProperty('--accent-color', '#ff3300'); // Vermelho
        const chatTitle = document.getElementById('chat-title');
        if(chatTitle) chatTitle.innerText = "COMANDO CENTRAL (PRIORIDADE)";

        setTimeout(() => addSystemMessage(`BEM-VINDO, OFICIAL. Rede de comando tático online.`), 1000);
    } else {
        setTimeout(() => addSystemMessage(`Olá, ${nome || 'Voluntário'}. Você está conectado à rede comunitária.`), 1000);
    }
});

function toggleChat() {
    const chat = document.getElementById('chat-overlay');
    chat.classList.toggle('hidden');
    if (!chat.classList.contains('hidden')) {
        setTimeout(() => document.getElementById('msg-input').focus(), 100);
    }
}

function enviarMensagem() {
    const input = document.getElementById('msg-input');
    const texto = input.value.trim();
    if (texto === "") return;

    addMessage(texto, 'user');
    input.value = "";

    setTimeout(() => {
        let resposta = "Câmbio. Mensagem recebida.";
        
        if(texto.toLowerCase().includes("fogo") || texto.toLowerCase().includes("ajuda")) {
            resposta = "🚨 <b>PRIORIDADE MÁXIMA:</b> Confirmamos visual no satélite. A <b>Brigada Alpha</b> está a 2km de você e se deslocando para apoio.";
        } else if (texto.toLowerCase().includes("água") || texto.toLowerCase().includes("suprimento")) {
            resposta = "Entendido. Drone de suprimentos programado para suas coordenadas em 15 minutos.";
        } else {
            resposta = "Positivo. Mantenha a posição e atualize o status se o vento mudar.";
        }

        addMessage(resposta, 'bot');
    }, 1500);
}

function addMessage(text, type) {
    const chatBody = document.getElementById('chat-messages');
    if(!chatBody) return;
    
    const div = document.createElement('div');
    div.className = `message ${type}`;
    div.innerHTML = `<div class="msg-content">${text}</div>`;
    chatBody.appendChild(div);
    chatBody.scrollTop = chatBody.scrollHeight;
}

function addSystemMessage(text) {
    addMessage(text, 'bot');
}

window.abrirChatCom = function(nomeBrigada) {
    const chat = document.getElementById('chat-overlay');
    if(chat.classList.contains('hidden')) toggleChat();
    
    addMessage(`Solicitando apoio de: ${nomeBrigada}...`, 'user');
    setTimeout(() => {
        addMessage(`Aqui é ${nomeBrigada}. Estamos na escuta. Qual a situação?`, 'bot');
    }, 1000);
}

function handleEnter(e) {
    if (e.key === 'Enter') enviarMensagem();
}