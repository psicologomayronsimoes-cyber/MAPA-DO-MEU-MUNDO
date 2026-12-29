/* O Mapa do Meu Mundo: conteúdo das paradas.
   Tipos de pergunta:
   misto (partes: texto, escolha, carinha) · cartas · cor · desenho · pessoas
   emocao · corpo · calma · desejos · aniversario · combinados · cartoes */

const CUIDADORES = {
  mamae:    { nome: "Mamãe",          rotulo: "O nome da mamãe" },
  papai:    { nome: "Papai",          rotulo: "O nome do papai" },
  mamae2:   { nome: "Outra mamãe",    rotulo: "O nome da outra mamãe" },
  papai2:   { nome: "Outro papai",    rotulo: "O nome do outro papai" },
  vovo:     { nome: "Vovó",           rotulo: "O nome da vovó" },
  vovoh:    { nome: "Vovô",           rotulo: "O nome do vovô" },
  madrasta: { nome: "Madrasta",       rotulo: "O nome da madrasta" },
  padrasto: { nome: "Padrasto",       rotulo: "O nome do padrasto" },
  outro:    { nome: "Outro cuidador", rotulo: "O nome de quem cuida de mim" }
};

const CARINHAS = {
  gosto: ["gosto", "mais ou menos", "não gosto"],
  bem:   ["bem", "mais ou menos", "nada bem"],
  facil: ["fácil", "mais ou menos", "difícil"],
  legal: ["foi legal", "mais ou menos", "foi chato"]
};

const COMIDAS = [
  ["arroz", "arroz e feijão"], ["macarrao", "macarrão"], ["frango", "frango"], ["ovo", "ovo"],
  ["pizza", "pizza"], ["hamburguer", "hambúrguer"], ["batata", "batata frita"], ["pao", "pão com queijo"],
  ["banana", "banana"], ["maca", "maçã"], ["melancia", "melancia"], ["uva", "uva"],
  ["salada", "salada"], ["legumes", "cenoura e brócolis"], ["doce", "chocolate e sorvete"], ["leite", "leite"]
];
const BRINCADEIRAS = [
  ["bola", "jogar bola"], ["blocos", "blocos de montar"], ["game", "videogame"], ["boneca", "bonecos e bichinhos"],
  ["bicicleta", "bicicleta"], ["quebracabeca", "quebra-cabeça"], ["desenhar", "desenhar e pintar"], ["carrinho", "carrinhos"],
  ["livro", "histórias"], ["escorregador", "parquinho"], ["musica", "música"], ["piscina", "piscina ou praia"],
  ["dino", "dinossauros"], ["massinha", "massinha"], ["tabuleiro", "jogo de tabuleiro"], ["tablet", "tablet ou celular"]
];
const CALMA = [
  ["respirar", "respirar devagar"], ["abraco", "um abraço"], ["canto", "meu cantinho quieto"],
  ["conversar", "conversar"], ["desenhar", "desenhar"], ["correr", "me mexer ou correr"],
  ["musica", "ouvir música"], ["apertar", "apertar um brinquedo"], ["agua", "beber água"]
];
const CORES = [
  ["vermelho", "#D93A34"], ["laranja", "#EE6732"], ["amarelo", "#F7C62B"], ["verde-claro", "#8CC63F"],
  ["verde", "#1F8A55"], ["azul-claro", "#5BB8E0"], ["azul", "#1F5FBF"], ["lilás", "#B895C2"],
  ["roxo", "#6B3FA0"], ["rosa", "#F48FB1"], ["pink", "#D81B72"], ["marrom", "#7B4B2A"],
  ["preto", "#2B3035"], ["cinza", "#9AA5AC"], ["branco", "#FFFFFF"], ["arco-íris", "arco"]
];
const EMO_CORPO = [
  ["raiva", "raiva", "#D93A34"], ["medo", "medo", "#6B3FA0"], ["tristeza", "tristeza", "#1F5FBF"],
  ["alegria", "alegria", "#F7C62B"], ["vergonha", "vergonha", "#F48FB1"], ["outro", "outro", "#1F8A55"]
];

const COM_QUEM = "__comquem"; /* vira a lista da família escolhida no início */

