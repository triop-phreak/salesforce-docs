---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 502db654a84c89bc11cc107783eea339ef17966ad787e4a1d398c726a2cbe784
title: Adicionar usuários a um site
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/sites_addusers.md
canonical_url: https://help.tableau.com/current/online/pt-br/sites_addusers.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ec8dc06f94763f2c49bbfa5c29335085978844dd4289c0a81944bc3f83e4989b
description: Add users to a Tableau Cloud site individually or via CSV import.
---
[Pular para o conteúdo principal](#main-content)

# Adicionar usuários a um site

Todas as pessoas que precisarem acessar o Tableau Cloud - seja para publicar, pesquisar editar o conteúdo ou administrar o site - devem ser adicionadas como um usuário. Os administradores têm as seguintes opções para adicionar usuários:

- Insira os nomes de usuários (endereços de e-mail) individualmente.
- [Importar usuários](https://help.tableau.com/current/online/pt-br/users_import.htm) por meio de um arquivo CSV criado usando as [Diretrizes do arquivo de importação CSV](https://help.tableau.com/current/online/pt-br/csvguidelines.htm).

Este tópico destina-se a administradores de site e discute como adicionar usuários no nível do site. Para administradores de nuvem que adicionam usuários ao Tableau Cloud Manager, consulte [Gerenciar usuários com o Tableau Cloud Manager](https://help.tableau.com/current/online/pt-br/cloud_manager_users.htm).

### Adicione usuários

1. Quando você tiver efetuado logon no site do Tableau Cloud, selecione **Usuários**.
2. Na página Usuários, clique em Adicionar usuários e, em seguida, clique em Adicionar usuários por Nome de usuário.
    
    ![](/tableau/current/pt-br/online/pt-br/Img/users_add_online.png)
3. Selecione o método de autenticação que você deseja que os usuários importados usem para fazer login no Tableau Cloud. Se nenhuma autenticação estiver configurada no site, os usuários importados receberão o Tableau com o método de autenticação MFA.
    
    **Observação:** você pode ir para a página Usuários para alterar o tipo de autenticação dos usuários a qualquer momento, após adicioná-los
4. Na caixa de texto **Inserir nomes de usuário**, insira os nomes de usuário (em formato de endereço de e-mail). Se você adicionar mais de um usuário, separe cada nome de usuário com um ponto e vírgula.
    
    Por exemplo, _tdavis@example.com; jjohnson@example.com; hwilson@example.com_
5. Selecione uma função no site da lista suspensa para atribuir essa função no site a todos os usuários que estiver adicionando.
    
    Para obter definições das funções de site, consulte [Definir funções de site dos usuários](https://help.tableau.com/current/online/pt-br/users_site_roles.htm).
6. Clique em Adicionar usuários.

Se o nome de usuário novo usuário já estiver associado a uma conta no tableau.com, o usuário deverá entrar usando o endereço de e-mail e a senha existentes para essa conta.

Se o nome de usuário do novo usuário não estiver associado ainda a uma conta no tableau.com, o usuário deverá fornecer o nome e o sobrenome e a senha.

Até que o usuário forneça esses valores, sua entrada na lista de usuários do Tableau Cloud mostrará o endereço de e-mail, precedido de um ponto. Por exemplo:

`.snguyen@example.com`

Depois que o usuário entra, a entrada é atualizada para mostrar o nome completo. Por exemplo:

`Susan Nguyen`