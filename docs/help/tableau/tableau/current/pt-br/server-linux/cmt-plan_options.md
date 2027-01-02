---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 62cf7f904be17eef3dac24ac0f20fc02bf5fafa81ecee8b187279c4775af6ee1
title: "Planos de migração: opções de planejamento"
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/cmt-plan_options.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/cmt-plan_options.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a52d38c9280fe8b8d2228e418c9fa6c374ebb8ab251dbbe2447e9aa18c8d01af
description: Configure Content Migration Tool plan options like extract refresh and version control.
products:
  - Tableau Advanced Management
---
[Pular para o conteúdo principal](#main-content)

# Planos de migração: opções de planejamento

A última etapa da criação de um plano de migração no Content Migration Tool do Tableau é a configuração das opções de plano.

## Etapa 1: Configurar opções

![Configurações para opções de plano, incluindo extratos de atualização, tratamento de erros e criação automática de agendamentos](/tableau/current/pt-br/server-linux/pt-br/Img/cmt-plan-options02.png)

O Plan Name é o nome do plano como ele aparecerá no Content Migration Tool. É recomendado utilizar um nome de usuário amigável para o seu plano.

Seguem as opções disponíveis:

- Refresh Extracts After MigrationSe selecionada, as extrações de dados serão atualizadas imediatamente após a migração se o Content Migration Tool detectar que teriam sido modificadas durante a migração. Clique no link Filter para excluir trechos específicos. Para obter mais informações, consulte [Excluir as atualizações da extração](#exclude-extract-refreshes) abaixo.
- Automatically create Extract Refresh Schedules that do not Exist: Cria automaticamente agendas de extração de destino inexistentes. Se a opção não estiver selecionada, as agendas de origem que não existem no servidor de destino não serão copiadas.
- Continue Migration if Workbook or Data Source Fails: se marcada, os erros de migração de uma pasta de trabalho ou fonte de dados não farão com que a migração pare. Os erros serão registrados e a migração continuará. Erros durante o controle da versão sempre interromperão a migração.
- Continuar a migração se o mapeamento de permissão ou propriedade falhar: se marcado, erros ao copiar permissões ou propriedade não farão com que a migração pare. Os erros serão registrados e a migração continuará.

### Excluir atualizações de extração

Clicando Filtro ao lado de Atualizar extrações após a migração, você pode escolher as pastas de trabalho ou fontes de dados publicadas que não serão atualizadas automaticamente. Use os botões de seta para selecionar os itens que deseja excluir e clique emOK.

![Controle de versão para arquivar pastas de trabalho e fontes de dados publicadas, juntamente com onde arquivá-las.](/tableau/current/pt-br/server-linux/pt-br/Img/cmt-plan-options-exclude-extract-refresh.png)

## Etapa 2: controle de versão

Essas opções permitem evitar a perda das pastas de trabalho existentes no site de destino que podem ser substituídas pelas pastas de trabalho migradas.

![Controle de versão para arquivar pastas de trabalho e fontes de dados publicadas, juntamente com onde arquivá-las.](/tableau/current/pt-br/server-linux/pt-br/Img/cmt-plan-options-version-control.png)

Selecione Enable para salvar versões anteriores do seu conteúdo. Você pode optar por arquivar pastas de trabalho e/ou fontes de dados publicadas. Quando o controle de versão é ativado, você precisa selecionar um projeto no menu Archive To que lista todos os projetos no seu site de destino. Recomendamos a criação de um projeto de arquivo separado para armazenar seu conteúdo com versão. Clique no botão atualizar para exibir todos os projetos que foram adicionados ou modificados no site.

## Etapa 3: salvar plano

Depois de selecionar as opções do plano, clique em Save Plan para salvar seu plano para uso futuro. O plano será salvo na pasta `Documents\Tableau Content Migration Tool Plans` na sua máquina local.

## Etapa 4: continuar para a próxima etapa

Quando estiver pronto, clique em Verify & Run para encerrar a fase de Planejamento e preparar-se para executar o plano.

## Quem pode fazer isso

Um usuário do site do Tableau com uma função Explorer ou superior. Para migrar o conteúdo, você deve ter recursos de **Visualizar** e **Baixar de trabalho/Salvar uma cópia** no site de origem e direitos de Publicação no site de destino (recursos **Visualizar** e **Publicar**) para projetos de destino no local de destino. Para obter mais informações, consulte [Permissões](https://help.tableau.com/current/server-linux/pt-br/permissions.htm).