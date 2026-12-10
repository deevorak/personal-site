# Análise do Site, Benchmark de Concorrentes e Sugestões de Melhorias — Carlos Rocha Consultoria em TI

**Data da análise:** 09/12/2026 *(atualizado em 09/12/2026)*  
**Status de execução:** ✅ Itens **1** (Hero com CTA secundário para `#case-synapse` e micro-provas), **2** (Case Synapse promovido na navegação), **8** (4 maiores objeções de PMEs + rota `/privacidade` LGPD), todo o **Pilar 3** (itens **9, 10 e 11** — benefícios executivos em Tecnologias, formatos de entrada em Como funciona e base regional visível em Contato e Rodapé) e item **12** (consistência técnica: `sitemap.xml`, `llms.txt`, `robots.txt` com `ClaudeBot` e `DESIGN.md`) concluídos em 09/12/2026.  
**Site analisado:** `https://rocha-consultoria.tech/` (*Carlos Rocha Consultoria em TI*)  
**Documento complementar a:** [`docs/reports/analise-seo-google-ranking.md`](./analise-seo-google-ranking.md) *(que já consolidou e validou as Fases 0, 1 e 2 de SEO técnico, SSG e Core Web Vitals)*  
**Escopo avaliado:** UX/UI, Copywriting & Posicionamento, Conversão (CRO), Prova Social & E-E-A-T, Arquitetura de Informação, SEO/GEO e Benchmark competitivo no Brasil e no Rio Grande do Sul.

---

## 1. Resumo Executivo

O site apresenta uma **base de engenharia, performance e acessibilidade muito acima da média** do mercado brasileiro de consultorias e agências de IA/automação: é pré-renderizado via Angular 22 SSG (`outputMode: "static"`), possui CSS enxuto com Bootstrap modular (`src/styles/_bootstrap.scss`), ícones SVG inline (`<app-icon>`), fontes self-hosted (`Sora` e `Plus Jakarta Sans`) com `preload`, alternância de tema claro/escuro sem *flash* visual e marcação semântica e ARIA bem executada.

No entanto, ao comparar a experiência comercial e a jornada de conversão com concorrentes diretos do mesmo segmento, fica evidente que o site **desperdiça parte do seu potencial de geração de leads e autoridade percebida** por cinco motivos principais:

1. **Baixa prova social e humanização:** não há foto profissional do consultor, depoimentos/avaliações de clientes nem links visíveis para LinkedIn e GitHub na interface.
2. **Principal ativo técnico escondido na rolagem:** o *Case Synapse Help Desk B2B* (com 6 telas reais em produção, controle de SLA, RAG com `pgvector` e Keycloak) está aninhado dentro de `#solucoes`, sem link próprio na barra de navegação nem destaque no Hero.
3. **Atrito para decisores B2B que não querem abrir WhatsApp imediatamente:** a conversão depende quase exclusivamente de `wa.me` ou `mailto:`, sem opção de agendamento direto de diagnóstico (20–30 min) nem mecanismo interativo de qualificação/ROI.
4. **Objeções comerciais frequentes ainda implícitas:** concorrentes destacam explicitamente uso da **API Oficial do WhatsApp Business**, conformidade com a **LGPD** (com página `/privacidade`), **propriedade do código/infraestrutura self-hosted** (sem *vendor lock-in*) e modelo de contratação/emissão fiscal.
5. **Limitação de estrutura One-Page:** para buscas orgânicas específicas (ex.: *agente de IA no WhatsApp*, *automação n8n*, *sistema sob medida em Porto Alegre*), páginas dedicadas por serviço vencem páginas únicas genéricas.

---

## 2. Diagnóstico Atual do Site

### 2.1. Pontos Fortes Verificados no Código

- **Arquitetura e Core Web Vitals (`angular.json`, `src/app/app.config.ts`, `src/styles.scss`):**
  - SSG estático com hidratação (`provideClientHydration(withEventReplay())`), eliminando dependência de CSR puro para indexação.
  - Fontes `sora-latin.woff2` e `plus-jakarta-sans-latin.woff2` em `public/fonts/` com `<link rel="preload">` em `src/index.html`.
  - Tema dark/light persistido via `localStorage` antes da pintura inicial e Cloudflare Web Analytics sem cookies.
- **Acessibilidade acima da média (`impact-scenarios-section.html`, `synapse-case-section.html`, `navbar.html`, `contact-section.html`):**
  - Padrão `role="tablist"` completo com navegação por teclado (`ArrowLeft`, `ArrowRight`, `Home`, `End`) e `hidden="until-found"` com `(beforematch)`.
  - `skip-link`, `aria-current="location"`, e botões de cópia de e-mail/telefone com feedback em `role="status"`.
