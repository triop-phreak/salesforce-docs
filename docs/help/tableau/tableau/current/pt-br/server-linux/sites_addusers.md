---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a87e5c4961306a8c1af062ea7cf760210538af0d745ea32f9f14d87f03f4d68e
title: Adicionar usuários a um site
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/sites_addusers.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/sites_addusers.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fe62ea96032ffb408d18aecd7f883b628f2c3e31fdcdaac2334bdc5a72b0e9a4
description: Add users to a Tableau Cloud site individually or via CSV import.
---
[Pular para o conteúdo principal](#main-content)

# Adicionar usuários a um site

Todas as pessoas que precisarem acessar o Tableau Server - seja para publicar, pesquisar editar o conteúdo ou administrar o site - devem ser adicionadas como um usuário. Os administradores têm as seguintes opções para adicionar usuários:

- Adicione uma conta de usuário local ou uma conta de usuário do Active Directory, como descrito adiante neste artigo.
    
    Também é possível adicionar usuários ao importar um grupo do Active Directory. Consulte [Criar grupos pelo Active Directory](https://help.tableau.com/current/server-linux/pt-br/groups_create_ad.htm).
    
    No Tableau Server no Linux, todas as comunicações com os diretórios externos serão configuradas e gerenciadas com um armazenamento de identidades LDAP. No contexto da sincronização de usuário e de grupo, o Tableau Server configurado com o armazenamento de identidades LDAP é equivalente ao Active Directory. Os recursos de sincronização do Active Directory no Tableau Server funcionam perfeitamente com soluções de diretório LDAP devidamente configuradas.
- [Importar usuários](https://help.tableau.com/current/server-linux/pt-br/users_import.htm) por meio de um arquivo CSV criado usando as [Diretrizes do arquivo de importação CSV](https://help.tableau.com/current/server-linux/pt-br/csvguidelines.htm).

## Acesso do administrador de site para o gerenciamento de usuários

Por padrão, os administradores de site podem adicionar e remover usuários em um site. Na página Configurações, os administradores de servidor podem revogar essa capacidade, para que apenas os administradores de servidor possam gerenciar os usuários do site.

> [!TIP]
> 
> **Dica**: os perfis de administrador concedem aos usuários não administradores recursos específicos relacionados ao gerenciamento de usuários e grupos sem aumentar o acesso ao conteúdo.

Um administrador de site pode editar uma conta de usuário local existente somente se o administrador tiver acesso a todos os sites dos quais o usuário é membro. Por exemplo, se Usuário1 for um membro dos sites A e B, um administrador do site B somente não poderá editar o nome completo do Usuário1 ou redefinir a senha.

**Observação:** ao usar a autenticação local, se um administrador de site puder adicionar e remover usuários, ele poderá saber se um nome de usuário está configurado como usuário em qualquer site do Tableau Server

## Adicionar usuários locais a um site

1. Entre no Tableau Server como um administrador e, se necessário, selecione o site.
2. Selecione Usuários. Na página Usuários, clique em Adicionar usuários e, em seguida, clique em Criar novo usuário.
    
    ![Uma caixa de diálogo com opções para adicionar novos usuários ou importar usuários de um arquivo CSV.](/tableau/current/pt-br/server-linux/pt-br/Img/users1_local.png)
3. Insira um nome de usuário. Com a autenticação local, usar um endereço de e-mail para o nome de usuário é a melhor maneira de evitar conflitos de nome de usuário (por exemplo, _lrodriguez@example.com_ em vez de _lrodriguez_).
    
    ![Um formulário de criação de nova conta de usuário.](/tableau/current/pt-br/server-linux/pt-br/Img/users2_local.png)
    
    Os nomes de usuário não diferenciam letras maiúsculas de minúsculas. Dentre os caracteres não permitidos nos nomes de usuário, estão inclusos o ponto e vírgula (;) e os dois pontos (:).
    
    Além disso, insira as informações nos campos a seguir:
    
    - Nome de exibição — digite um nome de exibição para o usuário (ex., _Laura Rodriguez_).
    - Senha — digite uma senha para o usuário.
    - Confirmar senha — digite a senha novamente.
    - E-mail — isto é opcional e pode ser adicionado mais tarde nas configurações de perfil do usuário.
4. Selecione uma função de site.
    
    Para obter definições das funções de site, consulte [Definir funções dos usuários no site](https://help.tableau.com/current/server-linux/pt-br/users_site_roles.htm).
5. Clique em Criar usuário.

## Adicionar os usuários do Active Directory a um site

Antes de adicionar usuários a um site, analise o [Gerenciamento de usuários em implantações com armazenamentos de identidades externos](https://help.tableau.com/current/server-linux/pt-br/users_manage_ad.htm) para entender como vários domínios, a nomeação de domínio, o NetBIOS e o formato do nome de usuário do Active Directory influenciam o gerenciamento de usuário do Tableau.

1. Em um site, clique em Usuários, Adicionar usuários e Usuários do Active Directory.
    
    ![Uma caixa de diálogo para escolher como adicionar usuários ao site.](/tableau/current/pt-br/server-linux/pt-br/Img/users_site_add_AD.png)
2. Insira um ou mais nomes de usuários (separados por ponto e vírgula).
    
    Por exemplo, _tdavis; jjohnson; hwilson_
    
    Se você estiver adicionando um usuário do mesmo domínio do Active Directory em que o servidor está sendo executado, basta digitar o Nome de usuário sem o domínio. O domínio do servidor será adotado.
    
    **Observação:** não insira o nome completo do usuário nesse campo, pois isso pode causar erros durante o processo de importação.
3. Selecione uma função de site.
    
    Para obter definições das funções de site, consulte [Definir funções dos usuários no site](https://help.tableau.com/current/server-linux/pt-br/users_site_roles.htm).
4. Clique em Importar usuários.

## Remover usuários locais

1. Entre no Tableau Server como administrador, selecione o site e abra a página Usuários.
2. Marque as caixas de seleção perto dos nomes dos usuários e, em seguida, no menu Ações selecione Remover.
    
    Se um usuário for membro apenas do site atual e não possui conteúdos, ele é removido do servidor.
    
    Se um usuário removido do site atual for membro de outros sites no servidor, seu status permanece inalterado nesses sites.

## Informações relacionadas

- Também é possível [Adicionar usuários ao Tableau Server](https://help.tableau.com/current/server-linux/pt-br/users_add.htm), sem afiliação de site.
- Atualizar o Tableau Server para a versão 2018.1 ou posterior de uma versão anterior a 2018.1, sem ativar licenças baseadas em usuário, afeta os usuários aos quais a função de site Visualizador foi atribuída na versão de servidor antes da 2018.1.
    
    Para saber mais, consulte a seção“Licenças baseadas em usuário” em [Visão geral do licenciamento](https://help.tableau.com/current/server-linux/pt-br/license_server_overview.htm#User-based) e consulte [Definir funções dos usuários no site](https://help.tableau.com/current/server-linux/pt-br/users_site_roles.htm).