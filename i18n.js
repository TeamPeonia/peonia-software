/* Idioma automático PT-BR / EN conforme preferência do navegador, com alternador manual opcional.
   Não altera o conteúdo jurídico sincronizado de /dizai/privacidade.html (<article>). */
(function () {
  var storageKey = "peonia-lang";
  var root = document.documentElement;

  var DICT = {
    pt: {
      // Globais (Header / Footer / Navegação)
      "skip": "Pular para o conteúdo",
      "brand.aria": "Peônia — início",
      "brand.tag": "Arquivo digital",
      "nav.aria": "Navegação principal",
      "nav.home": "Início",
      "nav.dizai": "DizAI",
      "theme.label": "Tema",
      "theme.toDark": "Ativar modo escuro",
      "theme.toLight": "Ativar modo claro",
      "lang.button": "EN",
      "lang.aria": "Mudar idioma para inglês",
      "footer.desc": "Arquivo digital de aplicativos desenvolvidos sob o nome Peônia.",
      "footer.nav": "Navegação",
      "footer.docs": "Documentos",
      "footer.dizaiPrivacy": "Privacidade do DizAI",
      "footer.sitePrivacy": "Privacidade do site",
      "footer.terms": "Termos de uso",
      "footer.left": "Peônia — Domínio mantido como arquivo digital.",
      "footer.right": "Site estático · Sem formulários ou rastreamento.",

      // Home (/)
      "home.title": "Peônia — Arquivo digital e DizAI",
      "home.metaDesc": "Arquivo digital da Peônia: distribuição oficial do aplicativo DizAI e preservação de softwares desenvolvidos sob o nome Peônia.",
      "home.idx00": "00 / Peônia",
      "home.idx00Note": "Domínio preservado para distribuição de aplicativos e registro de software.",
      "home.h1": '<span class="accent">DizAI</span> e softwares desenvolvidos sob o nome Peônia.',
      "home.lead": "A Peônia encerrou suas atividades como empresa. Este endereço permanece ativo como arquivo digital dedicado a disponibilizar o aplicativo DizAI e preservar ferramentas desenvolvidas nesse período.",
      "home.ctaDizai": 'Acessar página do DizAI <span aria-hidden="true">→</span>',
      "home.ctaPrivacy": 'Política de privacidade do DizAI <span aria-hidden="true">↗</span>',
      "home.metaAria": "Resumo do endereço",
      "home.meta1": "Aplicativo em destaque: DizAI",
      "home.meta2": "Domínio mantido como arquivo",
      "home.meta3": "Sem operação comercial ativa",
      "home.idx01": "01 / Aplicativo",
      "home.idx01Note": "Prioridade funcional deste endereço.",
      "home.dizaiTag": "Transcrição local · Sem cadastro",
      "home.dizaiDesc": "Aplicativo desenvolvido para transcrever áudio em texto diretamente no dispositivo, sem enviar gravações para servidores externos e sem coletar estatísticas de uso.",
      "home.fact1Dt": "Processamento",
      "home.fact1Dd": "No próprio dispositivo",
      "home.fact2Dt": "Conta e login",
      "home.fact2Dd": "Não exigidos",
      "home.fact3Dt": "Privacidade",
      "home.fact3Dd": "Política publicada (07/12/2026)",
      "home.fact4Dt": "Distribuição",
      "home.fact4Dd": "Página dedicada em preparação de links",
      "home.distTitle": "Distribuição e acesso",
      "home.distPcTitle": "Download para computador (PC)",
      "home.distPcDesc": "Instalador oficial será publicado aqui assim que o link for confirmado.",
      "home.distStoreTitle": "Lojas e plataformas externas",
      "home.distStoreDesc": "Links de lojas serão exibidos assim que confirmados.",
      "home.distPrivacyLink": "Política de privacidade do DizAI",
      "home.distCta": 'Abrir página do DizAI <span aria-hidden="true">→</span>',
      "home.idx02": "02 / Arquivo",
      "home.idx02Note": "Propósito atual do domínio.",
      "home.archiveSr": "Sobre este arquivo",
      "home.archive1Title": "Encerramento da operação comercial",
      "home.archive1Text": "A Peônia não atua mais como software house, agência ou prestadora de serviços. Formulários comerciais, páginas de orçamento e canais corporativos antigos foram retirados para refletir esse encerramento com clareza.",
      "home.archive2Title": "Preservação e futuras publicações",
      "home.archive2Text": "Este endereço permanece mantido para hospedar o DizAI e sua documentação de privacidade. Outros aplicativos ou ferramentas só passam a constar aqui quando houver versão utilizável e links verificáveis.",

      // Página DizAI (/dizai/)
      "dizai.title": "DizAI — Distribuição e informações | Peônia",
      "dizai.metaDesc": "DizAI — página de distribuição, informações de funcionamento local e política de privacidade do aplicativo.",
      "dizai.idx01": "01 / DizAI",
      "dizai.idx01Note": "Página oficial de distribuição e documentação no domínio Peônia.",
      "dizai.heroTag": "Aplicativo · Transcrição de áudio em texto",
      "dizai.heroLead": "Transcrição de áudio em texto realizada diretamente no dispositivo, sem envio de gravações para servidores externos, sem cadastro e sem coleta de estatísticas.",
      "dizai.ctaChannels": 'Canais de distribuição <span aria-hidden="true">↓</span>',
      "dizai.ctaPrivacy": 'Política de privacidade <span aria-hidden="true">↗</span>',
      "dizai.statusAria": "Disponibilidade dos links",
      "dizai.statusTag": "Disponibilidade",
      "dizai.statusTitle": "Links oficiais em atualização",
      "dizai.statusText": "Os links diretos de download para computador e das lojas externas serão publicados nesta página assim que os pacotes oficiais forem disponibilizados.",
      "dizai.idx02": "02 / Distribuição",
      "dizai.idx02Note": "Canais oficiais de download e documentação do aplicativo.",
      "dizai.distH2": "Downloads e plataformas",
      "dizai.distLead": "Somente links oficiais e verificados são publicados abaixo, junto com a versão e os requisitos correspondentes.",
      "dizai.listAria": "Canais de distribuição do DizAI",
      "dizai.rowPcName": "Computador (PC)",
      "dizai.rowPcSub": "Download direto",
      "dizai.rowPcDetail": "Pacote de instalação para desktop. Versão, arquitetura e requisitos de sistema serão publicados junto com o link oficial.",
      "dizai.rowStoreName": "Lojas e plataformas externas",
      "dizai.rowStoreSub": "Android / outras lojas",
      "dizai.rowStoreDetail": "Páginas externas em lojas de aplicativos ou repositórios oficiais onde o DizAI estiver publicado.",
      "dizai.pending": "Link pendente",
      "dizai.rowPrivName": "Política de privacidade",
      "dizai.rowPrivSub": "Documento público · 07/12/2026",
      "dizai.rowPrivDetail": "Mesmo texto exibido dentro do aplicativo DizAI sobre tratamento local de áudios, permissões e conexões opcionais.",
      "dizai.rowPrivBtn": 'Ler política <span aria-hidden="true">↗</span>',
      "dizai.idx03": "03 / Funcionamento",
      "dizai.idx03Note": "Resumo alinhado à política pública do aplicativo.",
      "dizai.howH2": "O que o DizAI faz",
      "dizai.howLead": "Informações baseadas na documentação pública atual do aplicativo, sem recursos não confirmados.",
      "dizai.f1Tag": "01 · Processamento local",
      "dizai.f1H3": "Áudio transcrito no próprio aparelho",
      "dizai.f1P": "Os áudios gravados, escolhidos ou compartilhados com o aplicativo são transcritos localmente e não são enviados para servidores externos.",
      "dizai.f2Tag": "02 · Retenção mínima",
      "dizai.f2H3": "Limpeza automática de gravações temporárias",
      "dizai.f2P": "As gravações e cópias de trabalho são apagadas ao término da transcrição; áudios não transcritos são removidos após 3 dias ao reabrir o app. O histórico permanece apenas no dispositivo.",
      "dizai.f3Tag": "03 · Conexões sob demanda",
      "dizai.f3H3": "Tradução, YouTube e modelo Preciso",
      "dizai.f3P": "O app acessa a internet apenas quando solicitado: tradução do texto via Google Tradutor (com aviso prévio), leitura de título e legendas de vídeos do YouTube e download único do modelo Preciso no Hugging Face.",
      "dizai.f4Tag": "04 · Privacidade por padrão",
      "dizai.f4H3": "Sem cadastro e sem telemetria",
      "dizai.f4P": "O DizAI não solicita criação de conta ou login, não coleta estatísticas de uso nem relatórios de erro e não vende dados dos usuários.",
      "dizai.factualNote": 'Nota: os comportamentos acima correspondem ao documento público da versão Android (<a href="privacidade.html">Política de privacidade do DizAI</a>, atualizada em 7 de dezembro de 2026). Detalhes específicos da versão para computador serão confirmados junto com a publicação do instalador.',
      "dizai.idx04": "04 / Ficha",
      "dizai.idx04Note": "Metadados verificáveis.",
      "dizai.specH2": "Informações gerais",
      "dizai.spec1Dt": "Aplicativo",
      "dizai.spec1Dd": "DizAI",
      "dizai.spec2Dt": "Origem",
      "dizai.spec2Dd": "Desenvolvido sob o nome Peônia",
      "dizai.spec3Dt": "Versões e requisitos",
      "dizai.spec3Dd": "Serão informados somente após confirmação dos pacotes publicados.",
      "dizai.spec4Dt": "Privacidade do aplicativo",
      "dizai.spec4Dd": '<a href="privacidade.html">Política de privacidade do DizAI (atualizada em 7 de dezembro de 2026)</a>',

      // Política do DizAI (apenas chrome externo ao <article>)
      "dizaiPriv.back": "← Voltar para a página do DizAI",

      // Política de privacidade do site (/privacidade.html)
      "priv.title": "Política de privacidade — Peônia",
      "priv.metaDesc": "Política de privacidade do site estático mantido no domínio da Peônia.",
      "priv.kicker": "Privacidade do site",
      "priv.h1": "Política de privacidade",
      "priv.intro": "Texto informativo atualizado para refletir o funcionamento técnico deste site estático. Deve ser revisado pelo responsável antes de publicação definitiva.",
      "priv.s1H2": "1. Natureza do site e ausência de coleta ativa",
      "priv.s1P": "Este site é composto exclusivamente por páginas estáticas mantidas como arquivo digital e ponto de acesso ao aplicativo DizAI. Não possui backend próprio, formulários de envio, cadastro, autenticação, banco de dados ou área restrita.",
      "priv.s2H2": "2. Cookies, preferências locais e rastreamento",
      "priv.s2P": "Este site não define cookies e não carrega scripts de analytics, pixels de publicidade ou rastreadores de terceiros. Todas as fontes e imagens são servidas a partir do próprio domínio. Ao alternar manualmente o tema (claro/escuro) ou o idioma (português/inglês), apenas essas preferências são salvas localmente no seu navegador (<code>localStorage</code>), sem envio a nenhum servidor.",
      "priv.s3H2": "3. Hospedagem e registros técnicos de acesso",
      "priv.s3P": "Como ocorre na entrega padrão de páginas na web, o provedor de hospedagem estática processa dados técnicos necessários à entrega das requisições HTTP (como endereço IP, data/hora e recurso acessado), conforme suas próprias políticas de infraestrutura.",
      "priv.s4H2": "4. Aplicativo DizAI e links externos",
      "priv.s4P": 'O aplicativo DizAI possui documentação específica e independente em <a href="/dizai/privacidade.html">Política de privacidade do DizAI</a>. Quando links para lojas externas, repositórios ou serviços de terceiros forem publicados neste site, o acesso a esses destinos passará a ser regido pelas políticas de cada plataforma externa.',
      "priv.s5H2": "5. Atualizações",
      "priv.s5P": "Este documento deverá ser revisado caso o site passe a oferecer formulários, downloads hospedados com métricas, ferramentas de análise ou novas integrações.",

      // Termos de uso (/termos.html)
      "terms.title": "Termos de uso — Peônia",
      "terms.metaDesc": "Termos de uso do arquivo digital mantido no domínio da Peônia.",
      "terms.kicker": "Termos do site",
      "terms.h1": "Termos de uso",
      "terms.intro": "Texto informativo atualizado para refletir o propósito de arquivo digital e distribuição de aplicativos deste domínio. Deve ser revisado pelo responsável antes de publicação definitiva.",
      "terms.s1H2": "1. Finalidade do site",
      "terms.s1P": "Este endereço funciona como arquivo digital de aplicativos desenvolvidos sob o nome Peônia, após o encerramento das atividades empresariais. O site não constitui oferta de prestação de serviços, consultoria, orçamento ou contratação comercial em nome da antiga empresa.",
      "terms.s2H2": "2. Distribuição de software",
      "terms.s2P": "Informações sobre aplicativos disponibilizados neste endereço, como o DizAI, refletem apenas o estado confirmado no momento da publicação. Links de download, lojas externas e compatibilidade são apresentados somente quando verificados, sem garantia implícita de suporte institucional contínuo ou atualizações periódicas.",
      "terms.s3H2": "3. Destinos externos",
      "terms.s3P": "Quando o site apontar para plataformas externas de distribuição ou documentação de terceiros, a disponibilidade, segurança e condições de uso desses serviços são de responsabilidade dos respectivos provedores.",
      "terms.s4H2": "4. Alterações",
      "terms.s4P": "Páginas, links de distribuição e conteúdos preservados neste arquivo podem ser atualizados ou retirados a qualquer momento conforme a manutenção do domínio.",

      // 404 (/404.html)
      "nf.title": "Página não encontrada — Peônia",
      "nf.metaDesc": "Página não encontrada no arquivo digital Peônia.",
      "nf.idx": "404 / Rota",
      "nf.idxNote": "Endereço indisponível ou descontinuado.",
      "nf.h1": "Página não encontrada.",
      "nf.lead": "Este endereço pode ter sido removido após a simplificação do domínio para arquivo digital. Utilize um dos caminhos principais abaixo.",
      "nf.ctaDizai": 'Ir para o DizAI <span aria-hidden="true">→</span>',
      "nf.ctaHome": "Voltar ao início"
    },

    en: {
      // Globals
      "skip": "Skip to content",
      "brand.aria": "Peônia — home",
      "brand.tag": "Digital archive",
      "nav.aria": "Main navigation",
      "nav.home": "Home",
      "nav.dizai": "DizAI",
      "theme.label": "Theme",
      "theme.toDark": "Enable dark mode",
      "theme.toLight": "Enable light mode",
      "lang.button": "PT",
      "lang.aria": "Switch language to Portuguese",
      "footer.desc": "Digital archive of applications developed under the Peônia name.",
      "footer.nav": "Navigation",
      "footer.docs": "Documents",
      "footer.dizaiPrivacy": "DizAI Privacy",
      "footer.sitePrivacy": "Site Privacy",
      "footer.terms": "Terms of Use",
      "footer.left": "Peônia — Domain maintained as a digital archive.",
      "footer.right": "Static site · No forms or tracking.",

      // Home (/)
      "home.title": "Peônia — Digital Archive & DizAI",
      "home.metaDesc": "Peônia digital archive: official distribution hub for the DizAI app and preservation of software built under the Peônia name.",
      "home.idx00": "00 / Peônia",
      "home.idx00Note": "Domain preserved for app distribution and software records.",
      "home.h1": '<span class="accent">DizAI</span> and software built under the Peônia name.',
      "home.lead": "Peônia has ceased operating as a company. This domain remains active as a digital archive dedicated to distributing the DizAI application and preserving tools developed during that period.",
      "home.ctaDizai": 'Open DizAI page <span aria-hidden="true">→</span>',
      "home.ctaPrivacy": 'DizAI Privacy Policy <span aria-hidden="true">↗</span>',
      "home.metaAria": "Site summary",
      "home.meta1": "Featured app: DizAI",
      "home.meta2": "Domain maintained as an archive",
      "home.meta3": "No active commercial operation",
      "home.idx01": "01 / Application",
      "home.idx01Note": "Primary purpose of this domain.",
      "home.dizaiTag": "On-device transcription · No account",
      "home.dizaiDesc": "Application designed to transcribe audio into text directly on your device, without uploading recordings to external servers and without collecting usage analytics.",
      "home.fact1Dt": "Processing",
      "home.fact1Dd": "On your device",
      "home.fact2Dt": "Account & login",
      "home.fact2Dd": "Not required",
      "home.fact3Dt": "Privacy",
      "home.fact3Dd": "Policy published (Dec 7, 2026)",
      "home.fact4Dt": "Distribution",
      "home.fact4Dd": "Dedicated page awaiting official links",
      "home.distTitle": "Distribution & access",
      "home.distPcTitle": "Desktop download (PC)",
      "home.distPcDesc": "Official installer will be published here once the link is confirmed.",
      "home.distStoreTitle": "External stores & platforms",
      "home.distStoreDesc": "Store links will appear here once confirmed.",
      "home.distPrivacyLink": "DizAI Privacy Policy",
      "home.distCta": 'Open DizAI page <span aria-hidden="true">→</span>',
      "home.idx02": "02 / Archive",
      "home.idx02Note": "Current purpose of this domain.",
      "home.archiveSr": "About this archive",
      "home.archive1Title": "End of commercial operations",
      "home.archive1Text": "Peônia no longer operates as a software house, agency, or service provider. Commercial forms, quote pages, and former corporate channels have been removed to reflect this closure clearly.",
      "home.archive2Title": "Preservation & future releases",
      "home.archive2Text": "This address remains online to host DizAI and its privacy documentation. Additional apps or tools will only be listed here when a usable release and verifiable links exist.",

      // DizAI page (/dizai/)
      "dizai.title": "DizAI — Distribution & Information | Peônia",
      "dizai.metaDesc": "DizAI — official distribution page, on-device processing overview, and application privacy policy.",
      "dizai.idx01": "01 / DizAI",
      "dizai.idx01Note": "Official distribution and documentation page on the Peônia domain.",
      "dizai.heroTag": "Application · Audio-to-text transcription",
      "dizai.heroLead": "Audio-to-text transcription performed directly on your device, without sending recordings to external servers, without registration, and without usage analytics.",
      "dizai.ctaChannels": 'Distribution channels <span aria-hidden="true">↓</span>',
      "dizai.ctaPrivacy": 'Privacy Policy <span aria-hidden="true">↗</span>',
      "dizai.statusAria": "Link availability",
      "dizai.statusTag": "Availability",
      "dizai.statusTitle": "Official links being updated",
      "dizai.statusText": "Direct desktop download links and external store pages will be published here as soon as the official packages are made available.",
      "dizai.idx02": "02 / Distribution",
      "dizai.idx02Note": "Official download channels and documentation.",
      "dizai.distH2": "Downloads & platforms",
      "dizai.distLead": "Only official, verified links are listed below, alongside their corresponding version and requirements.",
      "dizai.listAria": "DizAI distribution channels",
      "dizai.rowPcName": "Desktop (PC)",
      "dizai.rowPcSub": "Direct download",
      "dizai.rowPcDetail": "Desktop installation package. Version, architecture, and system requirements will be listed alongside the official link.",
      "dizai.rowStoreName": "External stores & platforms",
      "dizai.rowStoreSub": "Android / other stores",
      "dizai.rowStoreDetail": "External pages on app stores or official repositories where DizAI is published.",
      "dizai.pending": "Link pending",
      "dizai.rowPrivName": "Privacy Policy",
      "dizai.rowPrivSub": "Public document · Dec 7, 2026",
      "dizai.rowPrivDetail": "The exact same policy shown inside the DizAI app regarding local audio handling, permissions, and optional network requests.",
      "dizai.rowPrivBtn": 'Read policy <span aria-hidden="true">↗</span>',
      "dizai.idx03": "03 / How it works",
      "dizai.idx03Note": "Overview aligned with the app's public policy.",
      "dizai.howH2": "What DizAI does",
      "dizai.howLead": "Details grounded in the application's current public documentation, with no unconfirmed claims.",
      "dizai.f1Tag": "01 · Local processing",
      "dizai.f1H3": "Audio transcribed on your device",
      "dizai.f1P": "Recordings you capture, pick, or share with the app are transcribed locally on the device and are never uploaded to external servers.",
      "dizai.f2Tag": "02 · Minimal retention",
      "dizai.f2H3": "Automatic cleanup of temporary recordings",
      "dizai.f2P": "Recordings and working copies are deleted as soon as transcription finishes; untranscribed audio is cleared after 3 days when reopening the app. History stays on your device.",
      "dizai.f3Tag": "03 · On-demand connections",
      "dizai.f3H3": "Translation, YouTube & Accurate model",
      "dizai.f3P": "The app connects to the internet only when requested: text translation via Google Translate (with prior notice), fetching YouTube video titles/captions, and a one-time download of the Accurate model from Hugging Face.",
      "dizai.f4Tag": "04 · Privacy by default",
      "dizai.f4H3": "No account and no telemetry",
      "dizai.f4P": "DizAI requires no sign-up or login, collects no usage statistics or crash reports, and never sells user data.",
      "dizai.factualNote": 'Note: the details above reflect the public Android documentation (<a href="privacidade.html">DizAI Privacy Policy</a>, updated December 7, 2026). Desktop-specific details will be confirmed alongside the PC installer release.',
      "dizai.idx04": "04 / Details",
      "dizai.idx04Note": "Verifiable metadata.",
      "dizai.specH2": "General information",
      "dizai.spec1Dt": "Application",
      "dizai.spec1Dd": "DizAI",
      "dizai.spec2Dt": "Origin",
      "dizai.spec2Dd": "Developed under the Peônia name",
      "dizai.spec3Dt": "Versions & requirements",
      "dizai.spec3Dd": "Published only once official packages are confirmed.",
      "dizai.spec4Dt": "App Privacy",
      "dizai.spec4Dd": '<a href="privacidade.html">DizAI Privacy Policy (updated December 7, 2026)</a>',

      // DizAI Privacy page (only chrome outside <article>)
      "dizaiPriv.back": "← Back to DizAI page",

      // Site Privacy (/privacidade.html)
      "priv.title": "Privacy Policy — Peônia",
      "priv.metaDesc": "Privacy policy for the static website maintained on the Peônia domain.",
      "priv.kicker": "Site privacy",
      "priv.h1": "Privacy Policy",
      "priv.intro": "Informational text updated to reflect the technical behavior of this static website. Subject to review by the site maintainer before final publication.",
      "priv.s1H2": "1. Nature of the site and absence of active data collection",
      "priv.s1P": "This website consists exclusively of static pages maintained as a digital archive and access point for the DizAI application. It has no backend, contact forms, registration, authentication, database, or restricted area.",
      "priv.s2H2": "2. Cookies, local preferences, and tracking",
      "priv.s2P": "This site sets no cookies and loads no analytics scripts, advertising pixels, or third-party trackers. All fonts and images are served directly from this domain. When you manually switch the theme (light/dark) or language (Portuguese/English), only those preferences are stored locally in your browser (<code>localStorage</code>) and are never sent to any server.",
      "priv.s3H2": "3. Hosting and standard access logs",
      "priv.s3P": "As with standard web delivery, the static hosting provider processes technical request data necessary to serve HTTP responses (such as IP address, timestamp, and requested resource), under its own infrastructure policies.",
      "priv.s4H2": "4. DizAI app and external links",
      "priv.s4P": 'The DizAI application has its own independent documentation at <a href="/dizai/privacidade.html">DizAI Privacy Policy</a>. When links to external stores, repositories, or third-party services are published here, accessing those destinations is governed by each external provider\'s policies.',
      "priv.s5H2": "5. Updates",
      "priv.s5P": "This document should be updated if the site ever introduces forms, tracked downloads, analytics tools, or additional integrations.",

      // Terms (/termos.html)
      "terms.title": "Terms of Use — Peônia",
      "terms.metaDesc": "Terms of use for the digital archive maintained on the Peônia domain.",
      "terms.kicker": "Site terms",
      "terms.h1": "Terms of Use",
      "terms.intro": "Informational text updated to reflect this domain's purpose as a digital archive and software distribution hub. Subject to review by the site maintainer before final publication.",
      "terms.s1H2": "1. Purpose of the site",
      "terms.s1P": "This domain operates as a digital archive for applications developed under the Peônia name following the closure of company operations. It does not represent an offer of services, consulting, quotes, or commercial contracting on behalf of the former company.",
      "terms.s2H2": "2. Software distribution",
      "terms.s2P": "Information regarding applications listed here, such as DizAI, reflects only what has been confirmed at the time of publication. Download links, external stores, and compatibility details are displayed only when verified, with no implied promise of ongoing institutional support or scheduled updates.",
      "terms.s3H2": "3. External destinations",
      "terms.s3P": "Whenever this site links to external distribution platforms or third-party documentation, availability, security, and terms of service are the responsibility of those respective providers.",
      "terms.s4H2": "4. Changes",
      "terms.s4P": "Pages, distribution links, and archived content may be updated or removed at any time as part of domain maintenance.",

      // 404 (/404.html)
      "nf.title": "Page not found — Peônia",
      "nf.metaDesc": "Page not found on the Peônia digital archive.",
      "nf.idx": "404 / Route",
      "nf.idxNote": "Unavailable or discontinued address.",
      "nf.h1": "Page not found.",
      "nf.lead": "This address may have been removed when the domain was simplified into a digital archive. Use one of the main paths below.",
      "nf.ctaDizai": 'Go to DizAI <span aria-hidden="true">→</span>',
      "nf.ctaHome": "Back to home"
    }
  };

  function detectBrowserLang() {
    var list = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || "pt-BR"];
    for (var i = 0; i < list.length; i++) {
      var code = String(list[i] || "").toLowerCase();
      if (code.indexOf("pt") === 0) return "pt";
      if (code.indexOf("en") === 0) return "en";
    }
    return "en";
  }

  function getInitialLang() {
    try {
      var saved = localStorage.getItem(storageKey);
      if (saved === "pt" || saved === "en") return saved;
    } catch (_) {}
    return detectBrowserLang();
  }

  function t(lang, key) {
    return (DICT[lang] && DICT[lang][key]) || (DICT.pt && DICT.pt[key]) || "";
  }

  function applyLang(lang) {
    root.lang = lang === "en" ? "en" : "pt-BR";
    root.dataset.lang = lang;
    window.PEONIA_LANG = lang;
    window.PEONIA_T = function (key) { return t(lang, key); };

    var page = document.body && document.body.dataset.page;
    if (page) {
      var pageTitle = t(lang, page + ".title");
      if (pageTitle) document.title = pageTitle;
      var metaDesc = document.querySelector('meta[name="description"]');
      var pageDesc = t(lang, page + ".metaDesc");
      if (metaDesc && pageDesc) metaDesc.setAttribute("content", pageDesc);
    }

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var val = t(lang, el.dataset.i18n);
      if (val) el.textContent = val;
    });

    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var val = t(lang, el.dataset.i18nHtml);
      if (val) el.innerHTML = val;
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var val = t(lang, el.dataset.i18nAria);
      if (val) el.setAttribute("aria-label", val);
    });

    var langBtn = document.getElementById("langToggle");
    if (langBtn) {
      langBtn.textContent = t(lang, "lang.button");
      langBtn.setAttribute("aria-label", t(lang, "lang.aria"));
      langBtn.setAttribute("title", t(lang, "lang.aria"));
    }

    if (typeof window.PEONIA_SYNC_THEME_LABELS === "function") {
      window.PEONIA_SYNC_THEME_LABELS();
    }
  }

  var initial = getInitialLang();
  root.lang = initial === "en" ? "en" : "pt-BR";
  root.dataset.lang = initial;
  window.PEONIA_LANG = initial;
  window.PEONIA_T = function (key) { return t(initial, key); };

  document.addEventListener("DOMContentLoaded", function () {
    applyLang(initial);
    var langBtn = document.getElementById("langToggle");
    if (!langBtn) return;
    langBtn.addEventListener("click", function () {
      var next = root.dataset.lang === "en" ? "pt" : "en";
      initial = next;
      try {
        localStorage.setItem(storageKey, next);
      } catch (_) {}
      applyLang(next);
    });
  });
})();
