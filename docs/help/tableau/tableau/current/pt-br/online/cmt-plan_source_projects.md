---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6ab063a5b243607ad935e05743e513f99cf247403c0cc47970ea01a4af7a0906
title: "Planos de migração: projetos de origem"
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/cmt-plan_source_projects.md
canonical_url: https://help.tableau.com/current/online/pt-br/cmt-plan_source_projects.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0faf0aa1cb8726e2336742ff518c9f313b5394a0d1fd2f72fbdf87f279aa09e5
description: Select source projects that determine which content is available to migrate in a plan.
products:
  - Tableau Advanced Management
---
[Pular para o conteúdo principal](#main-content)

# Planos de migração: projetos de origem

A próxima etapa na criação de um plano de migração no Content Migration Tool do Tableau é selecionar os projetos de origem. Projetos de origem são os projetos de onde as pastas de trabalho e as fontes de dados publicadas serão migradas. Os projetos que você escolher determinam quais pastas de trabalho estão disponíveis para migrar na próxima etapa do plano de migração.

## Etapa 1: selecionar seu projeto de origem

Há duas opções ao selecionar os projetos de origem, All Projectse Specific Projects:

![Interface para selecionar todos os projetos para migração com uma opção de atualização.](/tableau/current/pt-br/online/pt-br/Img/cmt-plan-source-proj-select-all.png)

A opção All Projects seleciona todos os projetos do site de origem que você especificou na etapa de Servidores. A opção Specific Projects permite selecionar projetos específicos do site de origem.

**Observação:** os projetos de origem devem conter pastas de trabalho ou fontes de dados. Content Migration Tool não migrará projetos vazios.

![Interface de seleção de projetos com opções para selecionar projetos específicos para migração.](/tableau/current/pt-br/online/pt-br/Img/cmt-plan-source-proj-select-specific.png)

Você pode selecionar cada projeto individualmente ou usar o botão Select All e depois desmarcar as seleções para os projetos que não deseja incluir. Se você fizer alterações no site da origem nesta etapa, poderá usar o botão Refresh para atualizar a lista de projetos.

![Um botão chamado "Atualizar".](/tableau/current/pt-br/online/pt-br/Img/cmt-plan-source-proj-refresh.png)

## Etapa 2: selecionar opções do projeto

Assim que os projetos de origem forem selecionados, selecione quais opções de projeto aplicar para o local de destino. Existem opções para criar projetos que não existem, além de copiar as permissões do projeto e propriedade do local de origem. Para atribuir uma nova propriedade de conteúdo com base em mapeamentos de usuário, selecione Aplicar mapeamentos de usuário.

![Menu de opções para criação de projeto e aplicação de mapeamento de usuário em um projeto de migração.](/tableau/current/pt-br/online/pt-br/Img/cmt-plan-source-proj-options.png)

- Criar projetos de destino: crie automaticamente projetos que não existem no local de destino. Content Migration Tool não criará projetos de destino se o projeto de origem estiver vazio ou nenhuma pasta de trabalho ou origem de dados for selecionada. Por padrão, as tentativas de migração para um projeto inexistente resultarão em uma migração com falha.
- Copiar permissões do projeto: copie as permissões do projeto de origem o mais próximo possível.
- Copiar proprietário do projeto: copie as configurações de propriedade do projeto do local de origem para atribuir o proprietário do projeto.
- Aplicar mapeamentos de usuário: aplique mapeamentos de usuário para atribuir propriedade de conteúdo dos projetos no local de destino. A propriedade do conteúdo não será aplicada se o projeto de destino já existir. Para obter mais informações, consulte [Planos de migração: permissões e propriedade](https://help.tableau.com/current/online/pt-br/cmt-plan_users.htm).

## Etapa 3: prosseguir para a próxima etapa

Depois de selecionar os projetos de origem, clique em Next para continuar para a seção [Planos de migração: pastas de trabalho](https://help.tableau.com/current/online/pt-br/cmt-plan_workbooks.htm) da fase de planejamento. Se estiver migrando pastas de trabalho entre dois projetos no mesmo site do Tableau, você escolherá seu projeto de destino na próxima seção.

## Quem pode fazer isso

Um usuário do site do Tableau com uma função Explorer ou superior. Para migrar o conteúdo, você deve ter recursos de **Visualizar** e **Baixar de trabalho/Salvar uma cópia** no site de origem e direitos de Publicação no site de destino (recursos **Visualizar** e **Publicar**) para projetos de destino no local de destino. Para obter mais informações, consulte [Permissões](https://help.tableau.com/current/online/pt-br/permissions.htm).