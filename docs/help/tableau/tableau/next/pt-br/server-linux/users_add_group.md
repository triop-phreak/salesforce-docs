---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6ec0f9c628f198aca0c25469d37aa1adf4aa167d22d7057c703f3590b6e37645
title: Adicionar usuários a um grupo
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server-linux/users_add_group.md
canonical_url: https://help.tableau.com/v0.0/server-linux/pt-br/users_add_group.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8c293b7bb3fd68d3a04ff348f7d4f21079e5a8cd698e42a15ca44e6e9a397709
description: Add users to a group on Tableau Server.
---
[Pular para o conteúdo principal](#main-content)

# Adicionar usuários a um grupo

Você pode organizar os usuários no Tableau Server em grupos para facilitar o gerenciamento de vários usuários. É possível criar grupos no servidor ou importá-los do Active Directory.

Se você estiver gerenciando usuários com um [Repositório de identidades externo](https://help.tableau.com/v0.0/server-linux/pt-br/plan_identity_store.htm#external), como o Active Directory, adicione usuários a um grupo por meio do próprio armazenamento de identidade externo. Depois que os usuários são adicionados a um grupo no armazenamento de identidade externo, o Tableau Server é capaz de atualizá-los sincronizando o grupo de usuários no armazenamento de identidade externo com o grupo de usuários no Tableau Server.

Por exemplo, para manter a associação do grupo do Active Directory atualizada, recomendamos que você analise o seguinte:

- Os administradores de site podem sincronizar os grupos selecionados sob demanda em um site. Para obter mais informações, consulte [Sincronizar grupos do Active Directory em um site](https://help.tableau.com/v0.0/server-linux/pt-br/groups_create_adsync.htm).
- Os administradores de servidor podem sincronizar todos os grupos do Active Directory no servidor baseados em uma programação ou sob demanda. Para obter mais informações, consulte [Sincronizar todos os grupos do Active Directory no servidor](https://help.tableau.com/v0.0/server-linux/pt-br/groups_globalsync.htm).

**Observações:**

- No contexto da sincronização de usuário e de grupo, o Tableau Server configurado com o armazenamento de identidades LDAP é equivalente ao Active Directory. Os recursos de sincronização do Active Directory no Tableau Server funcionam perfeitamente com soluções de diretório LDAP devidamente configuradas. Quando os pools de identidades são configurados, você não pode adicionar pools a um pool de identidades.
- Adicionar pools a um [pool de identidade](https://help.tableau.com/v0.0/server-linux/pt-br/identity_pools.htm) não é permitido. Somente usuários individuais podem ser adicionados a um pool de identidades.

Se você estiver gerenciando usuários com um [Armazenamento de identidades local](https://help.tableau.com/v0.0/server-linux/pt-br/plan_identity_store.htm#local), use os procedimentos descritos a seguir para adicionar usuários a um grupo.

Para adicionar um usuário a um grupo, o grupo já deve existir.

## Adicionar usuários a um grupo (página Usuários)

1. Em um site, clique em **Usuários**.
2. Selecione os usuários que deseja adicionar a um grupo e depois clique em **Ações** > Associação a grupos.
    
    ![Uma lista de usuários com nomes de exibição, dois dos quais são selecionados para fazer parte de uma ação de grupo.](/tableau/next/pt-br/server-linux/pt-br/Img/users7.png)
3. Na caixa de diálogo Membros do grupo, selecione os grupos e clique em **Salvar**.

## Adicionar usuários a um grupo (página Grupos)

1. Em um site, clique em **Grupos** e, em seguida, clique no nome do grupo.
    
    ![Uma lista de grupos com caixas de seleção para marcação.](/tableau/next/pt-br/server-linux/pt-br/Img/groups_addusers_group.png)
2. Na página do grupo, clique em **Adicionar usuários**.
    
    ![Página do grupo mostrando o botão Adicionar usuários.](/tableau/next/pt-br/server-linux/pt-br/Img/groups_addusers.png)
3. Na caixa de diálogo Adicionar usuários, selecione os usuários a serem adicionados e, em seguida, clique em **Adicionar usuários**.