- **Posicionamento honesto e diferenciado (`why-work-section.html`, `faq-section.ts`):**
  - Transparência sobre atuação direta com o profissional autônomo (+20 anos em TI corporativa e vivência em sistemas públicos de atendimento ao cidadão), sem promessas irreais.
- **Ativo de prova técnica forte (`synapse-case-section.ts`, `synapse-case-section.html`):**
  - Case *Synapse Help Desk B2B* detalhado com 4 métricas principais, 6 telas navegáveis com zoom em modal, fluxo de implantação piloto (Semanas 1 e 2) e arquitetura real (`Keycloak`, `Cloudflare R2`, `pgvector`, `Redis Streams`).
- **Jornada contextual para WhatsApp (`contact.service.ts`, `whatsapp-modal.html`, `contact-section.html`):**
  - Seleção de tópico pré-preenche a mensagem do WhatsApp conforme o botão clicado pelo visitante.

### 2.2. Lacunas de Produto, Conversão e Autoridade

| Área | Situação Atual no Projeto | Impacto na Percepção e Conversão |
| --- | --- | --- |
| **Acima da dobra (`hero-section.html`)** | ✅ Concluído em 09/12/2026: adicionado CTA secundário `Ver case em produção (Synapse)` (`#case-synapse`) e faixa com 4 micro-provas escaneáveis logo abaixo das ações. | Visitantes em avaliação técnica têm atalho imediato para o case real e credenciais principais antes mesmo de rolar a página. |
| **Visibilidade do Case Synapse (`home.html`, `navbar.ts`, `solutions-section.html`)** | ✅ Concluído em 09/12/2026: extraído para seção irmã `#case-synapse` na Home com links na navbar (`Case Synapse`) e no rodapé (`Case Synapse Help Desk`). | Mantém a seção visível no menu, no Hero e reduz a altura de `#solucoes`. |
| **Canais de conversão (`contact-section.html`, `whatsapp-modal.html`)** | Apenas WhatsApp (`wa.me`), e-mail (`mailto:` / copiar) e Instagram. Sem calendário de agendamento e sem SLA de resposta explícito. | Decisores em reuniões ou navegando pelo desktop corporativo frequentemente preferem agendar um horário de 20–30 min do que iniciar chat síncrono no WhatsApp. |
| **Prova social e E-E-A-T (`why-work-section.html`, `footer.html`, `src/index.html`)** | Sem foto real de Carlos Rocha, sem depoimentos, sem link visível para LinkedIn/GitHub na UI (`GitHub` só aparece em `sameAs` no JSON-LD; LinkedIn nem está lá). | Para consultorias independentes B2B, o rosto do especialista, o histórico no LinkedIn e relatos de clientes/parceiros reduzem drasticamente o receio de contratar autônomo. |
| **Quebra de objeções de mercado (`solutions-section.ts`, `faq-section.ts`)** | ✅ Concluído em 09/12/2026: explicitados **API Oficial do WhatsApp Business (Meta)**, **LGPD** (com nova rota `/privacidade` pré-renderizada), **propriedade do código/n8n em VPS própria** e contratação formal com **contrato/recibo/RPA**. | Reduz as principais barreiras de confiança de PMEs já na leitura das soluções, no FAQ e no rodapé. |
| **Escala orgânica (`app.routes.ts`, `public/sitemap.xml`)** | Site com 2 rotas estáticas (`/` e `/privacidade`, `sitemap.xml` atualizado em `2026-12-09`); ainda sem páginas individuais por serviço ou blog. | Dificulta ranqueamento em buscas de alta intenção por serviço específico e citações detalhadas em buscas por IA (GEO). |

### 2.3. Matriz de Maturidade Atual

