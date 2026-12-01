const i18nData = {
    pt: {
        "nav-portfolio": "Portfólio",
        "nav-presentation": "Apresentação",
        "nav-projects": "Projetos",
        "nav-knowledge": "Competências",
        "nav-curriculum": "Currículo",
        "nav-contact": "Contatos",

        "hero-eyebrow": "Portfólio Acadêmico Digital • FATEC SJC",
        "hero-greeting": "João Vítor Góes Gomes",
        "hero-desc": "Estudante de Desenvolvimento de Software Multiplataforma na FATEC São José dos Campos (Prof. Jessen Vidal) e Analista de NOC (Network Operations Center) / Observability.",
        "hero-obj-title": "<i class='fas fa-bullseye'></i> Objetivos Acadêmicos e Profissionais",
        "hero-obj-text": "Atuar como Desenvolvedor Full Stack e Engenheiro DevOps/SRE, aplicando engenharia de software, automação inteligente e arquitetura em nuvem para construir sistemas escaláveis, resilientes e de alto impacto.",
        "hero-int-title": "<i class='fas fa-compass'></i> Áreas de Interesse",
        "int-1": "Desenvolvimento Full Stack",
        "int-2": "DevOps, SRE & Observabilidade",
        "int-3": "APIs REST & Microsserviços",
        "int-4": "Inteligência Artificial & Agentes",
        "int-5": "Mobile (Flutter / React Native)",

        "section-projects-title": "Meus Projetos",
        "section-projects-subtitle": "Explore meus projetos acadêmicos (API do 1º ao 6º semestre), profissionais e pessoais desenvolvidos ao longo da minha trajetória (exibindo até 6 projetos por página).",
        "filter-all": "Todos",
        "filter-api": "#Acadêmicos (API)",
        "filter-prof": "#Profissionais",
        "filter-personal": "#Pessoais & Outros",

        "badge-api": "Projeto Acadêmico (API)",
        "badge-prof": "Projeto Profissional",
        "badge-personal": "Projeto Pessoal",
        "badge-acad": "Projeto Acadêmico / Disciplina",

        "label-problem": "<i class='fas fa-exclamation-circle'></i> Situação-Problema",
        "label-solution": "<i class='fas fa-lightbulb'></i> Solução Desenvolvida",
        "tech-used": "Tecnologias Utilizadas",
        "personal-contrib": "Contribuições Pessoais",
        "hard-skills-title": "Habilidades Técnicas Adquiridas (Hard Skills)",
        "soft-skills-title": "Habilidades Pessoais e Sociais (Soft Skills)",
        "view-github-personal": "Repositório Pessoal (GitHub) <i class='fas fa-code-branch'></i>",
        "view-github-team": "Repositório da Equipe <i class='fas fa-external-link-alt'></i>",
        "btn-more-details": "<i class='fas fa-chevron-down'></i> Ver detalhes",
        "btn-less-details": "<i class='fas fa-chevron-up'></i> Ocultar detalhes",

        // 1. Smart Farming (1º Sem)
        "sf-partner": "<i class='fas fa-handshake'></i> Empresa Parceira: Equipe I9 / FATEC SJC",
        "sf-problem": "A necessidade de monitorar, armazenar e analisar continuamente variáveis críticas de uma estufa automatizada para agricultura indoor (umidade do ar e do solo, temperatura e volume de água), evitando perdas no cultivo por falta de acompanhamento diário.",
        "sf-solution": "Aplicação web desenvolvida em equipe com Scrum para leitura, persistência e visualização gráfica das médias diárias e leituras dos sensores da estufa inteligente.",
        "sf-contrib-1": "<strong>Flask:</strong> Configuração inicial do servidor web, rotas REST/HTTP e operações CRUD.",
        "sf-contrib-2": "<strong>MySQL:</strong> Modelagem relacional e estruturação do banco de dados das leituras.",
        "sf-contrib-3": "<strong>Front-end:</strong> Criação de interfaces responsivas e filtros para visualização dos dados.",
        "sf-hard-1": "<strong>Python & Flask:</strong> Construção de rotas backend e integração com templates.",
        "sf-hard-2": "<strong>SQL / MySQL:</strong> Modelagem de tabelas e consultas agregadas.",
        "sf-hard-3": "<strong>HTML5, CSS3 & JS:</strong> Estruturação semântica e consumo dinâmico de dados.",
        "sf-soft-1": "<strong>Trabalho em equipe:</strong> Colaboração eficaz em ambiente Scrum com 8 desenvolvedores.",
        "sf-soft-2": "<strong>Adaptabilidade:</strong> Aprendizado rápido de novas tecnologias no 1º semestre.",
        "sf-soft-3": "<strong>Comunicação:</strong> Participação ativa nas cerimônias ágeis (Daily, Planning, Review e Retro).",

        // 2. Inv.Sort (2º Sem)
        "is-partner": "<i class='fas fa-handshake'></i> Empresa Parceira: Prof. Cláudio Etelvino (Cliente Acelerador - FATEC SJC)",
        "is-problem": "A dificuldade de gerenciar movimentações de estoque de forma precisa, onde o controle descentralizado gerava inconsistências nos níveis de produtos e a ausência de relatórios atualizados impedia tomadas de decisão estratégicas.",
        "is-solution": "Sistema web completo para controle de estoque com gestão de categorias, produtos, fornecedores, fluxo de entrada/saída e dashboards analíticos personalizados.",
        "is-contrib-1": "<strong>Product Owner:</strong> Definição de roadmap, gestão do Product Backlog e priorização de User Stories.",
        "is-contrib-2": "<strong>Front-end:</strong> Desenvolvimento de componentes reutilizáveis e tabelas filtráveis com React.",
        "is-contrib-3": "<strong>UI/UX:</strong> Implementação de interface responsiva com Tailwind CSS.",
        "is-hard-1": "<strong>React & Tailwind CSS:</strong> Componentização, gerenciamento de estado, hooks e estilização utilitária.",
        "is-hard-2": "<strong>Node.js, Express & Prisma ORM:</strong> Integração com API REST e mapeamento objeto-relacional.",
        "is-soft-1": "<strong>Liderança:</strong> Coordenação do produto junto a uma equipe de 8 desenvolvedores.",
        "is-soft-2": "<strong>Gestão de Expectativas:</strong> Mediação contínua entre stakeholders e time técnico.",
        "is-soft-3": "<strong>Visão Estratégica:</strong> Alinhamento das entregas de cada sprint com os objetivos de negócio.",

        // 3. Checkpoint (3º Sem)
        "cp-partner": "<i class='fas fa-handshake'></i> Empresa Parceira: Necto Systems",
        "cp-problem": "A necessidade de monitorar, organizar e controlar a jornada de trabalho de colaboradores de forma transparente e em conformidade legal, eliminando falhas no cálculo de horas extras, banco de horas, folgas e solicitações de abono.",
        "cp-solution": "Sistema de ponto eletrônico web desenvolvido em 3 sprints com visões dedicadas para colaboradores e gestores, incluindo marcação online, cálculo automatizado de horas, notificações em tempo real (WebSockets) e relatórios gerenciais.",
        "cp-contrib-1": "<strong>Back-end:</strong> Implementação da lógica de cálculo de horas trabalhadas, extras e banco de horas em Spring Boot.",
        "cp-contrib-2": "<strong>Front-end:</strong> Desenvolvimento de dashboards gerenciais e relatórios com React e TypeScript.",
        "cp-contrib-3": "<strong>Integração:</strong> Conexão entre front-end e APIs REST/WebSockets.",
        "cp-hard-1": "<strong>Java & Spring Boot:</strong> Regras de negócio complexas e persistência híbrida (MySQL + MongoDB).",
        "cp-hard-2": "<strong>React & TypeScript:</strong> Tipagem estática, Redux e consumo de APIs com Axios.",
        "cp-soft-1": "<strong>Resiliência Técnica:</strong> Aprendizado simultâneo de Java/Spring e TypeScript.",
        "cp-soft-2": "<strong>Orientação a Detalhes:</strong> Rigor na implementação das regras trabalhistas de cálculo de horas.",
        "cp-soft-3": "<strong>Colaboração:</strong> Sinergia em equipe ágil de 5 desenvolvedores.",

        // 4. Nimbus (4º Sem)
        "nb-partner": "<i class='fas fa-handshake'></i> Empresa Parceira: Tecsus",
        "nb-problem": "A necessidade de coletar, validar e disponibilizar dados meteorológicos precisos a partir de estações IoT de baixo custo (ESP32), aliando monitoramento ambiental para prevenção de desastres naturais à educação prática em escolas públicas.",
        "nb-solution": "Plataforma IoT end-to-end que realiza a ingestão periódica de sensores via ESP32 e MQTT (vento, chuva, umidade, temperatura e pressão), tratamento automatizado, disparo de alertas em tempo real e exibição em dashboards educativos.",
        "nb-period": "2025-2 | 4º Semestre DSM • Product Owner",
        "nb-contrib-0": "<strong>Product Owner:</strong> Priorização do backlog e alinhamento das entregas entre a equipe e a Tecsus.",
        "nb-contrib-1": "<strong>Infraestrutura & DB:</strong> Modelagem relacional e estruturação do banco de dados PostgreSQL.",
        "nb-contrib-2": "<strong>Tratamento de Dados:</strong> Desenvolvimento de scripts para ingestão, validação e normalização de leituras.",
        "nb-contrib-3": "<strong>Metodologia:</strong> Planejamento técnico dos entregáveis com foco em prazos rigorosos.",
        "nb-hard-1": "<strong>Python & Processamento de Dados:</strong> Sanitização e ingestão automatizada de séries temporais IoT.",
        "nb-hard-2": "<strong>PostgreSQL & Docker:</strong> Modelagem relacional, containerização e orquestração de serviços.",
        "nb-soft-1": "<strong>Visão Holística:</strong> Compreensão completa do ciclo de transmissão do hardware (ESP32) ao portal web.",
        "nb-soft-2": "<strong>Pensamento Analítico:</strong> Validação de integridade de dados massivos e tratamento de anomalias.",

        // 5. PrecedentIA (5º Sem)
        "pr-period": "2026-1 | 5º Semestre DSM • Product Owner",
        "pr-partner": "<i class='fas fa-handshake'></i> Empresa Parceira: Xertica.ai",
        "pr-problem": "A sobrecarga processual nos tribunais latino-americanos, onde magistrados despendem elevado tempo na triagem manual de petições iniciais e na busca por precedentes judiciais qualificados antes da análise de mérito.",
        "pr-solution": "Plataforma inteligente de análise jurídica baseada em IA Generativa, RAG e busca vetorial que extrai os pontos-chave de petições iniciais, localiza precedentes judiciais categorizados por aplicabilidade e auxilia na elaboração de minutas.",
        "pr-contrib-1": "<strong>Product Owner:</strong> Priorização do backlog e alinhamento estratégico das entregas entre a equipe e a Xertica.ai.",
        "pr-contrib-2": "<strong>Dart & Flutter:</strong> Desenvolvimento de componentes multiplataforma e interfaces da aplicação.",
        "pr-contrib-3": "<strong>DevOps & Terraform:</strong> Estruturação da infraestrutura como código (IaC) e automação de deploy.",
        "pr-hard-1": "<strong>Flutter & Dart:</strong> Construção de interfaces multiplataforma modernas e responsivas.",
        "pr-hard-2": "<strong>Terraform, Cloud & Git Submodules:</strong> Provisionamento de infraestrutura como código e gestão de múltiplos repositórios.",
        "pr-soft-1": "<strong>Comunicação Corporativa:</strong> Alinhamento técnico e tradução de demandas jurídicas junto ao cliente Xertica.ai.",
        "pr-soft-2": "<strong>Liderança Técnica:</strong> Condução das decisões de DevOps e entregas de produto do time.",

        // 6. Sidebrain (6º Sem)
        "sb-period": "2026-2 | 6º Semestre DSM • Scrum Team",
        "sb-partner": "<i class='fas fa-handshake'></i> Empresa Parceira: GSW",
        "sb-problem": "A dificuldade de estudantes e profissionais em estruturar trilhas de estudo personalizadas, diagnosticar seu nível real de conhecimento e manter engajamento contínuo ao desenvolver novas habilidades.",
        "sb-solution": "Mentor virtual inteligente baseado em IA, Processamento de Linguagem Natural e gamificação que gera trilhas e atividades a partir de objetivos ou materiais do próprio usuário (PDFs/apostilas), oferecendo feedback adaptativo, controle de consumo/cota de IA e evolução por XP.",
        "sb-contrib-1": "<strong>Comunicação em Tempo Real (WebSockets):</strong> Substituição de polling por WebSockets nos fluxos de diagnóstico de nível, preparo de próxima etapa e sumário do quiz.",
        "sb-contrib-2": "<strong>Qualidade & Testes Automatizados:</strong> Criação de suíte de testes automatizados para validação dos fluxos de WebSocket no front-end.",
        "sb-contrib-3": "<strong>Gestão de Releases:</strong> Promoção e integração de entregas entre ambientes de homologação (HML) e produção (Main).",
        "sb-hard-1": "<strong>TypeScript & WebSockets:</strong> Comunicação bidirecional assíncrona em tempo real e testes automatizados.",
        "sb-hard-2": "<strong>Python, FastAPI, Qdrant & Kubernetes:</strong> Integração com pipeline de IA, memória resumida e arquitetura distribuída.",
        "sb-soft-1": "<strong>Foco em Performance e UX:</strong> Eliminação de sobrecarga de rede (polling) para respostas instantâneas ao usuário.",
        "sb-soft-2": "<strong>Maturidade em Engenharia Ágil:</strong> Padronização rigorosa de commits, branches, PRs, DoR/DoD e releases.",

        // 7. NOCFlow (Profissional 1)
        "nf-period": "2025 - 2026 | NOC / Observability",
        "nf-partner": "<i class='fas fa-briefcase'></i> Vínculo Profissional: Operações de NOC & Observabilidade",
        "nf-problem": "O trabalho repetitivo de copiar e colar alertas do Zabbix, a lentidão na abertura manual de chamados no Movidesk, a perda de contexto ao atender múltiplos incidentes simultâneos e a necessidade de transcrever alertas recebidos apenas por imagem.",
        "nf-solution": "Aplicativo desktop Windows local-first (Python 3.12 + Tkinter) integrado a uma extensão Microsoft Edge (Manifest V3) via ponte HTTP loopback segura. Importa até 100 eventos do Zabbix com 1 clique, executa OCR nativo offline do Windows (com redação de dados sensíveis antes de uso opcional de IA), preenche tickets no Movidesk automaticamente, mantém fila persistente criptografada com Windows DPAPI e gera comunicados para WhatsApp, Teams e E-mail.",
        "nf-contrib-1": "<strong>Arquitetura Local-First & Segurança:</strong> Desenvolvimento da fila criptografada com Windows DPAPI, ponte HTTP loopback autenticada por token, política de redação de dados sensíveis e CI com pip-audit.",
        "nf-contrib-2": "<strong>Extensão Edge & Automação ITSM:</strong> Criação da extensão Manifest V3 para captura de DOM do Zabbix, preenchimento automatizado do Movidesk e assinatura no WhatsApp Web.",
        "nf-contrib-3": "<strong>OCR Offline & Passagem de Turno:</strong> Integração com Windows.Media.Ocr, editor de recortes de evidências e relatórios PDF/CSV.",
        "nf-hard-1": "<strong>Python 3.12, Tkinter & Windows DPAPI/OCR:</strong> Desenvolvimento desktop seguro, gravações atômicas e processamento local de imagem.",
        "nf-hard-2": "<strong>JavaScript (Edge Extension MV3), Zabbix & Movidesk:</strong> Automação de navegador em sessão autenticada e engenharia de operações de NOC.",
        "nf-soft-1": "<strong>Proatividade e Inovação:</strong> Identificação de dores reais do plantão 24x7 e construção autônoma de uma ferramenta completa.",
        "nf-soft-2": "<strong>Cultura de Segurança (Security by Design):</strong> Proteção de credenciais, loopback estrito e anonimização de dados.",

        // 8. Lab Zabbix 7 (Profissional 2)
        "lz-period": "2025 - 2026 | NOC / Observability",
        "lz-partner": "<i class='fas fa-server'></i> Contexto: Engenharia de Monitoramento & Observabilidade",
        "lz-problem": "A necessidade de simular, validar e homologar cenários complexos de monitoramento corporativo distribuído, alta disponibilidade de coleta, segurança de acesso e gestão de SLA sem impactar ambientes produtivos.",
        "lz-solution": "Ambiente completo de laboratório baseado em Zabbix 7.0 LTS em arquitetura híbrida (Docker Compose v2, Host Windows e VMs Linux), provisionado via API com múltiplos métodos de coleta (Agent clássico/ativo, Agent 2, MySQL e Docker nativos), Proxies Zabbix, RBAC, MFA TOTP, esteira de alertas com webhooks e dashboards executivos de SLA.",
        "lz-contrib-1": "<strong>Automação via API & PowerShell:</strong> Scripts para provisionamento automatizado de hosts, templates, triggers e regras de monitoramento.",
        "lz-contrib-2": "<strong>Arquitetura Híbrida:</strong> Orquestração com Docker Compose, Zabbix Proxy SQLite e agentes em Windows/Linux.",
        "lz-hard-1": "<strong>Zabbix 7.0 LTS & Observabilidade:</strong> Configuração avançada de proxies, descoberta automática, SLA e webhooks.",
        "lz-hard-2": "<strong>Docker, Linux & PowerShell:</strong> Automação de infraestrutura e administração de sistemas.",
        "lz-soft-1": "<strong>Documentação Técnica:</strong> Criação de guia passo a passo detalhado de arquitetura e operação.",
        "lz-soft-2": "<strong>Visão Sistêmica:</strong> Planejamento de segurança (RBAC/MFA) e janelas de manutenção.",

        // 9. Grimório (Pessoal 1)
        "gr-period": "2026 | Projeto Pessoal",
        "gr-partner": "<i class='fas fa-mobile-alt'></i> Aplicação Mobile Android (Offline-first)",
        "gr-problem": "A necessidade de organizar tarefas cotidianas, checklists e projetos de longo prazo em um dispositivo móvel com total autonomia offline, privacidade de dados locais e uma experiência visual imersiva livre de distrações.",
        "gr-solution": "Aplicativo mobile Android desenvolvido com React Native, Expo e TypeScript que reúne lista de tarefas, quadros Kanban, agrupamento por projetos/pastas e visão diária planejada com identidade visual arcana.",
        "gr-contrib-1": "<strong>Desenvolvimento Mobile Completo:</strong> Arquitetura offline-first, navegação, persistência local e geração de APK instalável.",
        "gr-contrib-2": "<strong>Product Design & UI/UX:</strong> Criação da identidade visual, backlog evolutivo e prototipação.",
        "gr-hard-1": "<strong>React Native, Expo & TypeScript:</strong> Desenvolvimento mobile multiplataforma e tipagem estrita.",
        "gr-soft-1": "<strong>Autogestão de Produto:</strong> Separação clara entre MVP implementado e roadmap futuro.",

        // 10. Mineração de Dados Marvel & DC + LLM (Acadêmico)
        "cm-period": "2026-2 | Mineração de Dados (FATEC SJC)",
        "cm-partner": "<i class='fas fa-brain'></i> Ciência de Dados & IA Generativa",
        "cm-problem": "A necessidade de analisar um acervo histórico massivo (23.272 personagens da Marvel e DC Comics) para identificar perfis editoriais semelhantes e detectar outliers extremos de recorrência anual sem expor dados brutos.",
        "cm-solution": "Pipeline completo de Mineração de Dados em Python e Jupyter Notebook combinando pré-processamento, engenharia de atributos, detecção estatística de outliers, medidas de similaridade/distância multivariada e interpretação automatizada de indicadores agregados via API do Google Gemini (google-genai).",
        "cm-contrib-1": "<strong>Engenharia & Mineração de Dados:</strong> Tratamento de 23.272 registros, normalização temporal e cálculo de matrizes de similaridade e outliers.",
        "cm-contrib-2": "<strong>Integração com LLM & Governança:</strong> Uso do SDK google-genai enviando apenas estatísticas agregadas para síntese analítica.",
        "cm-hard-1": "<strong>Python, Pandas, Scikit-Learn & Jupyter:</strong> Pré-processamento, análise exploratória, Z-score/Isolation Forest e distância multivariada.",
        "cm-hard-2": "<strong>Google GenAI SDK:</strong> Engenharia de prompt estruturada para análise de dados.",
        "cm-soft-1": "<strong>Rigor Analítico e Governança:</strong> Aplicação de boas práticas de privacidade e validação estatística.",

        // 11. Hallowed Be Thy Name (Pessoal 2)
        "hb-period": "2026 | Projeto Pessoal (Game Dev 2D)",
        "hb-partner": "<i class='fas fa-gamepad'></i> Godot Engine • GDScript",
        "hb-problem": "O desafio técnico de projetar e programar um jogo 2D de ação e exploração com controles responsivos, física precisa, inteligência artificial de inimigos e sistemas acoplados de combate e desgaste.",
        "hb-solution": "Protótipo vertical jogável (Torre dos Combatentes Esquecidos) desenvolvido em Godot Engine (GDScript), contendo máquina de estados completa do jogador, combate em combos com hitbox/hurtbox, sistema de próteses com durabilidade e gancho físico, inimigos com percepção por linha de visão, shaders de glitch/corrosão e sistema de save/checkpoints.",
        "hb-contrib-1": "<strong>Arquitetura de Gameplay:</strong> Implementação integral da máquina de estados, física de movimento (coyote time, dash, gancho) e combate.",
        "hb-contrib-2": "<strong>Shaders, UI & Level Design:</strong> Criação de shaders customizados, HUD reativo, sprites vetoriais com animação procedural e transições de salas.",
        "hb-hard-1": "<strong>GDScript & Godot Engine:</strong> Programação orientada a eventos/sinais, física 2D, shaders e persistência.",
        "hb-soft-1": "<strong>Criatividade e Arquitetura de Sistemas:</strong> Modelagem de mecânicas interdependentes e atenção a feedback visual.",

        // 12. CadastraHub (Acadêmico)
        "ch-period": "2025-1 | Desenvolvimento Web II",
        "ch-partner": "<i class='fas fa-university'></i> Orientação: Prof. Cláudio Etelvino (FATEC SJC)",
        "ch-problem": "A lentidão e inconsistência causadas pelo controle manual de catálogo de produtos em pequenas empresas, dificultando a consulta rápida e a segurança no acesso aos registros.",
        "ch-solution": "Plataforma web full stack para cadastro, edição, pesquisa e gerenciamento seguro de produtos com autenticação via token JWT.",
        "ch-contrib-1": "<strong>Back-end:</strong> Desenvolvimento do módulo de autenticação segura com JWT.",
        "ch-contrib-2": "<strong>API REST:</strong> Implementação dos endpoints CRUD com Node.js, Express e Prisma ORM.",
        "ch-contrib-3": "<strong>Integração:</strong> Conexão entre front-end e banco de dados MySQL.",
        "ch-hard-1": "<strong>Node.js, Express, Prisma & JWT:</strong> Construção de APIs RESTful autenticadas.",
        "ch-soft-1": "<strong>Autogestão e Parceria:</strong> Divisão natural de responsabilidades e entregas em dupla.",

        // Seção Competências Técnicas
        "section-knowledge-title": "Competências Técnicas (Hard Skills)",
        "section-knowledge-subtitle": "Principais linguagens, frameworks, bancos de dados, ferramentas de observabilidade e arquiteturas aplicadas em projetos reais.",
        "cat-lang": "Linguagens de Programação",
        "cat-front": "Front-end & Mobile",
        "cat-back": "Back-end & APIs",
        "cat-db": "Bancos de Dados",
        "cat-devops": "DevOps, NOC & Cloud",
        "cat-other": "IA, Ciência de Dados & Qualidade",

        // Seção Informações Curriculares
        "section-curriculum-title": "Informações Curriculares",
        "section-curriculum-subtitle": "Formação acadêmica, experiência profissional, certificações técnicas, idiomas e participações em eventos.",
        "curr-edu-title": "<i class='fas fa-graduation-cap'></i> Formação Acadêmica & Experiência Profissional",
        "edu-1-date": "2024 - 2026 (1º ao 6º Semestre)",
        "edu-1-title": "Tecnólogo em Desenvolvimento de Software Multiplataforma (DSM)",
        "edu-1-org": "FATEC São José dos Campos – Prof. Jessen Vidal",
        "edu-1-desc": "Formação focada em engenharia de software, desenvolvimento web e mobile full stack, computação em nuvem, DevOps, bancos de dados relacionais/NoSQL, mineração de dados, PLN/IA e metodologia ágil Scrum (integrante das equipes BugBusters em 2024 e FR0M_ZER0 em 2025-2026).",
        "exp-1-date": "2025 - Atual",
        "exp-1-title": "NOC (Network Operations Center) / Observability",
        "exp-1-org": "Dataside • São José dos Campos, SP",
        "exp-1-desc": "Configuração, administração e sustentação de infraestrutura de monitoramento com Zabbix (hosts, templates, triggers, proxies, descoberta automática e dashboards), monitoramento 24x7 de ambientes críticos e bancos de dados, triagem e gestão de incidentes no Movidesk, desenvolvimento de automações operacionais (NOCFlow) e gestão de SLA e observabilidade.",
        "edu-2-date": "Formação Complementar",
        "edu-2-title": "Programação em C# / Cursos Técnicos",
        "edu-2-org": "SENAI São José dos Campos",
        "edu-2-desc": "Desenvolvimento de lógica de programação e aplicações orientadas a objetos em C# (.NET).",

        "curr-cert-title": "<i class='fas fa-certificate'></i> Certificações, Cursos & Idiomas",
        "cert-1-box": "<strong>Gestão de Projetos de TI (120 horas) – Concluído em 04/08/2025</strong><br>Estruturação de sistemas de ponta a ponta: arquitetura de software, documentação de APIs via Swagger, testes automatizados e integração prática com pipelines de CI/CD e Observabilidade para aplicações escaláveis.",
        "cert-aws-box": "<strong>AWS Academy Cloud Foundations</strong> – Amazon Web Services (AWS)<br>Fundamentos de computação em nuvem, arquitetura AWS, segurança, precificação, serviços de computação (EC2, Lambda), armazenamento (S3), redes (VPC) e bancos de dados.",
        "cert-inova-box": "<strong>Escola de Inovadores</strong> – INOVA CPS (Centro Paula Souza)<br>Curso de extensão em empreendedorismo, inovação tecnológica, modelagem de negócios, design thinking e desenvolvimento de startups.",
        "cert-2-box": "<strong>Programação em C# (.NET)</strong> – SENAI São José dos Campos<br>Fundamentos da linguagem C#, orientação a objetos e resolução de problemas práticos.",
        "lang-title": "Idiomas",
        "lang-pt": "Português",
        "lang-pt-lvl": "Fluente / Nativo",
        "lang-en": "Inglês",
        "lang-en-lvl": "Intermediário / Técnico",
        "lang-it": "Italiano",
        "lang-it-lvl": "Básico",

        "curr-events-title": "<i class='fas fa-calendar-check'></i> Eventos & Apresentações",
        "event-1-box": "<strong>Feira de Soluções – FATEC SJC (2024 – 2026)</strong><br>Apresentação pública e entrega de soluções reais desenvolvidas nos projetos de API para empresas parceiras: <em>Smart Farming</em> (27/06/2024 - Equipe BugBusters), <em>Inv.Sort</em> (2024-2), <em>Checkpoint</em> (17/06/2025 - Necto Systems), <em>Nimbus</em> (2025-2 - Tecsus), <em>PrecedentIA</em> (25/06/2026 - Xertica.ai, atuando como Product Owner) e <em>Sidebrain</em> (2026-2 - GSW).",
        "event-2-box": "<strong>2º Science & Business Connection – PIT SJC (Julho de 2024)</strong><br>Certificado de participação no evento realizado no Parque de Inovação Tecnológica São José dos Campos (PIT SJC).<br><small>Emissor: Even3 • Credencial: 18840994.82543638.6.8.88409948254363868</small>",

        "section-contact-title": "Informações de Contato",
        "section-contact-subtitle": "Entre em contato comigo pelas redes sociais, GitHub ou e-mail.",
        "footer-text": "&copy; 2026 Portfólio Acadêmico Digital de João Vítor Góes Gomes • FATEC SJC."
    },
    en: {
        "nav-portfolio": "Portfolio",
        "nav-presentation": "About",
        "nav-projects": "Projects",
        "nav-knowledge": "Skills",
        "nav-curriculum": "Curriculum",
        "nav-contact": "Contact",

        "hero-eyebrow": "Academic Digital Portfolio • FATEC SJC",
        "hero-greeting": "João Vítor Góes Gomes",
        "hero-desc": "Multiplatform Software Development student at FATEC São José dos Campos and NOC (Network Operations Center) / Observability Analyst.",
        "hero-obj-title": "<i class='fas fa-bullseye'></i> Academic & Professional Goals",
        "hero-obj-text": "Work as a Full Stack Developer and DevOps/SRE Engineer, applying software engineering, intelligent automation, and cloud architecture to build scalable, resilient, high-impact systems.",
        "hero-int-title": "<i class='fas fa-compass'></i> Areas of Interest",
        "int-1": "Full Stack Development",
        "int-2": "DevOps, SRE & Observability",
        "int-3": "REST APIs & Microservices",
        "int-4": "Artificial Intelligence & Agents",
        "int-5": "Mobile (Flutter / React Native)",

        "section-projects-title": "My Projects",
        "section-projects-subtitle": "Explore my academic (1st to 6th semester APIs), professional, and personal projects developed throughout my journey (showing up to 6 projects per page).",
        "filter-all": "All",
        "filter-api": "#Academic (API)",
        "filter-prof": "#Professional",
        "filter-personal": "#Personal & Others",

        "badge-api": "Academic Project (API)",
        "badge-prof": "Professional Project",
        "badge-personal": "Personal Project",
        "badge-acad": "Academic / Course Project",

        "label-problem": "<i class='fas fa-exclamation-circle'></i> Problem Statement",
        "label-solution": "<i class='fas fa-lightbulb'></i> Developed Solution",
        "tech-used": "Technologies Used",
        "personal-contrib": "Personal Contributions",
        "hard-skills-title": "Technical Skills Acquired (Hard Skills)",
        "soft-skills-title": "Interpersonal Skills (Soft Skills)",
        "view-github-personal": "Personal Repository (GitHub) <i class='fas fa-code-branch'></i>",
        "view-github-team": "Team Repository <i class='fas fa-external-link-alt'></i>",
        "btn-more-details": "<i class='fas fa-chevron-down'></i> View details",
        "btn-less-details": "<i class='fas fa-chevron-up'></i> Hide details",

        "sf-partner": "<i class='fas fa-handshake'></i> Partner Organization: I9 Team / FATEC SJC",
        "sf-problem": "The need to continuously monitor, store, and analyze critical variables of an automated indoor greenhouse (ambient/soil moisture, temperature, and water volume) to prevent crop loss.",
        "sf-solution": "Web application built with Scrum to read, persist, and display daily averages and sensor charts for the smart greenhouse.",
        "sf-contrib-1": "<strong>Flask:</strong> Initial web server setup, HTTP routes, and CRUD operations.",
        "sf-contrib-2": "<strong>MySQL:</strong> Relational database modeling and structuring.",
        "sf-contrib-3": "<strong>Front-end:</strong> Responsive interfaces and date filters for data visualization.",
        "sf-hard-1": "<strong>Python & Flask:</strong> Backend routing and template integration.",
        "sf-hard-2": "<strong>SQL / MySQL:</strong> Table modeling and aggregate queries.",
        "sf-hard-3": "<strong>HTML5, CSS3 & JS:</strong> Semantic layout and dynamic data rendering.",
        "sf-soft-1": "<strong>Teamwork:</strong> Effective collaboration in an 8-developer Scrum team.",
        "sf-soft-2": "<strong>Adaptability:</strong> Fast learning of web technologies during the 1st semester.",
        "sf-soft-3": "<strong>Communication:</strong> Active participation in Scrum ceremonies.",

        "is-partner": "<i class='fas fa-handshake'></i> Partner Organization: Prof. Cláudio Etelvino (FATEC SJC)",
        "is-problem": "Difficulty in accurately tracking inventory movements, where decentralized records caused stock inconsistencies and the lack of updated reports hindered strategic decisions.",
        "is-solution": "Full-featured inventory control system with category/product management, in/out tracking, and custom analytical dashboards.",
        "is-contrib-1": "<strong>Product Owner:</strong> Roadmap definition, Product Backlog management, and User Story prioritization.",
        "is-contrib-2": "<strong>Front-end:</strong> Reusable components and filterable tables with React.",
        "is-contrib-3": "<strong>UI/UX:</strong> Responsive interface implementation with Tailwind CSS.",
        "is-hard-1": "<strong>React & Tailwind CSS:</strong> Componentization, state management, hooks, and utility styling.",
        "is-hard-2": "<strong>Node.js, Express & Prisma ORM:</strong> REST API integration and ORM modeling.",
        "is-soft-1": "<strong>Leadership:</strong> Product coordination for an 8-developer team.",
        "is-soft-2": "<strong>Expectation Management:</strong> Mediation between stakeholders and tech team.",
        "is-soft-3": "<strong>Strategic Vision:</strong> Aligning sprint deliverables with business goals.",

        "cp-partner": "<i class='fas fa-handshake'></i> Partner Organization: Necto Systems",
        "cp-problem": "The need to monitor, organize, and control employee working hours transparently and in legal compliance, eliminating errors in overtime, time bank, and absence tracking.",
        "cp-solution": "Electronic time-tracking web system developed across 3 sprints with dedicated employee and manager views, automated hour calculations, real-time WebSocket notifications, and managerial reports.",
        "cp-contrib-1": "<strong>Back-end:</strong> Worked hours and time bank calculation logic in Spring Boot.",
        "cp-contrib-2": "<strong>Front-end:</strong> Managerial dashboards and reports using React and TypeScript.",
        "cp-contrib-3": "<strong>Integration:</strong> Connecting front-end to REST/WebSocket APIs.",
        "cp-hard-1": "<strong>Java & Spring Boot:</strong> Complex business rules and hybrid persistence (MySQL + MongoDB).",
        "cp-hard-2": "<strong>React & TypeScript:</strong> Static typing, Redux, and API integration with Axios.",
        "cp-soft-1": "<strong>Technical Resilience:</strong> Simultaneous learning of Java/Spring and TypeScript.",
        "cp-soft-2": "<strong>Detail Orientation:</strong> Precision with labor rules and hour calculations.",
        "cp-soft-3": "<strong>Collaboration:</strong> Synergy within a 5-developer agile team.",

        "nb-partner": "<i class='fas fa-handshake'></i> Partner Organization: Tecsus",
        "nb-problem": "The need to collect, validate, and display accurate meteorological data from low-cost IoT weather stations (ESP32), combining disaster prevention monitoring with STEM education.",
        "nb-solution": "End-to-end IoT platform performing periodic sensor ingestion via ESP32 and MQTT (wind, rain, humidity, temperature, pressure), automated processing, real-time alerts, and educational dashboards.",
        "nb-period": "2025-2 | 4th Semester DSM • Product Owner",
        "nb-contrib-0": "<strong>Product Owner:</strong> Backlog prioritization and delivery alignment between the team and Tecsus.",
        "nb-contrib-1": "<strong>Infrastructure & DB:</strong> Relational modeling and PostgreSQL database structuring.",
        "nb-contrib-2": "<strong>Data Processing:</strong> Scripts for ingestion, validation, and normalization.",
        "nb-contrib-3": "<strong>Methodology:</strong> Deliverable planning focused on strict deadlines.",
        "nb-hard-1": "<strong>Python & Data Processing:</strong> Automated sanitization and ingestion of IoT time-series data.",
        "nb-hard-2": "<strong>PostgreSQL & Docker:</strong> Relational modeling and service containerization.",
        "nb-soft-1": "<strong>Holistic Vision:</strong> Full understanding of the hardware-to-software transmission cycle.",
        "nb-soft-2": "<strong>Analytical Thinking:</strong> Massive data integrity validation.",

        "pr-period": "2026-1 | 5th Semester DSM • Product Owner",
        "pr-partner": "<i class='fas fa-handshake'></i> Partner Organization: Xertica.ai",
        "pr-problem": "High caseloads in Latin American courts, where judges spend significant time manually screening initial petitions and searching for applicable judicial precedents.",
        "pr-solution": "Intelligent legal analysis platform powered by Generative AI, RAG, and vector search that extracts key points from petitions, recommends ranked judicial precedents, and assists in drafting legal documents.",
        "pr-contrib-1": "<strong>Product Owner:</strong> Backlog prioritization and delivery alignment with the team and Xertica.ai.",
        "pr-contrib-2": "<strong>Dart & Flutter:</strong> Cross-platform components and UI implementation.",
        "pr-contrib-3": "<strong>DevOps & Terraform:</strong> Infrastructure as Code (IaC) and deployment automation.",
        "pr-hard-1": "<strong>Flutter & Dart:</strong> Modern cross-platform UI development.",
        "pr-hard-2": "<strong>Terraform, Cloud & Git Submodules:</strong> IaC provisioning and multi-repo management.",
        "pr-soft-1": "<strong>Corporate Communication:</strong> Technical alignment with client Xertica.ai.",
        "pr-soft-2": "<strong>Technical Leadership:</strong> Guiding team DevOps decisions.",

        "sb-period": "2026-2 | 6th Semester DSM • Scrum Team",
        "sb-partner": "<i class='fas fa-handshake'></i> Partner Organization: GSW",
        "sb-problem": "Difficulty for students and professionals in structuring personalized learning paths, diagnosing their real skill level, and maintaining continuous engagement.",
        "sb-solution": "Intelligent virtual mentor powered by AI, NLP, and gamification that generates learning paths and activities from user goals or uploaded study materials (PDFs), offering adaptive feedback, AI quota tracking, and XP progression.",
        "sb-contrib-1": "<strong>Real-Time Communication (WebSockets):</strong> Replaced polling with WebSockets for level diagnosis, next-stage preparation, and quiz summaries.",
        "sb-contrib-2": "<strong>Quality & Automated Testing:</strong> Built automated test suites to validate WebSocket flows on the front end.",
        "sb-contrib-3": "<strong>Release Management:</strong> Promoted and integrated deliverables between staging (HML) and production (Main).",
        "sb-hard-1": "<strong>TypeScript & WebSockets:</strong> Asynchronous real-time bidirectional communication and automated testing.",
        "sb-hard-2": "<strong>Python, FastAPI, Qdrant & Kubernetes:</strong> AI pipeline integration, summarized context memory, and distributed architecture.",
        "sb-soft-1": "<strong>Performance & UX Focus:</strong> Eliminating polling overhead for instant user feedback.",
        "sb-soft-2": "<strong>Agile Engineering Maturity:</strong> Strict standardization of commits, branches, PRs, DoR/DoD, and releases.",

        "nf-period": "2025 - 2026 | NOC / Observability",
        "nf-partner": "<i class='fas fa-briefcase'></i> Professional Role: NOC Operations & Observability",
        "nf-problem": "Repetitive copy-pasting of Zabbix alerts, slow manual ticket creation in Movidesk, context loss across simultaneous incidents, and manual transcription of screenshot-only alerts.",
        "nf-solution": "Local-first Windows desktop application (Python 3.12 + Tkinter) paired with a Microsoft Edge extension (Manifest V3) via a secure loopback HTTP bridge. Imports up to 100 Zabbix events in 1 click, runs native offline Windows OCR (with automatic sensitive-data redaction before optional AI use), auto-fills Movidesk tickets, maintains a DPAPI-encrypted persistent queue, and generates WhatsApp, Teams, and Email updates.",
        "nf-contrib-1": "<strong>Local-First Architecture & Security:</strong> Built the Windows DPAPI-encrypted queue, token-authenticated loopback HTTP bridge, sensitive data redaction policy, and CI with pip-audit.",
        "nf-contrib-2": "<strong>Edge Extension & ITSM Automation:</strong> Created the Manifest V3 extension for Zabbix DOM capture, automated Movidesk form filling, and WhatsApp Web signing.",
        "nf-contrib-3": "<strong>Offline OCR & Shift Handover:</strong> Integrated Windows.Media.Ocr, evidence crop editor, and PDF/CSV reporting.",
        "nf-hard-1": "<strong>Python 3.12, Tkinter & Windows DPAPI/OCR:</strong> Secure desktop development, atomic disk writes, and local image processing.",
        "nf-hard-2": "<strong>JavaScript (Edge Extension MV3), Zabbix & Movidesk:</strong> Authenticated browser automation and NOC operations engineering.",
        "nf-soft-1": "<strong>Proactivity & Innovation:</strong> Identifying real 24/7 NOC pain points and autonomously building a complete solution.",
        "nf-soft-2": "<strong>Security by Design:</strong> Credential protection, strict loopback, and data anonymization.",

        "lz-period": "2025 - 2026 | NOC / Observability",
        "lz-partner": "<i class='fas fa-server'></i> Context: Monitoring Engineering & Observability",
        "lz-problem": "The need to simulate, validate, and test complex enterprise monitoring scenarios, distributed proxies, access control, and SLA tracking without risking production environments.",
        "lz-solution": "Complete Zabbix 7.0 LTS hybrid lab (Docker Compose v2, Windows Host, and Linux VMs), API-provisioned with multi-mode collection (classic/active agent, Agent 2, native MySQL/Docker), Zabbix Proxies, RBAC, TOTP MFA, webhook alert pipelines, and SLA dashboards.",
        "lz-contrib-1": "<strong>API & PowerShell Automation:</strong> Scripts for automated provisioning of hosts, templates, and triggers.",
        "lz-contrib-2": "<strong>Hybrid Architecture:</strong> Orchestration with Docker Compose, SQLite Proxy, and cross-OS agents.",
        "lz-hard-1": "<strong>Zabbix 7.0 LTS & Observabilidade:</strong> Advanced proxy setup, auto-discovery, SLA, and webhooks.",
        "lz-hard-2": "<strong>Docker, Linux & PowerShell:</strong> Infrastructure automation and sysadmin.",
        "lz-soft-1": "<strong>Technical Documentation:</strong> Comprehensive step-by-step architecture and operations guide.",
        "lz-soft-2": "<strong>Systems Thinking:</strong> Planning RBAC/MFA security and maintenance windows.",

        "gr-period": "2026 | Personal Project",
        "gr-partner": "<i class='fas fa-mobile-alt'></i> Android Mobile App (Offline-first)",
        "gr-problem": "The need to organize daily tasks, checklists, and long-term goals on a mobile device with full offline autonomy, local data privacy, and a distraction-free visual identity.",
        "gr-solution": "Android mobile app built with React Native, Expo, and TypeScript featuring task lists, Kanban boards, project folders, and daily execution views with an arcane theme.",
        "gr-contrib-1": "<strong>Full Mobile Development:</strong> Offline-first architecture, navigation, local storage, and APK build.",
        "gr-contrib-2": "<strong>Product Design & UI/UX:</strong> Visual identity, evolutionary backlog, and prototyping.",
        "gr-hard-1": "<strong>React Native, Expo & TypeScript:</strong> Cross-platform mobile development.",
        "gr-soft-1": "<strong>Product Self-Management:</strong> Clear separation between implemented MVP and future roadmap.",

        "cm-period": "2026-2 | Data Mining (FATEC SJC)",
        "cm-partner": "<i class='fas fa-brain'></i> Data Science & Generative AI",
        "cm-problem": "Analyzing a massive historical dataset (23,272 Marvel and DC Comics characters) to identify similar editorial profiles and detect extreme recurrence outliers while preserving data governance.",
        "cm-solution": "End-to-end Data Mining pipeline in Python and Jupyter Notebook combining preprocessing, feature engineering, statistical outlier detection, multivariate similarity/distance metrics, and automated aggregated interpretation via Google Gemini API (google-genai).",
        "cm-contrib-1": "<strong>Data Engineering & Mining:</strong> Cleaned 23,272 records, temporal normalization, and similarity/outlier matrices.",
        "cm-contrib-2": "<strong>LLM Integration & Governance:</strong> Used google-genai SDK sending only aggregated statistical indicators.",
        "cm-hard-1": "<strong>Python, Pandas, Scikit-Learn & Jupyter:</strong> Preprocessing, exploratory analysis, Z-score/Isolation Forest, and multivariate distance.",
        "cm-hard-2": "<strong>Google GenAI SDK:</strong> Structured prompt engineering for data analysis.",
        "cm-soft-1": "<strong>Analytical Rigor & Governance:</strong> Privacy best practices and statistical validation.",

        "hb-period": "2026 | Personal Project (2D Game Dev)",
        "hb-partner": "<i class='fas fa-gamepad'></i> Godot Engine • GDScript",
        "hb-problem": "Designing and programming a 2D action-exploration game with responsive controls, accurate physics, enemy AI, and coupled combat and prosthetic durability systems.",
        "hb-solution": "Playable vertical slice prototype (Tower of Forgotten Fighters) built in Godot Engine (GDScript), featuring a complete player state machine, combo combat with hitboxes/hurtboxes, prosthetic durability and grappling hook physics, line-of-sight enemy AI, glitch/corrosion shaders, and save/checkpoints.",
        "hb-contrib-1": "<strong>Gameplay Architecture:</strong> Full implementation of the state machine, movement physics (coyote time, dash, grapple), and combat.",
        "hb-contrib-2": "<strong>Shaders, UI & Level Design:</strong> Custom shaders, reactive HUD, procedural vector animations, and room transitions.",
        "hb-hard-1": "<strong>GDScript & Godot Engine:</strong> Event/signal-driven programming, 2D physics, shaders, and persistence.",
        "hb-soft-1": "<strong>Creativity & Systems Architecture:</strong> Modeling interdependent mechanics and visual feedback.",

        "ch-period": "2025-1 | Web Development II",
        "ch-partner": "<i class='fas fa-university'></i> Advisor: Prof. Cláudio Etelvino (FATEC SJC)",
        "ch-problem": "Slowness and inconsistency caused by manual product catalog management in small businesses, hindering quick lookups and secure access.",
        "ch-solution": "Full stack web platform for product registration, editing, search, and secure management with JWT authentication.",
        "ch-contrib-1": "<strong>Back-end:</strong> Secure JWT authentication module.",
        "ch-contrib-2": "<strong>REST API:</strong> CRUD endpoints using Node.js, Express, and Prisma ORM.",
        "ch-contrib-3": "<strong>Integration:</strong> Connecting front-end and MySQL database.",
        "ch-hard-1": "<strong>Node.js, Express, Prisma & JWT:</strong> Building authenticated RESTful APIs.",
        "ch-soft-1": "<strong>Self-management & Partnership:</strong> Task division and continuous alignment.",

        "section-knowledge-title": "Technical Skills (Hard Skills)",
        "section-knowledge-subtitle": "Core programming languages, frameworks, databases, observability tools, and architectures applied in real-world projects.",
        "cat-lang": "Programming Languages",
        "cat-front": "Front-end & Mobile",
        "cat-back": "Back-end & APIs",
        "cat-db": "Databases",
        "cat-devops": "DevOps, NOC & Cloud",
        "cat-other": "AI, Data Science & Quality",

        "section-curriculum-title": "Curriculum Information",
        "section-curriculum-subtitle": "Academic education, professional experience, technical certifications, languages, and events.",
        "curr-edu-title": "<i class='fas fa-graduation-cap'></i> Education & Professional Experience",
        "edu-1-date": "2024 - 2026 (1st to 6th Semester)",
        "edu-1-title": "B.Tech in Multiplatform Software Development (DSM)",
        "edu-1-org": "FATEC São José dos Campos – Prof. Jessen Vidal",
        "edu-1-desc": "Focused on software engineering, full stack web & mobile development, cloud computing, DevOps, relational/NoSQL databases, data mining, NLP/AI, and Scrum agile methodology (BugBusters team in 2024 and FR0M_ZER0 team in 2025-2026).",
        "exp-1-date": "2025 - Present",
        "exp-1-title": "NOC (Network Operations Center) / Observability",
        "exp-1-org": "Dataside • São José dos Campos, SP",
        "exp-1-desc": "Configuration, administration, and maintenance of Zabbix monitoring infrastructure (hosts, templates, triggers, proxies, auto-discovery, and dashboards), 24/7 monitoring of critical environments and databases, incident triage and management in Movidesk, development of operational automations (NOCFlow), and SLA/observability tracking.",
        "edu-2-date": "Complementary Education",
        "edu-2-title": "C# Programming / Technical Courses",
        "edu-2-org": "SENAI São José dos Campos",
        "edu-2-desc": "Programming logic and object-oriented C# (.NET) application development.",

        "curr-cert-title": "<i class='fas fa-certificate'></i> Certifications, Courses & Languages",
        "cert-1-box": "<strong>IT Project Management (120 hours) – Completed on Aug 4, 2025</strong><br>End-to-end systems structuring: software architecture, API documentation via Swagger, automated testing, and hands-on integration with CI/CD pipelines and Observability for scalable applications.",
        "cert-aws-box": "<strong>AWS Academy Cloud Foundations</strong> – Amazon Web Services (AWS)<br>Cloud computing fundamentals, AWS architecture, security, pricing, compute services (EC2, Lambda), storage (S3), networking (VPC), and databases.",
        "cert-inova-box": "<strong>School of Innovators (Escola de Inovadores)</strong> – INOVA CPS (Centro Paula Souza)<br>Extension course in entrepreneurship, technological innovation, business modeling, design thinking, and startup development.",
        "cert-2-box": "<strong>C# Programming (.NET)</strong> – SENAI São José dos Campos<br>C# language fundamentals, object-oriented programming, and practical problem solving.",
        "lang-title": "Languages",
        "lang-pt": "Portuguese",
        "lang-pt-lvl": "Fluent / Native",
        "lang-en": "English",
        "lang-en-lvl": "Intermediate / Technical",
        "lang-it": "Italian",
        "lang-it-lvl": "Basic",

        "curr-events-title": "<i class='fas fa-calendar-check'></i> Events & Presentations",
        "event-1-box": "<strong>Solutions Fair (Feira de Soluções) – FATEC SJC (2024 – 2026)</strong><br>Public presentation and delivery of real-world solutions developed in API projects to partner companies: <em>Smart Farming</em> (Jun 27, 2024 - BugBusters Team), <em>Inv.Sort</em> (2024-2), <em>Checkpoint</em> (Jun 17, 2025 - Necto Systems), <em>Nimbus</em> (2025-2 - Tecsus), <em>PrecedentIA</em> (Jun 25, 2026 - Xertica.ai, serving as Product Owner), and <em>Sidebrain</em> (2026-2 - GSW).",
        "event-2-box": "<strong>2nd Science & Business Connection – PIT SJC (July 2024)</strong><br>Certificate of participation in the event held at Parque de Inovação Tecnológica São José dos Campos (PIT SJC).<br><small>Issuer: Even3 • Credential ID: 18840994.82543638.6.8.88409948254363868</small>",

        "section-contact-title": "Contact Information",
        "section-contact-subtitle": "Reach out via social media, GitHub, or email.",
        "footer-text": "&copy; 2026 Academic Digital Portfolio of João Vítor Góes Gomes • FATEC SJC."
    }
};

