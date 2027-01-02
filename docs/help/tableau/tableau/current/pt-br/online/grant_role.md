---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8b504c30581d35d07ba4b8a1e50f875aa1d7fc4f033185c129a7ab00391e4da5
title: Atribuição de função no logon (Atribuição de licença no logon)
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/grant_role.md
canonical_url: https://help.tableau.com/current/online/pt-br/grant_role.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ac5423b70bb280c04b08a6cb6a20ea0ae3be7e0ea5b23e7543b1729c009b7dac
description: Use Grant role on sign in to license users in groups when they sign in to a site.
---
[Pular para o conteúdo principal](#main-content)

# Atribuição de licença no logon

A licença de concessão de login (Conceder função no logon) permite que usuários não licenciados em grupos específicos sejam licenciados quando eles entram em um site do Tableau. Isso simplifica o provisionamento de licenças para administradores e remove a necessidade do usuário de solicitar uma licença antes de usar o Tableau.

Para obter mais informações sobre os recursos de função no site e funções mínimas no site, consulte [Definir funções dos usuários no site](https://help.tableau.com/current/online/pt-br/users_site_roles.htm).

Por exemplo, imagine que sua empresa tem 100 pessoas no grupo de Marketing, mas apenas 25 membros precisam acessar o Tableau Cloud. O administrador de site do Tableau Cloud não tem certeza de quais 25 usuários precisam do Tableau. Esse administrador pode criar um grupo de usuários de Marketing com uma função Explorer de site mínima, selecionar Conceder função no logon e adicionar todos os 100 membros de Marketing ao grupo. Em vez de provisionar licenças para todo o grupo, os 25 usuários do Tableau em Marketing são provisionados com licenças Explorer quando fazem login em seu site do Tableau Cloud. Aqueles que não precisam do Tableau Cloud permanecem sem licença, a menos que façam logon.

**Observação**: para obter mais informações sobre benefícios e práticas recomendadas, consulte [Conceder função no login](https://help.tableau.com/current/blueprint/pt-br/bp_license_management.htm#grant-role-on-sign-in) no Tableau Blueprint, ferramenta de planejamento do Tableau para organizações orientadas a dados.

## Ativar Conceder função no logon

Você pode habilitar Conceder função no logon em grupos novos ou existentes. As etapas a seguir explicam como usar a Conceder função no logon para adicionar novos usuários que são elegíveis para uma licença, mas podem não usá-la. Este pode ser o caso quando sua empresa tem vários usuários elegíveis, mas licenças limitadas do Tableau.

1. Em um site, adicione um novo grupo:
    
    1. No painel de navegação esquerdo, clique em **Grupos** e, em seguida, clique Novo grupo.
    2. Insira um nome para o grupo.
        
        ![Formulário Novo grupo com opções para nome do grupo, acesso sob demanda e usuários licenciados.](/tableau/current/pt-br/online/pt-br/Img/online_new_group.png)
    3. Opcionalmente e se o seu site estiver licenciado com [modelo baseado em uso](https://help.tableau.com/current/online/pt-br/license_product_keys.htm#embedded-analytics-usagebased-license-model), marque a caixa de seleção Permitir acesso sob demanda.
        
        Para obter mais informações, consulte um dos seguintes: [Acesso sob demanda usando aplicativos conectados com confiança direta](https://help.tableau.com/current/online/pt-br/connected_apps_direct.htm) ou [Acesso sob demanda usando aplicativos conectados com confiança OAuth 2.0](https://help.tableau.com/current/online/pt-br/connected_apps_eas.htm).
    4. Selecione Conceder função ao entrar e selecione uma função mínima do site para o grupo. Essa configuração significa que as licenças e as funções do site só serão fornecidas aos usuários do grupo que entrarem neste site do Tableau Cloud.
    5. Clique em Criar.
2. Adicione usuários a um site inserindo os nomes de usuários (em formato de endereço de e-mail) individualmente ou importe usuários em massa usando um arquivo CSV.
    
    Se estiver adicionando usuários em massa, siga as etapas descritas em [Importar usuários](https://help.tableau.com/current/online/pt-br/users_import.htm) por meio de um arquivo CSV criado usando as [Diretrizes do arquivo de importação CSV](https://help.tableau.com/current/online/pt-br/csvguidelines.htm).
    
    ![Um administrador de site pode adicionar usuários por e-mail ou importar de um arquivo.](/tableau/current/pt-br/online/pt-br/Img/users_add_online.png)
    
    Se estiver adicionando usuários por nome de usuário, faça o seguinte
    
    1. Na página Usuários, clique no botão Adicionar usuários.
    2. Insira nomes de usuários (em formato de endereço de e-mail). Para obter informações sobre como atribuir a autenticação do Google, OIDC, SAML ou Salesforce ao adicionar usuários, consulte [Adicionar usuários a um site](https://help.tableau.com/current/online/pt-br/sites_addusers.htm).
        
        Se você adicionar mais de um usuário, separe cada nome de usuário com um ponto e vírgula (;).
        
        Por exemplo, _tdavis@example.com; jjohnson@example.com; hwilson@example.com_
    3. Defina a função do site desses usuários para Não licenciados.
    4. Clique em Adicionar usuários.
3. Adicione esses novos usuários não licenciados ao novo grupo.
    
    - Em um esquerda do painel clique em **Grupos** e, em seguida, clique no nome do grupo.
    - Na página do grupo, clique em **Adicionar usuários**.
        
        ![Página do grupo mostrando o botão Adicionar usuários.](/tableau/current/pt-br/online/pt-br/Img/groups_addusers.png)
    - Selecione os usuários a serem adicionados e, em seguida, clique em **Adicionar usuários**.

Para obter mais informações, consulte: [Criar um grupo e adicionar usuários a ele](https://help.tableau.com/current/online/pt-br/to_add_users_groups.htm)

## Modificação das funções de usuário com a Atribuição de função no logon

Se um usuário fizer parte de um grupo usando a Atribuição de função no logon, essa função de usuário não poderá ser definida como não licenciada ou sofrer downgrade para uma função inferior à função mínima no site definida para o grupo, independentemente de ter feito logon. No entanto, os administradores podem atualizar a função no site de um usuário manualmente.

Para fazer downgrade da função no site de um usuário ou cancelar a licença do usuário no site, remova o usuário dos grupos que ativaram a Atribuição de função no logon.

De acordo com os termos do [Contrato de licença do usuário final](https://mkt.tableau.com/legal/tableau_eula.pdf), as licenças atribuídas com base no Usuário autorizado podem ser reatribuídas permanentemente para novos usuários. Os usuários só podem sofrer downgrade para uma função no site inferior (incluindo Não licenciado) quando suspenderem permanentemente o acesso ao Software do servidor na função superior.

## Remoção dos usuários afetados pela Atribuição de função no logon

Você pode remover um usuário de um site apenas se o ele não possui conteúdo. Se você tentar remover um usuário que possui conteúdo, a função no site do usuário será definida como Não licenciado e removida de todos os grupos, mas o usuário não será removido do site. Para remover os proprietários de conteúdo, remova-os do grupo que ativou a Atribuição de função no site ou reatribua a propriedade de conteúdo para outro usuário. Para obter mais informações, consulte Remover usuários de um site no tópico da Ajuda [Exibir, gerenciar ou remover usuários](https://help.tableau.com/current/online/pt-br/users_view.htm).

Se o grupo padrão All Users ativou a Atribuição de função no site, os usuários que possuem conteúdo não poderão ser removidos do site ou ter sua licença cancelada. Para remover esses usuários ou cancelar sua licença, reatribua a propriedade do conteúdo para outro usuário e, em seguida, remova o usuário ou cancele sua licença.

A API REST do Tableau pode ser usada para reatribuir a propriedade de conteúdo de uma pasta de trabalho. Para obter mais informações, consulte o método [Atualizar pasta de trabalho](https://help.tableau.com/current/api/rest_api/pt-br/REST/rest_api_ref_workbooks_and_views.htm#update_workbook) na ajuda da API REST. A API REST também pode ser usada para remover usuários do site e transferir a propriedade do conteúdo para outro usuário. Para obter mais informações, consulte o método [Remover usuário do site](https://help.tableau.com/current/api/rest_api/pt-br/REST/rest_api_ref_users_and_groups.htm#remove_user_from_site) na ajuda da API REST.

Para obter mais informações sobre a reatribuição da propriedade de conteúdo no Tableau Cloud, consulte [Gerenciar propriedade de conteúdo](https://help.tableau.com/current/online/pt-br/owner.htm#change-the-owner-of-a-content-resource).