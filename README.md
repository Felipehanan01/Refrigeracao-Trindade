# RT Refrigeração Trindade — Landing Page

Site institucional orientado à conversão pelo WhatsApp para **RT Refrigeração Trindade** (construção, venda e manutenção de câmaras frigoríficas com atendimento em todo o Brasil).

## Estrutura do projeto

```text
rt-refrigeracao/
├── index.html                  # Página principal (HTML5 semântico + SEO + Open Graph)
├── css/
│   └── styles.css              # Design system em CSS puro (mobile-first, responsivo)
├── js/
│   ├── config.js               # Configuração centralizada do WhatsApp e mensagens
│   └── main.js                 # Carrosséis, scroll reveal, lightbox, FAQ e formulário
├── assets/
│   ├── logo-rt.svg             # Logotipo vetorial RT Refrigeração Trindade
│   ├── hero-camara-industrial.webp
│   ├── venda-camara-fria.webp
│   └── portfolio/              # Fotos reais fornecidas pelo cliente (recortadas e em WebP)
│       ├── camara-fria-projeto.webp
│       ├── camara-fria-instalacao.webp
│       ├── evaporador-manutencao.webp
│       ├── ambiente-processamento.webp
│       └── operacao-industrial.webp
└── README.md
```

## Como configurar o WhatsApp oficial (obrigatório antes de publicar)

Abra o arquivo `js/config.js` e preencha a constante `RT_WHATSAPP` com o número oficial da empresa contendo apenas dígitos (`DDI + DDD + NÚMERO`):

```js
const RT_WHATSAPP = "5562999999999";
```

- Todos os botões de CTA da página (cabeçalho, hero, soluções, construção, venda, manutenção, atendimento nacional, formulário, rodapé e botão flutuante) usam essa mesma configuração centralizada.
- Enquanto `RT_WHATSAPP` estiver vazio, nenhum número fictício é aberto; o site exibe um modal de pré-publicação mostrando a mensagem pronta que seria enviada.

## Como executar localmente

Você pode abrir `index.html` diretamente no navegador ou servir localmente com Python ou Node:

```bash
# Usando Python 3
python3 -m http.server 8080

# Ou usando Node (npx)
npx serve .
```

Em seguida, acesse `http://localhost:8080`.
