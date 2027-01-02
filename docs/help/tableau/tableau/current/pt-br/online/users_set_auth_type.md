---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a795a0ff007442c3532259cf8608613b9cac0e6af46f04e19bd9e4d388940814
title: Definir o tipo de autenticação do usuário
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/users_set_auth_type.md
canonical_url: https://help.tableau.com/current/online/pt-br/users_set_auth_type.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5f92806135d1f80c10d2e34eaec4a05b297f88033477f548492bd38108ad5c6b
description: Set the authentication method for users on a Tableau Cloud site.
---
[Pular para o conteúdo principal](#main-content)

# Definir o tipo de autenticação do usuário

Em um site habilitado para Google, OIDC, Salesforce ou SAMLou locatário do Tableau Cloud Manager (TCM), os administradores de site ou nuvem podem especificar o método de autenticação dos usuários. Por exemplo, quais usuários podem acessar o Tableau Cloud ou TCM oferece usando suas credenciais de logon único (SSO).

Você pode atribuir o método de autenticação no momento que adiciona usuários ao Tableau Cloud, assim como em qualquer momento posterior.

**Para o Tableau Cloud**

1. Quando você tiver efetuado logon no site do Tableau Cloud, selecione **Usuários**.
2. Na página site, marque as caixas de seleção próximas aos usuários que receberão um tipo de autenticação.
3. No menu Ações, selecione Autenticação.
    
    ![Um menu de ações com a opção de autenticação.](/tableau/current/pt-br/online/pt-br/Img/users_set_authentication.png)
4. Na caixa de diálogo Autenticação, selecione método de autenticação ou Tableau com MFA.

**Para TCM**

1. Quando você tiver efetuado logon no TCM, selecione **Usuários**.
2. Na página Usuários, selecione o ícone de filtro no lado esquerdo da página e selecione a caixa de seleção Mostrar apenas administradores de nuvem.
3. Marque as caixas de seleção ao lado dos usuários cujo tipo de autenticação você deseja atribuir ou alterar.
4. No menu Ações, selecione Associação ao site.
5. Na caixa de diálogo Associação ao Site, no menu suspenso Autenticação para Tableau Cloud Manager, selecione o método de autenticação ou Tableau com MFA.

## Observações

- No Tableau Cloud, se a autenticação do site mudar, você verá um símbolo de aviso na coluna Autenticação da página Usuários, quando um usuário receber esse método de autenticação. A partir de janeiro de 2025 (Tableau 2024.3), se um usuário for atribuído a um método de autenticação cuja configuração foi excluída, você verá “Indefinido” na coluna Autenticação desse usuário.
    
    **Observação:** você também pode ver "Indefinido" se o atributo `authSetting` foi usado em vez do atributo `idpConfigurationId` ao atribuir um método de autenticação a um usuário usando a REST API do Tableau. Para obter mais informações, consulte os métodos [Adicionar usuário ao site](https://help.tableau.com/current/api/rest_api/pt-br/REST/rest_api_ref_users_and_groups.htm#add_user_to_site) e [Atualizar usuário](https://help.tableau.com/current/api/rest_api/pt-br/REST/rest_api_ref_users_and_groups.htm#update_user) na Ajuda da REST API do Tableau.
- Se você alterar a autenticação dos usuários de Tableau com MFA para Google, na próxima vez que efetuarem logon, eles serão direcionados ao site do provedor de identidade para fornecer as credenciais.
- Se os usuários fizerem logon com suas credenciais externas do IdP e você alterar o tipo de autenticação para Tableau com MFA, sendo que eles não têm credenciais do Tableau, eles receberão um e-mail do Tableau com instruções para criar novas credenciais do Tableau.
- O Tableau recomenda que você dedique uma conta de administrador de site ou de administrador de nuvem que esteja sempre configurada para o Tableau com autenticação MFA. Em caso de um problema com o IdP, uma conta do Tableau dedicada garante que você tenha sempre o acesso ao site ou locatário.
- Consulte [Autenticação multifatorial e Tableau Cloud](https://help.tableau.com/current/online/pt-br/to_security_mfa.htm) ou para obter mais informações sobre a opção de autenticação do Tableau com MFA.