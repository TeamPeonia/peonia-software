# Fontes locais

Coloque aqui os arquivos `.woff2` usados pela identidade tipográfica da Peonia.

Nomes esperados pelo CSS:

```text
assets/fonts/peonia-display.woff2
assets/fonts/peonia-sans.woff2
```

Sugestões para escolher as famílias:

- Display: Space Grotesk, Sora, General Sans, Clash Display ou Plus Jakarta Sans.
- Texto: Inter, Manrope, Satoshi, IBM Plex Sans ou Plus Jakarta Sans.

Depois de adicionar arquivos reais, abra `assets/css/tokens.css` e descomente os blocos `@font-face`.

Não adicione fontes falsas ou arquivos vazios. Enquanto as fontes locais não existirem, o site usa fallbacks seguros definidos em `--font-display` e `--font-body`.