| Pilar Avaliado | Nota Atual | Diagnóstico Sintético |
| --- | :---: | --- |
| **Engenharia, SSG & Performance** | **9 / 10** | Excelente base Angular 22 SSG, CSS enxuto, fontes locais e ativos otimizados. |
| **UX & Acessibilidade** | **9 / 10** | Ótima navegação por teclado, contraste dark/light, abas acessíveis e atalho direto para o Case Synapse no menu e no rodapé; falta apenas opção de agendamento direto. |
| **Posicionamento & Copywriting** | **8,5 / 10** | Clareza e honestidade acima da média, agora reforçadas com benefícios executivos da arquitetura (custo enxuto e zero lock-in), formatos de entrada explícitos e base regional RS/Brasil visível. |
| **Conversão (CRO)** | **7 / 10** | Bom composer contextual de WhatsApp e Hero com dupla porta de entrada (`WhatsApp` + `Ver case em produção`) + micro-provas; ainda faltam agenda direta de diagnóstico e simulador/calculadora de ROI. |
| **Prova Social & E-E-A-T** | **6 / 10** | Case Synapse, base RS/Brasil visível e página `/privacidade` (LGPD) reforçam a confiabilidade; ainda faltam foto, LinkedIn e depoimentos. |
| **Arquitetura SEO & GEO** | **6,5 / 10** | Schema `@graph` e SSG muito bons para 1 página; limitado pela ausência de páginas por serviço, cases individuais, `/llms.txt` e blog. |

---

## 3. Benchmark de Concorrentes no Mesmo Segmento (Brasil & RS)

Foram analisados concorrentes reais que disputam os mesmos termos comerciais e decisores de PMEs no Brasil e no Rio Grande do Sul, divididos em três perfis:

### 3.1. Grupo A — Agências e Consultorias de Agentes de IA, n8n e WhatsApp (Brasil)

1. **NexAi (`nexai.com.br`)**
   - **O que faz bem:** Substitui o formulário tradicional pela própria agente de IA (**Nera**) atuando ao vivo no site para qualificar o lead, coletar contexto e preparar a reunião com a equipe sênior. Também diferencia tecnicamente o papel do **n8n** (orquestração de backoffice) da engine conversacional ligada à **API Oficial da Meta**.
   - **Lição para o site:** Demonstrar a capacidade de IA no próprio fluxo de atendimento/triagem gera credibilidade instantânea; destacar API Oficial do WhatsApp transmite segurança contra banimento.
2. **iagentic (`iagentic.com.br`)**
   - **O que faz bem:** Posicionamento técnico focado em *Agentic AI*, RAG corporativo integrado a ERPs/APIs, SDR no WhatsApp oficial e discurso explícito de **governança e conformidade com a LGPD**.
   - **Lição para o site:** Empresas B2B exigem segurança de dados e LGPD na primeira conversa; vale trazer esse argumento para a frente da oferta de RAG (`pgvector`) e automações.
3. **Nuzz Labs (`nuzzlabs.com.br`)**
   - **O que faz bem:** Estrutura páginas dedicadas por oferta (ex.: *Agendamento com IA via WhatsApp* integrado a Google/Apple Calendar e CRM), exibe **depoimentos e nomes de clientes** nas páginas de solução e atua com foco claro em SEO local.
   - **Lição para o site:** Provas sociais curtas próximas às ofertas e páginas específicas por dor/serviço convertem mais do que tudo concentrado em uma única página.
4. **Avox Tech (`avoxtech.com.br`) e Nomad Consultoria (`nomadconsultoria.com.br`)**
   - **O que fazem bem:** Destacam explicitamente **infraestrutura n8n self-hosted** (redução de custo por volume de execuções frente a SaaS cobrados por tarefa), qualificação estruturada (BANT/SPIN), agendamento automático em calendários e atendimento multicanal.
   - **Lição para o site:** O site já usa `n8n` + `VPS Linux` + `Docker` na stack (`tech-stack-section.ts`), mas ainda não transforma isso no argumento comercial vencedor: *autonomia de custos sem pagar por execução em plataformas caras*.

### 3.2. Grupo B — Software Houses & Consultorias Sob Medida (Porto Alegre/RS e Brasil)

1. **Otto.dev (`letsotto.dev`) — Concorrente direto regional (Porto Alegre/RS + remoto)**
   - **O que faz bem:** Combina exatamente as frentes de software sob medida, agentes de IA no WhatsApp e sites otimizados para SEO/GEO. Usa **auditorias/diagnósticos gratuitos**, formulários estruturados, entrega de código-fonte ao cliente e discurso constante de **ROI e KPIs**.
   - **Lição para o site:** Como concorrente direto na praça de Porto Alegre, mostra a importância de destacar atendimento local/regional no RS, propriedade do código e uma porta de entrada explícita de *Diagnóstico gratuito*.
2. **RCMS Consultoria (`rcmsconsultoria.com.br`) e MindHouse (`mindhouse.com.br`)**
   - **O que fazem bem:** Comunicam diretamente a transição de **planilhas soltas e processos manuais** para sistemas sob medida, combinando RPA, OCR de documentos e RAG corporativo, com metodologia faseada bem clara para PMEs.
   - **Lição para o site:** A seção *Impacto* já acerta nessa dor ("fim do copia e cola entre planilhas"); reforçar casos reais de substituição de planilhas e documentos fortalece o apelo para PMEs.
