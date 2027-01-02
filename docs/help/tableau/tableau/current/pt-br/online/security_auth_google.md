---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7f53982b6441b4700d5ba86512fdbd0f91d4d632c1cc072559239fa00c854940
title: Autenticação do Google
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/security_auth_google.md
canonical_url: https://help.tableau.com/current/online/pt-br/security_auth_google.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ed4568ebb03d26818902deb1e8b8ee9dac4d9bca580b7698393ba6fe3f16626d
description: Enable Google accounts for single sign-on to Tableau Cloud using OpenID Connect.
---
[Pular para o conteúdo principal](#main-content)

# Autenticação do Google

Se a sua empresa usa o Google, você pode habilitar o Tableau Cloud ou TCM para usar contas do Google para logon único (SSO) com autenticação multifator (MFA) usando OpenID Connect. O Tableau oferece suporte à autenticação do Google como um tipo de autenticação. Quando você habilita a autenticação do Google, os usuários são direcionados à página de logon do Google para inserir as suas credenciais, que são armazenadas e gerenciadas pelo Google.

## Tipo de autenticação compatível

Se a sua empresa já usa Google, defina o tipo de autenticação como Google no Tableau Cloud ou TCM.

**Para o Tableau Cloud**

1. Entre no Tableau Cloud como um administrador de site.
2. Selecione Configurações > Autenticação, clique no botão Nova configuração e selecione Google no menu suspenso Autenticação.
    
    **Observação:** se o Google não estiver na lista de opções disponíveis, a autenticação do Google já está ativada para seu site.
3. Insira um nome para a configuração e clique em Salvar alterações.
    
    ![](/tableau/current/pt-br/online/pt-br/Img/to_site_auth_google.png)
    
    **Observação:** As configurações criadas antes de janeiro de 2025 (Tableau 2024.3) não podem ser renomeadas.
4. Adicione novos usuários (ou atualize quaisquer usuários anteriores) para usar o Google como seu tipo de autenticação configurado.
    
    - Para adicionar usuários, consulte [Adicionar usuários a um site](https://help.tableau.com/current/online/pt-br/sites_addusers.htm).
    - Para atualizar o método de autenticação de um usuário, consulte [Definir o tipo de autenticação do usuário](https://help.tableau.com/current/online/pt-br/users_set_auth_type.htm).

**Para TCM**

1. Entre no TCM como um admin de nuvem.
2. Selecione Configurações > Autenticação e selecione a caixa de seleção Habilitar um método de autenticação adicional.
3. No menu suspenso Autenticação, selecione Google.
4. Adicione novos usuários (ou atualize quaisquer usuários anteriores) para usar o Google como seu tipo de autenticação configurado.
    
    - Para adicionar usuários, consulte [Gerenciar usuários com o Tableau Cloud Manager](https://help.tableau.com/current/online/pt-br/cloud_manager_users.htm).
    - Para atualizar o método de autenticação de um usuário, consulte [Definir o tipo de autenticação do usuário](https://help.tableau.com/current/online/pt-br/users_set_auth_type.htm).