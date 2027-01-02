---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e82f69f11c13892b7748ccf6c6e34a534a0c4a0ad6c870b770e7afb520152c2c
title: Incidentes de Hyper Spooling
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server/rmt-incidents-hyper-spooling.md
canonical_url: https://help.tableau.com/v0.0/server/pt-br/rmt-incidents-hyper-spooling.htm
source_site: help.tableau.com
content_type: documentation
content_hash: eeba96c56bf5dd6a922a206723a92eabe3ca4901281b3336635da446a959e576
description: Understand Hyper spooling incidents triggered by low memory in RMT.
products:
  - Tableau Advanced Management
---
[Pular para o conteúdo principal](#main-content)

# Incidentes de Hyper Spooling

Os incidentes do _Spooling do Hyper_ serão registrados como um aviso quando as consultas Hyper forem colocadas em spool no disco. Normalmente, isso acontece quando não há memória disponível suficiente e o processo do Processador de dados do Tableau Server muda para spool gravando temporariamente no disco. O tópico do [Processador de dados do Tableau Server](https://help.tableau.com/v0.0/server/pt-br/data_engine2_intro.htm) descreve isso com mais detalhes na seção de uso de memória.

## Quem pode fazer isso

O administrador do Resource Monitoring Tool ou um usuário do Resource Monitoring Tool com função **Gerente de servidor/ambiente**.