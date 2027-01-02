---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9280d3d9103769640e9d2d4ac4bb56306b261d6f6bb31812cd16f9415dd18132
title: Desabilitar ou habilitar Pergunte aos dados para um site
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/ask_data_enable.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/ask_data_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 25979dcdfa8993e4887ea3c2d89eb0e0c416fe2f7ca046ff55b37628df4ecae7
description: Mudanças importantes chegando para Pergunte aos dados e Métricas
products:
  - Tableau Server
  - Tableau Cloud
---
[Pular para o conteúdo principal](#main-content)

# Desabilitar ou habilitar Pergunte aos dados para um site

**Mudanças importantes chegando para Pergunte aos dados e Métricas**

Os recursos Pergunte aos dados e Métricas do Tableau serão descontinuados no Tableau Cloud em fevereiro de 2024 e no Tableau Server versão 2024.2. Com os avanços nas tecnologias de linguagem natural, estamos desenvolvendo uma interface aprimorada que tornará mais fácil fazer perguntas sobre seus dados e ficar por dentro das mudanças. Para obter mais informações, veja [Como o Tableau AI e o Tableau Pulse estão reinventando a experiência com dados.](https://www.tableau.com/pt-br/blog/tableau-pulse-and-tableau-gpt)

Pergunte aos dados está habilitado para sites por padrão, mas os administradores do Tableau podem desabilitá-lo.

1. Vá para as configurações Gerais do site.
2. (Tableau Server somente) Na seção Criação na Web, selecione Permitir que os usuários editem pastas de trabalho em seu navegador.
3. Na seção Disponibilidade do Pergunte aos dados, escolha entre estas opções:
    
    - Habilitado permite a criação de ampliação de Pergunte aos dados para todas as fontes de dados publicadas.
    - Desabilitado oculta Pergunte aos dados em todo o site, enquanto preserva informações sobre ampliações criadas anteriormente para que possam ser restauradas se Pergunte aos dados for reativado.