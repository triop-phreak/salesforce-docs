---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 72d9053b79f73c831549d5e5929434e21ffe269825ee850a967214563d2d1e9a
title: Introdução aos fundamentos
collection: architect
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/architect/next/pt-br/fundamentals/guides/get-started-fundamentals.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/pt-br/fundamentals/guide/get-started-fundamentals.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 67abed6a85e47efbfe57e3bd1a0755c682029a2bf9b5258dba47a1e056546ba3
products:
  - Fundamentos
  - Architect Site Content Repo
---
# Introdução aos fundamentos

Esta seção fornece o Knowledge essencial para entender como a Salesforce Platform funciona no seu núcleo. Quer você seja novo na arquitetura do Salesforce ou queira aprofundar sua compreensão, esses artigos fundamentais ajudarão você a criar uma base arquitetônica sólida.

## Arquitetura da Salesforce Platform

[As noções básicas de arquitetura](https://staging.architect.salesforce.com/docs/architect/pt-br/fundamentals/guide/architecture-basics) são o ponto de partida para entender como arquivar soluções na Salesforce Platform. Este artigo abrange três áreas essenciais que cada arquiteto deve dominar:

- **Operações**: Saiba como o Salesforce define e controla transações por meio de limites do controlador e contextos de execução. Entenda a ordem de execução da plataforma e como ela garante a integridade dos dados em todas as operações de banco de dados.

- **Metadata Versus Data**: Descubra a distinção crítica entre metadados e dados e como isso afeta o ciclo de vida do aplicativo, do desenvolvimento de sandbox à implantação de produção e ao gerenciamento de pacote.

- **APIs da plataforma**: Explore as várias APIs da Salesforce Platform disponíveis, entenda quando usar cada uma e saiba como planejar o controle de versões e manutenção da API.

Comece com este artigo para desenvolver sua compreensão fundamental de como a plataforma gerencia recursos, impõe limites e fornece APIs para desenvolvimento de aplicativos.

## A Salesforce Platform – Transformada para amanhã

[A Salesforce Platform – Transformed for Tomorrow](https://staging.architect.salesforce.com/docs/architect/pt-br/fundamentals/guide/platform-transformation) documenta a transformação abrangente que remodelou a arquitetura da plataforma do Salesforce. Este whitepaper detalhado explora:

- **Arquitetura de plataforma moderna**: Descubra como o Salesforce evoluiu de uma arquitetura monolítica para uma estrutura com serviços independentes, com suporte a aplicativos desenvolvidos com IA e experiências agentes.

- **Infraestrutura Hyperforce**: Aprenda sobre a infraestrutura de próxima geração do Salesforce que opera em vários provedores de nuvem pública, fornecendo escalabilidade aprimorada, conformidade e recursos de residência de dados.

- **Princípios arquitetônicos**: Entenda os seis princípios centrais que orientam o desenvolvimento da plataforma: Enterprise-Grade Trust, design multitenant, arquitetura orientada por metadados, abordagem API First, sistemas abertos e interoperáveis e recursos de agência.

- Camadas de **plataforma**: Explore as camadas interconectadas que compõem a moderna Salesforce Platform, da infraestrutura à experiência do usuário, e como elas funcionam juntas para oferecer funcionalidades de negócios abrangentes.

Este artigo é uma leitura essencial para entender como o Salesforce se posicionou para o futuro dos aplicativos corporativos, particularmente na era da IA e das arquiteturas nativas da nuvem.

## Arquitetura de multilocatário de plataforma

A [Platform Multitenant Architecture](https://staging.architect.salesforce.com/docs/architect/pt-br/fundamentals/guide/platform-multitenant-architecture) fornece uma visão técnica aprofundada de como a Salesforce Platform oferece experiências confiáveis, dimensionáveis e personalizáveis. Este artigo explica:

- **Multitenant Design**: Entenda como um único banco de dados compartilhado e esquema isolam com segurança dados, metadados e lógica de negócios específicos do locatário para centenas de milhares de organizações.

- **A Camada de Dados da Plataforma**: Explore o Dicionário universal de dados (UDD), colunas flexíveis, sistemas de indexação e como a plataforma armazena metadados e dados de modo eficiente.

- **Desenvolvimento de aplicativo**: Saiba mais sobre o suporte da plataforma para abordagens de desenvolvimento sem código, com baixo código e com código profissional, incluindo ferramentas baseadas em navegador, APIs, idiomas de consulta e Apex.

- **Processamento interno**: Descubra como a plataforma lida com consultas, pesquisas, operações em massa, modificações de esquema e isolamento de vários locatários para garantir o desempenho e a segurança ideais.

Este resumo técnico é inestimável para arquitetos que precisam entender os mecanismos subjacentes que tornam a Salesforce Platform escalonável, segura e personalizável.

## Arquitetura de compartilhamento de plataforma

A [Arquitetura de compartilhamento de plataforma](https://staging.architect.salesforce.com/docs/architect/pt-br/fundamentals/guide/platform-sharing-architecture) é seu guia abrangente para arquitetar modelos de acesso a dados seguros. Este documento abrange:

- **Compartilhamento de componentes**: Aprenda sobre todos os componentes que compõem o modelo de compartilhamento, incluindo perfis, conjuntos de permissões, hierarquias de papéis, padrões para toda a organização, regras de compartilhamento, equipes, territórios e muito mais.

- **Cenários de implementação**: Explore cenários do cliente do mundo real e como diferentes componentes de compartilhamento funcionam juntos para atender aos requisitos complexos de acesso a dados.

- **Práticas recomendadas**: Entenda as considerações para grandes volumes de dados, discrepâncias de propriedade, gerenciamento de território e como planejar alterações organizacionais.

- **Solução de problemas**: Siga uma abordagem sistemática para diagnosticar por que os usuários podem ou não podem acessar registros e aprender a resolver problemas comuns do modelo de compartilhamento.

Quer você esteja projetando um novo modelo de compartilhamento ou otimizando um existente, este guia fornece o Knowledge necessário para criar arquiteturas de acesso a dados seguras, flexíveis e mantidas.

---

Esses quatro artigos formam a base do Knowledge de arquitetura da Salesforce Platform. Recomendamos lê-los em ordem, começando com as Noções básicas de Arquitetura, para desenvolver sua compreensão progressivamente de conceitos fundamentais a padrões arquitetônicos avançados.
