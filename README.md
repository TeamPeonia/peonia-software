# Peônia — Arquivo digital e distribuição do DizAI

Site estático (HTML5 + CSS3 puro, sem frameworks, sem backend e sem rastreadores) mantido no domínio da antiga Peônia após o encerramento das atividades empresariais.

## Estrutura

- `index.html` — Página inicial com identificação do arquivo digital, destaque do DizAI e acesso às demonstrações selecionadas.
- `dizai/index.html` — Página dedicada à distribuição do DizAI, preparada para receber links diretos de PC, lojas externas, versões e capturas reais.
- `dizai/privacidade.html` — Política de privacidade do aplicativo DizAI (**texto sincronizado com o app; preservar URL e conteúdo**).
- `projetos.html` — Catálogo editorial de demonstrações interativas preservadas.
- `projetos/clinica-medica/`, `projetos/psiquiatria/`, `projetos/odontologia/` — Demonstrações interativas estáticas (identidades e dados fictícios).
- `privacidade.html` e `termos.html` — Documentos informativos do site estático.
- `404.html` — Página de rota não encontrada.
- `vercel.json` — Redirecionamentos permanentes (`301`) das rotas comerciais descontinuadas (`/servicos.html`, `/contato.html`, `/produto.html`).

## Como executar localmente

```bash
python -m http.server 8000
```

Abra `http://localhost:8000/` no navegador.

## Como adicionar downloads ou capturas do DizAI

1. Em `dizai/index.html`, localize a seção `#distribuicao` e substitua o marcador `<span class="status-tag">Link pendente</span>` pelo link confirmado (`<a class="btn btn--primary" href="URL">...</a>`) e pela versão/requisitos reais.
2. Em `index.html`, atualize as linhas correspondentes em `.dizai-plate__dist` com os mesmos links confirmados.
3. Para incluir capturas reais do DizAI, adicione imagens otimizadas em `assets/dizai/` e descomente o bloco `.dizai-gallery` em `dizai/index.html`.
4. Novos produtos futuros só devem ser adicionados quando concluídos e acompanhados de distribuição verificável.

## Tipografia e licenças

O site principal utiliza exclusivamente fontes auto-hospedadas sob licença SIL Open Font License (OFL), presentes em `assets/fonts/`:
- `Newsreader` (títulos editoriais)
- `Manrope` (corpo e interface)
- `ui-monospace` do sistema (metadados e numeração de seções)
