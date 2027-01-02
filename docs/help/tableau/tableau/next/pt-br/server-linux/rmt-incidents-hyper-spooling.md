---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 239c3539828ac13b6c582c12977b4c0a944ef52f78ac55ea8a6859f637612d8f
title: Incidentes de Hyper Spooling
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server-linux/rmt-incidents-hyper-spooling.md
canonical_url: https://help.tableau.com/v0.0/server-linux/pt-br/rmt-incidents-hyper-spooling.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c7155a7cb213693e51689462a21dc4a3ad1d85701302c022cb96fda83d7d2214
description: Understand Hyper spooling incidents triggered by low memory in RMT.
products:
  - Tableau Advanced Management
---
[Pular para o conteúdo principal](#main-content)

# Incidentes de Hyper Spooling

Os incidentes do _Spooling do Hyper_ serão registrados como um aviso quando as consultas Hyper forem colocadas em spool no disco. Normalmente, isso acontece quando não há memória disponível suficiente e o processo do Processador de dados do Tableau Server muda para spool gravando temporariamente no disco. O tópico do [Processador de dados do Tableau Server](https://help.tableau.com/v0.0/server-linux/pt-br/data_engine2_intro.htm) descreve isso com mais detalhes na seção de uso de memória.

## Quem pode fazer isso

O administrador do Resource Monitoring Tool ou um usuário do Resource Monitoring Tool com função **Gerente de servidor/ambiente**.