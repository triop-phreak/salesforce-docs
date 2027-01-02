---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3bee1bb15091c31653b8a0b006aa2a99041e2c06c9f3e0c8942ab78c55af4794
title: HTTP 404 – Arquivo não encontrado
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/trusted_auth_trouble_404.md
canonical_url: https://help.tableau.com/current/server/pt-br/trusted_auth_trouble_404.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 059b765b7234fc5c3d50ee0b710fa6c7ca53024559666e21f64aa1314569654e
description: Understand the HTTP 404 File Not Found error in trusted authentication.
---
[Pular para o conteúdo principal](#main-content)

# HTTP 404 – Arquivo não encontrado

Você poderá receber esse erro se o código do seu programa fizer referência a uma URL do Tableau Server que não existe. Por exemplo, o servidor Web pode construir uma URL inválida que não pode ser encontrada quando a página da Web tenta recuperá-la.

Outra causa para esse erro é se você não inseriu servidores Web confiáveis, conforme especificado em [Adicionar endereços IP confiáveis ou nomes de host ao Tableau Server](https://help.tableau.com/current/server/pt-br/trusted_auth_trustIP.htm). Se você já inseriu os servidores Web confiáveis, verifique se os endereços IP ou os nomes do host estão corretos.