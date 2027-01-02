---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d451c1415d2e63e3651789753298d0231c13815c663af407f8460f44401f455c
title: Reiniciar o Tableau Server de vários nós
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server-linux/distrib_server_restart.md
canonical_url: https://help.tableau.com/v0.0/server-linux/pt-br/distrib_server_restart.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6f81b137cda4884b1002872d9577d92ae555cbcf94c03b879f1338f82b29375e
description: Restart the computers in a multi-node Tableau Server installation in the correct order.
---
[Pular para o conteúdo principal](#main-content)

# Reiniciar o Tableau Server de vários nós

Reiniciar os computadores que executam uma instalação de vários nós do Tableau Server requer que você siga algumas etapas específicas.

Para reiniciar computadores executando uma instalação de vários nós do Tableau Server:

1. Interrompa o Tableau Server. Para fazer isso:
    
    1. No nó inicial, abra uma sessão do terminal.
    2. Execute este comando tsm:
        
        tsm stop
    3. Aguarde até que Tableau Server seja interrompido.
2. Reinicie os computadores de nós adicionais. Esses são todos os outros computadores, _exceto_ o que está executando o Controlador do TSM.
3. Aguarde até que cada um dos computadores de nó adicional seja completamente reiniciado, incluindo os processos do Tableau Services Manager (TSM) instalados aqui.
4. Reinicie o computador de nó inicial (o computador executando o Controlador do TSM). Quando ele for completamente reiniciado e o Tableau Server estiver em execução, as conexões para cada nó adicional devem ser restauradas.