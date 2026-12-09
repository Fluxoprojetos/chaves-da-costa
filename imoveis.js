/* Chaves da Costa — lista de anúncios
   Para publicar um anúncio novo, copie um bloco { ... }, troque os dados e salve.
   finalidade: "temporada", "aluguel" ou "venda"
   fotos: caminhos das fotos (ex.: "fotos/12-1.jpg"). Sem fotos, o site mostra uma ilustração.
   vence: data de vencimento do anúncio (AAAA-MM-DD). Depois dessa data ele some do site sozinho.
   exemplo: true marca o anúncio como exemplo (apagar quando entrarem os anúncios reais). */
window.IMOVEIS = [
  {
    id: 1, exemplo: false, verificado: true,
    titulo: "Casa com 9 suítes e piscina, ideal para pousada",
    finalidade: "venda", tipo: "Casa", cidade: "Macaé", bairro: "Granja dos Cavaleiros",
    preco: 2400000, unidade: "",
    quartos: 9, banheiros: 11, vagas: 2, area: 334, praia: 1500,
    itens: ["Terreno de 4.755 m²", "334 m² de área construída", "2 pavimentos + subsolo e sótão", "9 suítes mobiliadas (mobília inclusa)", "Piscina", "Quiosque com bar", "Sauna", "Deck com espreguiçadeiras", "Varanda", "Cisterna de 20 mil litros", "1 vaga coberta e 1 descoberta"],
    descricao: "Casa ampla em área verde na Granja dos Cavaleiros, com 9 suítes mobiliadas (mobília inclusa na venda) e 2 banheiros externos: estrutura pronta para pousada ou para quem recebe muita gente. Área de lazer com piscina, quiosque com bar, sauna e deck. Cisterna de 20 mil litros. Terreno de 4.755 m² com só 4% ocupado: muito espaço para ampliar. A 1.500 m da praia.",
    anunciante: "Ana Maria (proprietária)", whatsapp: "5522999757988",
    vence: "2027-02-09",
    fotos: ["granja-01.jpg", "granja-02.jpg", "granja-03.jpg", "granja-04.jpg", "granja-05.jpg", "granja-06.jpg", "granja-07.jpg", "granja-08.jpg", "granja-09.jpg", "granja-10.jpg", "granja-11.jpg"]
  }
];
