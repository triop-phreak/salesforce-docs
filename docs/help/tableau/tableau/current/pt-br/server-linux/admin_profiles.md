---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 923a4a373a089d5f1b1c5d3f429666efb0f37ff3e061c9b9eba1b1f8b8856e3f
title: Perfis de administrador
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/admin_profiles.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/admin_profiles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c74c0d211f439766bdb26a6b1249b1d6e68e0a915854c2d87be6878c9623207b
description: Create admin profiles to grant users specific administrative capabilities without full content access.
products:
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Perfis de administrador

As funções no site Administrador do servidor e Administrador de site concedem aos usuários permissões automáticas para várias configurações administrativas, mas também para todo o conteúdo.Isso significa que, se um usuário for transformado em administrador para poder adicionar usuários ao site ou gerenciar grupos, ele também poderá acessar todo o conteúdo do site.Em muitas configurações, esse tipo de acesso não é o ideal.

Os Perfis de administrador são uma maneira de fornecer a um usuário um conjunto específico de recursos administrativos sem conceder a ele acesso universal ao conteúdo.Cada perfil de administrador define um conjunto específico de recursos.Os usuários são então atribuídos a um perfil e ganham a capacidade de executar essas tarefas.

- Os recursos do perfil de administrador incluem gerenciamento de usuários e gerenciamento de grupos.Eles não incluem a capacidade de modificar as configurações do site.
- Os perfis de administrador são criados e gerenciados por um administrador do Tableau Server.Administradores do site podem receber autorização para atribuir usuários a perfis, mas não podem editar nem criar perfis de administrador.
- Os perfis de administrador não concedem acesso ao conteúdo.

## Criar um perfil de administrador

Criar um perfil de administrador consiste em configurar os recursos do perfil e adicioná-los aos sites.Somente um administrador do Tableau Server pode criar um perfil de administrador.

### Abra a página Perfis de administrador

1. Como administrador do Tableau Server, acesse Todos os sites para acessar as configurações de servidores.
    
    1. Abra no menu suspenso seletor de site e escolha Gerenciar todos os sites.
2. No painel à esquerda, selecione Perfis de administrador.

Todos os perfis existentes aparecem na lista de perfis de administrador.Um painel à direita mostra detalhes do perfil selecionado.Um perfil selecionado tem três guias: Recursos, Sites e Usuários.

- A guia **Recursos** mostra todos os recursos rapidamente.
- A guia **Sites** mostra em quais sites o perfil de administrador está presente e quantos usuários por site têm o perfil.Adicione o perfil a sites existentes nesta guia.
- A guia **Usuários** mostra quais usuários têm o perfil.Essa guia é útil para auditoria, mas os usuários não podem receber um perfil nessa guia.A atribuição de perfil acontece na página Usuários.

![a tela Perfis de administrador, com uma lista de quatro perfis de administrador e um selecionado para mostrar seus detalhes](/tableau/current/pt-br/server-linux/pt-br/Img/admin_profiles.png)

### Criar um novo perfil de administrador

1. Clique no botão Novo Perfil de administrador.
2. Nomeie o perfil.
    
    1. Esse nome aparece em uma lista suspensa no momento de atribuir o perfil aos usuários, portanto, crie um nome descritivo, mas curto.
    2. Evite usar nomes potencialmente conflitantes, como uma função no site chamada “Administrador do site Creator”.)
