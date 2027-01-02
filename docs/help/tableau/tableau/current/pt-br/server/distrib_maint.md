---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1ffbd0cbe88aa0b8d90af06b152d642fde8a419b215a5d81c7000a774bfddbff
title: Manter um ambiente distribuído
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/distrib_maint.md
canonical_url: https://help.tableau.com/current/server/pt-br/distrib_maint.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a0da2ca8ef0ddd3762616af6f6793e129d4c484271424a3bb1d302385ddfffa1
description: Maintain a distributed Tableau Server environment from the initial node or TSM.
---
[Pular para o conteúdo principal](#main-content)

# Manter um ambiente distribuído

Após configurar um nó inicial e um ou mais nós adicionais para uma instalação distribuída, é possível executar todas as configurações e atualizações subsequentes a partir do nó inicial usando o TSM CLI, ou a partir de qualquer computador que usa um navegador e a interface do TSM Web.

Ao instalar nós adicionais, eles são incluído pelo nome do computador. Se o nome do computador de um nó for alterado, será necessário remover e reinstalar o nó. Para obter detalhes sobre a remoção de um nó, consulte [Remover um nó](https://help.tableau.com/current/server/pt-br/distrib_worker_remove.htm).

Você pode monitorar o status do cluster do Tableau Server na página de status do TSM. Consulte [Exibir o status de processos do servidor](https://help.tableau.com/current/server/pt-br/service_viewstatus.htm) para obter detalhes.

É interessante manter algumas ações adicionais no ambiente distribuído, entre elas:

## Outros artigos nesta seção