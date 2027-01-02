---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9ac37488681dc9960e8c422342ebbb540b4b93aa8e956de49335bfd54bdef9ec
title: Exibir, gerenciar ou remover usuários
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/users_view.md
canonical_url: https://help.tableau.com/current/online/pt-br/users_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 73f24c24007792d8ed1bdd2ec02c28c087e989237d06a55b5fe1d91a3578be6a
description: View, manage, or remove users on a Tableau Cloud site.
---
[Pular para o conteúdo principal](#main-content)

# Exibir, gerenciar ou remover usuários

Os administradores de site podem gerenciar os usuários de um site podendo adicionar e remover usuários, definir os grupos que eles são membros, definir suas fontes de site, entre outras coisas.

Exibir e gerenciar usuários em um site

Entre em um site como um de site de servidor e selecione Usuários. Nesta página, você pode realizar qualquer um dos seguintes procedimentos para gerenciar usuários:

- Definir associações a grupos, definir funções de site ou remover o usuário do site. Se tiver configurado o site para logon único (SSO), é possível definir o método de autenticação de usuários selecionados.
    
    ![A lista de usuários do site com a função no site destacada no menu de ações.](/tableau/current/pt-br/online/pt-br/Img/user_site_view_settings_cloud.png)
- Selecione um nome de usuário para visualizar os detalhes sobre ele, como conteúdos que ele possui, exibições que eles assinam, as configurações de conta.
    
    A página Configurações do usuário está disponível para você quando um usuário é membro apenas dos sites dos quais você é administrador. Em Conta, você pode atualizar o endereço de e-mail onde o usuário recebe notificações. O endereço de e-mail é utilizado apenas para fins de notificação e não para iniciar sessão. Por motivos de segurança, você só pode atualizar o endereço de e-mail de um usuário que seja membro de apenas um site.

Pesquisar usuários (ou grupos)

Para pesquisar um usuário específico (ou grupo), use o alternador de filtro na parte superior direita para exibir a caixa de pesquisa e o filtro da função no site. Em seguida, use a caixa de pesquisa ou os filtros para encontrar os usuários (ou grupo) que desejar. A operação de pesquisa verifica os atributos de nome de exibição e nome de usuário.

A caixa de pesquisa oferece suporte ao caractere curinga (\*). Por exemplo, pesquisar por `John*` retornará todos os nomes que comecem com _John_.

Além disso, você pode fazer o seguinte:

- Use o caractere curinga (\*) com um caractere especial para pesquisar nomes que contenham caracteres especiais. Por exemplo, `sync-*` ou `*sync-*`.
- Use o caractere curinga (\*) com condições AND ou OR ao filtrar nomes de usuários. Por exemplo, pesquisar `*aw* AND John*` retorna todos os usuários cujos nomes de usuário contêm _aw_ e cujos nomes começam com _John_.
    - Observe que o curinga com AND ou OR só está disponível durante a filtragem de nomes de usuários, não de nomes de exibição.
- Ao pesquisar nomes com diacríticos, os nomes devem ser inseridos com diacríticos exatos para retornar resultados relevantes. Por exemplo, para pesquisar _Jose_, digite `José`. Procurar por `Jose` não retornará resultados.

![Uma barra de pesquisa e menus suspensos para filtrar por função no site.](/tableau/current/pt-br/online/pt-br/Img/user_view_search.png)

Remover usuários de um site

Você pode remover um usuário apenas se o usuário não possuir nenhum conteúdo (projetos, pastas de trabalho, exibições, fontes de dados, coleções ou alertas de dados, por exemplo). Ao tentar remover um usuário proprietário de conteúdo, a função dele no site será definida como não **licenciado**, mas o usuário não será removido.

Se o grupo padrão Todos os usuários habilitar Conceder função do site no logon, o conteúdo do usuário deve ser reatribuído a outro usuário ou removido antes que ele seja não licenciado ou removido. Para obter mais informações sobre Atribuição de função no logon, consulte [Remoção dos usuários afetados pela Atribuição de função no logon](https://help.tableau.com/current/online/pt-br/grant_role.htm#remove). Para obter mais informações sobre como alterar a propriedade do conteúdo, consulte [Gerenciar propriedade de conteúdo](https://help.tableau.com/current/online/pt-br/owner.htm)

**Observação:** no Tableau Server, quando um administrador remove um usuário de um site (e o usuário pertence apenas àquele site), o usuário também é excluído do servidor.

1. Entre em um site como um administrador e acesse a página Usuários. Selecione um ou mais usuários para remover e, em seguida, selecione Ações > Remover do site.
    
    ![A lista de usuários do site com o menu de ações.](/tableau/current/pt-br/online/pt-br/Img/user_site_remove_server.png)
2. Clique no botão **Remover usuários** na caixa de diálogo de confirmação.