const T = (k, l, o = {}) => ({ t: "texto", k, l, ...o });
const E = (k, l, op, o = {}) => ({ t: "escolha", k, l, op, ...o });
const C = (k, l, j = "gosto") => ({ t: "carinha", k, l, j });
const M = (id, q, partes, d) => ({ id, tipo: "misto", q, d, partes });

const EMO = (id, img, nome, frase) => ({ id, tipo: "emocao", img, nome, q: nome, d: frase });

const CHEGADA = {
  id: "chegada", n: 0, nome: "Antes da viagem", cor: "#02596C", img: "lino",
  intro: "Oi! Eu sou o Lino, um lobo-guará que adora descobrir coisas novas. Hoje eu quero conhecer o seu mundo.",
  qs: [
    { id: "combinados", tipo: "combinados", q: "Nossos combinados", d: "Toque em cada um para combinar comigo.",
      itens: [
        "Aqui não é prova! Não tem resposta certa nem errada.",
        "Posso falar, desenhar, apontar ou pedir para alguém escrever.",
        "Posso dizer “não sei” ou “não quero falar disso”.",
        "Posso pedir uma pausa a qualquer hora.",
        "Se eu não entender, posso pedir para explicar de novo.",
        "O que eu conto fica guardado. Mas, se eu estiver em perigo, o Tio Mayron chama ajuda para me proteger."
      ] },
    { id: "cartoes", tipo: "cartoes", q: "Meus cartões mágicos", d: "Eles ficam sempre embaixo da tela. Use quando quiser!" },
    M("chegando", "Como você está chegando hoje?", [C("c", "", "bem"), T("p", "Quer contar por quê?", { longo: 1 })])
  ]
};

