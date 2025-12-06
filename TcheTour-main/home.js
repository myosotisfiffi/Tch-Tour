// const { create } = require("domain");
// const { createElement } = require("react");

// Inicializa o mapa
const map = L.map('map').setView([-30.0243475, -51.2082336], 12);

L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,
  attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);

// Elementos
const btnLocate = document.getElementById('btnLocate');
const btnFollow = document.getElementById('btnFollow');
const info = document.getElementById('info');

let marker = null;
let watchId = null;
let following = false;
let lastLatLng = null;

// Ícone personalizado
const customIcon = L.icon({
  iconUrl: 'icon2.png',
  iconSize: [48, 48],
  iconAnchor: [24, 48],
  popupAnchor: [0, -48]
});

// Função de mensagens
function showInfo(message) {
  info.textContent = message;
  info.classList.remove('hidden');
  clearTimeout(info.timer);
  info.timer = setTimeout(() => info.classList.add('hidden'), 4000);
}

// Lida com erros
function handleError(error) {
  const messages = {
    1: 'Permissão negada pelo usuário.',
    2: 'Posição indisponível.',
    3: 'Tempo esgotado ao obter localização.'
  };
  showInfo(messages[error.code] || 'Erro desconhecido.');
}

// Anima o marcador suavemente
function animateMarker(from, to, duration = 800) {
  if (!marker) return;
  if (!from) {
    marker.setLatLng(to);
    return;
  }

  const start = performance.now();

  function step(time) {
    const progress = Math.min((time - start) / duration, 1);
    const lat = from.lat + (to.lat - from.lat) * progress;
    const lng = from.lng + (to.lng - from.lng) * progress;
    marker.setLatLng([lat, lng]);
    if (progress < 1) requestAnimationFrame(step);
  }

  requestAnimationFrame(step);
}

// Atualiza posição
function updatePosition(position) {
  const { latitude, longitude, accuracy } = position.coords;
  const newLatLng = L.latLng(latitude, longitude);

  if (!marker) {
    marker = L.marker(newLatLng, { icon: customIcon }).addTo(map);
  } else {
    animateMarker(lastLatLng, newLatLng);
  }

  if (following) {
    map.setView(newLatLng, 16);
  }

  showInfo(`📍 ${latitude.toFixed(5)}, ${longitude.toFixed(5)} (±${accuracy.toFixed(1)}m)`);
  lastLatLng = newLatLng;
}

// Localização única
function getLocation() {
  if (!navigator.geolocation) {
    showInfo('Seu navegador não suporta geolocalização.');
    return;
  }

  navigator.geolocation.getCurrentPosition(updatePosition, handleError, {
    enableHighAccuracy: true,
    timeout: 10000
  });
}

// Inicia acompanhamento
function startFollowing() {
  if (watchId !== null) {
    navigator.geolocation.clearWatch(watchId);
  }

  watchId = navigator.geolocation.watchPosition(updatePosition, handleError, {
    enableHighAccuracy: true,
    maximumAge: 2000,
    timeout: 10000
  });

  showInfo('🚶 Acompanhamento iniciado.');
}

// Para acompanhamento
function stopFollowing() {
  if (watchId !== null) {
    navigator.geolocation.clearWatch(watchId);
    watchId = null;
    showInfo('🛑 Acompanhamento parado.');
  }
}

btnLocate.addEventListener('click', getLocation);

btnFollow.addEventListener('click', () => {
  following = !following;
  btnFollow.textContent = `Seguir: ${following ? 'ON' : 'OFF'}`;
  if (following) startFollowing();
  else stopFollowing();
});

map.on('click', () => {
  if (following) {
    following = false;
    btnFollow.textContent = 'Seguir: OFF';
    stopFollowing();
    showInfo('Modo seguir desativado.');
  }
});
/* ============================================
   ÍCONES PERSONALIZADOS PARA PONTOS ESPECÍFICOS
   ============================================ */

// Criar ícones específicos
const iconFarol = L.icon({
  iconUrl: 'farol.png',
  iconSize: [40, 40],
  iconAnchor: [20, 40],
  popupAnchor: [0, -40]
});

const iconIgreja = L.icon({
  iconUrl: 'igreja.png',
  iconSize: [40, 40],
  iconAnchor: [20, 40],
  popupAnchor: [0, -40]
});

const iconLivro = L.icon({
  iconUrl: 'livro.png',
  iconSize: [40, 40],
  iconAnchor: [20, 40],
  popupAnchor: [0, -40]
});
const iconMascara = L.icon({
  iconUrl: 'mascara.png',
  iconSize: [40, 40],
  iconAnchor: [20, 40],
  popupAnchor: [0, -40]
});
const iconPincel = L.icon({
  iconUrl: 'pincel.png',
  iconSize: [40, 40],
  iconAnchor: [20, 40],
  popupAnchor: [0, -40]
});
const iconQuadro = L.icon({
  iconUrl: 'quadro.png',
  iconSize: [40, 40],
  iconAnchor: [20, 40],
  popupAnchor: [0, -40]
});
const iconSol = L.icon({
  iconUrl: 'sol.png',
  iconSize: [40, 40],
  iconAnchor: [20, 40],
  popupAnchor: [0, -40]
});
const iconArvore = L.icon({
  iconUrl: 'arvore (2).png',
  iconSize: [40, 40],
  iconAnchor: [20, 40],
  popupAnchor: [0, -40]
});

