---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1c3478a2335f5176bfd2dccc25919a2bbcab661351b3da94b1c306f43346ec71
title: Adicionar projetos e mover conteúdo para eles
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/projects_add.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/projects_add.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6d33934b719c6fe0395d3277d5f018cdffa54e72879b6cf79fe31f0b3eea7d34
description: Add top-level and nested projects and move content between them.
---
[Pular para o conteúdo principal](#main-content)

# Adicionar projetos e mover conteúdo para eles

O conteúdo do Tableau (como pastas de trabalho ou fontes de dados) precisa estar em um projeto. A partir do Tableau Server 2022.3 e do Tableau Cloud de outubro de 2022, se o Data Management estiver licenciado e o Catalog habilitado, os ativos externos (como bancos de dados e tabelas) também poderão estar em projetos. Os administradores de servidor e site podem adicionar ou remover projetos de nível superior em um site e mover o conteúdo publicado de um projeto para outro. Os líderes de projetos com funções de site adequadas podem adicionar ou remover projetos secundários e mover o conteúdo entre projetos nos quais têm acesso de Líder de projeto.

Este artigo contém as etapas para criar e mover projetos. Recomendamos se familiarizar com o seguinte conteúdo relacionado:

- Para saber sobre os projetos e quando e por que usá-los, consulte [Usar projetos para gerenciar o acesso ao conteúdo](https://help.tableau.com/current/server-linux/pt-br/projects.htm).
- Antes de criar hierarquias de projetos, familiarize-se com [Permissões](https://help.tableau.com/current/server-linux/pt-br/permissions.htm#projectpermissions).
- Para ver as funções de site que permitem acesso completo de líder de projeto, consulte [Administração no nível do projeto](https://help.tableau.com/current/server-linux/pt-br/projects.htm#project-admin).

## Adicione um projeto secundário (aninhado) ou de nível superior

1. Enquanto estiver conectado no Tableau Server como um administrador ou líder de projeto, selecione a guia Explorar, em seguida, faça um dos seguintes:
    
    - Selecione Novo > Projeto para criar um novo projeto de nível superior (somente administradores podem fazer isso).
    - Navegue até o projeto onde deseja criar um subprojeto e abra-o, em seguida selecione Novo > Projeto. Se você não tiver certeza de onde encontrar o projeto filho, selecione Todos os projetos no menu suspenso ao lado de Explorar ou use os filtros no canto superior direito.
2. Insira um nome e uma descrição para o projeto e, em seguida, clique em Criar.
    
    ![Nova caixa de diálogo de projeto com campos para nome e descrição do projeto.](/tableau/current/pt-br/server-linux/pt-br/Img/projects_new1.png)
    
    É possível incluir formatação e hiperlinks na descrição do projeto. Selecione **Mostrar dicas de formatação** para a sintaxe. Também é possível [Adicionar uma imagem de projeto](https://help.tableau.com/current/server-linux/pt-br/custom_projectimage.htm).
    
    Ao inserir a descrição de um projeto, inclua um espaço entre letras maiúsculas e parênteses para exibir o conteúdo dentro deles, como “PROJETO (a)”. A omissão deste espaço causará problemas de exibição na descrição do projeto.
    
    **Observação:** para editar uma descrição do projeto mais tarde, selecione o ícone de informações próximo ao nome e clique em **Editar**.

## Use a árvore de projetos para navegar pelos projetos

Por padrão, o painel Explorar exibe uma árvore de projetos para ajudar você a navegar facilmente pelos seus projetos. Você pode usar a árvore de projetos para encontrar subprojetos dentro de uma pasta de projeto. Você também pode usar a árvore de projetos para procurar projetos.  

![A árvore do projeto no painel Explorar no Tableau Cloud.](/tableau/current/pt-br/server-linux/pt-br/Img/Cloud_ProjectTree.png)  

Você pode ocultar e exibir a árvore do projeto clicando no ícone dela localizado no painel Explorar.  
  
![O ícone da árvore do projeto no painel Explorar no Tableau Cloud.](/tableau/current/pt-br/server-linux/pt-br/Img/Cloud_ProjectTreeIcon.png)  

> [!TIP]
> 
> **Observação**: para garantir que a árvore do projeto esteja visível, mantenha uma largura de janela do navegador de pelo menos 1441px na página Explorar. Uma janela mais estreita (1440px ou menos) ou uma tela de resolução mais baixa ocultará a árvore do projeto.

## Mover um recurso para outro projeto

1. Na seção Explorar, localize o ativo que deseja descrever. Você pode usar os filtros no canto superior direito para pesquisar ou navegar pela hierarquia do projeto.
2. No menu Ações(…) da pasta de trabalho, selecione Mover.
3. Selecione um novo projeto para a pasta de trabalho e, em seguida, clique em Mover conteúdo.
    
    ![](/tableau/current/pt-br/server-linux/pt-br/Img/projects_move_project.png)
    
    Mover um projeto inclui mover todo o conteúdo, incluindo projetos secundários e seus ativos.

### Como a movimentação dos projetos afeta as permissões

Ao mover um projeto, as permissões de Líder do projeto se adaptam ao novo ambiente do projeto.

- Quando a hierarquia do projeto de destino for **Bloqueada**, as permissões de Líder do projeto anteriores serão removidas e novas serão concedidas, de acordo com as definidas no nível superior da hierarquia de destino.
- Quando a hierarquia do projeto de destino for **Personalizada**, as permissões de Líder do projeto anteriores concedidas implicitamente serão removidas, as definidas explicitamente serão mantidas e as novas serão concedidas de acordo com as definidas no nível superior da hierarquia de destino.

Ao mover projeto e ativos, as permissões podem ser afetadas. Para obter mais informações, consulte [Permissões](https://help.tableau.com/current/server-linux/pt-br/permissions.htm#moveproject).

## Excluir um projeto

Quando você exclui um projeto, todo o conteúdo do Tableau no projeto também é excluído. Se você deseja excluir um projeto, mas não o conteúdo, transfira o conteúdo para outro projeto e, em seguida, exclua o projeto.

Recursos externos, como bancos de dados e tabelas, não são excluídos, mas movidos para o Projeto padrão de recursos externos. (No Tableau Server 2022.3 e versões anteriores, os ativos podem ser encontrados em Ativos Externos.)

**Importante**

- Não é possível desfazer a exclusão de um projeto.
- A exclusão de um projeto exclui todo o conteúdo do Tableau, incluindo projetos secundários e seu conteúdo, mas não ativos externos.
- Você não pode excluir o projeto Padrão ou o Projeto padrão de ativos externos.

Para excluir um projeto:

1. Na seção Explorar, localize o projeto que deseja remover. Se você não tiver certeza de onde encontrar o projeto, selecione Todos os projetos no menu suspenso ao lado de Explorar ou use os filtros no canto superior direito.
2. No menu Ações (…) do projeto, selecione Excluir.
3. Confirme que deseja excluir o projeto.

## Requisitos para movimentação de ativos

Mover o ativo é efetivamente como removê-lo de um projeto e publicá-lo em outro. Para os não administradores, as permissões necessárias no projeto de origem são diferentes das permissões no projeto de destino.

### Função no site exigida

Para mover os ativos, os usuários devem ter uma das seguintes funções no site:

- Administrador do servidor (somente no Tableau Server)
- Creator (Administrador de site) ou Explorer (Administrador de site)
- Creator ou Explorer (pode publicar)

Os usuários com uma função no site Administrador do servidor ou Administrador de site não precisam de recursos adicionais.

### As permissões exigidas para o projeto no qual os usuários movem o conteúdo _para_

Os não administradores precisam ter o recurso de permissão Publicar para o projeto de destino.

### As permissões exigidas para o projeto no qual os usuários movem conteúdo _de_

Usuários não administradores devem

- Ser o proprietário do projeto, líder do projeto ou proprietário de conteúdo do projeto original
    
    OU
- Ter o recurso de permissão Mover do conteúdo (ou, para fontes de dados, ser o proprietário da fonte de dados). Ao mover um banco de dados com suas tabelas, o usuário deve ter o recurso Mover para o banco de dados _e_ as tabelas.

Para obter mais informações sobre como mover ativos, consulte [Mover conteúdo](https://help.tableau.com/current/server-linux/pt-br/permissions.htm#MoveContent).