const PARADAS = [
  { id: "eu", n: 1, nome: "Este sou eu", cor: "#02596C", img: "mundo", x: 47, y: 89.4,
    intro: "Toda viagem começa com um viajante. Me conta: quem é você?",
    qs: [
      M("nome", "Como você se chama?", [T("nome", "Meu nome é"), T("apelido", "Gosto que me chamem de")]),
      { id: "niver", tipo: "aniversario", q: "Quantos anos você tem?", d: "E quando é o seu aniversário?" },
      M("animal", "Qual é o seu animal favorito?", [T("animal", ""), T("porque", "O que ele tem de legal?")]),
      { id: "cor", tipo: "cor", q: "Qual é a sua cor favorita?", d: "Toque numa cor para pintar o balão." },
      { id: "retrato", tipo: "desenho", q: "Eu sou assim", d: "Faça um desenho de você." },
      M("tres", "Três coisas que combinam comigo", [T("a", "Primeira"), T("b", "Segunda"), T("c", "Terceira")]),
      M("assunto", "Um assunto que eu adoro contar para todo mundo", [T("x", "", { longo: 1 })]),
      M("importante", "Uma coisa importante que as pessoas precisam saber sobre mim", [T("x", "", { longo: 1 })])
    ] },
  { id: "familia", n: 2, nome: "Minha família", cor: "#B4254F", img: "familia", x: 40, y: 79.6,
    intro: "Cada família é de um jeito. Quem faz parte da sua? Os bichinhos também contam!",
    qs: [
      { id: "cuidadores", tipo: "cuidadores", q: "Como se chama quem cuida de você?" },
      { id: "irmaos", tipo: "pessoas", q: "Você tem irmãos ou irmãs?", d: "Toque no rosto para trocar a cor.",
        col: "anos", colLargura: "curta", nenhum: "Não tenho irmãos", mais: "Mais um irmão ou irmã" },
      M("cuida", "Quem mais cuida de você?", [T("x", "", { longo: 1 })]),
      { id: "pets", tipo: "pessoas", q: "Você tem bichinhos?", d: "Vale peixe, tartaruga, calopsita…",
        col: "que bicho é", nenhum: "Não tenho bichinhos", mais: "Mais um bichinho" },
      M("mora", "Quem mora na sua casa?", [T("x", "", { longo: 1 })], "Se você tem duas casas, conte das duas."),
      { id: "famdesenho", tipo: "desenho", q: "Desenhe a sua família", d: "Pode desenhar todo mundo que você quiser." },
      M("junto", "O que vocês gostam de fazer juntos?", [T("x", "", { longo: 1 })]),
      M("ajuda", "Quando você precisa de ajuda, quem você chama?", [T("x", "", { longo: 1 })])
    ] },
  { id: "comer", n: 3, nome: "Hora de comer", cor: "#02484A", img: "comer", x: 58, y: 69.4,
    intro: "Hum, que cheirinho! Vamos descobrir o que você gosta de comer?",
    qs: [
      { id: "comidas", tipo: "cartas", q: "O que você acha dessas comidas?", d: "Arraste a carta ou toque numa carinha.",
        baralho: "c_", itens: COMIDAS, rot: ["Eu amo", "Mais ou menos", "Não gosto"], nunca: "Nunca provei" },
      M("outras", "E outras comidas?", [T("amo", "Também amo"), T("nao", "Também não gosto")]),
      M("lanche", "Qual é o seu lanche favorito?", [T("lanche", "Lanche"), T("bebida", "Bebida")]),
      M("incomoda", "Tem comida que incomoda pelo cheiro, pela cor ou pelo jeito na boca?", [T("x", "", { longo: 1 })]),
      M("mesa", "Como é a hora de comer?", [
        E("quem", "Eu como com", COM_QUEM, { varios: 1 }),
        E("onde", "Eu como", ["na mesa", "no sofá", "no quarto", "vendo tela", "na escola"], { varios: 1, outro: "Outro lugar" })]),
      { id: "prato", tipo: "desenho", q: "Desenhe o prato dos seus sonhos", d: "Pode ter qualquer coisa nele!" }
    ] },
  { id: "brincar", n: 4, nome: "Hora de brincar", cor: "#143C69", img: "brincar", x: 30, y: 62.4,
    intro: "Aqui tem brinquedo, desenho animado, jogo e música. Do que você mais gosta?",
    qs: [
      { id: "brincadeiras", tipo: "cartas", q: "O que você acha dessas brincadeiras?", d: "Arraste a carta ou toque numa carinha.",
        baralho: "b_", itens: BRINCADEIRAS, rot: ["Eu amo", "Mais ou menos", "Não gosto"], nunca: "Nunca brinquei" },
      M("favorita", "Do que você mais gosta de brincar?", [T("brincadeira", "Brincadeira favorita"), T("brinquedo", "Brinquedo favorito")]),
      M("jeito", "Como você gosta de brincar?", [
        E("x", "", ["sozinho ou sozinha", "com um amigo", "com muita gente", "dentro de casa", "lá fora", "no celular ou videogame"], { varios: 1 })],
        "Pode escolher mais de um."),
      M("desenhoanimado", "Qual desenho animado ou filme você adora?", [T("desenho", ""), T("personagem", "Meu personagem favorito"), T("legal", "O que ele tem de legal?")]),
      M("jogomusica", "Jogo e música", [T("jogo", "Meu jogo favorito"), T("musica", "Minha música favorita")]),
      M("perder", "Quando eu perco um jogo, eu…", [T("x", "", { longo: 1 })]),
      M("aprender", "O que você queria aprender a brincar?", [T("x", "", { longo: 1 })]),
      { id: "brincardesenho", tipo: "desenho", q: "Desenhe você brincando", d: "Quem está com você no desenho?" }
    ] },
  { id: "desenhar", n: 5, nome: "Hora de desenhar", cor: "#472F63", img: "desenhar", x: 77, y: 61.4,
    intro: "Esse pedaço do mapa é todo seu. Pode soltar a imaginação!",
    qs: [
      M("oque", "O que você mais gosta de desenhar?", [T("x", "", { longo: 1 })]),
      M("material", "O que você gosta de usar para desenhar?", [
        E("x", "", ["lápis de cor", "giz de cera", "canetinha", "tinta", "massinha", "tablet ou celular"], { varios: 1, outro: "Outra coisa" })],
        "Pode escolher mais de um."),
      { id: "livre", tipo: "desenho", q: "Desenhe o que você quiser", d: "Esse espaço é livre." }
    ] },
  { id: "escola", n: 6, nome: "Minha escola", cor: "#02596C", img: "escola", x: 68, y: 49.4,
    intro: "Trim! Tocou o sinal. Como é a sua escola?",
    qs: [
      M("dados", "Me conta da sua escola", [T("escola", "Minha escola se chama"), T("ano", "Estou no ano"), T("prof", "Minha professora ou meu professor")]),
      M("escolaboa", "O que você mais gosta na escola?", [T("x", "", { longo: 1 })]),
      M("escolachata", "O que é chato ou difícil na escola?", [T("x", "", { longo: 1 })]),
      M("escolacaras", "Qual carinha combina?", [C("ir", "Ir para a escola"), C("ler", "Ler e escrever"), C("contas", "Fazer contas"), C("licao", "Lição de casa"), C("recreio", "Recreio"), C("grupo", "Trabalho em grupo")]),
      M("recreio", "O que você faz no recreio?", [T("x", "", { longo: 1 })]),
      M("mudar", "Se você pudesse mudar uma coisa na escola, o que mudaria?", [T("x", "", { longo: 1 })]),
      M("licaoajuda", "Quando a lição é difícil, quem ajuda você?", [T("x", "", { longo: 1 })])
    ] },
  { id: "amigos", n: 7, nome: "Meus amigos", cor: "#B4254F", img: "amigos", x: 43, y: 53.4,
    intro: "Vem para a roda! Quem são os seus amigos? Pode ser um só. Pode ser um bicho também.",
    qs: [
      { id: "amigos", tipo: "pessoas", q: "Quem são os seus amigos?", d: "Toque no rosto para trocar a cor.",
        col: "de onde é", nenhum: "Ainda não tenho amigos", mais: "Mais um amigo ou amiga" },
      M("amigosjunto", "O que vocês fazem juntos?", [T("x", "", { longo: 1 })]),
      M("amigolegal", "Um amigo legal é alguém que…", [T("x", "", { longo: 1 })]),
      M("fazeramigos", "Fazer amigos é…", [C("x", "", "facil")]),
      M("briga", "Quando a gente briga, eu…", [T("x", "", { longo: 1 })]),
      M("chatear", "Alguém já chateou você ou deixou você de fora?", [T("x", "", { longo: 1 }), T("conto", "Quando me chateiam, eu conto para")], "Você só conta se quiser."),
      M("maisbrincar", "Com quem você queria brincar mais?", [T("x", "", { longo: 1 })])
    ] },
  { id: "fds", n: 8, nome: "Fim de semana", cor: "#02484A", img: "fds", x: 69, y: 34.4,
    intro: "Oba, chegou o fim de semana! O que acontece nesses dias?",
    qs: [
      M("sabado", "No sábado eu…", [T("x", "", { longo: 1 }), E("quem", "Com quem?", COM_QUEM, { varios: 1 })]),
      M("domingo", "No domingo eu…", [T("x", "", { longo: 1 }), E("quem", "Com quem?", COM_QUEM, { varios: 1 })]),
      M("lugar", "Qual é o lugar que você mais gosta de ir?", [T("lugar", ""), T("quem", "Quem vai com você?")]),
      M("fdslegal", "Conte um fim de semana muito legal", [T("x", "", { longo: 1 })]),
      M("fdschato", "O que é chato no fim de semana?", [T("x", "", { longo: 1 })]),
      M("fdssonho", "Como seria o fim de semana dos seus sonhos?", [T("x", "", { longo: 1 })]),
      { id: "fdsdesenho", tipo: "desenho", q: "Desenhe o seu fim de semana", d: "O mais legal que você lembrar." }
    ] },
  { id: "sinto", n: 9, nome: "O que eu sinto", cor: "#472F63", img: "e_feliz", x: 38, y: 42.8,
    intro: "Todo sentimento pode aparecer aqui. Olhe para mim e conte quando você fica assim.",
    qs: [
      EMO("feliz", "feliz", "Feliz", "Dá vontade de rir, pular e cantar."),
      EMO("triste", "triste", "Triste", "Dá vontade de chorar ou de ficar no meu canto."),
      EMO("raiva", "raiva", "Com raiva", "O corpo esquenta e dá vontade de gritar."),
      EMO("medo", "medo", "Com medo", "O coração bate rápido e dá vontade de me esconder."),
      EMO("vergonha", "vergonha", "Com vergonha", "O rosto fica quente e dá vontade de sumir.")
    ] },
  { id: "mais", n: 10, nome: "Mais sentimentos", cor: "#143C69", img: "e_orgulho", x: 35, y: 34.6,
    intro: "Ainda tem mais sentimentos por aqui. Alguns são bem quietinhos.",
    qs: [
      EMO("preocupado", "preocupado", "Com preocupação", "Fico pensando que uma coisa ruim vai acontecer."),
      EMO("paz", "paz", "Em paz", "O corpo fica molinho e eu respiro devagar."),
      EMO("orgulho", "orgulho", "Com orgulho", "Dá vontade de mostrar para todo mundo o que eu fiz."),
      EMO("nojo", "nojo", "Com nojo", "Dá vontade de dizer “eca!” e sair de perto."),
      { id: "meusentimento", tipo: "desenho", q: "Um sentimento só meu", d: "Invente a cara e o nome dele.", conta: "O nome dele é" }
    ] },
  { id: "corpo", n: 11, nome: "Meu corpo sente", cor: "#B4254F", img: "k_abraco", x: 34, y: 23,
    intro: "Os sentimentos moram no corpo. Vamos descobrir onde ficam os seus?",
    qs: [
      { id: "corpo", tipo: "corpo", q: "Onde você sente?", d: "Escolha um sentimento e pinte no corpo onde ele aparece." },
      { id: "calma", tipo: "calma", q: "O que ajuda você a ficar bem?", d: "Toque em tudo o que ajuda." },
      M("naoajuda", "O que não ajuda?", [T("x", "", { longo: 1 })]),
      M("quemajuda", "Quem ajuda você a ficar bem?", [T("x", "", { longo: 1 })])
    ] },
  { id: "jeito", n: 12, nome: "Meu jeito de sentir", cor: "#02596C", img: "tenda", x: 65, y: 26.6,
    intro: "Tem barulho que incomoda, tem cheiro que é uma delícia. Como é para você?",
    qs: [
      M("sentidos", "Qual carinha combina?", [C("barulho", "Barulho alto"), C("luz", "Luz forte"), C("etiqueta", "Etiqueta na roupa"), C("abraco", "Abraço apertado"), C("cheio", "Lugar cheio de gente"), C("cortar", "Cortar cabelo ou unha")]),
      M("adoro", "Sons e cheiros", [T("bom", "Um som ou cheiro que eu adoro"), T("ruim", "O que mais me incomoda")]),
      M("mudanca", "Quando o combinado muda de repente, eu…", [T("x", "", { longo: 1 })]),
      M("dormir", "Na hora de dormir", [
        E("como", "Eu", ["durmo rápido", "demoro para dormir", "acordo de noite"], { varios: 1 }),
        T("antes", "Antes de dormir eu gosto de"), T("com", "Eu durmo com (quem ou o quê)")]),
      M("sonho", "Conte um sonho que você já teve", [T("x", "", { longo: 1 })]),
      M("manha", "De manhã eu acordo…", [E("x", "", ["com energia", "mais ou menos", "com muito sono"])]),
      M("calminho", "O que deixa o seu corpo calminho?", [T("x", "", { longo: 1 })])
    ] },
  { id: "varinha", n: 13, nome: "Varinha mágica", cor: "#472F63", img: "varinha", x: 71, y: 16.8,
    intro: "Plim! Se você tivesse três desejos, quais seriam? Pode ser qualquer coisa do mundo!",
    qs: [
      { id: "desejos", tipo: "desejos", q: "Faça três desejos", d: "Toque numa bolha para contar o seu desejo." },
      M("mandobem", "Eu mando muito bem em…", [T("x", "", { longo: 1 })]),
      M("dificil", "O que ainda é difícil para mim", [T("x", "", { longo: 1 })]),
      M("vim", "Eu acho que vim aqui para…", [T("x", "", { longo: 1 })]),
      M("ajudar", "Queria que o Tio Mayron me ajudasse com…", [T("x", "", { longo: 1 })]),
      M("crescer", "Quando eu crescer, eu quero…", [T("x", "", { longo: 1 })]),
      M("pergunta", "Uma pergunta que eu quero fazer", [T("x", "", { longo: 1 })]),
      M("gostoemmim", "O que eu mais gosto em mim", [T("x", "", { longo: 1 })])
    ] }
];