3. **UDS Tecnologia (`uds.com.br`)**
   - **O que faz bem:** Benchmark nacional (+20 anos de mercado) com arquitetura B2B multi-página madura, **página dedicada de Cases com números e marcas**, selos de governança/segurança e blog técnico ativo para captura orgânica.
   - **Lição para o site:** Experiência de +20 anos precisa de evidência visual e editorial (cases organizados, trajetória e artigos) para competir em autoridade.

### 3.3. Grupo C — Consultores Independentes de IA e Sistemas Sob Medida

1. **Referências como Felipe Nóbrega (`felipenobrega.com.br`) e Stractus AI (`stractusai.com`)**
   - **O que fazem bem:** Transformam o fato de serem especialistas independentes em vantagem competitiva usando **foto pessoal profissional**, oferta explícita de **Diagnóstico Gratuito de 30 minutos** com agendamento online, **casos focados em horas/custos economizados** e sinergia direta com **LinkedIn e GitHub**.
   - **Lição para o site:** Consultoria autônoma fecha contrato pela confiança na pessoa por trás do código. Humanizar o site e oferecer agenda de diagnóstico de 30 min fecha a lacuna entre interesse e reunião.

### 3.4. Tabela Comparativa — Site Atual vs. Mercado Concorrente

| Critério de Conversão & Autoridade | Carlos Rocha (Atual) | Grupo A (NexAi / Nuzz / Nomad / iagentic) | Grupo B (Otto.dev / RCMS / UDS) | Grupo C (Consultores Independentes) |
| --- | :---: | :---: | :---: | :---: |
| **Performance técnica / SSG / Acessibilidade** | ✅ Excelente | ⚠️ Variável | ⚠️ Variável | ⚠️ Simples |
| **Case real detalhado com telas em produção** | ✅ Forte (Synapse) | ⚠️ Poucas telas | ✅ Forte (multi-case) | ⚠️ Resumido |
| **Visibilidade do Case no menu / Hero** | ✅ Menu próprio + CTA no Hero | ✅ Destaque principal | ✅ Menu próprio (`Cases`) | ✅ Destaque na dobra |
| **Demo viva de IA ou Calculadora de ROI** | ❌ Ausente | ✅ Forte (ex.: Nera / bots) | ⚠️ KPIs / Auditoria | ⚠️ Diagnóstico guiado |
| **Agendamento direto (Calendly / Cal.com)** | ❌ Ausente | ✅ Muito comum | ✅ Formulário + reunião | ✅ Comum (30 min) |
| **Foto profissional & Links LinkedIn/GitHub visíveis** | ❌ Ausente na UI | ⚠️ Variável (agência) | ✅ Equipe / LinkedIn | ✅ Essencial |
| **Depoimentos / Avaliações de clientes** | ❌ Ausente | ✅ Frequente | ✅ Frequente | ✅ Frequente |
| **API Oficial WhatsApp + LGPD + /privacidade explícitos** | ✅ Explícitos + `/privacidade` | ✅ Muito forte | ✅ Forte (LGPD/ISO) | ⚠️ Parcial |
| **Propriedade de código & n8n self-hosted como argumento** | ✅ Explícito em Tecnologias | ✅ Forte na Nomad | ✅ Forte na Otto.dev | ✅ Forte |
| **Páginas dedicadas por serviço + Blog (Hub & Spoke)** | ❌ One-Page | ✅ Multi-página | ✅ Multi-página + Blog | ⚠️ Misto |

### 3.5. Onde Carlos Rocha Pode Vencer a Concorrência

O posicionamento mais forte para `rocha-consultoria.tech` não é tentar parecer uma agência de marketing com IA, mas sim consolidar o território de **Engenharia Sênior Direta para PMEs**:

- **Engenharia corporativa (+20 anos + sistemas públicos) vs. agências oportunistas de no-code:** muitos concorrentes de n8n montam fluxos frágeis sem arquitetura de dados, segurança ou tratamento de erro. A stack real do site (`Java 25`, `Spring Boot`, `Keycloak`, `PostgreSQL pgvector`, `Kafka`, `Docker`) prova profundidade rara nesse nicho.
- **Autonomia e previsibilidade de custo (self-hosted + código próprio):** enquanto plataformas SaaS e agências prendem o cliente em mensalidades crescentes por contato ou execução, o modelo com `n8n` self-hosted em VPS e sistemas sob medida entrega controle real ao cliente.
- **Contato direto com quem projeta e codifica:** sem repasse entre vendedor comercial e desenvolvedor júnior.
- **Prova concreta em produção (`Synapse Help Desk B2B`):** poucos concorrentes independentes exibem um sistema multi-empresa completo com RAG, auditoria por etapa e SLA rodando em produção.

