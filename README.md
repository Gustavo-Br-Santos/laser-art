# Site Fiber Arte | Gravação a laser

Site estático de apresentação da empresa e divulgação dos serviços de gravação a laser fiber (30W).
Feito só com **HTML, CSS e JavaScript puros**: não precisa instalar nada nem rodar build.

## O que tem no site

- **Hero animado**: máquina de laser fiber com o feixe gravando o nome da marca, com marca d'água ao fundo.
- **Sobre**: números de destaque, diferenciais da gravação a laser e materiais que podem ser gravados.
- **Produtos por categoria**: botões de filtro em destaque (Todos, Peças personalizadas, Lembranças e presentes, Brindes para eventos, Corporativo, Pets, Ferramentas e equipamentos) e galeria em mosaico. Ao tocar numa foto, abre uma janela com detalhes e botão de orçamento.
- **Itens de luxo**: seção exclusiva (canetas finas, garrafas tipo Stanley, isqueiros, relógios, facas, cantis, canivetes) com o aviso de que o serviço é **somente sob consulta, conforme prazos**.
- **Como funciona**: três passos do pedido à entrega.
- **Contato**: WhatsApp, e-mail, Instagram e botões para as lojas na **Shopee** e no **Mercado Livre**.
- Botão flutuante de WhatsApp em todas as telas. Todo botão de orçamento abre o WhatsApp com uma mensagem pronta.

## Como testar no seu computador

Os arquivos funcionam com um servidor local simples. Escolha **uma** das opções:

**Opção 1: Python** (já vem no macOS e na maioria das distribuições Linux; no Windows, instale pelo python.org)

```bash
cd gravacao-laser-site
python3 -m http.server 8000
```

Abra **http://localhost:8000** no navegador. Para parar, pressione `Ctrl + C` no terminal.
No Windows, se `python3` não funcionar, use `python -m http.server 8000` ou `py -m http.server 8000`.

**Opção 2: Node.js**

```bash
cd gravacao-laser-site
npx serve .
```

**Opção 3: VS Code**: instale a extensão *Live Server*, abra a pasta e clique em **Go Live**.

> Também dá para abrir o `index.html` com dois cliques, mas o servidor local é mais fiel ao que acontecerá depois no S3.

**Para testar no celular** (na mesma rede Wi-Fi): rode a Opção 1, descubra o IP do computador (ex.: `192.168.0.10`) e abra `http://192.168.0.10:8000` no celular.

## Como personalizar

Quase tudo fica em **um único arquivo**: [`assets/js/config.js`](assets/js/config.js).

| O que trocar | Onde |
|---|---|
| Nome da empresa, sigla da marca d'água, slogan | `marca` |
| WhatsApp (só números, com 55 + DDD), e-mail, Instagram, cidade | `contato` |
| Mensagem que já vem escrita no WhatsApp | `contato.whatsappTexto` |
| Links da Shopee e do Mercado Livre | `lojas` |
| Categorias, títulos, textos e imagens da galeria | `nichos` |
| Itens de luxo e o texto do aviso "sob consulta" | `luxo` |

Os textos do HTML (`index.html`) servem como reserva caso o JavaScript não carregue; os valores do `config.js` têm prioridade.

### Trocando as imagens pelas suas fotos

As fotos dos produtos ficam em `assets/img/produtos/` (formato `.webp`, 800 x 800 px).

1. Fotografe a peça em fundo limpo, em formato **quadrado** (1:1, ex.: 1200 x 1200 px).
2. Salve em `assets/img/produtos/` (`.jpg` ou `.webp` deixam o site mais leve).
3. No `config.js`, altere o campo `imagem` do item. Ex.: `imagem: "assets/img/produtos/chaveiro-ana.jpg"`.

Para adicionar um produto, copie uma linha `{ titulo: ..., texto: ..., imagem: ... }` dentro do nicho desejado. Para um novo nicho, copie um bloco inteiro `{ id, nome, descricao, itens }`.

Logo e ícone da aba do navegador: `assets/img/logo.svg` e `assets/img/favicon.svg`.
Cores: variáveis no topo de `assets/css/style.css` (`--laser`, `--gold` etc.).

## Estrutura

```
gravacao-laser-site/
├── index.html              # página única com todas as seções
├── assets/
│   ├── css/style.css       # visual e responsividade
│   ├── js/config.js        # SEUS DADOS: contatos, lojas, nichos, produtos
│   ├── js/main.js          # galeria, filtros, animação do laser, links
│   └── img/                # logo, favicon e imagens dos produtos
└── README.md
```

## Publicação futura na AWS S3 (ainda não configurado)

O site é 100% estático, então pode ser enviado como está para um bucket S3:

1. Criar um bucket e ativar **Static website hosting** com `index.html` como documento de índice.
2. Enviar todo o conteúdo da pasta (sem a pasta `.git`), por exemplo:
   `aws s3 sync . s3://NOME-DO-BUCKET --exclude ".git/*" --exclude "README.md"`
3. Recomendado: colocar o **CloudFront** na frente para HTTPS e domínio próprio (ex.: via Route 53).

Todos os caminhos do site são relativos, então ele funciona tanto na raiz do domínio quanto em uma subpasta.