const FINAL = {
  id: "final", n: 14, nome: "Chegada", cor: "#02596C", img: "festa",
  intro: "Chegamos ao topo! Antes do certificado, me conta como foi.",
  qs: [
    M("contar", "Como foi contar sobre o seu mundo?", [C("x", "", "legal")]),
    M("partelegal", "Qual parte da viagem você mais gostou?", [T("x", "", { longo: 1 })]),
    M("aindaquero", "Tem algo que você ainda quer contar?", [T("x", "", { longo: 1 })])
  ]
};

const ROTAS = {
  completa: { nome: "Completa", d: "As 13 paradas, em um ou mais encontros", ids: PARADAS.map(p => p.id) },
  rapida:   { nome: "Rápida", d: "Quem sou, família, brincar e emoções", ids: ["eu", "familia", "brincar", "sinto"] },
  emocoes:  { nome: "Emoções", d: "Sentimentos, corpo e jeito de sentir", ids: ["eu", "sinto", "mais", "corpo", "jeito"] },
  dia:      { nome: "Dia a dia", d: "Casa, comida, escola e amigos", ids: ["eu", "familia", "comer", "escola", "amigos", "fds"] }
};

const NOTAS = [
  ["participacao", "Como participou"],
  ["falas", "Falas importantes (entre aspas)"],
  ["evitados", "Temas evitados ou difíceis"],
  ["interesses", "Interesses que podem virar reforçadores"],
  ["hipoteses", "Hipóteses para investigar"]
];

