---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d618e0a60a754474850b0eba5e493e7ace29cc09860383f52752c3b06da953c8
title: Usar projetos para gerenciar o acesso ao conteúdo
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/online/projects.md
canonical_url: https://help.tableau.com/v0.0/online/pt-br/projects.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9fdf041c41261c1eb5644a938e3def095f753b77d2d132f951e1a9eee3ff8aef
description: Use projects to organize content and manage permissions on Tableau Cloud and Tableau Server.
---
[Pular para o conteúdo principal](#main-content)

# Usar projetos para gerenciar o acesso ao conteúdo

Quando os usuários do Tableau Desktop publicam um conteúdo em um site no Tableau Cloud, eles podem selecionar um _projeto_ para publicá-lo.

Os projetos podem ser usados para navegação, organização e gerenciamento de acesso a ativos como pastas de trabalho, fontes de dados, ampliação e projetos aninhados. A partir do Tableau Cloud de outubro de 2022/Server 2022.3, se o Data Management estiver licenciado e o Catálogo estiver habilitado, um projeto também poderá conter ativos externos, como bancos de dados.

A imagem a seguir mostra o conteúdo no projeto de nível superior Operações, no ambiente de criação na Web. O projeto Operações contem alguns projetos aninhados (realçados) e pastas de trabalho publicadas. Um projeto também pode conter outros tipos de ativos.

![](/tableau/next/pt-br/online/pt-br/Img/project_and_content.png)

## Por que usar projetos

Os projetos auxiliam na criação de um processo escalonável para gerenciar o acesso ao conteúdo publicado em Tableau Cloud. As vantagens incluem:

- Eles permitem que os administradores deleguem gerenciamento de conteúdo para líderes de projeto que trabalham com o conteúdo, sem que precisar conceder acesso de administrador às configurações do site ou servidor.
    - Os líderes de projeto podem criar projetos aninhados no projeto de alto nível e manter o conteúdo de sua equipe em uma hierarquia simples.
    - **Observação:** os proprietários de projeto podem excluir os projetos de nível superior que possuem. Os líderes de projeto não podem excluir projetos de nível superior.
- Também podem facilitar a navegação do site para usuários de autoatendimento.
    - Os projetos segmentam o site do Tableau Cloud em áreas que oferecem aos usuários acesso com base na forma como usam os dados publicados para essas áreas ou no grupo de usuários do Tableau com o qual trabalham.
    - É possível ocultar projetos dos grupos que não precisam usá-los, criar um esquema de nomeação de projeto identificável e aproveitar as descrições dos projetos para esclarecer como usá-lo.
- Eles permitem o controle das permissões de modo eficaz.
    - Crie grupos baseado no nível de acesso de conteúdo que os usuários no grupo precisam e defina permissões padrão nos projetos. Isso permite saber exatamente quais capacidades os novos usuários obtêm por padrão, assim como quais capacidades todos os usuários obtêm quando um novo projeto é criado.

### Quando criar hierarquias de projeto (exemplo)

Muitas empresas têm diversos grupos distintos de usuários do Tableau, cada um com suas prioridades e líderes. Esses grupos podem compartilhar conteúdo da empresa inteira (ou até mesmo usar um pool de fontes de dados da empresa), mas eles usam os dados e relatórios primariamente da equipe específica. Neste caso ou em semelhantes, um exemplo de uso das hierarquias do projeto pode ser o seguinte:

1. Você, como administrador do site ou servidor, pode criar projetos de nível superior para cada equipe distinta do Tableau.
2. Em cada projeto de nível superior, você atribui o status de Líder do projeto aos responsáveis na equipe e altera o proprietário do projeto. Os líderes de projeto são os administradores de conteúdo, portanto, é importante que entendam como as permissões funcionam no Tableau, assim como as práticas recomendadas de gerenciamento de conteúdo do Tableau.
3. Cada líder de projeto pode gerenciar seu projeto, criando a estrutura nele que funciona para a equipe. Isto é, eles podem criar projetos secundários necessários com base na forma como os membros da equipe colaboram e compartilham dados e relatórios.

Como administrador de site, o benefício é se concentrar na integridade do sistema. O benefício para os usuários do Tableau é que as pessoas que conhecem as práticas recomendadas de trabalho com o Tableau e os dados podem gerenciar isso para suas equipes sem precisar enviar solicitações ao setor de TI para alterar permissões ou adicionar projetos.

### Use a árvore de projetos para navegar pelos projetos

Por padrão, o painel Explorar exibe uma árvore de projetos para ajudar você a navegar facilmente pelos seus projetos. Você pode usar a árvore de projetos para encontrar subprojetos dentro de uma pasta de projeto. Você também pode usar a árvore de projetos para procurar projetos.  

![A árvore do projeto no painel Explorar no Tableau Cloud.](/tableau/next/pt-br/online/pt-br/Img/Cloud_ProjectTree.png)  

Você pode ocultar e exibir a árvore do projeto clicando no ícone dela localizado no painel Explorar.  
  
![O ícone da árvore do projeto no painel Explorar no Tableau Cloud.](/tableau/next/pt-br/online/pt-br/Img/Cloud_ProjectTreeIcon.png)  

> [!TIP]
> 
> **Observação**: para garantir que a árvore do projeto esteja visível, mantenha uma largura de janela do navegador de pelo menos 1441px na página Explorar. Uma janela mais estreita (1440px ou menos) ou uma tela de resolução mais baixa ocultará a árvore do projeto.  

## Administração no nível do projeto

Para obter mais informações sobre como administrar projetos, consulte [Gerenciar permissões com projetos](https://help.tableau.com/v0.0/online/pt-br/permissions_projects.htm).

## Outros artigos nesta seção