---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e111605395fdff50475a7875c72571d0fdd41af58bc153f8fc6d559d5d83aa45
title: Sobre Resource Monitoring Tool
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/rmt-intro.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/rmt-intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8c52f46443e7532f9dbe843eaa48ba99aea306c206ad80df18ba9753eda1226d
description: Overview of the Tableau Resource Monitoring Tool for monitoring server health.
products:
  - Tableau Advanced Management
---
[Pular para o conteúdo principal](#main-content)

# Sobre Resource Monitoring Tool do Tableau

Este documento fornece uma visão geral do Resource Monitoring Tool do Tableau.

## O que é Resource Monitoring Tool?

A Resource Monitoring Tool é uma ferramenta que pode ser usada para monitorar a integridade e o desempenho do Tableau Server. Ela coleta dados do Tableau Server e fornece uma análise abrangente da integridade do Tableau Server. Usando essa ferramenta, é possível identificar a causa da lentidão nos tempos de carregamento, falhas de extração e outros problemas críticos. Para usar o Resource Monitoring Tool, você deve ter o Advanced Management ativado em seu servidor. Para obter mais informações sobre o Advanced Management, consulte [Sobre o Tableau Advanced Management no Tableau Server](https://help.tableau.com/current/server-linux/pt-br/itm_intro.htm).

O Resource Monitoring Tool tem dois componentes principais: Resource Monitoring Tool Server (Servidor RMT) e Agente.

- O Servidor RMT é onde os dados do Tableau Server são agrupados e fornecidos por meio de uma interface da Web. Aqui também é onde você pode configurar, monitorar e analisar a integridade e o desempenho do Tableau Server.
- Um agente é executado em cada um dos nós no cluster do Tableau para monitorar o desempenho e a atividade. O diagrama a seguir ilustra a interação entre um nó do Tableau Server e o Servidor RMT do nó.

![Um diagrama que ilustra a transmissão de métricas de hardware, métricas de uso e desempenho, e seus nomes amigáveis e estruturas de dados correspondentes de um servidor mestre para um nó.](/tableau/current/pt-br/server-linux/pt-br/Img/rmt-data-flows-linux.png)

## Outros artigos nesta seção