let currentLang = 'pt';
const btnPt = document.getElementById('btn-pt');
const btnEn = document.getElementById('btn-en');

const rolesPt = [
    "Desenvolvedor Full Stack",
    "Analista de Monitoramento em NOC",
    "Estudante de DSM na FATEC SJC",
    "Entusiasta de DevOps, SRE & IA"
];
const rolesEn = [
    "Full Stack Developer",
    "NOC Monitoring Analyst",
    "DSM Student at FATEC SJC",
    "DevOps, SRE & AI Enthusiast"
];

let currentRoles = rolesPt;
let roleIndex = 0;
let typingTimeout;
let i = 0; 
let isDeleting = false;

// Pagination & Filter State (6 cards per page)
const ITEMS_PER_PAGE = 6;
let currentFilter = 'all';
let currentPage = 0;

const filterButtons = document.querySelectorAll('[data-filter]');
const allProjectCards = Array.from(document.querySelectorAll('.project-card[data-category]'));
const paginationContainer = document.getElementById('projects-pagination');
const btnPrevPage = document.getElementById('page-prev');
const btnNextPage = document.getElementById('page-next');
const pageStatus = document.getElementById('page-status');

function renderProjectsPage(scrollToSection = false) {
    const filtered = allProjectCards.filter(card => {
        const cat = card.getAttribute('data-category');
        return currentFilter === 'all' || cat === currentFilter;
    });

    const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
    currentPage = Math.max(0, Math.min(currentPage, totalPages - 1));

    const start = currentPage * ITEMS_PER_PAGE;
    const visibleSet = new Set(filtered.slice(start, start + ITEMS_PER_PAGE));

    allProjectCards.forEach(card => {
        if (visibleSet.has(card)) {
            card.hidden = false;
            card.classList.add('animate');
            card.querySelectorAll('.tech-tag, .skill-tag').forEach(t => t.classList.add('animate'));
        } else {
            card.hidden = true;
        }
    });

    if (paginationContainer) {
        paginationContainer.hidden = filtered.length <= ITEMS_PER_PAGE;
        if (pageStatus) {
            pageStatus.textContent = currentLang === 'pt'
                ? `Página ${currentPage + 1} de ${totalPages}`
                : `Page ${currentPage + 1} of ${totalPages}`;
        }
        if (btnPrevPage) btnPrevPage.disabled = currentPage === 0;
        if (btnNextPage) btnNextPage.disabled = currentPage >= totalPages - 1;
    }

    if (scrollToSection) {
        const projectsSection = document.getElementById('projects');
        if (projectsSection) {
            projectsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }
}

filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        currentFilter = btn.getAttribute('data-filter');
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentPage = 0;
        renderProjectsPage(false);
    });
});

