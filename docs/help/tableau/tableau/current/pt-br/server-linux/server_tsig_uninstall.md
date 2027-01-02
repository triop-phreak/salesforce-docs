---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 11c0be8918df52b49c6b88329aa40d863015c17e45085fb74332af45f60869ac
title: Desinstalar o Tableau Server Independent Gateway
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/server_tsig_uninstall.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/server_tsig_uninstall.htm
source_site: help.tableau.com
content_type: documentation
content_hash: eefa9f0e653de869243aa6b68ea03e6b08884c4b62f23021d910d99c9b281fa7
description: Uninstall Tableau Server Independent Gateway.
products:
  - Tableau Advanced Management
---
[Pular para o conteúdo principal](#main-content)

# Desinstalar o Tableau Server Independent Gateway

Este tópico orienta você no processo de desinstalação do Tableau Server Independent Gateway.

## Desinstalando o Independent Gateway

A desinstalação do Independent Gateway é um processo de duas etapas:

1. Desabilite a instância de Independent Gateway no Tableau Server usando o TSM.
    
    Para desabilitar o Independent Gateway no Tableau Server, execute este comando no prompt de comando do nó inicial do Tableau Server:
    
    tsm topology external-services gateway disable
2. Desinstale a instância do Independent Gateway que você está atualizando do computador em que ela está sendo executada.
    
    Para desinstalar o Independent Gateway de um computadorm com Linux, execute o roteiro `tableau-tsig-obliterate` no diretório `/opt/tableau/tableau_tsig/packaged/scripts.<version_code>`. Isso removerá totalmente o Independent Gateway do computador.
    
    sudo /opt/tableau/tableau\_tsig/packages/scripts.<version\_code>/tableau-tsig-obliterate -y -y -y

Para desinstalar uma instância do Independent Gateway, remova-a do cluster de servidores usando o TSM e, em seguida, após o Tableau Server estiver totalmente reconfigurado, desinstale o Independent Gateway do computador em que foi instalado. Quando você usa o TSM para remover a instância do Tableau Server, o TSM não envia mais comunicações para a instância do Independent Gateway, portanto, o Independent Gateway não tem conhecimento de nenhuma alteração de configuração, porém continua a responder com base na última configuração conhecida, e o Tableau Server continua a aceitar essas respostas. Você também precisa remover a instância do Independent Gateway do computador em que ela está sendo executada.