---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 036d68824d25bac55bc3496b739ae2c1fdd9f9e78408e96920443d9f669ce5e0
title: Criar uma História com dados do Tableau (somente em inglês)
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/data_stories.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/data_stories.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5b6b343ef8c47616e9bcd72bb5a0d7a770a494f393e230a083146cd8d0f9d423
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Criar uma História com dados do Tableau (somente em inglês)

**Mudanças importantes para Histórias de dados do Tableau**

As Histórias de dados do Tableau serão descontinuadas em Tableau Desktop, Tableau Cloud e Tableau Server em janeiro de 2025 (2025.1). Com os avanços nas tecnologias de linguagem natural, estamos desenvolvendo uma interface aprimorada que tornará mais fácil fazer perguntas sobre seus dados e ficar por dentro das mudanças. Para obter mais informações, veja [Como o Tableau Pulse com tecnologia Tableau AI está reimaginando a experiência de dados](https://www.tableau.com/pt-br/blog/tableau-pulse-and-tableau-ai)

Se você já escreveu um resumo executivo do painel do Tableau, então sabe que pode ser demorado. Leva tempo para escolher quais insights compartilhar, e você precisa reescrever seus resumos toda vez que os dados são atualizados. As Histórias com dados do Tableau geram automaticamente insights narrativos em seu painel, economizando tempo e apresentando insights relevantes. Conforme você explora as visualizações em seu painel, as histórias escritas pelo ajuste do Histórias de dados, permitindo que você se aprofunde nos dados e identifique insights importantes mais rapidamente.

De onde você já está trabalhando no Tableau, pode adicionar rapidamente o objeto Histórias com dados ao seu painel. E você pode personalizar os termos e métricas usados em sua história, para que Histórias de dados falem o idioma usado pela sua empresa.

Hoje, você pode escrever e visualizar uma história de dados do Tableau em qualquer lugar que usar o Tableau. Depois de criar sua história, você também poderá visualizar sua História com dados no Tableau Mobile. No entanto, as Histórias com dados não serão incluídas se você exportar seu painel, por exemplo, para um PDF.

## Entender como as histórias de dados lidam com os dados

Para escrever histórias de dados, o Tableau usa um serviço hospedado em seu ambiente Tableau Cloud ou Tableau Server. Quando você [Adicionar Histórias com dados do Tableau a um painel](https://help.tableau.com/current/public/desktop/pt-br/data_stories_create.htm) ou visualizar uma história de dados em um painel, o Tableau envia os dados da planilha associados ao ambiente ao qual você está conectado (ou seja, seu site do Tableau Cloud ou sua instância do Tableau Server), usando os padrões de segurança descritos em [Segurança na nuvem](https://help.tableau.com/current/online/pt-br/to_security.htm) e [Segurança no Tableau Server](https://help.tableau.com/current/server/pt-br/security.htm). Histórias com dados podem ser gravadas e visualizadas de qualquer lugar que você usar o Tableau.

## Saiba como as Histórias com dados são gravadas

As Histórias com dados do Tableau foram desenvolvidas com geração de linguagem natural (NLG) baseada em regras. As Histórias com dados realizam análises automatizadas para determinar fatos relevantes e precisos sobre os dados subjacentes, desde cálculos básicos até estatísticas mais avançadas. Para gravar uma história, as Histórias com dados usam uma biblioteca de modelos de linguagem predefinidos para sintetizar esses fatos em informações de linguagem natural. As Histórias com dados processam esses modelos em tempo de execução, usando os dados de resumo mais atualizados da planilha do Tableau à qual estão conectados. Você pode aproveitar o [recurso de linguagem personalizado](https://help.tableau.com/current/pro/desktop/pt-br/data_stories_customize.htm) para gerar seus próprios modelos de linguagem, adicionar funções e definir regras de negócios, ajudando você a criar uma História com dados mais relevante e contextual.

**Observação:** as Histórias com dados não usam IA generativa, modelos de linguagem grandes (LLMs) ou aprendizado de máquina para gravar informações e histórias.

## Gerenciar histórias de dados para seu site

Os administradores do Tableau podem escolher se as Histórias com dados do Tableau estão disponíveis para o site. O Histórias de dados está ativado por padrão.

1. Entre no site do Tableau.
2. No painel esquerdo, escolha **Configurações**.
3. Na guia **Geral**, role até a seção **Disponibilidade de histórias com dados**.
4. Escolha se deseja **Ativar** ou **Desativar** Histórias com dados.

**Observação:** se as Histórias com dados estiverem desativadas, reativar o recurso restaurará as Histórias com dados que já estavam nos painéis.

## Outros artigos nesta seção