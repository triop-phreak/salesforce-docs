---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 17420f1d4d1aff9a31f9b5d9c62be64ca232de2639c7dbd8f3cfd9f2af400d3c
title: HTTP 404 – Arquivo não encontrado
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server/trusted_auth_trouble_404.md
canonical_url: https://help.tableau.com/v0.0/server/pt-br/trusted_auth_trouble_404.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 83e5ee8c66012bb3c8c86404a22761652bf35b1eab0dab09dee7cae8a75b5aba
description: Understand the HTTP 404 File Not Found error in trusted authentication.
---
[Pular para o conteúdo principal](#main-content)

# HTTP 404 – Arquivo não encontrado

Você poderá receber esse erro se o código do seu programa fizer referência a uma URL do Tableau Server que não existe. Por exemplo, o servidor Web pode construir uma URL inválida que não pode ser encontrada quando a página da Web tenta recuperá-la.

Outra causa para esse erro é se você não inseriu servidores Web confiáveis, conforme especificado em [Adicionar endereços IP confiáveis ou nomes de host ao Tableau Server](https://help.tableau.com/v0.0/server/pt-br/trusted_auth_trustIP.htm). Se você já inseriu os servidores Web confiáveis, verifique se os endereços IP ou os nomes do host estão corretos.