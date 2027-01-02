---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 498510a8960d4e666584a1b2f0311538c521ed98c54fcb522210c2354cf9fb51
title: Erro de cookie de terceiros
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server-linux/trusted_auth_trouble_cookie.md
canonical_url: https://help.tableau.com/v0.0/server-linux/pt-br/trusted_auth_trouble_cookie.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3cf99e184a9253632ce4b53df21d7e5d76298df459f25c36bc9887131936dfc0
description: Resolve third-party and first-party cookie restriction errors.
---
[Pular para o conteúdo principal](#main-content)

# Erro de restrição de cookie

Quando um usuário entra no Tableau Server, um cookie de sessão é armazenado em seu navegador local. O cookie armazenado é a forma como o Tableau Server mantém que o usuário que entrou foi autenticado e pode acessar o servidor. Como o cookie é definido com o mesmo domínio ou subdomínio que a barra de endereços do navegador, ele é considerado um cookie primário. Se o navegador de um usuário estiver configurado para bloquear cookies primários, ele não conseguirá entrar no Tableau Server.

Quando um usuário entra no Tableau Server por meio de uma exibição inserida, ou em um ambiente em que a autenticação confiável tenha sido configurada, o mesmo acontece: um cookie é armazenado. Nesse caso, entretanto, o navegador trata o cookie como um cookie de terceiros. Isso acontece porque o cookie é definido com um domínio que é diferente daquele mostrado na barra de endereços do navegador. Se o navegador da web do usuário estiver configurado para bloquear cookies de terceiros, a autenticação no Tableau Server falhará. Para evitar que isso ocorra, os navegadores da web devem ser configurados para permitir cookies de terceiros.