---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c5d958a897e701e7502f6535f7ffd14c28a9dbbd342f5650ecad5b3ba52e6ffe
title: Definir o tipo de autenticação do usuário para SAML
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server/users_set_auth_type.md
canonical_url: https://help.tableau.com/v0.0/server/pt-br/users_set_auth_type.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 075a49a487d6f6f9a3356daa7781e010125b5d3f389d7bf8d346ba1dbed9235c
description: Set the authentication method for users on a Tableau Cloud site.
---
[Pular para o conteúdo principal](#main-content)

# Definir o tipo de autenticação do usuário para SAML

Em um site que foi configurado para administradores SAML específicos do site, os administradores podem especificar o tipo de autenticação dos usuários. Por exemplo, se Tableau Server tiver sido configurado para SAML específico de site e SAML em todo o servidor, os administradores podem especificar que usuários autenticam com SAML específico do site e que usuários autenticam com SAML em todo o servidor.

Você pode atribuir o método de autenticação no momento que adiciona usuários ao Tableau Server, assim como em qualquer momento posterior.

1. Quando você tiver efetuado logon no site do Tableau Server, selecione **Usuários**.
2. Na página Usuários dosite, marque as caixas de seleção próximas aos usuários que receberão um tipo de autenticação.
3. No menu Ações, selecione Autenticação.
    
    ![Um menu de ações com a opção de autenticação.](/tableau/next/pt-br/server/pt-br/Img/users_set_authentication.png)
4. Na caixa de diálogo Autenticação, selecione SAML de site ou Padrão do site.

## Observações

- Usuários que se autenticam com um SAML específico do site somente podem pertencer a um site. Se um usuário precisar pertencer a vários sites, defina o tipo de autenticação para o padrão do servidor. Dependendo de como o SAML específico a cada site foi configurado pelo administrador do servidor, o padrão do servidor é SAML de autenticação local ou de todo o servidor.
- Se você alterar a autenticação dos usuários de SAML específico do site, na próxima vez que efetuarem logon, eles serão direcionados ao site do provedor de identidade para fornecer as credenciais.