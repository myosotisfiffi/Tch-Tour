const rotas = {
    "Usina do Gasômetro": [
        { local: "Usina do Gasômetro", tempo: "—", distancia: "—" },
        { local: "Orla do Guaíba", tempo: "5 min", distancia: "0,5 km" },
        { local: "Casa de Cultura Mário Quintana", tempo: "8 min", distancia: "2 km" },
        { local: "Mercado Público", tempo: "6 min", distancia: "1,8 km" },
        { local: "Parque da Redenção", tempo: "10 min", distancia: "3,2 km" }
    ],
    "Parque da Redenção": [
        { local: "Parque da Redenção", tempo: "—", distancia: "—" },
        { local: "Mercado Público", tempo: "12 min", distancia: "3,5 km" },
        { local: "Casa de Cultura Mário Quintana", tempo: "5 min", distancia: "1,2 km" },
        { local: "Orla do Guaíba", tempo: "7 min", distancia: "2 km" },
        { local: "Usina do Gasômetro", tempo: "5 min", distancia: "0,5 km" }
    ],
    "Mercado Público": [
        { local: "Mercado Público", tempo: "—", distancia: "—" },
        { local: "Casa de Cultura Mário Quintana", tempo: "7 min", distancia: "1 km" },
        { local: "Orla do Guaíba", tempo: "6 min", distancia: "1,2 km" },
        { local: "Usina do Gasômetro", tempo: "4 min", distancia: "1 km" },
        { local: "Parque da Redenção", tempo: "12 min", distancia: "3,5 km" }
    ],
    "Casa de Cultura Mário Quintana": [
        { local: "Casa de Cultura Mário Quintana", tempo: "—", distancia: "—" },
        { local: "Mercado Público", tempo: "6 min", distancia: "1 km" },
        { local: "Usina do Gasômetro", tempo: "8 min", distancia: "2 km" },
        { local: "Orla do Guaíba", tempo: "5 min", distancia: "1 km" },
        { local: "Parque da Redenção", tempo: "10 min", distancia: "2,8 km" }
    ],
    "Orla do Guaíba": [
        { local: "Orla do Guaíba", tempo: "—", distancia: "—" },
        { local: "Usina do Gasômetro", tempo: "5 min", distancia: "0,5 km" },
        { local: "Casa de Cultura Mário Quintana", tempo: "7 min", distancia: "2 km" },
        { local: "Mercado Público", tempo: "6 min", distancia: "1,5 km" },
        { local: "Parque da Redenção", tempo: "12 min", distancia: "3,7 km" }
    ],
    "Theatro São Pedro": [
        { local: "Theatro São Pedro", tempo: "_", distancia: "-"},
        { local: "Catedral Metropolitana", tempo: "2 min", distancia: "200 metros" },
        { local: "Palácio Piratini", tempo: "1 min de caminhada" },
        { local: "Praça da Matriz", distancia: "Bem em frente ao Palácio" },
        { local: "Memorial do Rio Grande do Sul", tempo: "3 min", distancia: "270 metros"}
    ],
    "Fundação Iberê Camargo": [
        { local: "Fundação Iberê Camargo", tempo: "_", distancia: "-"},
        { local: "Parque Marinha do Brasil", tempo: "7 min de carro", distancia: "3 km"},
        { local: "Orla do Guaíba", tempo: "10 min de carro", distancia: "5 km"},
        { local: "Usina do Gasômetro", tempo: "8 min caminhando", distancia: "800 metros"},
        { local: "Parque Farroupilha", tempo: "10 min de carro", distancia: "4 km"}
    ]
};

function mostrarRoteiro(ponto) {
    const box = document.getElementById("roteiroBox");

    let html = `<h2>Roteiro a partir de: ${ponto}</h2>`;

    rotas[ponto].forEach(r => {
        html += `
        <div class="route-item">
            <strong>${r.local}</strong><br>
            Tempo: ${r.tempo} <br>
            Distância: ${r.distancia}
        </div>`;
    });

    box.innerHTML = html;
}