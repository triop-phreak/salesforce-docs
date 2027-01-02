---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d1984494ad3011aad1e5c9c310e04a0913afedf198f12d8557a41755ee3bf569
title: Definir o tipo de autenticação do usuário para SAML
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/users_set_auth_type.md
canonical_url: https://help.tableau.com/current/server/pt-br/users_set_auth_type.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 13d3e6f25323e2105d7045ef56e0adb773f95c00cede335cfc7cdd252297c8d5
description: Set the authentication method for users on a Tableau Cloud site.
---
[Pular para o conteúdo principal](#main-content)

# Definir o tipo de autenticação do usuário para SAML

Em um site que foi configurado para administradores SAML específicos do site, os administradores podem especificar o tipo de autenticação dos usuários. Por exemplo, se Tableau Server tiver sido configurado para SAML específico de site e SAML em todo o servidor, os administradores podem especificar que usuários autenticam com SAML específico do site e que usuários autenticam com SAML em todo o servidor.

Você pode atribuir o método de autenticação no momento que adiciona usuários ao Tableau Server, assim como em qualquer momento posterior.

1. Quando você tiver efetuado logon no site do Tableau Server, selecione **Usuários**.
2. Na página Usuários dosite, marque as caixas de seleção próximas aos usuários que receberão um tipo de autenticação.
3. No menu Ações, selecione Autenticação.
    
    ![Um menu de ações com a opção de autenticação.](/tableau/current/pt-br/server/pt-br/Img/users_set_authentication.png)
4. Na caixa de diálogo Autenticação, selecione SAML de site ou Padrão do site.

## Observações

- Usuários que se autenticam com um SAML específico do site somente podem pertencer a um site. Se um usuário precisar pertencer a vários sites, defina o tipo de autenticação para o padrão do servidor. Dependendo de como o SAML específico a cada site foi configurado pelo administrador do servidor, o padrão do servidor é SAML de autenticação local ou de todo o servidor.
- Se você alterar a autenticação dos usuários de SAML específico do site, na próxima vez que efetuarem logon, eles serão direcionados ao site do provedor de identidade para fornecer as credenciais.