---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 611890269938480b2df6bd3ccd866867bae0cf5731ec203f5ee40efa0066b00f
title: "Planos de migração: fontes de dados publicadas"
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/cmt-plan_datasources.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/cmt-plan_datasources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8fe31ee9db45de77903d81715ac43a92a3b563aa84481fbc7bc0c94d438a7a68
description: Select, map, and transform published data sources when building a Content Migration Tool plan.
products:
  - Tableau Advanced Management
---
[Pular para o conteúdo principal](#main-content)

# Planos de migração: fontes de dados publicadas

A próxima etapa da fase de criação de um plano de migração no Content Migration Tool do Tableau é selecionar, mapear e adicionar as transformações às fontes de dados publicadas. O processo é muito semelhante à etapa Pastas de trabalho da fase de planejamento, principalmente a etapa de mapeamento da fonte de dados.

**Observação:** se as pastas de trabalho ou fontes de dados incluírem extrações, leia e compreenda as informações em [Migrar pastas de trabalho e fontes de dados com extrações](https://help.tableau.com/current/server-linux/pt-br/cmt-migration_extracts.htm).

## Etapa 1: seleção

Iniciando a fase Fontes de dados publicadas do plano de migração, você selecionará quaisquer fontes de dados que desejar incluir no plano de migração:

![Seleção de fonte de dados para mapeamento de dados.](/tableau/current/pt-br/server-linux/pt-br/Img/cmt-plan-datasource-selection.png)

As fontes de dados serão selecionadas somente no momento da migração. Existem dois métodos de seleção. Usar Specific Data Sources para escolher uma ou mais fontes de dados publicadas. Clique em Refresh para recarregar a lista de fontes de dados publicadas.

A segunda opção é All Data Sources, que seleciona todas as fontes de dados no site de origem.

## Etapa 2: mapeamento

A próxima etapa é mapear suas fontes de dados de origem para o novo destino. É semelhante à funcionalidade do mapeamento das pastas de trabalho.

![Página de mapeamento de fonte de dados com menu suspenso para adicionar mapeamento.](/tableau/current/pt-br/server-linux/pt-br/Img/cmt-plan-datasource-mapping.png)

Se você não fizer alterações aqui, as fontes de dados selecionadas simplesmente serão implantadas com o mesmo nome e projeto que a origem. Para adicionar o mapeamento da fonte de dados, clique em Add Mapping. As opções a seguir aparecerão na área de mapeamento.

![Um formulário com campos para nome, projeto, nome de destino e projeto de destino.](/tableau/current/pt-br/server-linux/pt-br/Img/cmt-plan-datasource-mapping-options.png)

A entrada tem as seguintes opções:

### Excluir

Clicar no link Delete excluirá esta entrada de mapeamento.

### Nome

Utilize o menu Name para selecionar a fonte de dados que deseja mapear. É possível selecionar (All Selected Data Sources) para escolher todas as fontes de dados.

### Projeto

O Project é o projeto dos nomes da fonte de dados associados.

### Nome de destino

Por padrão, o Content Migration Tool usará o mesmo Destination Name(Same As Source), mantendo o nome original no arquivo de origem, mas você pode digitar um novo nome aqui para a pasta de destino.

### Projeto de destino

Se seus projetos de destino já foram criados em seu site, você pode escolher em qual projeto colocar suas pastas de trabalho migradas ou clicar em Add New para criar um novo projeto. Você pode criar diferentes destinos do projeto para fontes de dados individuais.

![Um formulário para adição ou modificação de fontes de dados, com campos para nome, projeto, nome de destino e processo de destino.](/tableau/current/pt-br/server-linux/pt-br/Img/ptd-plan-datasource-mapping-dest-proj.png)

Na maioria das situações, se houver várias entradas de mapeamento para uma única fonte de dados, um erro de validação será exibido e deverá ser corrigido para continuar. Há uma exceção importante para isso: uma fonte de dados pode corresponder a uma seleção específica e a uma entrada de mapeamento de todo o projeto. Nesta instância, a entrada mais específica será usada.

Ao concluir todo o mapeamento necessário da fonte de dados, clique em Next para continuar.

![Um ícone Próximo.](/tableau/current/pt-br/server-linux/pt-br/Img/cmt-icon-next.png)

## Etapa 3: transformações da fonte de dados

É possível modificar suas fontes de dados utilizando a opção de transformação. Clique em Add Transformation para ver a lista de transformações disponíveis.

![Um menu suspenso para adicionar uma transformação.](/tableau/current/pt-br/server-linux/pt-br/Img/cmt-datasource-transform-add-list.png)

Selecionar qualquer transformação da fonte de dados abre a janela Edit Transformation. Use isso para personalizar as fontes de dados selecionadas. As transformações são executadas na ordem em que são listadas, de cima para baixo.

Para a maioria das transformações de fonte de dados, há duas etapas básicas. A primeira etapa é inserir os Match Criteria para a fonte de dados desejada. Dependendo de qual tipo de conexão você selecionar, mais campos aparecerão na guia Match Criteria.

![Uma caixa de diálogo para editar uma transformação.](/tableau/current/pt-br/server-linux/pt-br/Img/cmt-datasource-transform-edit-match.png)

A segunda etapa depende do tipo de transformação que você está adicionando. Cada uma das transformações da fonte de dados tem valores diferentes a serem inseridos na segunda guia.

Você pode incluir notas na seção Comments à esquerda da janela Edit Transformation para cada uma das transformações que adicionar.

### Substituir Nome de tabela/esquema

Na guia Options, é possível substituir toda ou parte do nome de uma tabela ou de um esquema.

### Definir fórmula de cálculo

Na guia New Calculation Formula, você pode substituir o cálculo de uma coluna.

![Interface para definir uma fórmula em uma configuração de transformação de coluna.](/tableau/current/pt-br/server-linux/pt-br/Img/cmt-plan-datasource-transform-set-calc.png)

### Definir informação de conexão

Na guia Novos valores de conexão, insira o método de autenticação e os detalhes da conexão para a nova fonte de dados. Dependendo de qual tipo de conexão você selecionar, mais campos aparecerão

![Um campo de texto denominado “Caminho do arquivo”.](/tableau/current/pt-br/server-linux/pt-br/Img/cmt-plan-datasource-transform-set-cx.png)

### Definir SQL personalizado

Na guia Novo SQL personalizado, insira o nome da consulta SQL personalizada que você deseja modificar para Corresponder nome da consulta. O nome da consulta deve corresponder ao nome da consulta SQL personalizada da camada física da fonte de dados. Se esses nomes não corresponderem, a transformação falhará. Para obter mais informações sobre a modelagem de dados e a camada física, consulte [O modelo de dados do Tableau](https://help.tableau.com/current/server-linux/pt-br/datasource_datamodel.htm).

Depois de inserir o nome da consulta, insira o SQL personalizado desejado no campo de texto. Esteja ciente de que o SQL personalizado pode afetar negativamente o desempenho de suas pastas de trabalho, se usado incorretamente.

![Uma caixa de texto chamada “Corresponder nome da consulta” e uma caixa de texto maior chamada “SQL personalizado”.](/tableau/current/pt-br/server-linux/pt-br/Img/ptd-plan-transform-set-custom-sql.png)

### Remover extração

Não há a guia Options para essa transformação. Digite as informações de Match Criteria e a extração será removida durante a migração.

### Usar o Tableau Bridge

Não há a guia Options para essa transformação. Digite as informações e fontes de dados de Match Criteria que estejam dentro de uma rede privada (inacessível à Internet pública) e poderão ser atualizadas com o Tableau Bridge.

O site de destino do Tableau Cloud deve estar com o Tableau Bridge configurado, antes de migrar fontes de dados. Para obter informações sobre o Tableau Bridge, consulte [Usar o Tableau Bridge](https://help.tableau.com/current/online/pt-br/data_fresh_sync_section.htm) na Ajuda do Tableau Cloud. Após a migração, as fontes de dados precisarão receber uma agenda de atualização pelo Tableau Cloud.

### Aplicar credenciais salvas

Obsoleto na versão 2022.3. Em vez disso, use a transformação de fonte de dados Definir informações de conexão.

Na guia de opções, insira o Nome de usuário do Tableau e o Nome de usuário de credenciais salvas correspondente para a conexão de dados. Você só pode aplicar credenciais salvas para conexões de dados existentes na página Configurações de conta no site do Tableau. Para obter mais informações, consulte [Gerenciar credenciais salvas para as conexões de dados](https://help.tableau.com/current/server-linux/pt-br/manage_stored_credentials.htm).

![Duas caixas de texto solicitam um nome de usuário do Tableau e um nome de usuário com credenciais salvas.](/tableau/current/pt-br/server-linux/pt-br/Img/cmt-plan-datasource-transform-saved-credentials.png)

## Etapa 4: opções de publicação

A etapa final da fase Fonte de dados publicadas é criar transformações para permissões e marcas e finalizar as opções de publicação específicas das fontes de dados.

![A caixa de diálogo Opções de publicação da fonte de dados.](/tableau/current/pt-br/server-linux/pt-br/Img/cmt-datasource-pub-options.png)

#### Substituir fontes de dados mais recentes

Se selecionada, uma fonte de dados será publicada mesmo que substitua uma fonte de dados que foi atualizada mais recentemente.

#### Copiar permissões de fonte de dados

Quando selecionada, a ferramenta de migração tentará corresponder as permissões da fonte de dados publicada de origem o mais próximo possível.

#### Copiar Agendas de atualização de extrações

Quando selecionada, a ferramenta de migração tentará definir a agenda de atualização de extração de fonte de dados de destino para agendamentos correspondentes ao nome da origem.

**Obsevação:** os agendamentos de atualização de extração não podem ser criados no Tableau Cloud. Esta opção não está disponível se o destino for um site do Tableau Cloud. Para obter mais informações, consulte [Limitações de migração](https://help.tableau.com/current/server-linux/pt-br/cmt-migration_limitations.htm).

#### Copiar credenciais inseridas para fontes de dados

Copie as credenciais inseridas para fontes de dados publicadas. Disponível apenas ao migrar do Tableau Server para sites do Tableau Cloud. Para obter mais informações, veja [Migrar pastas de trabalho e fontes de dados com credenciais inseridas](https://help.tableau.com/current/server-linux/pt-br/cmt-migration_embedded_credentials.htm).

**Observação:** o CMT não oferece suporte à migração de credenciais inseridas para conexões OAuth. Para migrar o OAuth as credenciais inseridas no site de destino, use a transformação de fonte de dados [Definir informações de conexão](#plan_datasrc_trans).

#### Copiar proprietário de fonte de dados

Copie as configurações do proprietário da fonte de dados do local de origem para atribuir o proprietário da fonte de dados. Se não for selecionado, o usuário do Content Migration Tool recebe a propriedade da fonte de dados no local de destino.

#### Aplicar mapeamentos de usuários

Aplique mapeamentos de usuário para atribuir propriedade de conteúdo. Selecione esta opção se houver diferenças na sintaxe do nome de usuário no local de destino. Para obter mais informações, consulte [Planos de migração: permissões e propriedade](https://help.tableau.com/current/server-linux/pt-br/cmt-plan_users.htm).

### Opções de adição

Clique no menu suspenso Add Option para os diferentes tipos de transformações que você pode adicionar:

![Um menu suspenso para adicionar ou remover marcas, aplicar agendamentos de atualização de extração ou definir permissões.](/tableau/current/pt-br/server-linux/pt-br/Img/cmt-datasource-pub-options-add.png)

Para todos os tipos diferentes de transformações, há duas etapas básicas. A primeira etapa é criar sua seleção para a transformação. Nesse caso, selecione a fonte de dados que você deseja transformar. Na parte superior da lista, você pode selecionar Apply to all published data sources, que é uma opção para selecionar automaticamente todas as fontes de dados para transformações futuras. Você também pode Refresh a janela de exibição da fonte de dados para refletir as alterações ou atualizações no site de origem.

![Uma caixa de diálogo para definir permissões no nível da fonte de dados publicada.](/tableau/current/pt-br/server-linux/pt-br/Img/cmt-datasource-pub-perms.png)

A segunda etapa é inserir as seleções específicas da transformação selecionada.

### Remover marcas

Após selecionar as fontes de dados das quais deseja remover marcas, digite as marcas que deseja remover no campo na parte inferior e clique em Add. Nesta tela, você também pode optar por remover das fontes de dados de origem ou de destino. Se desejar remover uma marca inserida anteriormente, clique nela e pressione a tecla Excluir.

![Uma caixa de diálogo para remover marcas de fontes de dados publicadas.](/tableau/current/pt-br/server-linux/pt-br/Img/cmt-datasource-pub-tags-remove.png)

### Adicionar marcas

Após selecionar as fontes de dados desejadas, insira as marcas que deseja atribuir no campo na parte inferior e clique em Add. Se desejar remover uma marca, clique nela e pressione a tecla Excluir.

![Um diálogo para adicionar marcas a fontes de dados publicadas.](/tableau/current/pt-br/server-linux/pt-br/Img/cmt-datasource-pub-tags-add.png)

Além disso, em cada uma das transformações, é possível inserir anotações na seção Comments no lado esquerdo da janela Editar transformação.

### Aplicar agendas de atualização de extração

Essa transformação aplica agendamentos de atualização de extração de destino a fontes de dados migradas. A lista de agendas geradas é do destino.

**Obsevação:** os agendamentos de atualização de extração não podem ser criados no Tableau Cloud. Esta opção não está disponível se o destino for um site do Tableau Cloud. Para obter mais informações, consulte [Limitações de migração](https://help.tableau.com/current/server-linux/pt-br/cmt-migration_limitations.htm).

![Uma caixa de diálogo para aplicar um agendamento de atualização de extração.](/tableau/current/pt-br/server-linux/pt-br/Img/cmt-datasource-pub-extract-sched.png)

### Definir permissões

O último tipo de transformação é editar as permissões das fontes de dados selecionadas. Insira um Grupo ou Usuário e clique em Add. Ajuste as permissões conforme desejado. As quatro opções diferentes são Allow a permissão, Deny a permissão, Inherit ou manter o Source Value.

![Uma caixa de diálogo para definir permissões no nível da fonte de dados publicada.](/tableau/current/pt-br/server-linux/pt-br/Img/cmt-datasource-pub-perms-new.png)

## Etapa 5: continuar para a próxima etapa

Quando estiver pronto, clique em Nextpara ir para a seção [Planos de migração: permissões e propriedade](https://help.tableau.com/current/server-linux/pt-br/cmt-plan_users.htm) da fase de planejamento.

## Quem pode fazer isso

Um usuário do site do Tableau com uma função Explorer ou superior. Para migrar o conteúdo, você deve ter recursos de **Visualizar** e **Baixar de trabalho/Salvar uma cópia** no site de origem e direitos de Publicação no site de destino (recursos **Visualizar** e **Publicar**) para projetos de destino no local de destino. Para obter mais informações, consulte [Permissões](https://help.tableau.com/current/server-linux/pt-br/permissions.htm).