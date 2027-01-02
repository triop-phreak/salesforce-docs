---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cb565f81986e5b7f357a43d341176bbaea544c8b379ee6cb5aeba9b841be53ac
title: Erro na comunicação com o servidor (403)
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server/trusted_auth_trouble_vizql.md
canonical_url: https://help.tableau.com/v0.0/server/pt-br/trusted_auth_trouble_vizql.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fe6c3a5eacae4765b6f7b169e4523b39c67282dd0a01c00017774e80adcf6ad3
description: Resolve the server communication error 403 during trusted authentication.
---
[Pular para o conteúdo principal](#main-content)

# Erro na comunicação com o servidor (403)

Se o Tableau Server estiver configurado para a autenticação confiável, é possível que esse erro apareça após abrir uma nova exibição em um navegador e tentar navegar de volta para as exibições abertas anteriormente.

O Tableau Server fornece proteção contra a reutilização não autorizada de sessões VizQL por meio das [Opções do tsm configuration set](https://help.tableau.com/v0.0/server/pt-br/cli_configuration-set_tsm.htm) `vizqlserver.protect_sessions`, definidas como `true` por padrão. Como o Tableau Server é configurado para autenticação confiável, você pode não precisar deste nível de proteção Para desabilitar essa opção, você pode usar as [Opções do tsm configuration set](https://help.tableau.com/v0.0/server/pt-br/cli_configuration-set_tsm.htm) para mudá-la `vizqlserver.protect_sessions` para `false`. A partir de 2024.2.0, o Tableau Server sempre impede que sessões VizQL sejam reutilizadas depois da saída do usuário original.