---

## 4. Sugestões de Melhorias Detalhadas (por Pilar)

### Pilar 1 — Conversão (CRO) e Experiência do Usuário (UX)

1. **~~Enriquecer o Hero com CTA secundário e faixa de micro-provas (`src/app/pages/home/components/hero-section/hero-section.html`)~~** *(✅ Concluído em 09/12/2026)*
   - **Problema:** Havia apenas o botão `Conversar no WhatsApp`, sem âncora imediata para visitantes em avaliação técnica.
   - **Ação aplicada:** Adicionado o CTA secundário **`Ver case em produção (Synapse)`** (com rolagem suave para `#case-synapse`) ao lado do botão do WhatsApp e uma faixa escaneável com as 4 micro-provas (`+20 anos em TI corporativa`, `Atendimento direto sem intermediários`, `Arquitetura com IA e código próprio`, `Porto Alegre/RS e remoto`) em `hero-section.ts`/`.html`/`.scss`.

2. **~~Promover o Case Synapse para item próprio na navegação (`navbar.ts`, `home.html`, `solutions-section.html`, `footer.html`)~~** *(✅ Concluído em 09/12/2026)*
   - **Problema:** `#case-synapse` estava dentro de `#solucoes`, invisível no menu superior (`navLinks`) após 4 cards longos.
   - **Ação aplicada:** `<app-synapse-case-section />` foi extraído para seção irmã independente (`#case-synapse`) em `home.html` com `<section>` própria e `<h2>`, mantendo `solutions-section.html` enxuta e adicionando links diretos em `navbar.ts` (`Case Synapse`) e `footer.html` (`Case Synapse Help Desk`).

3. **Oferecer agendamento direto de diagnóstico + prazo de resposta (`contact-section.html`, `whatsapp-modal.html`)**
   - **Problema:** Todo fluxo termina em `wa.me` ou `mailto:`. Em horário comercial, gestores de PMEs muitas vezes preferem marcar um horário na agenda do que iniciar conversa no WhatsApp.
   - **Melhoria:**
     - Adicionar botão secundário de baixa fricção: **`Agendar diagnóstico gratuito (20 min)`** integrado ao Google Calendar Appointment Schedule ou Cal.com (mantendo o site 100% estático).
     - Informar expectativa clara de resposta junto aos canais em `contact-section.html` (ex.: *"Retorno direto no mesmo dia útil"*).

4. **Criar um recurso interativo de qualificação ("Mini Calculadora de Economia" ou "Diagnóstico Rápido")**
   - **Problema:** Concorrentes usam bots ao vivo (NexAi) ou diagnósticos gratuitos estruturados (Otto.dev) para transformar curiosidade em lead qualificado.
   - **Melhoria (em duas fases):**
     - *Curto prazo (baixo custo e zero infra extra):* Um bloco compacto de **Simulador de Ganho Operacional** (3 seletores: *frente principal*, *volume semanal de atendimentos/planilhas*, *tamanho da equipe*) que calcula horas/mês potencialmente economizadas e gera um botão **"Enviar esse cenário no WhatsApp"** pré-preenchendo `ContactService.customMessage` com os dados informados.
     - *Médio prazo:* Um widget demonstrativo opcional (**Assistente da Consultoria**) respondendo dúvidas sobre os serviços e o case Synapse com RAG real, funcionando como prova viva do serviço de Agentes de IA.

### Pilar 2 — Confiança, E-E-A-T e Quebra de Objeções B2B

5. **Adicionar foto profissional real de Carlos Rocha (`why-work-section.html`, `src/index.html`)**
   - **Problema:** Não há imagem humana do profissional no site nem campo `"image"` na entidade `Person` em `src/index.html`.
   - **Melhoria:** Inserir retrato profissional nítido (em WebP otimizado, alinhado à estética sóbria do site) na coluna esquerda de `why-work-section.html` junto ao texto dos +20 anos de experiência, e referenciar a URL na entidade `Person` do JSON-LD.

