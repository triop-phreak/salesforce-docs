---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d2aabc07044a2b33ec331ab0c5e85b1c4caafb6d33051c6093d883a10536634f
title: Incidentes de Hyper Spooling
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/rmt-incidents-hyper-spooling.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/rmt-incidents-hyper-spooling.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b6502ebcf24d1fa811a6fc7bd0e21d861900c7718a4e3a8db1efd50ae6ebf6c9
description: Understand Hyper spooling incidents triggered by low memory in RMT.
products:
  - Tableau Advanced Management
---
[Pular para o conteúdo principal](#main-content)

# Incidentes de Hyper Spooling

Os incidentes do _Spooling do Hyper_ serão registrados como um aviso quando as consultas Hyper forem colocadas em spool no disco. Normalmente, isso acontece quando não há memória disponível suficiente e o processo do Processador de dados do Tableau Server muda para spool gravando temporariamente no disco. O tópico do [Processador de dados do Tableau Server](https://help.tableau.com/current/server-linux/pt-br/data_engine2_intro.htm) descreve isso com mais detalhes na seção de uso de memória.

## Quem pode fazer isso

O administrador do Resource Monitoring Tool ou um usuário do Resource Monitoring Tool com função **Gerente de servidor/ambiente**.