---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 3d519fdc6a9cffd8130a2bc53246adb6f0903e4d8f0fe577ac5dd5eeefc93fa8
title: Introdução a recursos adicionais
collection: architect
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/architect/next/pt-br/fundamentals/guides/get-started-additional-resources.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/pt-br/fundamentals/guide/get-started-additional-resources.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 7f203f8c79046d5f86c3974fbb733c3ddc495003603f418cd6a23416f45e2ba8
products:
  - Fundamentos
  - Architect Site Content Repo
---
# Introdução a recursos adicionais

Esta seção fornece uma compreensão de como aplicar práticas recomendadas e padrões de design em recursos da Salesforce Platform, incluindo Fluxos, Apex e ferramentas relacionadas.

## Estrutura assíncrona baseada em etapas

## Recursos adicionais

O [Step-Based Aysnc Framework](https://staging.architect.salesforce.com/docs/architect/pt-br/fundamentals/guide/step-based-async-framework) é um Processing Framework para executar trabalhos assíncronos com um número arbitrário de etapas. Este artigo abrange três áreas essenciais que cada arquiteto deve dominar:

- **Agendamento e invocação**: Usa Fluxo agendado e Apex invocável para orquestrar, acionar e controlar a execução com verificações de ambiente e tratamento de falhas.
- **Design e flexibilidade de passos**: Define uma interface de etapa reutilizável com suporte para Apex, Fluxo, processamento baseado no cursor e padrões configuráveis, como sinalizadores de recurso e etapas sem operação.
- **Orquestração e mecanismo de execução**: Aproveita um Processador de etapa para sequenciar, executar, tentar novamente e gerenciar etapas com registro centralizado e controle de ciclo de vida.

Este artigo fornece uma estrutura assíncrona baseada em etapas escalonável para o Salesforce que divide processos complexos em etapas modulares e executáveis de modo independente com orquestração centralizada, registro e desempenho de alto volume.

## Sincronização de dados do Salesforce

O [Step-Based Aysnc Framework](https://staging.architect.salesforce.com/docs/architect/pt-br/fundamentals/guide/data-synchronization) é a parte principal da funcionalidade do Salesforce CRM analytics.É a plataforma nativa de inteligência de negócios do ecossistema para painéis interativos e percepções conduzidas por IA – facilita a movimentação de dados bidirecional perfeita com sistemas externos por meio de duas funcionalidades principais: SyncOut e SyncIn. O CRM Analytics SyncOut envia dados de objeto do Salesforce para plataformas externas, oferecendo suporte a modos de Captura de dados de alteração completa e incremental (CDC) junto com rastreamento de exclusão permanente integrado para manter a integridade absoluta dos dados a jusante. Concluindo o loop, o CRM Analytics SyncIn captura dados externos de volta para objetos do Salesforce, aproveitando a API em massa 2.0 para ingerir de modo confiável e eficiente conjuntos de dados de alto volume para uso operacional imediato. Este documento explica como o padrão funciona, quando usá-lo e como começar, usando o Snowflake como um exemplo concreto de trabalho.

## Virtualização de dados do Salesforce

O [Step-Based Aysnc Framework](https://staging.architect.salesforce.com/docs/architect/pt-br/fundamentals/guide/data-virtualization) é um padrão de arquitetura de integração que permite que o Salesforce consulte dados diretamente de sistemas externos em tempo de execução, sem copiar nem replicar esses dados para o armazenamento do Salesforce.Em vez de mover dados para o Salesforce, ele permite que o Salesforce consulte dados diretamente em sua fonte, em tempo de execução, sem replicação. Os usuários veem dados externos ativos por meio de interfaces padrão do Salesforce. Os dados nunca saem de sua página inicial de autoridade. Este documento explica como o padrão funciona, quando usá-lo e como começar, usando o Snowflake como um exemplo concreto de trabalho

## Padrões arquitetônicos para o Field Service: Otimizar o compartilhamento e a visibilidade do prestador de serviço em escala

Padrões [arquitetônicos para o Field Service: Otimizar o compartilhamento e a visibilidade de prestadores de serviço em escala](https://staging.architect.salesforce.com/docs/architect/pt-br/fundamentals/guide/field-service-contractor-sharing-patterns) compara dois padrões arquitetônicos para gerenciar redes de prestadores de serviço externos no Salesforce Field Service: **compartilhamento baseado em território** e **compartilhamento baseado em conta**. Este guia abrange:

- **Personas contratadas**: Contratados nomeados, Empresas de prestadores de serviço e Trabalhadores ocasionais e como cada personalidade moldará a arquitetura de compartilhamento apropriada.
- **Compartilhamento baseado em território**: Usar territórios de serviço dedicados como o limite de segurança principal e os prós e os contras de escalabilidade dessa abordagem em escala.
- **Compartilhamento baseado em conta**: Desacoplar a visibilidade da geografia usando regras de compartilhamento baseadas em critérios, habilitando um pool de recursos unificado entre prestadores de serviço e técnicos internos.
- **Quadro de Decisão**: Uma árvore de decisão e uma matriz de comparação para escolher o padrão certo com base na sobreposição competitiva e na exclusividade geográfica.

Ajuda os arquitetos a equilibrar a segurança da plataforma com o desempenho de agendamento enquanto cria uma base que é dimensionável com o Agentforce e o Data Cloud.