6. **Exibir links visíveis para LinkedIn e GitHub (`why-work-section.html`, `footer.html`, `src/index.html`)**
   - **Problema:** Em `src/index.html`, `Person.sameAs` lista `https://github.com/deevorak` e Instagram, mas **não lista LinkedIn**; além disso, nem GitHub nem LinkedIn aparecem clicáveis no rodapé ou na seção de diferenciais.
   - **Melhoria:** Adicionar ícones/links discretos para **LinkedIn** e **GitHub** em `why-work-section.html` e `footer.html`, e incluir o LinkedIn no `sameAs` do JSON-LD. Para compradores técnicos e sócios de PMEs, validar o histórico profissional no LinkedIn é um dos maiores aceleradores de confiança.

7. **Adicionar prova social e 1–2 mini-cases de PMEs (`synapse-case-section` / nova seção de Cases & Depoimentos)**
   - **Problema:** Hoje existe apenas 1 case (voltado a Help Desk B2B / software houses / operações estruturadas) e nenhum depoimento de cliente ou parceiro.
   - **Melhoria:**
     - Solicitar 2–3 depoimentos curtos e reais (com nome, cargo/segmento e resultado obtido; podem também alimentar avaliações do **Google Perfil da Empresa**).
     - Adicionar ao menos **1 mini-case de Agente de IA no WhatsApp** e **1 mini-case de Automação n8n/eliminação de planilhas** (mesmo que em formato compacto: *Cenário → Fluxo implementado → Ganho prático*), para que clínicas, escritórios e comércios se enxerguem imediatamente além do case Synapse.

8. **~~Endereçar explicitamente as 4 maiores objeções de PMEs (`solutions-section.ts`, `faq-section.ts`, `footer.html`)~~** *(✅ Concluído em 09/12/2026)*
   - **Ação aplicada:**
     - **WhatsApp Oficial:** explicitado na frente de *Agentes de IA* (`solutions-section.ts`) e no FAQ (`faq-agentes-ia`) que as integrações utilizam a **API Oficial do WhatsApp Business (Meta)** para evitar bloqueios de número.
     - **LGPD & Privacidade:** criada a rota estática pré-renderizada `/privacidade` (`src/app/pages/privacy/` + `app.routes.ts` + `app.routes.server.ts` + `sitemap.xml`) com política de tratamento de dados (Lei nº 13.709/2018), linkada no `footer.html`, além de menções explícitas à LGPD nas soluções e no FAQ; ajustada a navegação cruzada em `contact.service.ts` e o contraste da `navbar.ts` em subpáginas.
     - **Propriedade do código e sem dependência (*Self-Hosted*):** explicitado em *Automação de processos*, *Sistemas completos sob medida* e no novo item `faq-propriedade-lgpd` (sincronizado com o `FAQPage` JSON-LD em `src/index.html` com 7 perguntas) que automações em `n8n` em VPS própria e código-fonte pertencem à empresa cliente, sem cobranças por usuário ou execução.
     - **Contratação e nota/recibo:** atualizado `faq-contratacao` explicando de forma prática a formalização como pessoa física mediante contrato de prestação de serviços, marcos de pagamento por entrega e comprovação contábil via contrato, recibo ou **RPA (Recibo de Pagamento Autônomo)**.

### Pilar 3 — Copywriting, Oferta e Clareza Comercial *(✅ Concluído em 09/12/2026)*

9. **~~Traduzir a seção de Tecnologias para benefícios financeiros e operacionais (`tech-stack-section.html`, `tech-stack-section.ts`)~~** *(✅ Concluído em 09/12/2026)*
   - **Problema:** Os cards técnicos (`Java 25`, `Spring Boot`, `Keycloak`, `Apache Kafka`, `pgvector`, `Cloudflare R2`) são excelentes para um CTO, mas podiam soar distantes para um dono de clínica ou comércio.
   - **Ação aplicada:** Atualizado o cabeçalho de `tech-stack-section.html` com o resumo executivo (*"Arquitetura escolhida para rodar em servidor próprio enxuto, sem travar em licenças caras por usuário e com segurança corporativa desde o dia 1."*) e adicionada uma faixa de 3 benefícios práticos em `tech-stack-section.ts`/`.html`/`.scss` (*Custo previsível e enxuto*, *Segurança corporativa desde o dia 1* e *Zero aprisionamento / vendor lock-in*), mantendo os 4 cards técnicos intactos logo abaixo.