const GUIA = [
  ["O que é", [
    "Entrevista lúdica para crianças de 5 a 12 anos. Não é teste: não tem pontuação, norma nem ponto de corte.",
    "As respostas levantam hipóteses. Cruze com a família, a escola, a observação e os instrumentos padronizados."
  ]],
  ["Antes de começar", [
    "Escolha as paradas pelo objetivo e pelo tempo da sessão. Dá para continuar a viagem em outro dia.",
    "Ajuste quem aparece na parada da família quando houver luto, adoção, separação ou acolhimento.",
    "Treine com a criança os cartões Pular, Pausa e Não sei antes da primeira pergunta."
  ]],
  ["Durante a viagem", [
    "Comece aberto (“me conta mais”) e aprofunde com as palavras da criança.",
    "Nas emoções, peça uma situação: “conta uma vez em que você ficou assim”.",
    "Deixe a criança desenhar enquanto conta. O desenho apoia o relato; não é medida nem prova.",
    "Até 7 anos, o app usa duas carinhas. A partir de 8, usa três.",
    "Escreva as falas do jeito que foram ditas, entre aspas."
  ]],
  ["Crianças autistas", [
    "Podem trazer menos detalhes, com precisão parecida. Faça mais convites abertos e dê tempo.",
    "Desenhar é uma opção, não uma exigência. Apontar e escolher cartas também é responder."
  ]],
  ["Se aparecer relato de violência", [
    "Acolha, não investigue e registre as palavras exatas.",
    "Suspeita ou confirmação deve ser comunicada ao Conselho Tutelar (ECA, art. 13).",
    "A escuta especializada acontece na rede de proteção (Lei 13.431/2017)."
  ]]
];
const REFERENCIAS = [
  "Woolford, J., et al. (2015). Clinical Child Psychology and Psychiatry, 20(1), 68–83.",
  "Macleod, E., Gross, J., & Hayne, H. (2013). Applied Cognitive Psychology, 27, 564–573.",
  "Macleod, E., et al. (2017). Clinical Child Psychology and Psychiatry, 22(2), 229–244.",
  "Ahern, E. C., & Lyon, T. D. (2013). Journal of Forensic Social Work, 3(2), 176–203.",
  "Coombes, L., et al. (2021). Quality of Life Research, 30(7), 1803–1832.",
  "Henry, L. A., et al. (2017). Journal of Autism and Developmental Disorders, 47(8), 2348–2362.",
  "Almeida, T. S., Lamb, M. E., & Weisblatt, E. J. (2019). Journal of Autism and Developmental Disorders, 49(3), 1111–1130."
];
