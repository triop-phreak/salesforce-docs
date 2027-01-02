---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e3018d6bf09b1b229d55fd0873e7c929b7bf7310c99957200d2a67ad0be26ea6
title: "Planos de migração: scripts de migração"
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/cmt-plan_scripts.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/cmt-plan_scripts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a806afbf77ea14964031bf67efaa3b6620790248801d2443ec08ab9a1c7be865
description: Add pre- and post-migration scripts to a Content Migration Tool plan.
products:
  - Tableau Advanced Management
---
[Pular para o conteúdo principal](#main-content)

# Planos de migração: scripts de migração

A próxima etapa da criação de um plano de migração no Content Migration Tool do Tableau é criar os scripts que você deseja executar com o plano antes ou depois da migração.

## Etapa 1: pré-migração

Uma seção Run Pre Migration da tela é dedicada a scripts que serão executados antes da migração.

![Configurações para habilitar a execução da pré-migração.](/tableau/current/pt-br/server-linux/pt-br/Img/cmt-plan-script-pre.png)

Cada campo tem um ícone de ajuda de onde você pode obter informações ao passar o cursor sobre ele. Para começar com seus scripts de pré-migração, selecione Enable, que então ativará os campos abaixo.

#### Working Directory

Este é o diretório de trabalho do script. O diretório padrão é a mesma pasta do plano de migração. Clique no botão Procurar para selecionar uma pasta diferente. O botão Reset restaura a pasta de plano de migração atual como sendo o diretório de trabalho.

#### Run

Esse menu suspenso permite que você escolha executar um script personalizado ou um executável com parâmetros.

#### Command Executable

Se você selecionou Executable with Parameters no menu Run , este campo aparecerá. Este é o caminho de arquivo para o comando executável para executar antes da migração. Digite diretamente ou utilize o botão Procurar para localizar o executável. Este é um campo obrigatório.

#### Command Parameters

Se você selecionou Executable with Parameters no menu suspenso Executar, este campo aparecerá. Insira os parâmetros da linha de comando aqui para utilizar com o comando executável.

#### Script

Se você selecionou Custom script no menu Executar , digite o script de pré-migração aqui. Ele será executado como um arquivo \*.cmd. Este é um campo obrigatório.

## Etapa 2: pós-migração

A metade da tela Run Post Migration é dedicada a scripts que serão executados após a migração.

![Interface para configurar scripts pós-migração com campos de executável e parâmetros.](/tableau/current/pt-br/server-linux/pt-br/Img/cmt-plan-script-post.png)

Cada campo tem um ícone de ajuda de onde você pode obter informações ao passar o cursor sobre ele. Para começar com seus scripts de pós-migração, selecione Enable, que então ativará os campos abaixo.

#### Working Directory

Este é o diretório de trabalho do script. O diretório padrão é a mesma pasta do plano de migração. Clique no botão Procurar para selecionar uma pasta diferente. O botão Reset restaura a pasta de plano de migração atual como sendo o diretório de trabalho.

#### Run

Esse menu suspenso permite que você escolha executar um script personalizado ou um executável com parâmetros.

#### Command Executable

Se você selecionou Executable with Parameters no menu Run , este campo aparecerá. Este é o caminho de arquivo para o comando executável para executar antes da migração. Digite diretamente ou utilize o botão Procurar para localizar o executável. Este é um campo obrigatório.

#### Parâmetros de comando

Se você selecionou Executable with Parameters no menu Run , este campo será exibido. Insira os parâmetros da linha de comando aqui para utilizar com o comando executável.

#### Script

Se você selecionou Custom script no menu Run , insira o script de pós-migração aqui. Ele será executado como um arquivo \*.cmd. Este é um campo obrigatório.

## Etapa 3: prosseguir para a próxima etapa

Quando você estiver pronto, clique em Next.

![Um ícone Próximo.](/tableau/current/pt-br/server-linux/pt-br/Img/cmt-icon-next.png)

## Quem pode fazer isso

Um usuário do site do Tableau com uma função Explorer ou superior. Para migrar o conteúdo, você deve ter recursos de **Visualizar** e **Baixar de trabalho/Salvar uma cópia** no site de origem e direitos de Publicação no site de destino (recursos **Visualizar** e **Publicar**) para projetos de destino no local de destino. Para obter mais informações, consulte [Permissões](https://help.tableau.com/current/server-linux/pt-br/permissions.htm).