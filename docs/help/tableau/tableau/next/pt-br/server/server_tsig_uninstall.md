---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1e9da80e0abfd552116a2f63779aeafd9c281f670184dcb98fe79598f3f8689b
title: Desinstalar o Tableau Server Independent Gateway
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server/server_tsig_uninstall.md
canonical_url: https://help.tableau.com/v0.0/server/pt-br/server_tsig_uninstall.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 87657266978af969f15a3d7930088eaa8a6a0a66915928bda1ac9aec0cb36feb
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
    
    Para desinstalar o Independent Gateway de um computador com Windows, execute o programa de instalação e selecione Desinstalar. Quando o programa de instalação termina, o Independent Gateway foi desinstalado.

Para desinstalar uma instância do Independent Gateway, remova-a do cluster de servidores usando o TSM e, em seguida, após o Tableau Server estiver totalmente reconfigurado, desinstale o Independent Gateway do computador em que foi instalado. Quando você usa o TSM para remover a instância do Tableau Server, o TSM não envia mais comunicações para a instância do Independent Gateway, portanto, o Independent Gateway não tem conhecimento de nenhuma alteração de configuração, porém continua a responder com base na última configuração conhecida, e o Tableau Server continua a aceitar essas respostas. Você também precisa remover a instância do Independent Gateway do computador em que ela está sendo executada.