3. Selecione quais [Recursos do perfil de administrador](#capabilities) o perfil deve conceder.
    
    1. Alguns recursos dependem de outros.Por exemplo, “Ver usuários” é necessário para o recurso “Adicionar novos usuários”.O texto de ajuda de cada recurso descreve as dependências existentes.
    2. Os usuários podem ter, no máximo, um perfil por site.
4. (Opcional) Adicione uma descrição que descreva a finalidade do perfil de administrador.
5. Clique no botão Criar Perfil de administrador.

![a caixa de diálogo Criar perfis de administrador, mostrando os recursos de gerenciamento de usuários e grupos](/tableau/current/pt-br/server-linux/pt-br/Img/admin_profiles_capabilities.png)

O perfil agora existe no servidor, mas ainda não está disponível em nenhum site.A próxima etapa é adicionar o perfil a um site e adicionar usuários.

### Adicionar o perfil a um site

1. Selecione o perfil na lista de perfis de administrador.
2. Vá para a guia Sites.
3. Clique no botão Atribuir Perfil de administrador ao site.
4. Selecione os sites nos quais o perfil deve estar disponível.

A etapa final é atribuir o perfil aos usuários.Como apenas os administradores do servidor podem acessar a página Perfis de administrador, esta etapa não é concluída na página Perfis de administrador.Em vez disso, os usuários recebem um perfil de administrador da página Usuários.

## Atribuir um perfil de administrador aos usuários

Para receber um perfil de administrador, o usuário deve ter uma função Explorer ou Creator no site.Os usuários podem receber apenas um perfil de administrador por site.

_Administrador do servidor ou de site_.Os usuários podem receber perfis de administrador em sites:

1. Vá para a página Usuários do site.
2. Abra o menu de ações (...) do usuário.
3. Selecione Função no site…
4. Use o menu suspenso Perfil de administrador para atribuir um perfil a eles.
    
    1. Para atribuir um perfil que não aparece na lista suspensa, peça a um administrador de servidor para verificar se o perfil foi adicionado ao site.

![A caixa de diálogo Função no site mostrando menus suspensos de função no site e o perfil de administrador](/tableau/current/pt-br/server-linux/pt-br/Img/admin_profiles_siteroles.png)

_Apenas administradores do servidor._Os usuários podem receber perfis de administrador em servidores:

1. Vá para a página Usuários do servidor.
2. Abra o menu de ações (...) do usuário.
3. Selecione Associação no site…
4. Para cada site no qual o usuário pertence, use o menu suspenso Perfil de administrador para atribuir a ele um perfil.
    
    1. O menu suspenso de cada site mostra perfis que foram adicionados a esse site.Para atribuir um perfil que não aparece na lista suspensa desse site, volte para a seção [Adicionar o perfil a um site](#addtosite) e verifique se o perfil foi adicionado a esse site.

## Gerenciar perfis de administrador

Para gerenciar um perfil de administrador, acesse a página Perfis de administrador.(Todos os sites > Perfis de administrador no painel esquerdo).A partir daí:

- Edite um perfil de administrador abrindo o menu de ação (...) do perfil e selecionando Editar perfil.
- Exclua um perfil de administrador abrindo o menu de ação (...) do perfil e selecionando Excluir perfil.
- Para remover um perfil de um site, selecione o perfil e acesse a guia Sites.Abra o menu de ação (...) de um site e escolha Remover do site.
    
    - Se houver usuários atribuídos a esse perfil nesse site, eles perderão seus recursos de administrador.

## Recursos do perfil de administrador

Ao contrário dos grupos, que são avaliados em combinação para determinar [permissões efetivas](https://help.tableau.com/current/server/pt-br/permission_effective.htm#evaluate-permission-rules), um único perfil de administrador define o que um usuário com esse perfil pode ou não fazer. Configure cada perfil de administrador para descrever exatamente quais recursos um usuário com esse perfil possui.

### Gerenciamento de usuários

<table class="table--plain" style="width: 100%;"><colgroup><col><col><col></colgroup><tbody><tr><td style="font-weight: bold;">Recurso</td><td style="font-weight: bold;">Definição</td><td style="font-weight: bold;">Observações</td></tr><tr><td>Adicionar novos usuários</td><td>Criar e adicionar novo usuários ao site</td><td>Para poder adicionar usuários ao importar um upload de arquivo, o perfil de administrador deve incluir Gerenciar configurações do usuário, além de Adicionar novos usuários.</td></tr><tr><td>Gerenciar configurações de usuários</td><td>Atribuir funções no site e gerenciar as configurações do usuário</td><td>As configurações do usuário incluem localidade, endereço de e-mail, forçar atualização de senha e assim por diante.Pode precisar ser concedido em vários sites.*</td></tr><tr><td>Ver usuários</td><td>Ver quais usuários existem no site</td><td>Ver usuários é necessário para todos os outros recursos de gerenciamento de usuários na interface do usuário.</td></tr><tr><td>Excluir usuários</td><td>Remover permanentemente os usuários</td><td>&nbsp;</td></tr></tbody></table>

\*Quando um usuário final tem acesso a vários sites, algumas das configurações de usuário dele, como o endereço de e-mail, são compartilhadas entre sites.Para que um usuário com um perfil de administrador gerencie essas configurações, ele precisa receber o recurso _Gerenciar configurações do usuário_ em cada site no qual o usuário final estiver.

Por exemplo, imagine o usuário Oscar, que é um Viewer no Site A e no Site B. Uma é um usuário com um perfil de administrador que inclui _Gerenciar configurações de usuário_ no Site A. Uma não poderá gerenciar o endereço de e-mail de Oscar, mesmo no Site A, a menos que Uma receba um perfil de administrador no Site B que inclua _Gerenciar configurações de usuário_.

### Gerenciamento de grupos

<table style="width: 100%;" class="table--plain"><colgroup><col><col><col></colgroup><tbody><tr><td style="font-weight: bold;">Recurso</td><td style="font-weight: bold;">Definição</td><td style="font-weight: bold;">Observações</td></tr><tr><td>Criar novos grupos</td><td>Crie grupos com e sem atribuição de função no logon</td><td>&nbsp;</td></tr><tr><td>Ver grupos</td><td>Veja quais grupos existem no site</td><td>Ver grupos é necessário para todos os outros recursos de gerenciamento de grupos na interface do usuário.</td></tr><tr><td>Editar detalhes do grupo</td><td>Alterar nomes de grupos e conceder função no status de logon.</td><td>&nbsp;</td></tr><tr><td>Adicionar usuários aos grupos</td><td>Associação dinâmica a grupos</td><td>Somente usuários com uma função de administrador no site podem atribuir uma função de administrador no site a outro usuário.</td></tr><tr><td>Excluir grupos</td><td>Remova grupos permanentemente</td><td>&nbsp;</td></tr></tbody></table>