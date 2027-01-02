---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 573059e621a33686e9c2255d3ed724682d95fd9d0ccb3569c5ba0d6bafa64bd2
title: Acessar sites diretamente de clientes conectados
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/to_connected_clients.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/to_connected_clients.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bdb164f6edc364723172543569f9530b29bfd6fa6f18d4f75ffbe6cd4527f4d5
description: Manage direct access to sites from connected Tableau clients.
---
[Pular para o conteúdo principal](#main-content)

# Acessar sites de clientes conectados

Por padrão, o Tableau Server permite que os usuários acessem o site diretamente de um _cliente_ do Tableau. Ele permite este acesso após o usuário fornecer as credenciais pela primeira vez que fizer logon por meio do cliente. Neste caso, um cliente é um aplicativo ou serviço do Tableau que pode trocar informações com o Tableau Server. Exemplos de clientes do Tableau incluem Tableau Desktop, Tableau Prep Builder e Tableau Mobile.

O Tableau Server estabelece um _cliente conectado_ ao criar um token de atualização seguro que identifica exclusivamente um usuário quando esse usuário faz logon no cliente.