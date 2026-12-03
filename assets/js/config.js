/*
 * ============================================================
 *  CONFIGURAÇÃO DO SITE
 *  Edite este arquivo para trocar nome, contatos, links e produtos.
 *  Não é preciso mexer no HTML para essas alterações.
 * ============================================================
 */
window.SITE_CONFIG = {
  marca: {
    nome: "Fiber Arte",                  // Nome da empresa
    sigla: "FIBER",                      // Texto da marca d'água no topo
    slogan: "Gravação a laser de precisão em metal",
  },

  contato: {
    // WhatsApp: somente números, com DDI 55 + DDD. Ex.: "5511999999999"
    whatsapp: "5500000000000",
    whatsappTexto: "Olá! Vi o site e gostaria de solicitar um orçamento de gravação a laser.",
    telefoneExibicao: "(00) 00000-0000",
    email: "contato@suaempresa.com.br",
    instagram: "https://instagram.com/seu_perfil",
    cidade: "Sua cidade - UF",
  },

  lojas: {
    shopee: "https://shopee.com.br/",            // Troque pelo link da sua loja
    mercadoLivre: "https://www.mercadolivre.com.br/", // Troque pelo link da sua loja
  },

  /*
   * CATEGORIAS DA GALERIA DE PRODUTOS
   * Para trocar uma imagem: coloque sua foto em assets/img/produtos/
   * e altere o campo "imagem" (ou use o mesmo nome de arquivo).
   * Formatos aceitos: .jpg, .png, .webp, .svg  (ideal: quadrada, 1:1, ex.: 1200x1200)
   */
  nichos: [
    {
      id: "personalizadas",
      nome: "Peças personalizadas",
      descricao: "Nomes, frases e desenhos gravados para deixar qualquer objeto com a sua cara.",
      itens: [
        { titulo: "Chaveiros com nome", texto: "Aço inox ou alumínio, com nome, data ou frase.", imagem: "assets/img/produtos/chaveiro-com-nome.webp" },
        { titulo: "Placas de identificação", texto: "Placas metálicas para portas, oficinas e fachadas.", imagem: "assets/img/produtos/placa-de-identificacao.webp" },
        { titulo: "Abridores de garrafa", texto: "Um presente simples que dura para sempre.", imagem: "assets/img/produtos/abridor-de-garrafa.webp" },
        { titulo: "Garrafas térmicas", texto: "Seu nome gravado sem desbotar com o uso.", imagem: "assets/img/produtos/garrafa-termica.webp" },
        { titulo: "Facas de cozinha", texto: "Nome ou iniciais na lâmina para quem ama cozinhar.", imagem: "assets/img/produtos/faca-de-cozinha.webp" },
      ],
    },
    {
      id: "lembrancas",
      nome: "Lembranças e presentes",
      descricao: "Datas especiais eternizadas em peças que não apagam com o tempo.",
      itens: [
        { titulo: "Medalhas comemorativas", texto: "Bodas, formaturas e conquistas.", imagem: "assets/img/produtos/medalha-comemorativa.webp" },
        { titulo: "Copos com inicial", texto: "Copos de inox com inicial ou nome, um presente elegante.", imagem: "assets/img/produtos/copo-com-inicial.webp" },
        { titulo: "Chaveiros de casal", texto: "Iniciais e datas que contam uma história.", imagem: "assets/img/produtos/chaveiros-de-casal.webp" },
      ],
    },
    {
      id: "eventos",
      nome: "Brindes para eventos",
      descricao: "Lotes de brindes para congressos, corridas, casamentos e festas.",
      itens: [
        { titulo: "Canetas personalizadas", texto: "Ideais para congressos, feiras e treinamentos.", imagem: "assets/img/produtos/caneta-personalizada.webp" },
        { titulo: "Garrafas para corridas", texto: "Kit do atleta com o nome da prova.", imagem: "assets/img/produtos/garrafa-para-corrida.webp" },
        { titulo: "Lembranças de casamento", texto: "Tags e pingentes com os nomes dos noivos.", imagem: "assets/img/produtos/lembranca-de-casamento.webp" },
        { titulo: "Medalhas de competição", texto: "Campeonatos, torneios e premiações.", imagem: "assets/img/produtos/medalha-de-competicao.webp" },
      ],
    },
    {
      id: "corporativo",
      nome: "Corporativo",
      descricao: "Brindes com o logo da sua empresa e identificação profissional.",
      itens: [
        { titulo: "Cartões de visita em metal", texto: "Uma primeira impressão inesquecível.", imagem: "assets/img/produtos/cartoes-de-visita-em-metal.webp" },
        { titulo: "Placas de sinalização", texto: "Salas, setores e recepção.", imagem: "assets/img/produtos/placa-de-sinalizacao.webp" },
        { titulo: "Copos com logo", texto: "Para o time, clientes e parceiros.", imagem: "assets/img/produtos/copo-com-logo.webp" },
        { titulo: "Etiquetas de patrimônio", texto: "Códigos e QR codes permanentes.", imagem: "assets/img/produtos/etiquetas-de-patrimonio.webp" },
      ],
    },
    {
      id: "pets",
      nome: "Pets",
      descricao: "Plaquinhas de identificação resistentes para coleiras.",
      itens: [
        { titulo: "Plaquinha em formato de osso", texto: "Nome do pet e telefone do tutor.", imagem: "assets/img/produtos/plaquinha-pet-osso.webp" },
        { titulo: "Tag redonda", texto: "Alumínio anodizado em várias cores.", imagem: "assets/img/produtos/tag-redonda-pet.webp" },
      ],
    },
    {
      id: "ferramentas",
      nome: "Ferramentas e equipamentos",
      descricao: "Identificação permanente para ferramentas, máquinas e equipamentos.",
      itens: [
        { titulo: "Canivetes gravados", texto: "Nome ou iniciais na lâmina ou no cabo.", imagem: "assets/img/produtos/canivete-gravado.webp" },
        { titulo: "Ferramentas identificadas", texto: "Evite trocas e perdas na oficina.", imagem: "assets/img/produtos/ferramentas-identificadas.webp" },
        { titulo: "Placas de equipamentos", texto: "Dados técnicos e códigos de manutenção.", imagem: "assets/img/produtos/placa-de-equipamento.webp" },
      ],
    },
  ],

  /*
   * ITENS DE LUXO (aba exclusiva, somente sob consulta)
   */
  luxo: {
    aviso: "Serviços de luxo realizados somente mediante consulta prévia, de acordo com a disponibilidade de agenda e os prazos combinados.",
    itens: [
      { titulo: "Canetas finas", texto: "Monogramas e assinaturas em canetas de alto padrão.", imagem: "assets/img/produtos/caneta-fina.webp" },
      { titulo: "Copos térmicos tipo Stanley", texto: "Gravação no aço que acompanha você em todo lugar.", imagem: "assets/img/produtos/copo-termico-tipo-stanley.webp" },
      { titulo: "Isqueiros metálicos", texto: "Iniciais e brasões com acabamento impecável.", imagem: "assets/img/produtos/isqueiro-metalico.webp" },
      { titulo: "Tampas de relógio", texto: "Datas e dedicatórias no fundo do relógio.", imagem: "assets/img/produtos/tampa-de-relogio.webp" },
      { titulo: "Facas de churrasco", texto: "Para o churrasqueiro que merece uma peça única.", imagem: "assets/img/produtos/faca-de-churrasco.webp" },
      { titulo: "Cantis de whisky", texto: "Um presente sofisticado para ocasiões especiais.", imagem: "assets/img/produtos/cantil-de-whisky.webp" },
      { titulo: "Canivetes premium", texto: "Gravação delicada em lâminas e cabos nobres.", imagem: "assets/img/produtos/canivete-premium.webp" },
    ],
  },
};
