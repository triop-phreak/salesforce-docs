---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b95ef3186fc595af9a0c2f17913cd3124d7df2588f1f925623cb745fbe139d05
title: Atualizar dados de fluxo usando a atualização incremental
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/prep/prep_incremental_refresh.md
canonical_url: https://help.tableau.com/current/prep/pt-br/prep_incremental_refresh.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f0502daceee988710a2ac5584e4496bd99e0a3c3d59f216d215cd96fda538463
description: Refresh flow data using incremental refresh in Tableau Prep.
---
[Pular para o conteúdo principal](#main-content)

# Atualizar dados de fluxo usando a atualização incremental

**Observação**: a partir da versão 2020.4.1, é possível criar e editar fluxos no Tableau Server e Tableau Cloud. O conteúdo deste tópico se aplica a todas as plataformas, salvo observação específica. Para obter mais informações sobre os fluxos de criação na Web, consulte [Tableau Prep na Web](https://help.tableau.com/current/server/pt-br/prep_web_auth.htm) na ajuda do Tableau Server.

A partir do Tableau Prep Builder versão 2020.2.1 e na Web, você pode configurar suas entradas e saídas de fluxo para atualizar de forma incremental para que apenas as novas linhas sejam recuperadas e processadas quando o fluxo for executado, economizando tempo e recursos.

Por exemplo, se o fluxo incluir dados de transações que atualizam diariamente, você pode configurar a atualização incremental para recuperar e processar apenas as novas transações todos os dias e, em seguida, executar uma atualização completa semanal ou mensal para atualizar todos os dados de fluxo.

## Requisitos e limitações da atualização incremental

### Requisitos

Para executar o fluxo usando atualização incremental, o Tableau Prep precisa das seguintes informações:

- O campo que detecta novas linhas na tabela de entrada.
- O campo a ser usado para comparar os últimos valores processados na saída do fluxo com os valores na entrada para determinar quais linhas são novas. Para obter mais informações, consulte [Atualização incremental com Anexar](#refreshAppend).
- Como deseja gravar os novos dados nas tabelas. Você pode adicionar novos dados às tabelas existentes, substituir os dados da tabela pelos dados novos ou, a partir do Tableau Prep Builder versão 2020.3.1 e na Web, substituir os dados na tabela existente.

### Limitações

- O Tableau Prep versão 2021.1.2 ou posterior é necessário ao executar a atualização incremental nas entradas de fluxo usando o conector Salesforce.
- A atualização incremental não tem suporte no momento ao gravar saídas de fluxo no Microsoft Excel, Amazon S3, CRM Analytics ou Databricks.
- As saídas para arquivos .csv são compatíveis apenas com a tabela Criar.
- As saídas para extrações .hyper locais ou publicadas são compatíveis apenas com Anexar à tabela.

## Opções de atualização de fluxo

O Tableau Prep permite selecionar como os dados são atualizados e como as tabelas são atualizadas com a saída de fluxo. A tabela a seguir descreve as diferentes opções e seus benefícios.

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col><col></colgroup><tbody><tr><th>Combinação de atualização</th><th>Dados processados</th><th>Atualização da tabela</th><th>Benefícios</th></tr><tr><td><span class="uicontrol">Atualização completa</span> + <span class="uicontrol">Criar tabela</span></td><td>Todos</td><td>Crie ou substitua a tabela existente pelo conjunto completo de dados.</td><td><p>Atualize todos os dados de cada execução de fluxo.</p></td></tr><tr><td><span class="uicontrol">Atualização completa</span> + <span class="uicontrol">Anexar à tabela</span></td><td>Todos</td><td>Adicione novas linhas à tabela existente.</td><td>Acompanhe os dados novos e existentes em cada execução de fluxo. <span class="uicontrol">Anexar à tabela</span> não está disponível para os tipos de saída .csv.</td></tr><tr><td><span class="uicontrol">Atualização completa</span> + <span class="uicontrol">Substituir dados</span></td><td>Todos</td><td>Substitua as linhas na tabela existente.</td><td>Mantenha sua estrutura de esquema de tabela existente, mas substitua todos os dados por cada execução de fluxo.</td></tr><tr><td><span class="uicontrol">Atualização incremental</span> + <span class="uicontrol">Criar tabela</span></td><td>Apenas novas linhas</td><td>Crie ou substitua a tabela existente somente pelas novas linhas.</td><td>Crie uma nova tabela apenas com as novas linhas como o conjunto completo de dados.<p>Se a fonte de dados de saída não existir ou não puder ser conectada quando o fluxo for executado, o fluxo falhará. Uma atualização completa é necessária para criar a saída antes que ela possa ser usada de forma incremental.</p></td></tr><tr><td><span class="uicontrol">Atualização incremental</span> + <span class="uicontrol">Anexar à tabela</span></td><td>Apenas novas linhas</td><td>Adicione as novas linhas à tabela existente.</td><td><p>Adicione somente as novas linhas à tabela existente. <span class="uicontrol">Anexar à tabela</span> não está disponível para os tipos de saída .csv. Consulte <a href="#refreshAppend" class="xref">Atualização incremental com Anexar</a>.</p></td></tr><tr><td><span class="uicontrol">Atualização incremental</span> + <span class="uicontrol">Substituir dados</span></td><td>Apenas novas linhas</td><td>Substitua todas as linhas na tabela existente somente pelas novas linhas.</td><td>Mantenha sua estrutura de esquema de tabela existente, mas substitua todos os dados apenas pelas novas linhas. Essa estrutura será seu conjunto completo de dados.</td></tr></tbody></table>

## Configurar atualização incremental

Para configurar o fluxo para usar a atualização incremental, você precisa especificar as configurações nas etapas de Entrada e Saída onde deseja usar essa opção. Na etapa de Entrada, especifique como o Tableau Prep encontrará as novas linhas. Na etapa Saída, especifique como as novas linhas são gravadas na tabela. Ao executar o fluxo, você pode selecionar um tipo de atualização completa ou incremental.

> [!TIP]
> 
> **Dica**: depois de configurar as etapas de entrada e saída para atualização incremental, você pode preservar e reutilizar as configurações. Copie e cole as etapas para usá-las em outros lugares do fluxo atual ou, no Tableau Prep Builder, use Salvar etapas como fluxo para salvar as etapas selecionadas em um arquivo local ou no servidor para reutilizá-las em outros fluxos. Para obter mais informações sobre como copiar, colar e reutilizar etapas, consulte [Copiar etapas, ações e campos](https://help.tableau.com/current/prep/pt-br/prep_copy_reuse_steps.htm).

1. No painel Fluxo, selecione a etapa de entrada que você quer configurar para atualização incremental.
2. No painel Entrada na guia Configurações, em Atualização incremental (seção Configurar atualização incremental em versões anteriores), defina as seguintes opções:
    
    - Selecione Ativar atualização incremental (Habilitar em versões anteriores).
    - Campo de entrada (Identificar novas linhas usando o campo nas versões anteriores): selecione o campo que deseja atualizar nos dados de entrada. Esse campo deve ser atribuído a um tipo de dados de Número (inteiro), Data ou Data e Hora. No momento, você só pode selecionar um campo.
        
        **Observação**: você pode remover ou renomear esse campo mais tarde no fluxo, desde que o campo especificado em Campo de saída (Nome do campo na saída em versões anteriores) possa ser usado para comparar esse campo à saída mais recente para encontrar novas linhas.
    - Saída: selecione a saída relacionada à entrada e que inclua o campo que será usado para comparar linhas.
    - Campo de saída (Nome do campo na saída em versões anteriores): selecione o campo a ser usado para comparar os últimos valores processados na saída do fluxo aos valores na entrada para encontrar novas linhas. Esse campo deve ter o mesmo tipo de dados e nome que o campo especificado no Campo de entrada (Identificar novas linhas usando o campo em versões anteriores).
        
        ![Configurações da etapa de Entrada com a seção Atualização incremental destacada. ](/tableau/current/pt-br/prep/pt-br/Img/prep_incremental_input.png)
    
    ### Atualização incremental com Anexar
    
    A atualização incremental primeiro procura o valor máximo existente do campo incremental na saída. Em seguida, ele filtra as linhas da entrada para adicionar apenas linhas com um valor maior no campo incremental. Por exemplo:
    
    Tabela existente:
    
    <table style="width: 100%;" class="simple-table"><colgroup><col style="width: 297px;"><col></colgroup><tbody><tr><td>Col1</td><td>Col2</td></tr><tr><td>ID 5</td><td>Linha 5</td></tr></tbody></table>
    
    Anexe novas linhas à tabela com base em col1:
    
    <table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><td>Col1</td><td>Col2</td></tr><tr><td>ID 1</td><td>NewRow1</td></tr><tr><td>ID 6</td><td>NewRow6</td></tr></tbody></table>
    
    - NewRow1 não é adicionada.
    - NewRow6 é adicionada.

## Configurar opções de gravação

Para concluir a configuração da atualização incremental, defina as Opções de gravação de saída para especificar como as novas linhas serão gravadas nas tabelas. Todas as saídas relacionadas à etapa de entrada configurada têm uma opção de gravação padrão selecionada, mas você pode alterá-la para uma opção compatível.

Você pode gerar as linhas para um arquivo (somente no Tableau Prep Builder), uma fonte de dados publicada ou um banco de dados. Alguns bancos de dados têm restrições de dados ou requisitos. Para obter mais informações sobre restrições e requisitos de banco de dados, consulte [Salvar dados de saída de fluxo em bancos de dados externos](https://help.tableau.com/current/prep/pt-br/prep_save_share.htm#save-flow-output-data--to-external-databases).

Por padrão, as saídas para extrações .hyper locais ou publicadas são definidas como Anexar à tabela. As saídas dos tipos de arquivo .csv estão definidas como Criar tabela.

1. No painel Fluxo, selecione a etapa de saída que você quer configurar para atualização incremental.
2. No painel Saída, na seção Opções de gravação, veja a opção de gravação padrão e faça alterações conforme necessário.
    
    - Criar tabela: esta opção cria uma nova tabela ou substitui a tabela existente pela nova saída.
    - Anexar à tabela: esta opção adiciona os novos dados à tabela existente. Se a tabela ainda não existir, uma nova tabela será criada quando o fluxo for executado pela primeira vez e as execuções subsequentes adicionarão novas linhas a essa tabela. Não disponível para tipos de saída .csv. Para obter mais informações sobre as combinações de atualização compatíveis, consulte [Opções de atualização de fluxo](#refresh-options)
    - Substituir dados (Tableau Prep Builder versão 2020.3.1 e posteriores e na Web): esta opção está disponível quando você deseja gravar sua saída em uma tabela existente em um banco de dados. Substitui os dados na tabela de banco de dados pelos dados de fluxo, mas mantém a estrutura do esquema de tabela.
    
    ![Menu “Salvar saída em” com a opção “Acrescentar à tabela” selecionada. ](/tableau/current/pt-br/prep/pt-br/Img/prep_incremental_output4.png)

## Executar o fluxo

Você pode executar fluxos individuais usando a atualização incremental no Tableau Prep Builder, na Web ou na linha de comando. Para obter informações sobre como executar o fluxo a partir da linha de comando, consulte [Executar o fluxo com a atualização incremental ativada](https://help.tableau.com/current/prep/pt-br/prep_run_commandline.htm#incremental-refresh).

Se você tiver o Data Management com o Tableau Prep Conductor ativado, pode executar o fluxo usando a atualização incremental com uma agenda no Tableau Server ou no Tableau Cloud.

**Observação**: na versão anterior, as opções de gravação são definidas no Tableau Prep Builder e não podem ser alteradas ao executar o fluxo no Tableau Server ou no Tableau Cloud. A partir do Tableau Server e do Tableau Cloud versão 2020.4, você pode editar o fluxo diretamente na Web. Para obter mais informações sobre como usar os fluxos de criação na Web, consulte [Tableau Prep na Web](https://help.tableau.com/current/server/pt-br/prep_web_auth.htm) na ajuda do Tableau Server.

Antes de executar seu fluxo usando a atualização incremental, você precisará primeiro executar uma atualização completa para criar a fonte de dados de saída no local de saída. As execuções de fluxo subsequentes podem então usar o processo de atualização incremental e recuperar e processar apenas as novas linhas, a menos que os dados de configuração de atualização incremental não sejam perdidos ou a saída existente seja removida.

Para executar uma atualização completa, selecione Atualização completa no botão suspenso no menu superior ou no painel Saída, ou clique no botão Executar fluxo no fluxo.

- Para executar o fluxo no Tableau Prep usando a atualização incremental, selecione Atualização incremental em um dos seguintes locais:
    - No menu superior, clique na opção suspensa no botão Executar.
        
        ![Uma janela que permite escolher entre uma atualização completa ou incremental, com a atualização incremental destacada.](/tableau/current/pt-br/prep/pt-br/Img/prep_incremental_run_menu.png)
    - No painel Saída, clique na opção suspensa no botão Executar fluxo.
        
        ![Uma caixa de diálogo apresentando as opções "Atualização completa" e "Atualização incremental" para executar um fluxo de dados.](/tableau/current/pt-br/prep/pt-br/Img/prep_incremental_run_button.png)
    - No painel Fluxo, clique na opção suspensa no botão Executar ao lado da etapa Saída.
        
        ![Uma caixa de diálogo com opções para criar uma tabela usando a atualização completa ou atualização incremental.](/tableau/current/pt-br/prep/pt-br/Img/prep_incremental_run_menu_flow.png)
    
    Se uma entrada com atualização incremental ativada estiver associada a várias saídas, essas saídas deverão ser executadas juntas e deverão usar o mesmo tipo de atualização. Ao executar a atualização no Tableau Prep, uma caixa de diálogo é exibida informando que deve executar ambas as saídas juntas.
    
    ![Caixa de diálogo Executar fluxo (atualização incremental) com uma tabela contendo saída e tipo de atualização e o botão Executar fluxo.](/tableau/current/pt-br/prep/pt-br/Img/prep_incremental_warning1.png)