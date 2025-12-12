//Dados sobre os Planetas, Luas, Estrelas, Galáxias, etc...//

const PLANETAS = [
  { name: "Mercúrio", Tipo: "Rochoso", Órbita: "0,39 UA", Audio: "...", Dias: "58,6 dias", img: "img/planetas/Mercurio.jpg" },
  { name: "Vênus", Tipo: "Rochoso", Órbita: "0,72 UA", Audio: "...", Dias: "243 dias", img: "img/planetas/Venus.jpg" },
  { name: "Terra", Destaque: "Nosso incrível planeta onde tem tudo o que é necessário para a vida", Tipo: "Rochoso", Órbita: "1 UA", Horas: "24 h",  img: "img/planetas/Terra.png"},
  { name: "Marte", Tipo: "Rochoso", Órbita: "1,52 UA", Horas: "24 h 37 m", img: "img/planetas/Marte.jpg" },
  { name: "Júpiter", Tipo: "Gasoso", Órbita: "5,2 UA", Horas: "10 h", img: "img/planetas/Jupiter.jpg" },
  { name: "Saturno", Tipo: "Gasoso", Órbita: "9,5 UA", Horas: "10 h 33 m", img: "img/planetas/Saturno.jpg" },
  { name: "Urano", Tipo: "Gelado", Órbita: "19,2 UA", Horas: "17 h 14 m", img: "img/planetas/Urano.png" },
  { name: "Netuno", Tipo: "Gelado", Órbita: "30,1 UA", Horas: "16 h 6 m", img: "img/planetas/Netuno.jpg " }
];

const PLANETASANÕES = [
  { name: "Plutão", Destaque: "Antigo nono planeta, possui atmosfera tênue e a lua Caronte.", Tipo: "Rochoso/Gelado", Órbita: "39,48 UA", day: "248 anos terrestres", Horas: "6 dias, 9h 17m", img: "img/planetas-anões/Plutão.jpg" },
  { name: "Ceres", Destaque: "Único planeta-anão no Cinturão de Asteroides; pode ter gelo subterrâneo.", Tipo: "Rochoso", Órbita: "2,77 UA", day: "4,6 anos terrestres", Horas: "9h 4m",  img: "img/planetas-anões/Ceres.jpg" },
  { name: "Éris", Destaque: "Mais massivo que Plutão; motivou a criação da categoria planeta-anão.", Tipo: "Gelado", Órbita: "67,7 UA", Dias: "4,6 anos terrestres", Horas: "25h 54m", img: "img/planetas-anões/Éris.jpg"},
  { name: "Makemake", Destaque: "Muito brilhante e pode ter atmosfera temporária no periélio.", Tipo: "Gelado", Órbita: "45,8 UA", Dias: "306 anos terrestres", Horas: "7h 47m", img: "img/planetas-anões/Makemake.jpg" },
  { name: "Haumea", Destaque: "Formato alongado devido à alta rotação.", Tipo: "Gelado", Órbita: "43,2 UA", Dias: "284 anos terrestres", Horas: "3h 55m", img: "img/planetas-anões/Haumea.png" },
]

const LUAS = [
  { name: "Lua (Terra)", Planeta: "Terra", Audio: "...", Destaque: "Único satélite natural da Terra", img: "img/luas/Lua da Terra.jpg"},
  { name: "Io", Planeta: "Júpiter", Destaque: "Vulcanismo ativo", img: "img/luas/Lua de Jupiter Io.jpg" },
  { name: "Calisto", Planeta: "Júpiter", Destaque: "Segunda maior lua de Jupiter e Terceira maior do Sistema Solar", img: "img/luas/Lua de Jupiter Calisto.jpg " },
  { name: "Europa", Planeta: "Júpiter", Destaque: "Oceano subterrâneo", img: "img/luas/Lua de Jupiter Europa.jpg" },
  { name: "Ganimedes", Planeta: "Júpiter", Destaque: "Maior lua do Sistema Solar", img: "img/luas/Lua de Jupiter Ganimedes.jpg" },
  { name: "Titã", Planeta: "Saturno", Destaque: "Lagos de metano", img: "img/luas/Lua de Jupiter Titã.jpg" },
  { name: "Encélado", Planeta: "Saturno", Destaque: "Gêiseres de gelo", img: "img/luas/Lua de Jupiter Encélado.jpg" }
];

const ESTRELAS = [
  { name: "Sol", Tipo: "Anã amarela (G2V)", Distancia: "~8 min-luz", Audio: "...", Curiosidade: "Nossa estrela", img: "img/estrelas/sol.jpg" },
  { name: "Sirius", Tipo: "Sistema binário", Distancia: "~8,6 a.l.", Curiosidade: "Estrela mais brilhante do céu noturno", img: "img/estrelas/sirius.jpg" },
  { name: "Betelgeuse", Tipo: "Supergigante vermelha", Distancia: "~642 a.l.", Curiosidade: "Estrela de Órion", img: "img/estrelas/betelgeuse.jpg" },
  { name: "Polaris", Tipo: "Supergigante amarela", Distancia: "~433 a.l.", Curiosidade: "Estrela do Norte", img: "img/estrelas/polaris.jpg" }
];

const GALÁXIAS = [
  { name: "Via Láctea", Tipo: "Espiral barrada", Distancia: "—", Audio: "...", Curiosidade: "Nossa galáxia", img: "img/estrelas/Via Láctea.jpg" },
  { name: "Andrômeda (M31)", Tipo: "Espiral", Distancia: "~2,5 milhões a.l.", Curiosidade: "Maior galáxia próxima", img: "img/estrelas/Andrômeda M31.jpg" },
  { name: "Triângulo (M33)", Tipo: "Espiral", Distancia: "~2,7 milhões a.l.", Curiosidade: "Membro do Grupo Local", img: "img/estrelas/Triãngulo M33.jpg" },
  { name: "Sombrero (M104)", Tipo: "Espiral com bojo", Distancia: "~29 milhões a.l.", Curiosidade: "Borda bem definida", img: "img/estrelas/Sombrero M104.jpg " }
];
