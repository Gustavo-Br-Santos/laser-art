# Histórico e pendências do projeto

Arquivo para retomar o trabalho em outro dia. Atualize sempre que avançar.

## Histórico

### 02/12/2026
- Definido o plano do site: página única estática (HTML, CSS e JavaScript puros), pronta para hospedagem futura em bucket S3.
- Criado o site com:
  - Hero animado com a máquina de laser fiber gravando o nome da marca, com marca d'água ao fundo.
  - Seção "Sobre" com diferenciais e materiais gravados.
  - Produtos por nicho em abas com carrossel estilo Apple: Peças personalizadas, Lembranças e presentes, Brindes para eventos, Corporativo, Pets, Ferramentas e equipamentos (sem nichos religiosos ou eróticos).
  - Seção de itens de luxo com aviso "somente sob consulta, conforme prazos".
  - "Como funciona" em três passos, faixa de chamada e contato (WhatsApp, e-mail, Instagram, Shopee, Mercado Livre).
  - Botão flutuante de WhatsApp; todos os botões de orçamento abrem o WhatsApp com mensagem pronta.
- Testado no navegador em tela de computador e de celular, sem erros.
- Publicado na branch `main` deste repositório.
- Ajustado o texto do cabeçote da máquina no hero: de "GALVO" para "FIBER LASER".

### 02/12/2026 (noite)
- Ilustrações provisórias substituídas por 28 fotos realistas enviadas pelo Gustavo (convertidas para `.webp` 800 x 800, ~800 KB no total).
- Cards do carrossel passaram para formato quadrado para não cortar as fotos.
- Novo item "Facas de cozinha" em Peças personalizadas; ajustados textos de "Copos com inicial", "Lembranças de casamento" e "Copos térmicos tipo Stanley" para combinar com as fotos.

### 03/12/2026
- Seção "Sobre nós" redesenhada: fundo grafite com brilho de laser, faixa de números (30W, 0,01 mm, 100%, 1 a 500+ peças), cards de diferenciais e grade de materiais com amostras de cor de cada metal.
- Materiais revisados: Aço inox, Alumínio anodizado, Latão, Cobre, Titânio, Metais pintados, Prata e ouro, Plásticos técnicos.
- Carrossel removido. Produtos e itens de luxo agora aparecem em galeria em mosaico (foto em destaque + cartão de chamada), com janela de detalhes ao clicar.
- Botões de categoria maiores, com ícone e contagem, opção "Todos" e barra fixa no topo ao rolar (no computador).

## Pendências

### Dados reais (todos em `assets/js/config.js`)
- [ ] Nome definitivo da empresa (hoje: "Fiber Arte", provisório) e sigla da marca d'água.
- [ ] Número de WhatsApp (formato `55` + DDD + número).
- [ ] E-mail de contato.
- [ ] Perfil do Instagram.
- [ ] Cidade/UF.
- [ ] Link da loja na Shopee (após criar a loja).
- [ ] Link da loja no Mercado Livre (após criar a loja).

### Conteúdo visual
- [x] Trocar as ilustrações provisórias por fotos realistas.
- [ ] Quando houver, trocar por fotos de peças gravadas na sua própria máquina.
- [ ] Logo e favicon definitivos (`assets/img/logo.svg` e `assets/img/favicon.svg`).
- [ ] Revisar categorias e produtos da galeria conforme o que for realmente oferecido.
- [ ] Confirmar os números da faixa do "Sobre nós" (precisão e quantidade por pedido).
- [ ] Opcional: ajustar o desenho da máquina no hero para ficar mais parecido com a máquina real.

### Publicação (etapa futura)
- [ ] Testar localmente e validar o visual (ver README).
- [ ] Registrar domínio próprio.
- [ ] Criar bucket S3 com hospedagem de site estático.
- [ ] Configurar CloudFront (HTTPS) e Route 53 (domínio).
- [ ] Opcional: automatizar o envio para o S3 a cada atualização da `main` (GitHub Actions).

### Ideias para depois
- [ ] Galeria de trabalhos realizados / depoimentos de clientes.
- [ ] Integração com Google Analytics ou similar para medir contatos.
- [ ] Página de perguntas frequentes (prazos, materiais, quantidade mínima).
