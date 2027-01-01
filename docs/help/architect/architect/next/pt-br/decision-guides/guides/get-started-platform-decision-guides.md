---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 53bcb04f8742a9f7f03083e3a40e32aa35fd1cda19c85e4cffd502a419644064
title: Introdução aos guias de decisão da plataforma
collection: architect
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/architect/next/pt-br/decision-guides/guides/get-started-platform-decision-guides.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/pt-br/decision-guides/guide/get-started-platform-decision-guides.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 4fcbd11889fce870fe594eb0ad318c92cba2e027268d6c6bd8e3760fa4762e58
products:
  - Guias de decisão
  - Architect Site Content Repo
---
# Introdução aos guias de decisão da plataforma

Esta seção fornece orientação prática para tomar decisões arquitetônicas essenciais sobre os recursos da Salesforce Platform. Ele abrange processamento assíncrono, eventos acionados por registro, criação de formulário, automação de fluxo de trabalho agente e tradicional, arquitetura conduzida por evento e estruturas assíncronas baseadas em etapa para ajudar os arquitetos a projetar soluções de plataforma escalonáveis, manejáveis e de alto desempenho.

---

## Processamento assíncrono

O [Processamento assíncrono](https://staging.architect.salesforce.com/docs/architect/pt-br/decision-guides/guide/async-processing) fornece orientação sobre ferramentas e abordagens para operações assíncronas no Salesforce:

- **Ferramentas de processamento assíncrono**: Comparação de Apex enfileirável, Apex agendado, acionadores de evento de plataforma, captura de dados de alteração, caminho agendado (depois de fluxos de confirmação) e caminho assíncrono (fluxos acionados por registro), com orientação sobre casos de uso apropriados.
- **Processamento assíncrono no lado do servidor**: Padrões para operações de banco de dados de execução longa, chamadas externas e processamento de registro de grande volume.
- **Processamento assíncrono do lado do cliente**: Técnicas como Chamadas de continuação do Apex e processamento assíncrono no lado do cliente que podem ser executadas em navegadores ou aplicativos móveis.
- **Quadro de Decisão**: Considere a validação de caso de uso, a escalabilidade, a compreensão de quando as transações são verdadeiramente assíncronas, o monitoramento e o tratamento de eventos de carga extrema.
- **Práticas recomendadas e antipadrões**: Orientação para o uso adequado, incluindo integrações de saída, monitoramento e evitar armadilhas comuns.

Permite que os arquitetos implementem padrões assíncronos escalonáveis, confiáveis e mantidos, evitando armadilhas que comprometem o desempenho.

---

## Formulários de construção

O [Building Forms](https://staging.architect.salesforce.com/docs/architect/pt-br/decision-guides/guide/build-forms) orienta os arquitetos sobre as opções de criação de formulário do Salesforce:

- **Fórmulas de construção**: Comparação de Formulários dinâmicos, Fluxo de tela, OmniStudio, Fluxo de tela com Componentes da Web Lightning (LWC) e LWC, incluindo habilidades e considerações de licenciamento.
- **Quadro de Decisão**: Considere o impacto do objeto, o escopo do formulário, a navegação, o local (aplicativo, dispositivo móvel, Web), a UX e a automação de teste.
- **Orientação de seleção de ferramentas**: Recomendações de layouts de registro simples a assistentes de várias páginas e formulários voltados para o cliente com marca.
- **Padrões de combinação**: Orientação para combinar ferramentas, por exemplo, navegação de Fluxo de tela com estilo do LWC.
- **Recursos avançados**: Aprofunde-se em recursos e limitações para informar a escolha de ferramentas.

Ajuda os arquitetos a selecionar a abordagem de criação de formulário certa para seus requisitos de UX, funcional e de integração específicos.

---

## Determinação da automação de fluxo de trabalho agente e tradicional

[Determining Agentic and Traditional Workflow Automation](https://staging.architect.salesforce.com/docs/architect/pt-br/decision-guides/guide/determining-agentic-vs-traditional-workflow-automation.html) fornece uma estrutura para escolher entre automação tradicional e Agentforce usando a estrutura Densidade de orquestração:

- **Orquestração Densidade Estrutura**: Avalia a complexidade da automação com base no caminho de execução (totalmente especificável vs. não especificável), na complexidade da meta (tarefa única vs. metas concorrentes) e na combinação de modalidades (entrada estruturada vs. multimodal).
- **Paisagem do produto**: Comparação de fluxos, Apex, Agentforce, Agent Script, Agentforce Grid, Agentforce Operations e MuleSoft para diferentes cenários de automação.
- **Matriz de seleção de densidade**: Mapeie os níveis de densidade da orquestração (baixo, médio e alto) para padrões arquitetônicos, da automação acionada por registro à orquestração híbrida ao determinismo guiado com o script do agente.
- **Quadro de Decisão**: Processo de avaliação sequencial – inspecione primeiro o caminho de execução, depois a complexidade da meta e depois a combinação de modalidades – para determinar a ferramenta certa.
- **Usar orientação de caso**: Recomendações específicas para automação tradicional (baseada em regras, determinística), Agentforce Grid (tarefas de IA em massa), orquestração híbrida (processos complexos de ponta a ponta) e Agent Script (pontos de entrada não estruturados com necessidades de raciocínio).

Permite que os arquitetos tomem decisões bem informadas em todo o espectro de automação, equilibrando os recursos de raciocínio com controle determinístico para soluções escalonáveis, auditáveis e manejáveis.

---

## Arquitetura conduzida por evento

A [Arquitetura conduzida por evento](https://staging.architect.salesforce.com/docs/architect/pt-br/decision-guides/guide/event-driven) fornece um guia abrangente para ferramentas e padrões do Salesforce Eventing:

- **Ferramentas para Eventos**: Visão geral de Eventos de plataforma, Captura de dados de alteração, API Pub/Sub, MuleSoft Anypoint, API de streaming e considerações de integração.
- **Padrões conduzidos por evento**: Inclui padrões de publicação/assinatura, efetuação, mensagens passadas, streaming e enfileiramento para vários casos de uso conduzidos por evento.
- **Integração com MuleSoft**: Usar conectores do Anypoint (Pub/Sub, JMS, Kafka, Solace, MQ, MQTT, AMQP) para arquiteturas empresariais.
- **Eventos de plataforma e captura de dados de alteração**: Orientação sobre mecanismos preferenciais para publicar alterações de registro e campo, com migração de Eventos PushTopic/Generic.
- **Padrões de implementação**: Práticas recomendadas para escalabilidade, consistência, tratamento de erros e monitoramento.

Permite que os arquitetos projetem sistemas escalonáveis conduzidos por evento quase em tempo real que conectam vários sistemas de modo eficiente.

---

## Estrutura assíncrona baseada em etapas

O [Step-Based Async Framework](https://staging.architect.salesforce.com/docs/architect/pt-br/decision-guides/guide/step-based-async-framework) fornece uma estrutura para processamento de trabalho assíncrono modular e escalável:

- **Arquitetura de estrutura**: Os componentes incluem Apex enfileirável, finalizadores, fluxo agendado, cursores do Apex, ações invocáveis e integrações do Slack.
- **Processamento baseado em etapas**: Divide o trabalho em etapas independentes que podem ser executadas, tentadas novamente e reiniciadas com governança compartilhada e visibilidade operacional.
- **Orientação de Aplicação**: Padrões para interface de etapa, Processador de etapa, Camada invocável do Apex, tratamento de atraso e notificações.
- **Práticas recomendadas**: Recomendado quando a maioria das informações existe no CRM, para cargas de trabalho de alto volume e processamento de registro hierárquico ou baseado em árvore; orientação sobre quando não usar.
- **Recursos empresariais**: Governança, conformidade, estado distribuído, rastreamento de progresso, monitoramento de SLA, diagnóstico de falha e registro em nível de auditoria.

Fornece aos arquitetos uma alternativa escalonável a trabalhos em lote monolíticos e chamadas assíncronas encadeadas, oferecendo suporte a cargas de trabalho do Salesforce de alto volume com transparência operacional total.

---

## Automação acionada por registro

A [Automação acionada por registro](https://staging.architect.salesforce.com/docs/architect/pt-br/decision-guides/guide/record-triggered) fornece a estrutura para projetar a automação acionada por registro na Salesforce Platform:

- **Seleção de ferramentas**: Quando usar o Fluxo acionado por registro versus acionadores do Apex, guiado pela densidade de automação (baixo, médio, alto) e pela matriz de seleção de densidade.
- **Densidade de automação**: Como avaliar a quantidade de automação, o volume de registros e a disseminação de dependência para escolher Fluxo, fluxo híbrido (Fluxo com Apex invocável) ou acionadores do Apex.
- **Ponto de entrada e governança**: Um ponto de entrada por objeto do Salesforce; orientação sobre condições de entrada, controle de recursão e execução ordenada.
- **Invocação assíncrona**: Quando e como invocar processos assíncronos de fluxos acionados por registro ou Apex, com cuidado em relação ao tratamento de erros e limites do regulador.
- **Práticas recomendadas**: Padrões para massificação, design de Fluxo híbrido – Apex e evitar armadilhas comuns na automação do acionador.

Permite que os arquitetos projetem automação acionada por registro dimensionável, manejável e de desempenho alinhada aos padrões de plataforma.
