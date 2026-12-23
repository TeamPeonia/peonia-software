# Peônia — Arquivo digital e distribuição do DizAI

Site estático (HTML5 + CSS3 puro + `theme.js` mínimo para alternância de modo claro/escuro), sem frameworks, sem backend e sem rastreadores, mantido no domínio da antiga Peônia após o encerramento das atividades empresariais.

## Estrutura pública

- `index.html` — Página inicial com identificação do arquivo digital, destaque do DizAI e nota de preservação.
- `dizai/index.html` — Página dedicada à distribuição do DizAI, preparada para receber links diretos de PC, lojas externas, versões e capturas reais.
- `dizai/privacidade.html` — Política de privacidade do aplicativo DizAI (**texto sincronizado com o app; preservar URL e conteúdo**).
- `privacidade.html` e `termos.html` — Documentos informativos do site estático.
- `404.html` — Página de rota não encontrada.
- `theme.js` — Script leve (~1 KB) para alternância claro/escuro com persistência em `localStorage('peonia-theme')`.
- `vercel.json` — Redirecionamentos permanentes (`301`) das rotas descontinuadas (`/servicos.html`, `/contato.html`, `/projetos.html`, `/produto.html`).

*(Nota: as pastas legadas das demonstrações de saúde em `projetos/` foram retiradas das páginas públicas e da navegação; podem ser removidas definitivamente do repositório mediante confirmação.)*

## Como visualizar em preview na Vercel

Ao enviar a branch `reformulacao-editorial-b` com `git push origin reformulacao-editorial-b` (mediante autorização), a Vercel gera automaticamente uma **Preview URL isolada** sem alterar a produção (`main`).

## Como adicionar downloads ou capturas do DizAI

1. Em `dizai/index.html`, localize a seção `#distribuicao` e substitua o marcador `<span class="status-tag">Link pendente</span>` pelo link confirmado (`<a class="btn btn--primary" href="URL">...</a>`) e pela versão/requisitos reais.
2. Em `index.html`, atualize as linhas correspondentes em `.dizai-plate__dist` com os mesmos links confirmados.
3. Para incluir capturas reais do DizAI, adicione imagens otimizadas em `assets/dizai/` e descomente o bloco `.dizai-gallery` em `dizai/index.html`.
4. Novos aplicativos ou ferramentas só devem ser adicionados quando concluídos e acompanhados de distribuição verificável.

## Tipografia e licenças

- `Arista Pro` (Regular 400 e Bold 700, com `Peonia Numerals` para algarismos) nos títulos e destaques de marca — **atenção:** os arquivos presentes em `assets/` são `-trial.ttf` preservados da versão original e devem ser substituídos pelos arquivos licenciados definitivos quando disponíveis.
- `Manrope` (SIL OFL, `assets/fonts/manrope-latin.woff2`) no corpo de texto e interface.
- `ui-monospace` do sistema para metadados e numeração de seções.