if (btnPrevPage) {
    btnPrevPage.addEventListener('click', () => {
        currentPage--;
        renderProjectsPage(true);
    });
}

if (btnNextPage) {
    btnNextPage.addEventListener('click', () => {
        currentPage++;
        renderProjectsPage(true);
    });
}

function setLanguage(lang) {
    currentLang = lang;
    btnPt.classList.toggle('active', lang === 'pt');
    btnEn.classList.toggle('active', lang === 'en');

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (i18nData[lang][key]) {
            el.innerHTML = i18nData[lang][key];
        }
    });

    renderProjectsPage(false);

    currentRoles = lang === 'pt' ? rolesPt : rolesEn;
    roleIndex = 0;
    const terminalText = document.getElementById('terminal-text');
    if (terminalText) {
        terminalText.textContent = '';
        i = 0; 
        isDeleting = false;
        clearTimeout(typingTimeout);
        typeTerminalText();
    }
}

btnPt.addEventListener('click', () => setLanguage('pt'));
btnEn.addEventListener('click', () => setLanguage('en'));

function typeTerminalText() {
    const terminalText = document.getElementById('terminal-text');
    if (!terminalText) return;
    const currentRole = currentRoles[roleIndex];
    
    terminalText.textContent = currentRole.substring(0, i);
    let speed = 110; 
    
    if (!isDeleting && i === currentRole.length) {
        isDeleting = true; 
        speed = 3500; 
    } else if (isDeleting && i === 0) {
        isDeleting = false; 
        roleIndex = (roleIndex + 1) % currentRoles.length;
        speed = 600; 
    }
    
    i = isDeleting ? i - 1 : i + 1;
    typingTimeout = setTimeout(typeTerminalText, isDeleting ? 55 : speed);
}

// Mobile Menu
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => navLinks.classList.toggle('active'));
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => navLinks.classList.remove('active'));
    });
}

// Collapsible Project Details ("Ver detalhes")
document.querySelectorAll('[data-toggle-details]').forEach(btn => {
    btn.addEventListener('click', () => {
        const card = btn.closest('.project-card');
        if (!card) return;
        const isExpanded = card.classList.toggle('expanded');
        const key = isExpanded ? 'btn-less-details' : 'btn-more-details';
        btn.setAttribute('data-i18n', key);
        btn.innerHTML = i18nData[currentLang][key];
    });
});

// Scroll Reveal Observer
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('animate');
    });
}, { threshold: 0.05, rootMargin: "0px 0px -30px 0px" });

document.querySelectorAll('section, .project-card, .knowledge-card, .tech-tag, .skill-tag').forEach(el => observer.observe(el));

setLanguage('pt');