10. **~~Tornar os formatos de entrada explícitos em *Como funciona* (`how-it-works-section.ts`)~~** *(✅ Concluído em 09/12/2026)*
    - **Ação aplicada:** Atualizado o resultado da Etapa 1 (*Diagnóstico inicial gratuito*) e adicionado o bloco estruturado **Formatos de entrada** (`entryFormats`) em `how-it-works-section.ts`/`.html`/`.scss` detalhando os três caminhos de entrada: *Diagnóstico gratuito* (`Sem custo inicial`), *Entrega enxuta inicial* (`1 a 3 semanas`) e *Sistema sob medida por etapas* (`Evolução modular`).

11. **~~Explicitar base regional no texto visível (`footer.html`, `contact-section.html`)~~** *(✅ Concluído em 09/12/2026)*
    - **Problema:** O JSON-LD declarava `areaServed` como `Brasil` e `Rio Grande do Sul`, mas a interface visível não mencionava cidade/estado.
    - **Ação aplicada:** Adicionada a sinalização *"Base em Porto Alegre/RS · Atendimento remoto para todo o Brasil"* na lista de destaques de `contact-section.html` e na coluna institucional de `footer.html`.

### Pilar 4 — SEO Técnico, GEO, Documentação e Analytics

12. **~~Correções rápidas de consistência encontradas na auditoria atual do repositório:~~** *(✅ Concluído em 09/12/2026)*
    - **`public/sitemap.xml`:** `lastmod` atualizado para `2026-12-09` e rota `/privacidade` adicionada *(pendente adicionar futuras rotas de serviço/blog)*.
    - **`public/llms.txt`:** criado resumo em Markdown estruturado na raiz servida (`https://rocha-consultoria.tech/llms.txt`) com serviços, diferenciais, case Synapse, localização e canais oficiais para ChatGPT, Perplexity, Claude e Gemini.
    - **`public/robots.txt`:** incluído explicitamente `ClaudeBot` junto a `OAI-SearchBot` e `PerplexityBot`.
    - **`design_specs/DESIGN.md`:** especificação tipográfica sincronizada para `Plus Jakarta Sans` (com `tabular-nums`), removendo referências obsoletas a `JetBrains Mono`.

13. **Executar a Fase 3 (Arquitetura Hub & Spoke SSG) já prevista em `docs/reports/analise-seo-google-ranking.md`:**
    - Criar rotas estáticas pré-renderizadas para disputar buscas comerciais com concorrentes como *Otto.dev*, *Nuzz Labs*, *iagentic* e *RCMS*:
      - `/servicos/agentes-de-ia`
      - `/servicos/automacao-de-processos`
      - `/servicos/sistemas-sob-medida`
      - `/servicos/sites-corporativos`
      - `/cases/synapse`
      - `/sobre`
      - `/privacidade`
      - `/blog` (artigos orientados a problemas reais de PMEs com estrutura *Answer-First* para SEO + GEO).

14. **Medição de conversão no funil (`src/index.html` / `ContactService`):**
    - O Cloudflare Web Analytics atual mede pageviews e Web Vitals, mas **não diferencia** quantos visitantes abrem o modal do WhatsApp, clicam no CTA do Hero vs. Case Synapse, copiam o e-mail ou mudam as abas de cenário.
    - Adicionar telemetria leve e sem cookies (ex.: eventos customizados privacy-first ou parâmetros `utm_content` nos links/eventos internos, respeitando LGPD) para saber qual seção gera mais conversas reais.

15. **Refatoração opcional de dependências (`package.json`, `angular.json`):**
    - Avaliar a substituição dos 3 usos de `ng-bootstrap` (`ngbAccordion`, `ngbCollapse`, `NgbModal`) por HTML nativo (`<details>`, `<dialog>`) + Signals em uma etapa futura, eliminando `@ng-bootstrap/ng-bootstrap`, `@popperjs/core` e `@angular/localize/init` do bundle inicial.

---

## 5. Roadmap Priorizado de Implementação (Impacto × Esforço)

