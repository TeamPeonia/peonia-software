# Peonia Website

Site institucional estático da Peonia, feito apenas com HTML, CSS, JavaScript puro, SVG e imagens locais.

Não há Astro, Node obrigatório, npm, framework, CDN, backend, banco de dados ou autenticação. O site pode ser aberto diretamente pelo `index.html` ou por um servidor estático simples, como Live Server.

## Tecnologias usadas

- HTML semântico para estrutura, SEO e acessibilidade.
- CSS organizado em arquivos para tokens, base, layout, componentes e páginas.
- JavaScript puro para menu mobile, renderização de dados configuráveis, animações leves com IntersectionObserver e formulário de contato.
- SVG local para marca, mockups e imagens sociais.

Vite, PostCSS ou outras ferramentas não foram adicionadas nesta etapa porque o site já fica leve, editável e publicável como arquivos estáticos sem build.

## Como abrir localmente

Opção direta:

```text
index.html
```

Opção com Live Server:

```text
abrir a pasta do projeto e iniciar o Live Server no index.html
```

Nenhum build é necessário.

## Estrutura

```text
peonia-website/
├── index.html
├── servicos.html
├── exemplos.html
├── produtos.html
├── sobre.html
├── contato.html
├── politica-de-privacidade.html
├── termos-de-uso.html
├── robots.txt
├── sitemap.xml
├── README.md
└── assets/
    ├── css/
    │   ├── tokens.css
    │   ├── base.css
    │   ├── layout.css
    │   ├── components.css
    │   └── pages.css
    ├── js/
    │   ├── config.js
    │   ├── data.js
    │   ├── main.js
    │   └── contact.js
    ├── img/
    │   ├── examples/
    │   ├── products/
    │   └── backgrounds/
    ├── fonts/
    │   └── README.md
    └── svg/
        ├── peonia-mark.svg
        ├── peonia-logo.svg
        └── icons/
```

## Tipografia

O CSS está preparado para fontes locais em `.woff2`.

Arquivos esperados futuramente:

```text
assets/fonts/peonia-display.woff2
assets/fonts/peonia-sans.woff2
```

Enquanto esses arquivos não existirem, o site usa fallbacks elegantes:

- títulos: `"Peonia Display", "Space Grotesk", "Sora", "Manrope", system-ui, sans-serif`
- textos: `"Peonia Sans", "Inter", "Manrope", system-ui, sans-serif`

As instruções completas estão em `assets/fonts/README.md`.

## Como editar textos principais

Textos globais ficam em:

```text
assets/js/config.js
```

Use esse arquivo para editar:

- nome da empresa;
- slogan;
- headline;
- descrição;
- domínio provisório;
- contatos;
- links de demonstrações;
- links de produtos;
- visibilidade de seções.

## Como editar serviços

Serviços ficam em:

```text
assets/js/data.js
```

Edite o array `services` para alterar:

- título;
- descrição;
- o que é;
- para que serve;
- como ajuda;
- exemplos;
- recursos possíveis.

Os quatro blocos da home ficam em `servicePillars`.

## Como editar exemplos

Exemplos e templates ficam em:

```text
assets/js/data.js
```

Edite o array `examples`. Cada exemplo deve continuar marcado como `Template demonstrativo` ou `Demonstração conceitual` quando não representar cliente real.

Os links de demonstração ficam em:

```text
assets/js/config.js
```

Campos usados hoje:

- `links.dentalDemo`
- `links.psychiatryDemo`

Se o link estiver vazio, o botão aparece como indisponível.

## Como editar produtos

Produtos ficam em:

```text
assets/js/data.js
```

Edite o array `products`. Use status honestos, como:

- `Em desenvolvimento`
- `Conceito`
- `Publicado`

Os links de produto ficam em `assets/js/config.js`:

- `links.transcreveAi`
- `links.dizAi`
- `links.crm`

## Como configurar contato

Edite:

```text
assets/js/config.js
```

Campos:

```js
contact: {
  whatsapp: "",
  email: "",
  instagram: "",
  linkedin: ""
}
```

Para WhatsApp, use número com DDI e DDD. Exemplo:

```js
whatsapp: "5511999999999"
```

Sem WhatsApp ou e-mail configurado, o formulário valida os campos, mas não finge envio. Ele mostra uma mensagem avisando que o contato direto ainda precisa ser configurado.

## Publicação

### Vercel

1. Crie um projeto novo.
2. Selecione o repositório.
3. Deixe o comando de build vazio.
4. Use a raiz do projeto como diretório de saída.
5. Publique como site estático.

### Netlify

1. Crie um site novo.
2. Conecte o repositório.
3. Deixe o comando de build vazio.
4. Use a raiz do projeto como publish directory.

### GitHub Pages

1. Faça push do repositório.
2. Em Settings > Pages, selecione a branch e a pasta raiz.
3. Publique sem build.

## Checklist antes da publicação

- Revisar domínio em `assets/js/config.js`.
- Revisar canonical e Open Graph nos arquivos HTML.
- Atualizar `sitemap.xml` se o domínio mudar.
- Atualizar `robots.txt` se o domínio mudar.
- Configurar WhatsApp ou e-mail oficial.
- Configurar links reais de demonstração, se existirem.
- Confirmar que exemplos continuam descritos como demonstrativos.
- Confirmar que produtos em desenvolvimento não parecem publicados.
- Revisar política de privacidade e termos de uso com orientação jurídica.
- Testar `index.html`.
- Testar menu mobile e fechamento com Escape.
- Testar formulário de contato.
- Testar responsividade em 320 px, 390 px, 768 px, 1024 px, 1280 px e 1440 px.
- Conferir console sem erros.
- Conferir ausência de overflow horizontal.
- Rodar `git diff --check`.
