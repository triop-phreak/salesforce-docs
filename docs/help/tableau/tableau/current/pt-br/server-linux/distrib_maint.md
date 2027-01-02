---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b48a176adde527b82f98cc00a94abf9aabb6a35eecc7f0232f9f931b9ccfdb35
title: Manter um ambiente distribuído
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/distrib_maint.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/distrib_maint.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b86da1d7ea86ae356482ea5f834bc3428791072220ca77486bc7fb34008ebdde
description: Maintain a distributed Tableau Server environment from the initial node or TSM.
---
[Pular para o conteúdo principal](#main-content)

# Manter um ambiente distribuído

Após configurar um nó inicial e um ou mais nós adicionais para uma instalação distribuída, é possível executar todas as configurações e atualizações subsequentes a partir do nó inicial usando o TSM CLI, ou a partir de qualquer computador que usa um navegador e a interface do TSM Web.

Ao instalar nós adicionais, eles são incluído pelo nome do computador. Se o nome do computador de um nó for alterado, será necessário remover e reinstalar o nó. Para obter detalhes sobre a remoção de um nó, consulte [Remover um nó](https://help.tableau.com/current/server-linux/pt-br/distrib_worker_remove.htm).

Você pode monitorar o status do cluster do Tableau Server na página de status do TSM. Consulte [Exibir o status de processos do servidor](https://help.tableau.com/current/server-linux/pt-br/service_viewstatus.htm) para obter detalhes.

É interessante manter algumas ações adicionais no ambiente distribuído, entre elas:

## Outros artigos nesta seção