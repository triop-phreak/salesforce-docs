---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 009a77d982da6f86df2eab875acfa5537ec1bb8c096a3219d3ed8a26a104b4b5
title: Reiniciar o Tableau Server de vários nós
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/distrib_server_restart.md
canonical_url: https://help.tableau.com/current/server/pt-br/distrib_server_restart.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 871ac172e456030f5243defb5618b5aec9c7b02a3ba4d3ef67007922411e5acd
description: Restart the computers in a multi-node Tableau Server installation in the correct order.
---
[Pular para o conteúdo principal](#main-content)

# Reiniciar o Tableau Server de vários nós

Reiniciar os computadores que executam uma instalação de vários nós do Tableau Server requer que você siga algumas etapas específicas.

Para reiniciar computadores executando uma instalação de vários nós do Tableau Server:

1. Interrompa o Tableau Server. Para fazer isso:
    
    1. No nó inicial, abra um prompt de comando como um administrador.
    2. Execute este comando tsm:
        
        tsm stop
    3. Aguarde até que Tableau Server seja interrompido.
2. Reinicie os computadores de nós adicionais. Esses são todos os outros computadores, _exceto_ o que está executando o Controlador do TSM.
3. Aguarde até que cada um dos computadores de nó adicional seja completamente reiniciado, incluindo os processos do Tableau Services Manager (TSM) instalados aqui.
4. Reinicie o computador de nó inicial (o computador executando o Controlador do TSM). Quando ele for completamente reiniciado e o Tableau Server estiver em execução, as conexões para cada nó adicional devem ser restauradas.