| Horizonte | Prioridade | Melhoria | Onde Mexer | Impacto | Esforço | Status |
| :--- | :---: | :--- | :--- | :---: | :---: | :---: |
| **1. Quick Wins** *(1–3 dias)* | **P0** | Adicionar CTA secundário (`Ver case Synapse`) + 3–4 micro-provas no Hero | `hero-section.ts` / `.html` / `.scss` | Alto | Baixo | ✅ Concluído |
| **1. Quick Wins** *(1–3 dias)* | **P0** | Promover `#case-synapse` para item próprio no menu e no footer | `navbar.ts`, `home.html`, `solutions-section.html`, `footer.html` | Alto | Baixo | ✅ Concluído |
| **1. Quick Wins** *(1–3 dias)* | **P0** | Traduzir Tecnologias para benefícios executivos + explicitar formatos de entrada em *Como funciona* | `tech-stack-section.*`, `how-it-works-section.*`, `site-content.model.ts` | Alto | Baixo | ✅ Concluído |
| **1. Quick Wins** *(1–3 dias)* | **P0** | Adicionar foto profissional, LinkedIn/GitHub visíveis e base `Porto Alegre/RS · Brasil` | `why-work-section.html`, `contact-section.html`, `footer.html`, `src/index.html` | Crítico (E-E-A-T) | Baixo | ⚠️ Parcial *(base RS/Brasil concluída; faltam foto e LinkedIn/GitHub)* |
| **1. Quick Wins** *(1–3 dias)* | **P1** | Atualizar FAQ/Solutions com API Oficial WhatsApp, LGPD, propriedade do código e infra self-hosted | `faq-section.ts`, `solutions-section.ts`, `src/index.html` | Alto | Baixo | ✅ Concluído |
| **1. Quick Wins** *(1–3 dias)* | **P1** | Criar `public/llms.txt`, atualizar `lastmod` em `public/sitemap.xml`, adicionar `ClaudeBot` no `robots.txt` e alinhar `design_specs/DESIGN.md` | `public/`, `design_specs/DESIGN.md` | Médio | Baixo | ✅ Concluído |
| **2. Curto Prazo** *(1–2 sem.)* | **P1** | Criar página `/privacidade` (LGPD) pré-renderizada + link no rodapé | `app.routes.ts`, `app.routes.server.ts`, `privacy/`, `footer.html` | Alto | Baixo-Médio | ✅ Concluído |
| **2. Curto Prazo** *(1–2 sem.)* | **P1** | Adicionar agendamento de diagnóstico (20 min via Cal.com/Google Calendar) + SLA de resposta | `contact-section.html`, `whatsapp-modal.html` | Alto (CRO) | Baixo-Médio | ⏳ Pendente |
| **2. Curto Prazo** *(1–2 sem.)* | **P1** | Incluir seção de depoimentos/avaliações + ativar Google Perfil da Empresa (RS) | Home + Google Business Profile | Crítico (Confiança) | Médio | ⏳ Pendente |
| **2. Curto Prazo** *(1–2 sem.)* | **P2** | Criar Simulador de Economia / Diagnóstico Interativo pré-preenchendo o WhatsApp | Novo componente na Home + `ContactService` | Alto (CRO) | Médio | ⏳ Pendente |
| **2. Curto Prazo** *(1–2 sem.)* | **P2** | Adicionar 1–2 mini-cases complementares (IA no WhatsApp + Automação n8n) | `solutions-section` ou nova seção `Cases` | Alto | Médio | ⏳ Pendente |
| **2. Curto Prazo** *(1–2 sem.)* | **P2** | Medição privacy-first de cliques nos CTAs e interação por seção | `ContactService` + analytics | Médio-Alto | Baixo-Médio | ⏳ Pendente |
| **3. Médio Prazo** *(1–2 meses)* | **P2** | Arquitetura Hub & Spoke SSG: páginas de serviço (`/servicos/...`), `/sobre`, `/cases/synapse` e `/blog` | `app.routes.ts`, `app.routes.server.ts`, `sitemap.xml` | Crítico (SEO/GEO) | Alto | ⏳ Pendente |
| **3. Médio Prazo** *(1–2 meses)* | **P3** | Demo interativa de Agente de IA da própria consultoria no site | Novo componente / API leve | Médio-Alto | Alto | ⏳ Pendente |
| **3. Médio Prazo** *(1–2 meses)* | **P3** | Substituir `ng-bootstrap` por `<details>`/`<dialog>` nativos para enxugar JS inicial | `navbar`, `faq-section`, `whatsapp-modal`, `synapse-case-section` | Médio (INP/Bundle) | Médio | ⏳ Pendente |

---

## 6. Concorrentes e Referências Consultadas

- **Agências/Consultorias de IA, n8n e WhatsApp (Brasil):** `nexai.com.br`, `iagentic.com.br`, `nuzzlabs.com.br`, `avoxtech.com.br`, `nomadconsultoria.com.br`
- **Software Houses & Consultorias Sob Medida (RS e Brasil):** `letsotto.dev` (Porto Alegre/RS), `rcmsconsultoria.com.br`, `mindhouse.com.br`, `uds.com.br`
- **Consultores Independentes de IA & Sistemas Sob Medida:** `felipenobrega.com.br`, `stractusai.com`