const iconFlor = L.icon({
  iconUrl: 'flor.png',
  iconSize: [40, 40],
  iconAnchor: [20, 40],
  popupAnchor: [0, -40]
});

/* ============================================
   ADICIONAR MARCADORES FIXOS NO MAPA
   ============================================ */

// Exemplo: Farol Santander – Porto Alegre
L.marker([-30.02874125, -51.23040117], { icon: iconFarol })
  .addTo(map)
  .bindPopup(`
    <div class="mapa-card">
      <img src="imagens/farol.jpg" alt="Farol Santander">
      <h2>Farol Santander</h2>

      <p>Um dos pontos turísticos mais icônicos de Porto Alegre, com exposições, café e mirante.</p>
      <p><b>Endereço:</b> R. Sete de Setembro, 1028</p>

      
    </div>
  `);

// Exemplo: Catedral Metropolitana
L.marker([-30.032499, -51.230241], { icon: iconIgreja })
  .addTo(map)
  .bindPopup(`
    <div class="mapa-card">
      <img src="imagens/catedral.jpg" alt="Catedral Metropolitana">
      <h2>Catedral Metropolitana</h2>

      <p>Uma das construções mais imponentes da cidade, com arquitetura renascentista e vitrais.</p>
      <p><b>Endereço:</b> Praça Marechal Deodoro</p>

     
    </div>
  `);

// Exemplo: Casa de Cultura Mario Quintana
L.marker([-30.0271159, -51.2287633], { icon: iconLivro })
  .addTo(map)
  .bindPopup(`
    <div class="mapa-card">
      <img src="imagens/marioquintana.jpg" alt="Casa de Cultura Mario Quintana">
      <h2>Casa de Cultura Mario Quintana</h2>

      <p>Centro cultural dedicado às artes, cinema, exposições e à memória do poeta Mario Quintana.</p>
      <p><b>Endereço:</b> R. dos Andradas, 736</p>

      
    </div>
  `);

  L.marker([-30.0319539, -51.23037574], { icon: iconMascara })
  .addTo(map)
  .bindPopup(`
    <div class="mapa-card">
      <img src="imagens/teatro.jpg" alt="Teatro São Pedro">
      <h2>Teatro São Pedro</h2>

      <p>Um dos teatros mais tradicionais do estado, palco de concertos, peças e apresentações culturais.</p>
      <p><b>Endereço:</b> Praça Mal. Deodoro, s/n</p>

      
    </div>
  `);
  
  L.marker([-30.0290324, -51.23171648], { icon: iconPincel })
  .addTo(map)
  .bindPopup(`
    <div class="mapa-card">
      <img src="imagens/margs.jpg" alt="MARGS">
      <h2>MARGS</h2>

      <p>O principal museu de artes visuais do estado, com exposições permanentes e temporárias.</p>
      <p><b>Endereço:</b> Praça da Alfândega</p>

      
    </div>
  `);
  
 L.marker([-30.077732, -51.24539192], { icon: iconQuadro })
  .addTo(map)
  .bindPopup(`
    <div class="mapa-card">
      <img src="imagens/ibere.jpg" alt="Fundação Iberê Camargo">
      <h2>Fundação Iberê Camargo</h2>

      <p>Instituição dedicada à obra de Iberê Camargo, com exposições, oficinas e vista para o Guaíba.</p>
      <p><b>Endereço:</b> Av. Diário de Notícias, 135</p>

     
    </div>
  `);

  L.marker([-30.0544049, -51.23314901], { icon: iconSol })
  .addTo(map)
  .bindPopup(`
    <div class="mapa-card">
      <img src="imagens/orla.jpg" alt="Orla do Guaíba">
      <h2>Orla do Guaíba</h2>

      <p>Um dos cenários mais lindos de Porto Alegre para caminhar, apreciar o pôr do sol e praticar esportes.</p>
      <p><b>Endereço:</b> Av. Edvaldo Pereira Paiva</p>

      
    </div>
  `);
  
  L.marker([-30.037031550000002, -51.21558720498831], { icon: iconArvore })
  .addTo(map)
  .bindPopup(`
    <div class="mapa-card">
      <img src="/img/vilaflores.jfif" alt="Redenção" />
      <h2>Parque Farroupilha (Redenção)</h2>

      <p>O parque mais tradicional e popular de Porto Alegre.</p>
      <p><b>Endereço:</b> Av. João Pessoa – Bairro Bom Fim</p>
      <p><b>Horário:</b> Aberto 24h</p>

     
    </div>
  `);
  
  L.marker([-30.01979012, -51.20939706], { icon: iconFlor })
  .addTo(map)
  .bindPopup(`
    <div class="mapa-card">
      <img src="imagens/vilaflores.jpg" alt="Vila Flores">
      <h2>Vila Flores</h2>

      <p>Centro cultural e espaço colaborativo com eventos, arte, oficinas e economia criativa.</p>
      <p><b>Endereço:</b> Rua Hoffmann, 447</p>

      
    </div>
  `);
  