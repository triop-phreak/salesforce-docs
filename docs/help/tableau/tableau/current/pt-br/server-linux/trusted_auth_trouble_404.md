---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2ce6e9a9d5ad1b50cb2ef96109b393d1934f1f9797883b001de50ef680960912
title: HTTP 404 – Arquivo não encontrado
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/trusted_auth_trouble_404.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/trusted_auth_trouble_404.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f4b6852c1ebb5bb0cc38fc88aa92a64978a60254a0e9eab00b3fdb02e60c0082
description: Understand the HTTP 404 File Not Found error in trusted authentication.
---
[Pular para o conteúdo principal](#main-content)

# HTTP 404 – Arquivo não encontrado

Você poderá receber esse erro se o código do seu programa fizer referência a uma URL do Tableau Server que não existe. Por exemplo, o servidor Web pode construir uma URL inválida que não pode ser encontrada quando a página da Web tenta recuperá-la.

Outra causa para esse erro é se você não inseriu servidores Web confiáveis, conforme especificado em [Adicionar endereços IP confiáveis ou nomes de host ao Tableau Server](https://help.tableau.com/current/server-linux/pt-br/trusted_auth_trustIP.htm). Se você já inseriu os servidores Web confiáveis, verifique se os endereços IP ou os nomes do host estão corretos.