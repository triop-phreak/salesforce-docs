---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 449cd985ba0464f3d36e67238d3f84a99c5042edcb0a03716f2116652ac2b1c9
title: Atualização de vários nós - Executar instalação em cada nó
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server/server-upgrade-baseline-multinode-setup-add-nodes.md
canonical_url: https://help.tableau.com/v0.0/server/pt-br/server-upgrade-baseline-multinode-setup-add-nodes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4a8fd21084f5f43c2daa8a7e5bba583c987672c9067e5b4b74d838795764cdaf
description: Run Setup on each additional node during a multi-node Tableau Server upgrade.
---
[Pular para o conteúdo principal](#main-content)

# Atualização de vários nós - Executar instalação em cada nó

## Executar a instalação

Em cada nó adicional, acesse a pasta na qual você copiou o programa de instalação do Tableau Server e execute-o como fez no nó inicial. Isso instalará a nova versão do Tableau Server em cada nó, lado a lado com a versão existente em execução.

Quando a instalação for concluída em cada nó adicional, a última página do programa de instalação o informa que a atualização não foi terminada. Certifique-se de que a opção Iniciar o script de atualização automaticamente _não_ esteja selecionada e clique em OK para fechar a janela de instalação. Você executará o script de atualização após a nova versão ser instalada em todos os nós.

Continue a [Atualização de vários nós - Executar script de atualização](https://help.tableau.com/v0.0/server/pt-br/server-upgrade-baseline-multinode-run-script.htm).