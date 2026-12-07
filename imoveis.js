/* Chaves da Costa — lista de anúncios
   Para publicar um anúncio novo, copie um bloco { ... }, troque os dados e salve.
   finalidade: "temporada", "aluguel" ou "venda"
   fotos: caminhos das fotos (ex.: "fotos/12-1.jpg"). Sem fotos, o site mostra uma ilustração.
   vence: data de vencimento do anúncio (AAAA-MM-DD). Depois dessa data ele some do site sozinho.
   exemplo: true marca o anúncio como exemplo (apagar quando entrarem os anúncios reais). */
window.IMOVEIS = [
  {
    id: 1, exemplo: true, verificado: true,
    titulo: "Casa com piscina a 150 m da Praia do Peró",
    finalidade: "temporada", tipo: "Casa", cidade: "Cabo Frio", bairro: "Peró",
    preco: 650, unidade: "diária", minimo: "3 noites",
    quartos: 3, banheiros: 2, vagas: 2, area: 180, hospedes: 8, praia: 150,
    itens: ["Piscina", "Churrasqueira", "Wi-Fi", "Ar-condicionado", "Roupa de cama"],
    descricao: "Casa térrea em rua tranquila, com área gourmet e piscina. Três quartos com ar, sendo uma suíte. Réveillon e Carnaval com pacote fechado.",
    anunciante: "Marcos (proprietário)", whatsapp: "5522992157395",
    vence: "2027-01-05", fotos: []
  },
  {
    id: 2, exemplo: true, verificado: true,
    titulo: "Apartamento em Geribá com varanda",
    finalidade: "temporada", tipo: "Apartamento", cidade: "Búzios", bairro: "Geribá",
    preco: 480, unidade: "diária", minimo: "2 noites",
    quartos: 2, banheiros: 2, vagas: 1, area: 75, hospedes: 6, praia: 300,
    itens: ["Wi-Fi", "Ar-condicionado", "Piscina do condomínio", "Aceita pet"],
    descricao: "Apartamento no térreo de condomínio com portaria 24h. Varanda com rede e churrasqueira elétrica. A pé até a praia.",
    anunciante: "Carla (proprietária)", whatsapp: "5522992157395",
    vence: "2027-01-05", fotos: []
  },
  {
    id: 3, exemplo: true, verificado: false,
    titulo: "Apartamento de 2 quartos nos Cavaleiros",
    finalidade: "aluguel", tipo: "Apartamento", cidade: "Macaé", bairro: "Cavaleiros",
    preco: 2300, unidade: "mês", condominio: 450, iptu: 90,
    quartos: 2, banheiros: 1, vagas: 1, area: 68,
    itens: ["Portaria 24h", "Área de serviço", "Elevador"],
    descricao: "Perto da praia e do comércio. Aceita seguro-fiança ou caução de 3 meses. Disponível a partir de janeiro.",
    anunciante: "Imobiliária Exemplo", whatsapp: "5522992157395",
    vence: "2027-01-05", fotos: []
  },
  {
    id: 4, exemplo: true, verificado: true,
    titulo: "Casa de 3 quartos com quintal em Costazul",
    finalidade: "venda", tipo: "Casa", cidade: "Rio das Ostras", bairro: "Costazul",
    preco: 520000, unidade: "",
    quartos: 3, banheiros: 2, vagas: 2, area: 140,
    itens: ["Quintal", "Churrasqueira", "Escritura e RGI", "Aceita financiamento"],
    descricao: "Casa linear em rua calçada, a 600 m da praia. Suíte com closet, cozinha planejada e quintal com área coberta.",
    anunciante: "Roberto (proprietário)", whatsapp: "5522992157395",
    vence: "2027-01-05", fotos: []
  },
  {
    id: 5, exemplo: true, verificado: false,
    titulo: "Casinha na Prainha, ideal para casal com filhos",
    finalidade: "temporada", tipo: "Casa", cidade: "Arraial do Cabo", bairro: "Prainha",
    preco: 390, unidade: "diária", minimo: "4 noites",
    quartos: 2, banheiros: 1, vagas: 1, area: 70, hospedes: 5, praia: 200,
    itens: ["Wi-Fi", "Ventilador de teto", "Garagem"],
    descricao: "Casa simples e bem cuidada, a 200 m da Prainha. Cozinha equipada e quintal com ducha.",
    anunciante: "Dona Lúcia (proprietária)", whatsapp: "5522992157395",
    vence: "2027-01-05", fotos: []
  },
  {
    id: 6, exemplo: true, verificado: true,
    titulo: "Kitnet mobiliada em Imbetiba",
    finalidade: "aluguel", tipo: "Kitnet", cidade: "Macaé", bairro: "Imbetiba",
    preco: 1200, unidade: "mês", condominio: 0, iptu: 0,
    quartos: 1, banheiros: 1, vagas: 0, area: 30,
    itens: ["Mobiliada", "Ar-condicionado", "Contas inclusas"],
    descricao: "Boa para quem trabalha embarcado. Água e luz inclusas no valor. Contrato de 6 ou 12 meses.",
    anunciante: "Paulo (proprietário)", whatsapp: "5522992157395",
    vence: "2027-01-05", fotos: []
  }
];
