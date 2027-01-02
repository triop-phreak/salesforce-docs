---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5ff7a5ff85705d7cb63fadb372280eb95b692d0f522f84914b54a79f1b176023
title: Manter um ambiente distribuído
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server/distrib_maint.md
canonical_url: https://help.tableau.com/v0.0/server/pt-br/distrib_maint.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 23941e72131c5ad4c068be1ead6a2757ac1e01de08cf509caf9045de09494ff9
description: Maintain a distributed Tableau Server environment from the initial node or TSM.
---
[Pular para o conteúdo principal](#main-content)

# Manter um ambiente distribuído

Após configurar um nó inicial e um ou mais nós adicionais para uma instalação distribuída, é possível executar todas as configurações e atualizações subsequentes a partir do nó inicial usando o TSM CLI, ou a partir de qualquer computador que usa um navegador e a interface do TSM Web.

Ao instalar nós adicionais, eles são incluído pelo nome do computador. Se o nome do computador de um nó for alterado, será necessário remover e reinstalar o nó. Para obter detalhes sobre a remoção de um nó, consulte [Remover um nó](https://help.tableau.com/v0.0/server/pt-br/distrib_worker_remove.htm).

Você pode monitorar o status do cluster do Tableau Server na página de status do TSM. Consulte [Exibir o status de processos do servidor](https://help.tableau.com/v0.0/server/pt-br/service_viewstatus.htm) para obter detalhes.

É interessante manter algumas ações adicionais no ambiente distribuído, entre elas:

## Outros artigos nesta seção