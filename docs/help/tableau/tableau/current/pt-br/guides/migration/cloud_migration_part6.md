---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 935df7a12d81464e201485477dd4e3f95bec26daf13a0d818531030c627e7c95
title: Adicionar usuários remanescentes ao Tableau Nuvem
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/guides/migration/cloud_migration_part6.md
canonical_url: https://help.tableau.com/current/guides/migration/pt-br/cloud_migration_part6.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3d5a25a76d54cf23c2ec40416add18b7fb6f8ccd04dcfb8cd14b55a9af44f5ab
description: Você está no Guia de migração manual do Tableau Cloud
---
[Pular para o conteúdo principal](#main-content)

# Adicionar usuários remanescentes ao Tableau Nuvem

Você está no [Guia de migração manual do Tableau Cloud.](https://help.tableau.com/current/guides/migration/pt-br/emg_intro.htm) Esse guia descreve como migrar manualmente implantações do Tableau Server com menos de 100 usuários para o Tableau Cloud.

Agora que migrou todo o conteúdo e configurou seus projetos, grupos e permissões, você pode adicionar o restante (ou todos) de seus usuários.

Este capítulo descreve como adicionar usuários a um site. Para adicionar ou remover usuários e modificar suas funções de site em vários sites, os administradores de nuvem podem usar o Tableau Cloud Manager. Para obter mais informações, consulte [Gerenciar usuários com o Tableau Cloud Manager](https://help.tableau.com/current/online/pt-br/cloud_manager_users.htm).

## Adicione usuários

Assim que você adicionar usuários, eles poderão acessar o conteúdo. Certifique-se de seguir os procedimentos em [Configurar permissão e acesso a conteúdo para usuários migrados](https://help.tableau.com/current/guides/migration/pt-br/cloud_migration_part5.htm) antes de adicionar usuários.

Também recomendamos aprender sobre as funções do usuário no site antes de migrar para o Tableau Cloud. Consulte [Definir funções dos usuários no site](https://help.tableau.com/current/online/pt-br/users_site_roles.htm).

Você pode adicionar usuários manualmente, conforme mostrado abaixo. Se você tiver muitos usuários e quiser importá-los em massa com um arquivo CSV, consulte [Importar usuários](https://help.tableau.com/current/online/pt-br/users_import.htm).

### Adicionar usuários manualmente

1. Quando você tiver efetuado logon no site do Tableau Server, selecione **Usuários**.
2. Na página Usuários, clique em Adicionar usuários e, em seguida, clique em Adicionar usuários por Nome de usuário.
    
    ![](/tableau/current/pt-br/guides/migration/pt-br/Img/users_add_online.png)
3. Selecione o método de autenticação que você deseja que os usuários importados usem para fazer login no Tableau Cloud. Se nenhuma autenticação estiver configurada no site, os usuários importados receberão o Tableau com o método de autenticação MFA.
    
    **Observação:** você pode ir para a página Usuários para alterar o tipo de autenticação dos usuários a qualquer momento, após adicioná-los
4. Na caixa de texto **Inserir nomes de usuário**, insira os nomes de usuário (em formato de endereço de e-mail). Se você adicionar mais de um usuário, separe cada nome de usuário com um ponto e vírgula.
    
    Por exemplo, _tdavis@example.com; jjohnson@example.com; hwilson@example.com_
5. Selecione uma função no site da lista suspensa para atribuir essa função no site a todos os usuários que estiver adicionando.
    
    Para obter definições das funções de site, consulte [Definir funções de site dos usuários](https://help.tableau.com/current/online/pt-br/users_site_roles.htm).
6. Clique em Adicionar usuários.

Se o nome de usuário novo usuário já estiver associado a uma conta no tableau.com, o usuário deverá entrar usando o endereço de e-mail e a senha existentes para essa conta.

Se o nome de usuário do novo usuário não estiver associado ainda a uma conta no tableau.com, o usuário deverá fornecer o nome e o sobrenome e a senha.

Até que o usuário forneça esses valores, sua entrada na lista de usuários do Tableau Server mostrará o endereço de e-mail, precedido de um ponto. Por exemplo:

`.snguyen@example.com`

Depois que o usuário entra, a entrada é atualizada para mostrar o nome completo. Por exemplo:

`Susan Nguyen`

## Fluxo de trabalho de migração

Este guia é organizado de acordo com um processo passo a passo para migrar para o Tableau Cloud:

1. [Planejamento da sua migração](https://help.tableau.com/current/guides/migration/pt-br/cloud_migration_part1.htm)
2. [Criar e configurar um site do Tableau Cloud](https://help.tableau.com/current/guides/migration/pt-br/cloud_migration_part2.htm)
3. [Migrar conexões virtuais](https://help.tableau.com/current/guides/migration/pt-br/cloud_migration_part2-5.htm)
4. [Migrar fontes de dados, pastas de trabalho e fluxos do Prep para o Tableau Cloud](https://help.tableau.com/current/guides/migration/pt-br/cloud_migration_part3.htm)
5. [Recrie agendamentos de atualização para o Tableau Cloud](https://help.tableau.com/current/guides/migration/pt-br/cloud_migration_part4.htm)
6. [Configurar permissão e acesso a conteúdo para usuários migrados](https://help.tableau.com/current/guides/migration/pt-br/cloud_migration_part5.htm)
7. **Você está aqui**: Adicionar usuários ao Tableau Cloud
8. [Lista de verificação de migração do usuário final](https://help.tableau.com/current/guides/migration/pt-br/cloud_migration_part7.htm)