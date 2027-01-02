---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9345941946e7edf9c1cb591acd3cdfe02dcbd511a540ab3f1bc9ec60fbfc2e5f
title: Erro na comunicação com o servidor (403)
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/trusted_auth_trouble_vizql.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/trusted_auth_trouble_vizql.htm
source_site: help.tableau.com
content_type: documentation
content_hash: de885fcdd33c76e6fce8990d4daf4b1c29026701b6917785dfac2dbcb4d97226
description: Resolve the server communication error 403 during trusted authentication.
---
[Pular para o conteúdo principal](#main-content)

# Erro na comunicação com o servidor (403)

Se o Tableau Server estiver configurado para a autenticação confiável, é possível que esse erro apareça após abrir uma nova exibição em um navegador e tentar navegar de volta para as exibições abertas anteriormente.

O Tableau Server fornece proteção contra a reutilização não autorizada de sessões VizQL por meio das [Opções do tsm configuration set](https://help.tableau.com/current/server-linux/pt-br/cli_configuration-set_tsm.htm) `vizqlserver.protect_sessions`, definidas como `true` por padrão. Como o Tableau Server é configurado para autenticação confiável, você pode não precisar deste nível de proteção Para desabilitar essa opção, você pode usar as [Opções do tsm configuration set](https://help.tableau.com/current/server-linux/pt-br/cli_configuration-set_tsm.htm) para mudá-la `vizqlserver.protect_sessions` para `false`. A partir de 2024.2.0, o Tableau Server sempre impede que sessões VizQL sejam reutilizadas depois da saída do usuário original.