---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 68bf5bd4f8bbe8e10a6455006d420c8980126f66b3a4f76c879d20821afcee92
title: Governança de custo e tomada de decisão – Padrões
collection: architect
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/architect/next/pt-br/well-architected/guides/resource-and-cost-optimization-governance-patterns.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/pt-br/well-architected/guide/resource-and-cost-optimization-governance-patterns.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: adc131c594ad3b5efbbb947b3af29d97ef73ecf4c0be333d002d938e98387a99
products:
  - Estrutura bem arquitetada
  - Architect Site Content Repo
---
# Governança de custo e tomada de decisão – Padrões

Saiba mais sobre [Otimização de recursos e custos](https://staging.architect.salesforce.com/docs/architect/pt-br/well-architected/guide/resource-and-cost-optimization.html) bem arquitetados → [Monitoramento e governança de custos](https://staging.architect.salesforce.com/docs/architect/pt-br/well-architected/guide/resource-and-cost-optimization.html#cost-monitoring-and-governance)

## Monitoramento e visibilidade de custo

**Padrões**

| Onde procurar | Qual é a boa aparência |
| --- | --- |
| **Configuração** → Configurações da empresa → Visão geral do sistema<br>**Relatórios & Painéis** → Pasta de Utilização de Custo | ✅ Padrão:**** Crie um painel executivo mostrando o investimento anual do Salesforce de US$ 2,1 milhões distribuído em 1.200 licenças (68% ativas semanalmente), armazenamento de 450 GB (72% de capacidade) e 15 sandboxes (11 usados ativamente)<br>✅ Painel revela oportunidade de otimização de US$ 400 mil em licenças inativas e sandboxes não utilizados por meio de métricas operacionais |
| **Relatórios & Painéis** → Painel de Investimento<br>**Configuração** → Informações sobre a empresa | ✅ Padrão:**** Os painéis de investimento mostram o gasto por unidade de negócios ou centro de custos, custos de sandbox e ambiente por equipe de desenvolvimento, custos de produto complementares com métricas de utilização<br>✅ Gasto do projeto com base em tendências de crescimento atuais que permitem discussões de alocação e responsabilidade de orçamento |

**Anti-Padrões**

| Onde procurar | Qual é a aparência ruim |
| --- | --- |
| **Sistema de Contabilidade** → Somente registros de fatura | ⚡️ **Anti-Padrão**: A equipe financeira tem visibilidade da fatura mostrando o gasto total, mas nenhuma métrica operacional revelando padrões de utilização ou oportunidades de otimização<br>⚡️ Não é possível identificar licenças inativas, sandboxes não utilizados ou resíduos de capacidade sem painéis operacionais |

## Controles e alerta de orçamento

**Padrões**

| Onde procurar | Qual é a boa aparência |
| --- | --- |
| **Relatórios e painéis** → Alertas de orçamento de licença<br>**Configuração** → Alocações de licença | ✅ Padrão:**** Orçamentos de licença estabelecem metas de alocação por departamento com alertas ao se aproximar da capacidade<br>✅ Evite provisionamento não controlado criando excedentes orçamentais detectados apenas no momento da renovação por meio de Proactive Monitoring |
| **Configuração** → Uso do armazenamento → Regras de alerta<br>**Fluxo** → Automação de aviso de armazenamento | ✅ Padrão:**** Acionadores de alerta automatizados com utilização de armazenamento de 70% fornecendo quatro meses de processamento para implementar a estratégia de arquivamento antes de atingir os limites<br>✅ Evita a exclusão de dados de emergência ou encargos excedentes por meio de notificação proativa com tempo de resposta adequado |
| **Visão geral do sistema** → Alertas de uso da API<br>**Monitoramento de evento** → Avisos de limite de API | ✅ Padrão:**** Orçamentos de API rastreiam o consumo em relação aos limites com alertas em limites de utilização de exemplo, como 70% e 85%<br>✅ Habilite a otimização proativa em vez de respostas de emergência reativas após os limites causarem falhas de integração ou interrupção do usuário |
| **Configuração** → Gerenciamento de sandbox → Controles de orçamento<br>**Fluxo** → Aprovação de solicitação de sandbox | ✅ Padrão:**** Orçamentos de sandbox controlam a proliferação do ambiente por meio de limites de alocação e processos de aprovação para ambientes adicionais<br>✅ Impedir que as equipes criem ambientes temporários ilimitados que passem para o status permanente sem justificativa |

**Anti-Padrões**

| Onde procurar | Qual é a aparência ruim |
| --- | --- |
| **Sem controles orçamentais** → Despesas não controladas | ⚡️ **Anti-Padrão**: Sem orçamentos de licença ou fluxos de trabalho de aprovação permitindo provisionamento ilimitado entre departamentos sem visibilidade de padrões de gasto<br>Excedentes de orçamento descobertos na renovação quando o gasto agregado excede o investimento planejado em 30-40% devido ao crescimento não controlado |
| **Sem alertas de armazenamento** → Excedentes reativos | ⚡️ **Anti-Padrão**: Excedente de armazenamento descoberto durante a negociação de renovação exigindo compra imediata a precificação premium sem tempo para avaliação de arquivamento<br>⚡️ Aviso antecipado ausente que permitiria a implementação de arquivamento antes de excedentes ocorrerem, resultando em custos 2-3x maiores |

## Alocação de custo e recarregamento

**Padrões**

| Onde procurar | Qual é a boa aparência |
| --- | --- |
| **Relatórios & Painéis** → Showback Report<br>**Relatórios** → Custo por unidade de negócios | ✅ Padrão:**** O relatório de showback trimestral mostra que o Sales Cloud consome 45% do investimento em licenças, o Service Cloud 30% e as operações 25%<br>✅ Permite discussão executiva sobre se a distribuição de investimento está alinhada a prioridades de valor de negócios e áreas de foco estratégicas |
| **Sistema financeiro** → Alocação de recarga<br>**Relatórios** → Alocação de Custo do Departamento | ✅ Padrão:**** As regras de alocação distribuem os custos adequadamente: custos de licença por atribuição do departamento do usuário, custos de sandbox por equipe de desenvolvimento proprietária<br>✅ Custos de integração alocados pelo processo de negócios que consome serviços de integração, custos de desenvolvimento solicitando a fonte de financiamento do projeto |
| **Relatórios & Painéis** → Relatório de custo de sandbox<br>**Configuração** → Uso de sandbox por equipe | ✅ Padrão:**** Custos de sandbox e ambiente alocados pela equipe de desenvolvimento proprietária criando responsabilidade direta para gerenciamento de ambiente<br>✅ As equipes veem seu investimento em sandbox habilitando decisões informadas sobre solicitações de ambiente e gerenciamento de ciclo de vida |

**Anti-Padrões**

| Onde procurar | Qual é a aparência ruim |
| --- | --- |
| **Somente orçamento de TI** → Sem visibilidade da unidade de negócios | ⚡️ **Anti-Padrão**: Todos os custos do Salesforce alocados ao orçamento de TI sem visibilidade da unidade de negócios<br>⚡️ As partes interessadas da empresa tratam a plataforma como "gratuita" e fazem solicitações sem discussões de priorização de investimento ou consciência de custo |
| **Sem atribuição de uso** → Não é possível otimizar | ⚡️ **Anti-Padrão**: Total de gastos visíveis, mas sem atribuição a unidades de negócios, projetos ou equipes, tornando as decisões de otimização impossíveis<br>⚡️ Não é possível identificar quais investimentos geram valor e quais consomem orçamento sem retornos proporcionais |

## FinOps e cultura com conhecimento em custo

**Padrões**

| Onde procurar | Qual é a boa aparência |
| --- | --- |
| **Colaboração** → Equipe FinOps<br>**Reuniões** → Revisão de custo mensal | ✅ Padrão:**** A colaboração interfuncional entre partes interessadas financeiras, de arquitetura e de negócios garante que as decisões de custo considerem o valor dos negócios juntamente com o impacto dos gastos<br>✅ A FinOps traz conhecimento financeiro para discussões de arquitetura e compreensão técnica para planejamento de orçamento criando decisões equilibradas |
| **Calendário** → Avaliações de otimização<br>**Processo** → Ritmos normais | ✅ Padrão:**** Ritmo de otimização contínua com análise de anomalia mensal, auditoria de utilização trimestral e avaliação de TCO abrangente anual<br>✅ Ciclos de revisão regulares impedem o desvio de custos e validam se o crescimento do gasto corresponde ao crescimento do valor dos negócios por meio de análise sistemática |
| **Ferramentas** → Calculadora de Custo de Licença<br>**Arquitetura** → Modelos TCO | ✅ Padrão:**** A equipe FinOps fornece aos arquitetos uma calculadora de custo de licença mostrando implicações de TCO de diferentes seleções de tipo de licença<br>✅ Ativa decisões de design sensíveis ao custo durante a fase de arquitetura em vez de descobrir custos após a implantação quando as alterações são caras |
| **Training** → Programa de Conhecimento de Custo<br>**Documentação** → Diretrizes de impacto no custo | ✅ Padrão:**** A educação de conscientização de custo garante que as equipes entendam como as decisões arquitetônicas afetam o custo total de propriedade<br>✅ Os arquitetos projetam soluções melhores equilibrando capacidade e investimento; os desenvolvedores escrevem automação mais eficiente respeitando os limites do controlador e o consumo da API |
| **Automação** → Scripts de monitoramento de custo<br>**Painéis** → Relatórios gerados automaticamente | ✅ Padrão:**** O monitoramento automatizado de relatórios de utilização, oportunidades de otimização e gasto reduz o esforço manual<br>✅ Escalas com complexidade organizacional sem crescimento linear do número de funcionários, permitindo a conscientização de custo em toda a crescente pegada de plataforma |

**Anti-Padrões**

| Onde procurar | Qual é a aparência ruim |
| --- | --- |
| **Apenas Anual** → Sem Loop de Feedback | ⚡️ **Anti-Padrão**: Visibilidade de custo limitada a discussões de renovação anual sem loop de feedback<br>As equipes de arquitetura não podem entender nem otimizar padrões de gasto durante a fase de design quando as alterações são menos caras |
| **Decisões isoladas** → Sem entrada interfuncional | ⚡️ **Anti-Padrão**: Decisões de arquitetura tomadas sem contribuição financeira, decisões de orçamento tomadas sem compreensão técnica<br>⚡️ Resultados em soluções que excedem orçamento sem justificativa de negócios ou cortes de orçamento que eliminam recursos que fornecem valor crítico |
| **Sem custo educação** → Decisões não informadas | ⚡️ **Anti-Padrão**: As equipes tomam decisões arquitetônicas sem entender as implicações de custo porque não há treinamento ou visibilidade<br>Acúmula resíduos por meio de milhares de microdecisões que individualmente parecem pequenas, mas compõem um gasto significativo |

## Integração de custo de análise de arquitetura

**Padrões**

| Onde procurar | Qual é a boa aparência |
| --- | --- |
| **Documentação** → Arquitetura Registro de Decisão<br>**Processo** → Modelo de ADR | ✅ Padrão:**** O registro de Decisão de arquitetura para o portal de clientes inclui a análise de licença: 10 mil usuários externos com licenças da Comunidade de clientes Plus (US$ 6 por usuário mensalmente = US$ 720 mil anualmente)<br>✅ Compara com aplicativo da Web personalizado com integração à API (US$ 250 mil inicial + US$ 50 mil de manutenção anual), recomendando aplicativo personalizado com reembolso de dois anos |
| **Governance** → Conselho de Revisão de Arquitetura<br>**Processo** → Critérios de análise de custo | ✅ Padrão:**** O Conselho de revisão da arquitetura inclui uma perspectiva de custo junto com requisitos funcionais e não funcionais que produzem decisões de investimento mais alinhadas<br>✅ Custo é uma entrada para decisões arquitetônicas que garantem que as organizações investam adequadamente em recursos importantes enquanto evitam desperdício |
| **Documentação** → Seção Custo ADR<br>**Modelos** → Projeção de TCO | ✅ Padrão:**** Inclua a avaliação de impacto de custo em Registros de decisão de arquitetura documentando as principais opções de design<br>✅ Exigir projeção de TCO para soluções que excedem limites de investimento definidos (US$ 100 mil ou apólice organizacional) com pressuposições documentadas |
| **Processo** → Revisão de impacto da licença<br>**Arquitetura** → Análise de recursos premium | ✅ Padrão:**** Avaliar implicações de licença durante o design de soluções, determinando se o design requer licenças ou complementos premium<br>✅ Avalie as implicações de custo de integração antes de confirmar padrões que afetam os requisitos de licença de API ou middleware |

**Anti-Padrões**

| Onde procurar | Qual é a aparência ruim |
| --- | --- |
| **Sem consideração de custo** → Redesenho de emergência | ⚡️ **Anti-Padrão**: Arquitetura projetada sem consideração de custo, descobrindo no planejamento de implementação que a abordagem proposta requer investimento anual de US$ 720 mil<br>⚡️ Causa o novo design de emergência sob pressão de tempo com resultados inferiores em comparação ao design sensível ao custo desde o início |
| **Descoberta de custo pós-design** → Esforço desperdiçado | ⚡️ **Anti-Padrão**: Arquitetura concluída antes de a análise de custo revelar que a abordagem excede o orçamento por três vezes<br>⚡️ Esforço de design desperdiçado e entrega atrasada enquanto a equipe reprojetava dentro das restrições de orçamento que eram conhecidas desde o início do projeto |

## Criar vs. comprar estrutura de decisão

**Padrões**

| Onde procurar | Qual é a boa aparência |
| --- | --- |
| **AppExchange** → Avaliação da solução<br>**Análise** → Comparação de TCO | ✅ Padrão:**** Avaliação da solução de geração de documentos: Opção do AppExchange a US$ 15 por usuário por mês (US$ 18 mil por ano para 100 usuários) versus desenvolvimento personalizado a US$ 80 mil em compilação inicial + US$ 15 mil em manutenção anual<br>✅ AppExchange falha mesmo em 5 anos com implantação mais rápida e menor risco para a capacidade de commodity |
| **AppExchange** → Estratégico vs Commodity<br>**Arquitetura** → Classificação de capacidade | ✅ Padrão:**** Recursos de mercadoria (geração de documentos, assinatura eletrônica, enriquecimento de endereços) comprados do AppExchange em que as soluções estão maduras e com críticas fortes<br>✅ Algoritmo de precificação proprietário fornecendo vantagem competitiva criada personalizada com controle total sobre o roteiro e a diferenciação |
| **Spreadsheet** → Modelo de TCO de 3-5 anos<br>**Análise** → Projeção de custo | ✅ Padrão:**** Crie modelos de TCO projetando custos totais de 3-5 anos revelando um panorama de investimento completo além das despesas iniciais<br>✅ AppExchange carrega assinatura anual composta, mas inclui manutenção; personalizado requer desenvolvimento único mais 15-20% de manutenção anual |
| **Análise de Integração** → Personalizado vs. Plataforma<br>**TCO** → Comparação de integração | ✅ Padrão:**** Desenvolvimento de integração personalizado: Criação inicial de US$ 150 mil + manutenção anual de US$ 30 mil + curva de aprendizado da equipe versus licença do MuleSoft: US$ 75 mil anuais + entrega de integração mais rápida<br>✅ O MuleSoft fornece padrões reutilizáveis em todas as integrações, reduzindo o custo por integração conforme o portfólio cresce |
| **Documentação** → Construir vs. Comprar ADR<br>**Processo** → Estrutura de avaliação | ✅ Padrão:**** Documentos do registro de Decisão de arquitetura compõem vs. compram avaliação com o valor estratégico de pontuação da matriz de ponderação, TCO, cronograma, funcionalidade e custos de saída<br>✅ Cria uma trilha de auditoria para reavaliação futura quando os requisitos evoluem ou o panorama do fornecedor muda |

**Anti-Padrões**

| Onde procurar | Qual é a aparência ruim |
| --- | --- |
| **Sempre Construir** → Desenvolvimento desperdiçado | ⚡️ **Anti-Padrão**: Criar uma solução de geração de documento personalizada porque "temos desenvolvedores disponíveis" sem modelar TCO de cinco anos<br>⚡️ O AppExchange oferece melhor valor para funcionalidades de commodities; desenvolvimento personalizado desperdiça capacidade em funcionalidades não diferenciadas |
| **Comprar sempre** → Diferenciação ausente | ⚡️ **Anti-Padrão**: Comprar todas as funcionalidades do AppExchange incluindo diferenciacionadores estratégicos porque "mais rápido para implantar"<br>Concorrentes que usam as mesmas soluções do AppExchange obtêm as mesmas capacidades, eliminando vantagem competitiva do investimento na plataforma |
| **Decisão da reunião única** → Sem análise | ⚡️ **Anti-Padrão**: Criar vs. comprar a decisão tomada em uma única reunião com base na comparação de custo inicial sem avaliação ou documentação sistemática<br>⚡️ Avaliação de valor estratégica ausente, projeção de TCO, requisitos de linha do tempo, avaliação de capacidade e análise de custo de saída |
| **Modelo de custo incompleto** → Custos ocultos | ⚡️ **Anti-Padrão**: Criar integração personalizada porque "já temos desenvolvedores" sem modelar carga de manutenção de cinco anos<br>A manutenção geralmente consome 15-20% do custo de desenvolvimento inicial anualmente, além do esforço de compatibilidade da plataforma não visível na decisão inicial |

## Avaliação sistemática da estrutura de decisão

**Padrões**

| Onde procurar | Qual é a boa aparência |
| --- | --- |
| **Processo** → Avaliação estratégica de valor<br>**Análise** → Matriz de diferenciação | ✅ Padrão:**** Sistematize as decisões de criação vs. compra por meio de avaliação consistente, evitando decisões ad-hoc com base em análise incompleta<br>✅ Avalie primeiro o valor estratégico: diferenciadores competitivos principais garantem investimento personalizado; recursos de commodities favorecem a compra de soluções comprovadas a um custo total menor |
| **AppExchange** → Revisão de maturidade da solução<br>**Análise** → Verificação de estabilidade do fornecedor | ✅ Padrão:**** Avaliar as opções disponíveis do AppExchange revisando a maturidade da solução, as classificações dos clientes, a estabilidade do ISV, o alinhamento dos recursos e os modelos de precificação<br>✅ Soluções imaturas com poucos clientes apresentam maior risco; priorize soluções comprovadas com revisões fortes e financeiros estáveis do fornecedor |
| **Spreadsheet** → Análise de sensibilidade<br>**TCO** → Documentação de pressupostos | ✅ Padrão:**** Modelo de TCO de 3-5 anos para opções viáveis, incluindo todas as categorias de custo: licenças/assinaturas, esforço de implementação, carga de manutenção, desenvolvimento de aprimoramento, compatibilidade da plataforma<br>✅ Usar planilha habilitando a análise de confidencialidade em pressuposições mostrando como os resultados mudam se as taxas de crescimento ou a utilização diferem das projeções |
| **Timeline** → Análise de tempo de mercado<br>**Estratégia** → Avaliação do tempo para o valor | ✅ Padrão:**** Avalie os requisitos de linha do tempo mostrando que o desenvolvimento personalizado requer meses a anos, dependendo da complexidade, enquanto o AppExchange é implementado em semanas<br>✅ O momento do mercado pode levar à decisão de comprar, apesar do maior custo de longo prazo, quando pressão competitiva ou oportunidade de negócio exigem capacidade imediata |
| **Análise** → Avaliação do custo de saída<br>**Risco** → Avaliação de bloqueio do fornecedor | ✅ Padrão:**** Avaliar os custos de saída e o risco de concentração do fornecedor perguntando como é difícil alternar se a opção escolhida for inadequada<br>✅ Considere o risco de aquisição ou descontinuação do fornecedor e a portabilidade da solução se os requisitos mudarem, preferindo menores custos de saída fornecendo flexibilidade estratégica |
| **Capacidade** → Avaliação honesta<br>**Equipe** → Revisão da capacidade de manutenção | ✅ Padrão:**** Considere a funcionalidade organizacional avaliando honestamente se as soluções personalizadas podem ser mantidas em longo prazo<br>✅ Soluções personalizadas exigem conhecimento interno contínuo para manutenção e evolução; as organizações que não têm essa funcionalidade devem comprar, apesar do custo potencialmente maior |

**Anti-Padrões**

| Onde procurar | Qual é a aparência ruim |
| --- | --- |
| **Nenhum quadro** → Decisões inconsistentes | ⚡️ **Anti-Padrão**: As decisões de criação vs. compra variam de acordo com as preferências da equipe de projeto sem critérios de avaliação consistentes<br>⚡️ Algumas equipes sempre criam, outras sempre compram, criando inconsistência arquitetônica e investimento total não ideal em toda a plataforma |
| **Construir tudo** → Esforço Individual | ⚡️ **Anti-Padrão**: Criar tudo personalizado porque "queremos controle" sem distinguir entre recursos de commodity e diferenciadores estratégicos<br>⚡️ Capacidade de desenvolvimento de resíduos em funcionalidades não diferenciadas que soluções maduras do AppExchange fornecem a um custo total menor |
| **Apenas custo inicial** → Análise incompleta | ⚡️ **Anti-Padrão**: Decisão baseada apenas na comparação de custo inicial: "O AppExchange custa US$ 20 mil, a compilação personalizada custa US$ 15 mil, então vamos construir"<br>⚡️ TCO de 3-5 anos ausente mostrando solução personalizada custa US$ 15 mil inicial + US$ 3 mil manutenção anual enquanto o AppExchange inclui toda a manutenção na assinatura |
| **Capacidade optimista** → Manutenção com falha | ⚡️ **Anti-Padrão**: Escolher o desenvolvimento personalizado presumindo que a equipe possa manter a solução apesar de não ter capacidade ou conhecimento atual<br>⚡️ O débito técnico se acumula à medida que a manutenção é adiada; a solução eventualmente se torna insustentável exigindo uma substituição cara |
