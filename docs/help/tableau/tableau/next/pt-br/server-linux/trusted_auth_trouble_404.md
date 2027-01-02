---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ed1f2f907e935a34944f2cde5ca613897c3d4d14408981efa0b0a9ff39019ee5
title: HTTP 404 – Arquivo não encontrado
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server-linux/trusted_auth_trouble_404.md
canonical_url: https://help.tableau.com/v0.0/server-linux/pt-br/trusted_auth_trouble_404.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7c7c5760e1f6e126fe1191fac8275d1e5733d27960d8b1efb61a7d0314466f6d
description: Understand the HTTP 404 File Not Found error in trusted authentication.
---
[Pular para o conteúdo principal](#main-content)

# HTTP 404 – Arquivo não encontrado

Você poderá receber esse erro se o código do seu programa fizer referência a uma URL do Tableau Server que não existe. Por exemplo, o servidor Web pode construir uma URL inválida que não pode ser encontrada quando a página da Web tenta recuperá-la.

Outra causa para esse erro é se você não inseriu servidores Web confiáveis, conforme especificado em [Adicionar endereços IP confiáveis ou nomes de host ao Tableau Server](https://help.tableau.com/v0.0/server-linux/pt-br/trusted_auth_trustIP.htm). Se você já inseriu os servidores Web confiáveis, verifique se os endereços IP ou os nomes do host estão corretos.