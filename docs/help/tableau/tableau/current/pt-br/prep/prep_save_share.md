---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d50711398370936c4541ba27aff3311271c74e11772ff62390b8785b65cbb06b
title: Salvar e compartilhar seu trabalho do Tableau Prep
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/prep/prep_save_share.md
canonical_url: https://help.tableau.com/current/prep/pt-br/prep_save_share.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7df1e4cc0c51bd2b998248237c9ca31e515657819d0e743881f0dda6c1aca700
description: Save and share Tableau Prep work, including extracts and published data sources.
---
[Pular para o conteúdo principal](#main-content)

# Salvar e compartilhar seu trabalho

> [!WARNING]
> 
> A partir de 14 de outubro de 2025, o Data Cloud foi renomeado como Data 360. Durante essa transição, você pode ver referências a Data Cloud em nosso aplicativo e documentação. Embora o nome seja novo, a funcionalidade e o conteúdo permanecem inalterados.

Em qualquer ponto do fluxo, você pode salvar o trabalho manualmente ou deixar que o Tableau o faça automaticamente ao criar ou editar fluxos na Web.Existem algumas diferenças quando você trabalha com fluxos na Web.

Para obter mais informações sobre os fluxos de criação na Web, consulte **Tableau Prep na Web** na ajuda do [Tableau Server](https://help.tableau.com/current/server/pt-br/prep_web_auth.htm) e [Tableau Cloud](https://help.tableau.com/current/online/pt-br/prep_web_auth.htm).

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col></colgroup><tbody><tr><th>Tableau Prep Builder</th><th>Tableau Prep na Web</th></tr><tr><td><ul><li>Acesse uma visualização dos dados no fluxo no <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>.</li><li>Inclua conexões diretas de arquivos na entrada de fluxo ou empacote os arquivos e publique o fluxo empacotado no servidor.</li><li>Gere o fluxo para um arquivo, fpnte de dados publicada ou um banco de dados.</li></ul></td><td><ul><li>Crie e edite os fluxos na Web.</li><li>Carregue os arquivos nas entradas de fluxo e conecte-se a diversas fontes de dados.</li><li>Gere o fluxo para uma fonte de dados publicada ou um banco de dados.</li></ul></td></tr></tbody></table>

Para manter os dados atualizados, você pode executar os fluxos manualmente no Tableau Prep Builder ou na linha de comando.Você também pode executar os fluxos publicados no Tableau Server ou no Tableau Cloud manualmente ou de acordo com a agenda.Para obter mais informações sobre a execução de fluxos, consulte [Publicar um fluxo no Tableau Server ou Tableau Cloud](https://help.tableau.com/current/prep/pt-br/prep_conductor_publish_flow.htm#run_flows).

## Salvar um fluxo

No Tableau Prep Builder, você pode salvar o fluxo manualmente para fazer um backup de seu trabalho antes de executar qualquer operação adicional.Seu fluxo está salvo no formato de arquivo de fluxo (.tfl) do Tableau Prep.

Além disso, é possível empacotar os arquivos locais (Excel, arquivos de texto e extrações do Tableau) junto com o fluxo para compartilhar com terceiros, da mesma forma que se empacota uma pasta de trabalho para compartilhamento no Tableau Desktop.Apenas arquivos locais podem ser empacotados com um fluxo.Os dados de conexões de banco de dados, por exemplo, não são incluídos.

Na criação na Web, os arquivos locais são empacotados automaticamente com o nosso fluxo.As conexões diretas de arquivos ainda não são compatíveis.

As configurações de desempenho do fluxo (como as regras de Otimização de consulta e Intercalação configuradas na caixa de diálogo Configurações de desempenho) são salvas no arquivo de definição de fluxo (.tfl/.tflx).Para obter mais informações sobre esta configuração, consulte [Otimizar o desempenho do fluxo](https://help.tableau.com/current/prep/pt-br/prep_optimize_performance.htm).

Ao salvar o fluxo empacotado, ele é salvo como um Arquivo de fluxo empacotado do Tableau (.tflx).

- Para salvar seu fluxo manualmente, no menu superior, selecione Arquivo > Salvar.
- No Tableau Prep Builder, para empacotar os arquivos de dados com o fluxo, no menu superior, execute uma das ações a seguir:
    - Selecione Arquivo > Exportar fluxo empacotado
    - Selecione Arquivo > Salvar como.Em seguida, na caixa de diálogo Salvar como, selecione Arquivos de fluxo empacotados do Tableau no menu suspenso Salvar como tipo.

### Salvar os fluxos automaticamente na Web

Se você criar ou editar fluxos na Web, quando você fizer uma alteração no fluxo (conecte-se a uma fonte de dados, adicione uma etapa e assim por diante), o trabalho será salvo automaticamente em um intervalo de poucos segundos como rascunho para que você não o perca.

Você só pode salvar os fluxos no servidor em que está conectado no momento.Você não pode criar um fluxo de rascunho em um servidor e tentar salvá-lo ou publicá-lo em outro.Se você quiser publicar o fluxo para um projeto diferente no servidor, use a opção do menu Arquivo > Publicar como e selecione o projeto na caixa de diálogo.

Você só pode ver os fluxos de rascunho até publicá-los e disponibilizá-los para qualquer usuário que tenha permissões para acessar o projeto no servidor.Os fluxos no status de rascunho são marcados com o selo Rascunho para que você possa encontrar facilmente os fluxos em andamento. Se o fluxo nunca foi publicado, o selo Nunca publicado será mostrado ao lado do selo Rascunho.

![Uma tabela de fluxos por nome e status, como rascunho ou nunca publicado.](/tableau/current/pt-br/prep/pt-br/Img/prep_save_drafts.png)

Após a publicação do fluxo, quando você o edita e publica fluxo novamente, outra versão é criada.Você pode ver uma lista das versões de fluxo na caixa de diálogo Histórico de revisões.Na página Explorar, clique no menu ![O menu Mais opções é representado por 3 pontos.](/tableau/current/pt-br/prep/pt-br/Img/prep_moreoptions_icon.png)**Ações** e selecione Histórico de revisões.

Para obter mais informações sobre o gerenciamento do histórico de revisões, consulte [Trabalhar com revisões de conteúdo](https://help.tableau.com/current/pro/desktop/pt-br/qs_revision_history.htm) na Ajuda do Tableau Desktop.

**Observação**: o salvamento automático é ativado por padrão.Os administradores podem desativar o salvamento automático em um site, mas não é recomendado.Desative o salvamento automático, use o método de "Atualizar site" da API REST do Tableau Server e defina o atributo `flowAutoSaveEnabled` como false.Para obter mais informações, consulte [Métodos de site da API REST do Tableau Server: site de atualização](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_sites.htm#update_site).

### Recuperação automática de arquivos

Por padrão, o Tableau Prep Builder salvará automaticamente um rascunho dos fluxos abertos se o aplicativo travar ou falhar.Os fluxos de rascunho são salvos na pasta Fluxos recuperados em Meu repositório do Tableau Prep.Da próxima vez que você abrir o aplicativo, uma caixa de diálogo será mostrada com uma lista dos fluxos recuperados para você selecionar.Você poderá abrir um fluxo recuperado e continuar de onde parou ou excluir o arquivo de fluxo recuperado se não precisar dele.

**Observação**: se você recuperou fluxos na pasta Fluxos recuperados, esta caixa de diálogo será exibida sempre que você abrir o aplicativo até que a pasta esteja vazia.

![A caixa de diálogo Recuperação de arquivo mostra um único arquivo recuperado chamado "Superstore", modificado pela última vez em 7 de agosto de 2020.](/tableau/current/pt-br/prep/pt-br/Img/prep_filerecovery.png)

Se não quiser que esse recurso seja habilitado, como Administrador, você poderá desativá-lo durante ou após a instalação.Para obter mais informações sobre como desativar este recurso, consulte [Desativar recuperação de arquivos](https://help.tableau.com/current/desktopdeploy/pt-br/desktop_deploy_setting_changes.htm#turn-off-autosave-tableau-desktop-only) no guia de implantação do Tableau Desktop e do Tableau Prep.

### Recuperar fluxos excluídos

_Com suporte na criação na Web do Tableau Prep no Tableau Cloud e no Tableau Server versão 2025.3 e posterior._

Na criação na Web, você pode recuperar fluxos excluídos anteriormente da Lixeira.Se a Lixeira estiver ativada, em vez de serem excluídos permanentemente, os fluxos serão movidos temporariamente para a lixeira, onde você poderá recuperá-los ou excluí-los de forma permanente.Os fluxos em estado de rascunho ainda são excluídos permanentemente.Para obter mais informações a Lixeira, consulte [Lixeira](https://help.tableau.com/current/online/pt-br/recycle_bin.htm).

**Observação**: este recurso não está disponível no Tableau Prep Builder.

Para utilizar esta funcionalidade, é necessário o seguinte:

- **Permissões**: você deve receber a função de Administrador de site, Administrador de servidor, Creator ou Explorer (pode publicar).
- **Configuração do site**: a lixeira está ativada para seu site
- **Status do fluxo**: o fluxo deve ser publicado.

O período de tempo em que os fluxos são armazenados na Lixeira é definido pelo administrador.

#### Recuperar um fluxo

1. Na página inicial, expanda o painel lateral e selecione Lixeira.
2. Na página Lixeira, selecione Fluxos na lista suspensa Tipo de conteúdo.
    
    ![Página Lixeira, opções de menu suspenso mostrando Fluxos selecionados.](/tableau/current/pt-br/prep/pt-br/Img/prep_recycle_bin_content_type.png)
3. Selecione o menu Mais ações para o fluxo que você deseja restaurar e, em seguida, selecione Restaurar.
    
    ![Página da Lixeira mostrando o menu Mais ações do fluxo para restaurar um fluxo excluído.](/tableau/current/pt-br/prep/pt-br/Img/prep_recycle_bin_restore_menu.png)
4. Selecione um projeto como local de restauração.
    
    ![Caixa de diálogo Restaurar em que você seleciona um projeto para restaurar o fluxo excluído da Lixeira.](/tableau/current/pt-br/prep/pt-br/Img/prep_recycle_bin_restore_dialog.png)
5. Selecione Restaurar.

## Visualizar a saída do fluxo no Tableau Desktop

**Observação**: esta opção não está disponível na Web.

Às vezes, ao limpar seus dados, você pode querer verificar o andamento olhando no Tableau Desktop.Quando o fluxo é aberto no Tableau Desktop, o Tableau Prep Builder cria um arquivo .hyper permanente do Tableau ou um arquivo (.tds) de fonte de dados do Tableau.Esses arquivos são salvos no repositório do Tableau, no arquivo Fontes de dados, para que você possa usar os dados a qualquer momento.

Ao abrir o fluxo no Tableau Desktop, você pode ver a amostra de dados com a estiver trabalhando no fluxo com as operações aplicadas a ela, até a etapa selecionada.

**Observação**: embora você possa experimentar seus dados, o Tableau mostra apenas uma amostra dos dados e você não poderá salvar a pasta de trabalho como uma pasta de trabalho em pacote (.twbx).Quando estiver pronto para trabalhar com seus dados no Tableau, crie uma etapa de saída para seu fluxo e salve a saída em um arquivo ou como uma fonte de dados publicada, então conecte a fonte de dados completa no Tableau.

Para exibir a amostra de dados no Tableau Desktop, faça o seguinte:

1. Clique com o botão direito do mouse na etapa que deseja exibir os dados e selecione Visualizar no Tableau Desktop no menu de contexto.
    
    ![Um diagrama de fluxo de dados com a opção selecionada Visualizar no Tableau Desktop.](/tableau/current/pt-br/prep/pt-br/Img/prep_preview_in_desktop.png)
2. O Tableau Desktop é aberto na guia Planilha.

## Criar arquivos de extração de dados e fontes de dados publicadas

Para criar a saída de fluxo, execute o fluxo.Ao executar o fluxo, suas alterações são aplicadas a todo o conjunto de dados.Executar o fluxo resulta em um arquivo de fonte de dados do Tableau (.tds) e extração de dados do Tableau (.hyper).

**Observação**: fluxos que incluem dados espaciais só podem ser gerados para arquivos .hyper ou como uma fonte de dados publicada.Outros tipos de saída não são compatíveis no momento.Para obter mais informações sobre como trabalhar com dados espaciais, consulte [Criar cálculos espaciais e uniões de colunas.](https://help.tableau.com/current/prep/pt-br/prep_spatial_calculations_and_joins.htm)

#### Tableau Prep Builder

É possível criar um arquivo de extração da saída do fluxo para usar no Tableau Desktop ou para compartilhar os dados com terceiros.Criar um arquivo de extração nos formatos a seguir:

- Extração Hyper (.hyper): este é o tipo de arquivo de extração mais recente do Tableau.
- Valor separado por vírgula (.csv): salve a extração em um arquivo .csv para compartilhar os dados com terceiros.A codificação do arquivo CSV o exportado será UTF-8 com o BOM.
- Microsoft Excel (.xlsx): Uma planilha do Microsoft Excel.

#### Tableau Prep Builder e na Web

Publique sua saída de fluxo como uma fonte de dados publicada ou saída para um banco de dados.

- Salve sua saída de fluxo como uma fonte de dados no Tableau Server ou Tableau Cloud para compartilhar seus dados e fornecer acesso centralizado aos dados que você limpou, formatou e combinou.
- Salve sua saída de fluxo em um banco de dados para criar, substituir ou anexar os dados da tabela com seus dados de fluxo limpos e preparados.Para obter mais informações, consulte [Salvar dados de saída de fluxo em bancos de dados externos](#write_to_DB).

Use a atualização incremental ao executar seu fluxo para economizar tempo e recursos atualizando apenas novos dados em vez de seu conjunto de dados completo.Para obter informações sobre como configurar e executar o fluxo usando a atualização incremental, consulte [Atualizar dados de fluxo usando a atualização incremental](https://help.tableau.com/current/prep/pt-br/prep_incremental_refresh.htm).

Se tiver configurações de desempenho de fluxo ativadas (como regras de Otimização de consulta e Intercalação configuradas na caixa de diálogo Configurações de desempenho), ao publicar fluxos no Tableau Server para execuções de fluxo agendadas, as configurações de desempenho de consulta salvas governarão a execução em lote no mecanismo do processador em segundo plano, assim como fazem durante a criação interativa no Tableau Prep Builder.Para obter mais informações, consulte [Otimizar o desempenho do fluxo](https://help.tableau.com/current/prep/pt-br/prep_optimize_performance.htm).

**Observação**: para publicar a saída do Tableau Prep Builder no Tableau Server, a API REST do Tableau Server deve estar habilitada.Para obter mais informações consulte [Requisitos da REST API](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_requ.htm) na Ajuda da REST API do Tableau .Para publicar em um servidor que usa certificados de criptografia Secure Socket Layer (SSL), são necessárias etapas de configuração adicionais no computador que executa o Tableau Prep Builder.Para obter mais informações, consulte [Antes da instalação](https://help.tableau.com/current/desktopdeploy/pt-br/desktop_deploy_intro.htm) no Guia de implantação do Tableau Desktop e Tableau Prep Builder.

#### Incluir parâmetros em sua saída de fluxo

_Com suporte no Tableau Prep Builder e na Web a partir da versão 2021.4_

Inclua valores de parâmetro em seus nomes de arquivo de saída de fluxo, caminhos, nomes de tabela ou scripts SQL personalizados (versão 2022.1.1 e posterior) para executar facilmente seus fluxos para diferentes conjuntos de dados.Para obter mais informações, consulte [Criar e usar parâmetros em fluxos](https://help.tableau.com/current/prep/pt-br/prep_parameters.htm).

### Criar uma extração para um arquivo

**Observação**: esta opção de saída não está disponível ao criar ou editar fluxos na Web.

1. Clique no ícone de adição ![Um botão com um sinal de mais.](/tableau/current/pt-br/prep/pt-br/Img/prep_addicon.png) em uma etapa e selecione Adicionar saída.
    
    Se já tiver executado o fluxo anteriormente, clique no botão de executar fluxo ![O botão Executar fluxo aparece como uma seta voltada para a direita.](/tableau/current/pt-br/prep/pt-br/Img/prep_run_flow.png) na etapa de saída.Isso executa o fluxo e atualiza a saída.
    
    O painel de Saída é aberto e mostra um instantâneo de seus dados.
    
    ![Painel de saída do Tableau Prep.](/tableau/current/pt-br/prep/pt-br/Img/prep_outputpane.png)
2. No painel esquerdo, selecione Arquivo na lista suspensa Salvar saída no.Nas versões anteriores, selecione Salvar no arquivo.
3. Clique no botão Procurar, depois, na caixa de diálogo Salvar extração como, insira um nome para o arquivo e clique em Aceitar.
4. No campo Tipo de saída, selecione um destes tipos de saída:
    - Extração de dados do Tableau (.hyper)
    - Valores separados por vírgula (.csv)
    
    **Observação**: a partir da versão 2026.3, ao gerar um arquivo .csv, você pode incluir um separador de campo (como vírgula, barra vertical ou barra quebrada).Se usar esta saída como entrada para outro fluxo, o Tableau Prep detectará automaticamente o separador de campo ao ingerir a fonte de dados.
5. (Tableau Prep Builder) Na seção Opções de gravação, veja a opção de gravação padrão para gravar os novos dados nos arquivos e faça alterações conforme necessário.Para obter mais informações, consulte [Configurar opções de gravação](https://help.tableau.com/current/prep/pt-br/prep_incremental_refresh.htm#flow-writeoptions).
    
    - Criar tabela: esta opção cria uma nova tabela ou substitui a tabela existente pela nova saída.
    - Anexar à tabela: esta opção adiciona os novos dados à tabela existente.Se a tabela ainda não existir, uma nova tabela será criada e as execuções subsequentes adicionarão novas linhas a ela.
        
        **Observação**: a opção Anexar à tabela não é compatível com os tipos de saída .csv.Para obter mais informações sobre as combinações de atualização compatíveis, consulte [Opções de atualização de fluxo](https://help.tableau.com/current/prep/pt-br/prep_incremental_refresh.htm#refresh-options).
6. Clique em Executar fluxo para executar o fluxo e gerar o arquivo de extração.

### Criar uma extração para uma planilha do Microsoft Excel

_Com suporte no Tableau Prep Builder versão 2021.1.2 e posteriores.Essa opção de saída não está disponível ao criar ou editar fluxos na Web ou ao criar saídas para fluxos que incluem dados espaciais._

Quando você produz dados de fluxo para uma planilha do Microsoft Excel, pode criar uma nova planilha ou anexar ou substituir dados em uma planilha existente.Aplicam-se as seguintes condições:

- Apenas os formatos de arquivos .xlsx do Microsoft Excel são aceitos.
- As linhas da planilha começam na célula A1.
- Ao anexar ou substituir dados, pressupõe-se que a primeira linha seja cabeçalhos.
- Os nomes do cabeçalho são adicionados ao criar uma nova planilha, mas não ao adicionar dados a uma planilha existente.
- Qualquer formatação ou fórmulas nas planilhas existentes não são aplicadas à saída de fluxo.
- Gravar para tabelas ou intervalos nomeados não é aceito no momento.
- A atualização incremental não é aceita atualmente.

**Dados de fluxo de saída para um arquivo de planilha do Microsoft Excel**

1. Clique no ícone de adição ![Um botão com um sinal de mais.](/tableau/current/pt-br/prep/pt-br/Img/prep_addicon.png) em uma etapa e selecione Adicionar saída.
    
    Se já tiver executado o fluxo anteriormente, clique no botão de executar fluxo ![O botão Executar fluxo aparece como uma seta voltada para a direita.](/tableau/current/pt-br/prep/pt-br/Img/prep_run_flow.png) na etapa de saída.Isso executa o fluxo e atualiza a saída.
    
    O painel de Saída é aberto e mostra um instantâneo de seus dados.
    
    ![Dados de fluxo de saída para um arquivo de planilha do Microsoft Excel](/tableau/current/pt-br/prep/pt-br/Img/prep_write_to_excel3.png)
2. No painel esquerdo, selecione Arquivo na lista suspensa Salvar saída no.
3. Clique no botão Procurar, depois, na caixa de diálogo Salvar extração como, insira ou selecione o nome de arquivo e clique em Aceitar.
4. No campo Tipo de saída, selecione Microsoft Excel (.xlsx).
    
    ![Dados de fluxo de saída para um arquivo de planilha do Microsoft Excel](/tableau/current/pt-br/prep/pt-br/Img/prep_write_to_excel4.png)
5. No campo Planilha, selecione a planilha para a qual deseja gravar seus resultados ou digite um novo nome no campo e clique em Criar nova tabela.
6. Na configuração Opções de gravação, selecione uma das seguintes opções:
    - Criar tabela: cria ou recria (se o arquivo já existir) a planilha com os dados de fluxo.
    - Anexar à tabela: adiciona novas linhas a uma planilha existente.Se a planilha não existir, uma é criada e as execuções de fluxo subsequentes adicionam linhas a essa planilha.
    - Substituir os dados: substitui todos os dados, exceto a primeira linha em uma planilha existente pelos dados de fluxo.
        
        Uma comparação de campo mostra os campos no fluxo que correspondem aos campos na planilha, caso a planilha já exista.Se a planilha for nova, será exibida uma correspondência de campo de um para um.Todos os campos que não correspondem são ignorados.
        
        ![Dados de fluxo de saída para um arquivo de planilha do Microsoft Excel](/tableau/current/pt-br/prep/pt-br/Img/prep_write_to_Excel2.png)
7. Clique em Executar fluxo para executar o fluxo e gerar o arquivo de extração do Microsoft Excel.

### Criar uma fonte de dados publicada

1. Clique no ícone de adição ![Um botão com um sinal de mais.](/tableau/current/pt-br/prep/pt-br/Img/prep_addicon.png) em uma etapa e selecione Adicionar saída.
    
    **Observação**: o Tableau Prep Builder atualiza fontes de dados publicadas anteriormente e mantém, a modelagem de dados (por exemplo, campos calculados, formatação de números e assim por diante) que possam ser incluídos na fonte de dados.Se a fonte de dados não puder ser atualizada, a fonte de dados, incluindo a modelagem de dados, será substituída.
2. O painel de saída é aberto e mostra um instantâneo de seus dados.
    
    ![O campo Salvar saída em é definido como Fonte de dados publicada.Uma tabela de dados é exibida.](/tableau/current/pt-br/prep/pt-br/Img/prep_publishasdatasource2.png)
3. Na lista suspensa Salvar saída em, selecione Fonte de dados publicada (Publicar como fonte de dados em versões anteriores).Preencha os campos a seguir:
    - Servidor (somente para o Tableau Prep Builder): selecione o servidor onde deseja publicar a fonte de dados e a extração de dados.Se não estiver logado a um servidor você será solicitado a entrar.
        
        **Observação**: a partir do Tableau Prep Builder versão 2020.1.4, depois de entrar no servidor, Tableau Prep Builderlembra o nome do servidor e as credenciais quando você fecha o aplicativo.Na próxima vez que você abrir o aplicativo, já estará conectado ao seu servidor.
        
        No Mac, você pode ser solicitado a fornecer acesso às chaves do Mac para que o Tableau Prep Builder possa usar certificados SSL com segurança para se conectar ao ambiente do Tableau Server ou do Tableau Cloud.
        
        Se você estiver enviando para o Tableau Cloud, inclua o pod onde seu site está hospedado no "serverUrl".Por exemplo, "https://eu-west-1a.online.tableau.com”, não "https://online.tableau.com".
    - Projeto: selecione o projeto onde deseja carregar a fonte de dados e a extração.
    - Nome: insira um nome de arquivo.
    - Descrição: insira uma descrição para a fonte de dados.
4. (Tableau Prep Builder) Na seção Opções de gravação, veja a opção de gravação padrão para gravar os novos dados nos arquivos e faça alterações conforme necessário.Para obter mais informações, consulte [Configurar opções de gravação](https://help.tableau.com/current/prep/pt-br/prep_incremental_refresh.htm#flow-writeoptions)
    - Criar tabela: esta opção cria uma nova tabela ou substitui a tabela existente pela nova saída.
    - Anexar à tabela: esta opção adiciona os novos dados à tabela existente.Se a tabela ainda não existir, uma nova tabela será criada e as execuções subsequentes adicionarão novas linhas a ela.
5. Clique em Executar fluxo para executar o fluxo e publicar a fonte de dados.

## Salvar dados de saída de fluxo em bancos de dados externos

_Esta opção de saída não está disponível ao criar saída para fluxos que incluem dados espaciais._

> [!IMPORTANT]
> 
> **Importante**: este recurso permite excluir permanentemente e substituir os dados em um banco de dados externo.Verifique se você tem permissões para gravar no banco de dados.  
> Para evitar a perda de dados, você pode usar a opção SQL personalizado para fazer uma cópia dos dados da sua tabela e executá-los antes de gravar os dados de fluxo na tabela.

Você pode se conectar a dados de qualquer um dos conectores que o Tableau Prep Builder ou a Web permite e enviar dados para um banco de dados externo.Isso permite adicionar ou atualizar dados em seu banco de dados com dados limpos e preparados do seu fluxo toda vez que o fluxo é executado.Este recurso está disponível para opções de atualização incremental e completa, salvo indicação em contrário.Para obter mais informações sobre como configurar a atualização incremental, consulte [Atualizar dados de fluxo usando a atualização incremental](https://help.tableau.com/current/prep/pt-br/prep_incremental_refresh.htm).

Quando você salva sua saída de fluxo em um banco de dados externo, o Tableau Prep faz o seguinte:

1. Gera as linhas e executa os comandos SQL no banco de dados.
2. Grava os dados em uma tabela temporária (ou área de preparação se for para Snowflake) no banco de dados de saída.
3. Se a operação for bem-sucedida, os dados serão movidos da tabela temporária (ou da área de preparação para Snowflake) para a tabela de destino.
4. Executa todos os comandos SQL que você deseja executar depois de gravar os dados no banco de dados.

Se o script SQL falhar, o fluxo também terá erros.No entanto, seus dados ainda serão carregados em suas tabelas de banco de dados.Você pode tentar executar o fluxo mais uma vez ou executar manualmente seu script SQL em seu banco de dados para aplicá-lo.

### Opções de saída

Você pode selecionar as seguintes opções ao gravar dados em um banco de dados.Se a tabela ainda não existir, ela será criada quando o fluxo for executado pela primeira vez.

- Anexar à tabela: esta opção adiciona dados a uma tabela existente.Se a tabela não existir, será criada quando o fluxo for executado pela primeira vez e os dados serão adicionados a essa tabela a cada fluxo subsequente executado.
- Criar tabela: esta opção cria uma nova tabela com os dados do seu fluxo.Se a tabela já existir, a tabela e qualquer estrutura de dados existente ou propriedades existentes definidas para a tabela serão excluídas e substituídas por uma nova tabela que usa a estrutura de dados de fluxo.Todos os campos existentes no fluxo são adicionados à nova tabela de banco de dados.
- Substituir dados: esta opção exclui os dados da tabela existente e os substitui pelos dados do seu fluxo, mas preserva a estrutura e as propriedades da tabela do banco de dados.Se a tabela não existir, a tabela será criada quando o fluxo for executado pela primeira vez e os dados da tabela forem substituídos por cada fluxo subsequente executado.

### Opções adicionais

Além das opções de gravação, você também pode incluir scripts de SQL personalizado ou adicionar uma nova tabela ao seu banco de dados.

- **Scripts de SQL personalizados**: insira seu SQL personalizado e selecione se deseja executar seu script antes, depois ou antes e depois que os dados forem gravados nas tabelas do banco de dados.Você pode usar esses scripts para criar uma cópia de sua tabela de banco de dados antes que os dados de fluxo sejam gravados na tabela, adicionar um índice, adicionar outras propriedades de tabela e assim por diante.
    
    **Observação**: a partir da versão 2022.1.1, você também pode inserir parâmetros em seus scripts SQL.Para obter mais informações, consulte [Aplicar parâmetros de usuário às etapas de saída](https://help.tableau.com/current/prep/pt-br/prep_parameters.htm#output_parameters).
- **Adicionar uma nova tabela**: adicione uma nova tabela com um nome exclusivo ao banco de dados em vez de selecionar uma na lista de tabelas existente.Se você quiser aplicar um esquema diferente do esquema padrão (Microsoft SQL Server e PostgreSQL), poderá especificá-lo usando a sintaxe `[schema name].[table name]`.

### Bancos de dados compatíveis e requisitos de bancos de dados

O Tableau Prep permite a gravação de dados de fluxo em tabelas em um número específico de bancos de dados.Os fluxos executados em uma agenda no Tableau Cloud só poderão ser gravados nesses bancos de dados se estiverem hospedados na nuvem.

Se você se conectar a fontes de dados locais, a partir da versão 2025.1, poderá usar um cliente do Tableau Bridge para se conectar e atualizar seus dados no Tableau Cloud.Isso requer um cliente Tableau Bridge configurado em um pool de clientes Bridge, com o domínio adicionado ao Lista de permissões de rede privada.No Tableau Prep Builder e na Web, ao se conectar à sua fonte de dados, certifique-se de que a URL do servidor corresponda ao domínio no pool de ponte.Para obter mais informações, consulte "Bancos de dados" na seção Tableau Cloud em [Publicar um fluxo do Tableau Prep Builder](https://help.tableau.com/current/prep/pt-br/prep_conductor_publish_flow.htm#publish-a-flow-from-tableau-prep-builder).

Alguns bancos de dados têm restrições de dados ou requisitos.O Tableau Prep também pode impor alguns limites para manter o alto desempenho ao gravar dados nos bancos de dados compatíveis.A tabela a seguir lista os bancos de dados onde você pode salvar seus dados de fluxo e quaisquer restrições ou requisitos de banco de dados.Os dados que não atendem a esses requisitos podem resultar em erros na execução do fluxo.

**Observação**: ainda não há suporte para definir limites de caracteres para os campos.No entanto, você pode criar as tabelas em seu banco de dados que incluem restrições de limite de caracteres e, em seguida, usar a opção Substituir dados para substituir seus dados, mas manter a estrutura da tabela no banco de dados.

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>Banco de dados</th><th>Requisitos ou restrições</th></tr><tr><td>Amazon Redshift</td><td><ul><li>Sequências em bloco não são aceitas.Consulte a documentação do <a href="https://docs.aws.amazon.com/redshift/index.html" target="_blank">Amazon Redshift</a> para obter mais informações. </li><li>Os nomes de campo são convertidos em letras minúsculas.</li><li>Até 8.192 caracteres podem ser escritos nos valores de campo de texto.Valores mais longos são truncados.</li></ul></td></tr><tr><td>Amazon S3 (somente saída)</td><td><a href="#AmazonS3" class="xref">Salvar dados de saída de fluxo no Amazon S3</a></td></tr><tr><td>Databricks</td><td><ul><li><p>O Tableau Prep Builder ou Tableau Server requer o driver de ODBC Databricks versão 2.8.2 ou mais recente.Os drivers necessários são implantados automaticamente em ambientes do Tableau Cloud.</p></li><li><p>Compatível com o Tableau Cloud ou ao publicar no Tableau Cloud (a partir da versão 2025.3).</p></li><li><p>O nome da tabela não pode exceder 255 caracteres ou incluir qualquer um dos seguintes caracteres:</p><ul><li><p>Ponto (.)</p></li><li><p>Espaço ( )</p></li><li><p>Barra (/)</p></li><li><p>Todos os caracteres de controle ASCII (00-1F hex)</p></li><li><p>O caractere DELETE (7F hex)</p></li><li><p>Ponto e vírgula (;)</p></li></ul></li><li><p>Compatível apenas com as opções de gravação <span class="uicontrol">Criar</span> e <span class="uicontrol">Substituir</span>.<span class="uicontrol">Anexar</span> não é compatível no momento.</p></li><li><p>Compatível apenas com atualização <span class="uicontrol">Completa</span>.A atualização incremental não é aceita.</p></li></ul></td></tr><tr><td>Google BigQuery</td><td><ul><li><p>O Tableau pode gravar até 2 GB como saída para a tabela.</p></li></ul></td></tr><tr><td>Microsoft SQL Server</td><td><ul><li>Até 3.072 caracteres podem ser escritos nos valores de campo de texto.Valores mais longos são truncados.</li><li>(Versão: 2022.3.1 e mais recentes) As saídas de fluxo publicadas no Tableau Server têm permissão de acesso de gravação a um banco de dados Microsoft SQL Server usando credenciais Run As.Consulte <code>maestro.output.write_to_mssql_using_runas</code> em <a href="https://help.tableau.com/current/server/pt-br/cli_configuration-set_tsm.htm">Opções tsm configuration set</a>.</li></ul></td></tr><tr><td>MySQL</td><td><ul><li>Até 8.192 caracteres podem ser escritos nos valores de campo de texto.Valores mais longos são truncados.</li></ul></td></tr><tr><td>Oracle</td><td><ul><li>Nomes de campo e tabela não podem exceder 30 caracteres.</li><li>Até 1.000 caracteres podem ser escritos nos valores de campo de texto.Valores mais longos são truncados.</li><li>Caracteres especiais nos nomes de campo podem causar erros.</li></ul></td></tr><tr><td>Pivotal Greenplum Database</td><td><ul><li>Até 8.192 caracteres podem ser escritos nos valores de campo de texto.Valores mais longos são truncados.</li></ul></td></tr><tr><td>PostgreSQL</td><td><ul><li>Até 8.192 caracteres podem ser escritos nos valores de campo de texto.Valores mais longos são truncados.</li></ul></td></tr><tr><td>SAP HANA</td><td><ul><li>Até 8.192 caracteres podem ser escritos nos valores de campo de texto.Valores mais longos são truncados.</li></ul></td></tr><tr><td>Snowflake</td><td><ul><li>Até 8.192 caracteres podem ser escritos nos valores de campo de texto.Valores mais longos são truncados.</li><li><p>As opções de warehouse devem ser definidas como retomada automática para permitir que o Tableau Prep grave dados no warehouse do banco de dados.Para obter mais informações, consulte <a href="https://docs.snowflake.com/en/user-guide/warehouses-overview.html#auto-suspension-and-auto-resumption" target="_blank">Suspensão e retomada automáticas</a> na documentação do Snowflake.</p></li></ul></td></tr><tr><td>Teradata</td><td><ul><li>Até 1.000 caracteres podem ser escritos nos valores de campo de texto.Valores mais longos são truncados.</li></ul></td></tr><tr><td>Vertica</td><td><ul><li>Até 8.192 caracteres podem ser escritos nos valores de campo de texto.Valores mais longos são truncados.</li></ul></td></tr></tbody></table>

### Salvar dados de fluxo em um banco de dados

**Observação**: você pode inserir suas credenciais no banco de dados ao publicar o fluxo.Para obter mais informações sobre como inserir credenciais, consulte a seção **Bancos de dados** em [Publicar um fluxo no Tableau Prep Builder](https://help.tableau.com/current/prep/pt-br/prep_conductor_publish_flow.htm#Publish).

1. Clique no ícone de adição ![Um botão com um sinal de mais.](/tableau/current/pt-br/prep/pt-br/Img/prep_addicon.png) em uma etapa e selecione Adicionar saída.
2. Na lista suspensa Salvar saída, selecione Banco de dados e Armazenamento na nuvem.
3. Na guia Configurações, insira estas informações:
    - Na lista suspensa Conexão, selecione o conector de banco de dados onde deseja gravar a saída de fluxo.São exibidos apenas os conectores compatíveis.Este pode ser o mesmo conector que você usou para sua entrada de fluxo ou um conector diferente.Se você selecionar um conector diferente, será solicitado a fazer logon.
        
        > [!IMPORTANT]
        > 
        > **Importante:** certifique-se de ter permissão de gravação para o banco de dados selecionado.Caso contrário, o fluxo só poderá processar parcialmente os dados.
        
        ![Salve dados de fluxo em um banco de dados.](/tableau/current/pt-br/prep/pt-br/Img/prep_wtdb1_254.png)
    - Na lista suspensa Banco de dados, selecione o banco de dados onde você deseja salvar os dados de saída de fluxo.Os esquemas ou bancos de dados devem ter pelo menos uma tabela para ficarem visíveis na lista suspensa.
    - Na lista suspensa Tabela, selecione a tabela onde você deseja salvar os dados de saída de fluxo.Dependendo da opção de gravação selecionada, uma nova tabela será criada, os dados de fluxo substituirão os dados existentes na tabela ou os dados de fluxo serão adicionados à tabela existente.
        
        Para criar uma nova tabela no banco de dados, digite um nome de tabela exclusivo no campo e clique em Criar nova tabela.Quando você executa o fluxo pela primeira vez, independentemente da opção de gravação selecionada, a tabela é criada no banco de dados usando o mesmo esquema que o fluxo.
        
        ![Caixa de diálogo Salvar saída em.](/tableau/current/pt-br/prep/pt-br/Img/prep_wtdb3.png)
4. O painel de saída mostra um instantâneo de seus dados.Uma comparação de campo mostra os campos no fluxo que correspondem aos campos na tabela, caso a tabela já exista.Se a tabela for nova, será exibida uma correspondência de campo de um para um.
    
    ![Salve dados de fluxo em um banco de dados.](/tableau/current/pt-br/prep/pt-br/Img/prep_wtdb1.png)
    
    Caso existam incompatibilidades de campo, uma nota de status mostra os erros.
    
    - **Sem correspondência: campo ignorado**: os campos existem no fluxo, mas não no banco de dados.O campo não será adicionado à tabela de banco de dados, a menos que você selecione a opção de gravação Criar tabela e execute uma atualização completa.Em seguida, os campos de fluxo são adicionados à tabela de banco de dados e usam o esquema de saída de fluxo.
    - **Sem correspondência: o campo conterá valores nulos**: os campos existem no banco de dados, mas não no fluxo.O fluxo passa um valor nulo para a tabela de banco de dados no campo.Se o campo existir no fluxo, mas for incompatível porque o nome de campo é diferente, você poderá navegar até uma etapa de limpeza e editar o nome de campo para corresponder ao nome de campo do banco de dados.Para obter informações sobre como editar o nome de campo, consulte [Aplicar operações de limpeza](https://help.tableau.com/current/prep/pt-br/prep_clean.htm#clean_list).
    - **Erro: os tipos de dados de campo não correspondem**: os tipos de dados atribuídos a um campo, tanto no fluxo quanto na tabela do banco de dados em que você está gravando sua saída, devem corresponder; caso contrário, o fluxo falhará.Você pode navegar até uma etapa de limpeza e editar o tipo de dados de campo para corrigir isso.Para obter mais informações sobre a mudança de tipos de dados, consulte [Consultar os tipos de dados atribuídos aos seus dados](https://help.tableau.com/current/prep/pt-br/prep_explore.htm#reviewdatatypes).
5. Selecione uma opção de gravação.Você pode selecionar uma opção diferente para atualização completa e incremental, e a opção é aplicada quando você seleciona seu método de execução de fluxo.Para obter mais informações sobre a execução do nosso fluxo usando a atualização incremental, consulte [Atualizar dados de fluxo usando a atualização incremental](https://help.tableau.com/current/prep/pt-br/prep_incremental_refresh.htm).
    - Anexar à tabela: esta opção adiciona dados a uma tabela existente.Se a tabela não existir, será criada quando o fluxo for executado pela primeira vez e os dados serão adicionados a essa tabela a cada fluxo subsequente executado.
    - Criar tabela: esta opção cria uma nova tabela.Se a tabela com o mesmo nome já existir, a tabela existente será excluída e substituída pela nova tabela.Qualquer estrutura de dados existente ou propriedades definidas para a tabela também são excluídas e substituídas pela estrutura de dados de fluxo.Todos os campos existentes no fluxo são adicionados à nova tabela de banco de dados.
    - Substituir dados: esta opção exclui os dados da tabela existente e os substitui pelos dados do seu fluxo, mas preserva a estrutura e as propriedades da tabela do banco de dados.
6. (opcional) Clique na guia SQL personalizado e insira seu script de SQL.Você pode inserir um script para executar Antes e Depois de os dados serem gravados na tabela.
    
    ![Salve a saída na tabela do banco de dados.](/tableau/current/pt-br/prep/pt-br/Img/prep_wtdb4.png)
7. Clique em Executar fluxo para executar o fluxo e gravar seus dados no banco de dados selecionado.

## Salvar dados de saída de fluxo em conjuntos de dados no CRM Analytics

_Com suporte no Tableau Prep Builder e na Web a partir da versão 2022.3_

**Observação**: o CRM Analytics tem vários requisitos e algumas limitações ao integrar dados de fontes externas.Para garantir que você possa gravar com êxito sua saída de fluxo no CRM Analytics, consulte [Considerações antes de integrar dados em conjuntos de dados](https://help.salesforce.com/s/articleView?id=sf.bi_integrate_considerations.htm) na ajuda do Salesforce.

Limpe seus dados usando o Tableau Prep e obtenha melhores resultados de previsão no CRM Analytics.Basta conectar aos dados de qualquer um dos conectores que o Tableau Prep Builder ou Tableau Prep na Web oferece suporte.Em seguida, aplique transformações para limpar seus dados e enviar seus dados de fluxo diretamente para conjuntos de dados no CRM Analytics aos quais você tem acesso.

Os fluxos que geram dados para o CRM Analytics não podem ser executados usando a interface de linha de comando.Você pode executar fluxos manualmente usando o Tableau Prep Builder ou um agendamento na Web com o Tableau Prep Conductor.

### Pré-requisitos

Para enviar dados de fluxo para o CRM Analytics, verifique se você tem as seguintes licenças, acesso e permissões no Salesforce e no Tableau.

#### Requisitos do Salesforce

<table class="table--plain"><colgroup><col style="width: 30%;"><col style="width: 70%;"></colgroup><thead><tr><th class="table--plain" style="text-align: left;">requisito</th><th class="table--plain" style="text-align: left;">description</th></tr></thead><tbody><tr><td class="table--plain"><b>Permissões do Salesforce</b></td><td class="table--plain"><p>Você deve estar designado para a licença <span class="uicontrol"> CRM Analytics Plus</span> ou<span class="uicontrol"> CRM Analytics Growth</span>.</p><p>A licença <span class="uicontrol">CRM Analytics Plus</span> inclui os conjuntos de permissões:</p><ul><li><p><span class="uicontrol">Administrador do CRM Analytics Plus</span>: habilita todas as permissões necessárias para administrar a plataforma CRM Analytics e o Einstein Discovery, incluindo permissões para criar e gerenciar aplicativos e aplicativos com modelo do CRM Analytics.</p></li><li><p><span class="uicontrol">Usuário do CRM Analytics Plus</span> : habilita todas as permissões necessárias para usar a plataforma CRM Analytics, Einstein Discovery e aplicativos com modelo do CRM Analytics e Aplicativos.</p></li></ul><p>A licença <span class="uicontrol">CRM Analytics Plus</span> inclui os conjuntos de permissões:</p><ul><li><p><span class="uicontrol">Administrador do CRM Analytics Growth</span>: habilita todas as permissões necessárias para administrar a plataforma CRM Analytics, incluindo permissões para criar e gerenciar aplicativos e aplicativos com modelo do CRM Analytics.</p></li><li><p><span class="uicontrol">Usuário do CRM Analytics Growth</span>: habilita todas as permissões necessárias para usar a plataforma CRM Analytics, Einstein Discovery e aplicativos com modelo do CRM Analytics e Aplicativos.</p></li></ul><p>Para obter mais informações, consulte <a href="https://help.salesforce.com/s/articleView?id=sf.bi_help_setup_general.htm" target="_blank">Saiba mais sobre licenças e conjuntos de atribuir usuários permissões do CRM Analytics</a> e <a href="https://help.salesforce.com/s/articleView?id=sf.bi_help_setup_basic.htm" target="_blank">Selecionar e atribuir conjuntos de permissões do usuário</a> na ajuda do Salesforce.</p></td></tr><tr><td class="table--plain"><p><b>Configurações do administrador</b></p></td><td class="table--plain"><p>Os administradores da Salesforce precisarão configurar:</p><ul><li><b>Extensões do Tableau Prep</b>: configure o Salesforce para <a href="https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm" target="_blank">criar um aplicativo cliente externo</a> (recomendado) ou <a href="https://help.tableau.com/current/server/pt-br/config_oauth_sfdc.htm#step-1-create-a-salesforce-connected-app" target="_blank">criar um aplicativo conectado</a> (obsoleto) para o Tableau Server (básico).Obrigatório apenas para Tableau Server.</li></ul></td></tr></tbody></table>

#### Requisitos do Tableau Prep

<table class="table--plain"><colgroup><col style="width: 30%;"><col style="width: 70%;"></colgroup><thead><tr><th class="table--plain" style="text-align: left;">requisito</th><th class="table--plain" style="text-align: left;">description</th></tr></thead><tbody><tr><td class="table--plain"><p><b>Licença e permissões do Tableau Prep</b></p></td><td class="table--plain"><p>Licença Creator.</p><p>Como criador, você precisa fazer login em sua conta organizacional do Salesforce e autenticar antes de selecionar Aplicativos e conjuntos de dados para gerar seus dados de fluxo.</p></td></tr><tr><td class="table--plain"><p><b>Conexões de dados OAuth</b></p></td><td class="table--plain"><p>Como administrador do servidor, configure o Tableau Server com uma ID de cliente OAuth e um segredo no conector.Isso é necessário para executar fluxos no Tableau Server.</p><p>Para obter mais informações, consulte <a href="https://help.tableau.com/current/server/pt-br/config_oauth_sfdc.htm#step-2-configure-tableau-server-for-salesforcecom-oauth" target="_blank">Configurar <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> para Oauth do Salesforce.com Oauth</a> na ajuda do Tableau&nbsp;Server.</p></td></tr></tbody></table>

### Salvar dados de fluxo em um CRM Analytics

Os seguintes limites de entrada do CRM Analytics se aplicam ao salvar de Tableau Prep Builder para CRM Analytics.

- Tamanho máximo de arquivo para uploads de dados externos: 40 GB
- Tamanho máximo de arquivo para todos os uploads de dados externos em um período contínuo de 24 horas: 50 GB

1. Clique no ícone de adição ![Um botão com um sinal de mais.](/tableau/current/pt-br/prep/pt-br/Img/prep_addicon.png) em uma etapa e selecione Adicionar saída.
2. Na lista suspensa Salvar saída em, selecione CRM Analytics.
    
    ![Opções de salvamento de conjunto de dados com o menu suspenso Conexão expandido.](/tableau/current/pt-br/prep/pt-br/Img/prep_output_crma_signin.png)
3. Na seção Conjunto de dados de dados, conecte-se ao Salesforce.
    
    Faça login no Salesforce e clique em Permitir para conceder ao Tableau acesso aos aplicativos e conjuntos de dados do CRM Analytics ou selecione uma conexão existente do Salesforce
4. No campo Nome, selecione um nome de conjunto de dados existente.Isso substituirá o conjunto de dados pela saída do fluxo.Caso contrário, digite um novo nome e clique em Criar novo conjunto de dados para criar um novo conjunto de dados no aplicativo CRM Analytics selecionado.
    
    **Observação**: os nomes dos conjuntos de dados não podem exceder 80 caracteres.
    
    ![Opções de salvamento de conjunto de dados com MyDataSet inserido no campo de nome.](/tableau/current/pt-br/prep/pt-br/Img/prep_output_crma_dataset.png)
5. Abaixo do campo Nome, verifique se o aplicativo mostrado é o aplicativo para o qual você tem permissão para gravar.
    
    Para alterar o aplicativo, clique em Procurar conjuntos de dados, selecione o aplicativo na lista, insira o nome do conjunto de dados no campo Nome e clique em Aceitar.
    
    ![A caixa de diálogo Selecionar conjunto de dados mostra uma lista de conjuntos de dados.](/tableau/current/pt-br/prep/pt-br/Img/prep_output_crma_dataset_app.png)
6. Na seção Opções de gravação, Atualização completa e Criar tabela são as únicas opções com suporte.
7. Clique em Executar fluxo para executar o fluxo e gravar seus dados no conjunto de dados CRM Analytics.
    
    Se a execução do fluxo for bem-sucedida, você poderá verificar os resultados de saída no CRM Analytics na guia Monitor do gerenciador de dados.Para obter mais informações sobre esse recurso, consulte [Monitorar um carregamento de dados externos](https://help.salesforce.com/s/articleView?id=sf.bi_integrate_systemjob_monitoring.htm) na ajuda do Salesforce.

## Salvar dados de saída de fluxo em Data Cloud

_Com suporte no Tableau Prep Builder e na Web a partir da versão 2023.3_

Prepare seus dados com o Tableau Prep e associe-os aos conjuntos de dados existentes no Data Cloud.Use qualquer um dos conectores compatíveis com o Tableau Prep Builder ou o Tableau Prep na Web para importar seus dados, limpar e preparar seus dados e, em seguida, enviar seus dados de fluxo diretamente para o Data Cloud usando a API de ingestão.

### Pré-requisitos de permissão

<table class="table--plain"><colgroup><col style="width: 30%;"><col style="width: 70%;"></colgroup><tbody><tr><td class="table--plain"><p><b>Licença do Salesforce</b></p></td><td class="table--plain"><p>Para obter informações sobre edições do Data Cloud e licenças complementares, consulte <a href="https://help.salesforce.com/s/articleView?id=sf.c360_a_dc_editions.htm">Edições e licenças padrão do Data Cloud</a> na ajuda do Salesforce.</p><p>Veja também <a href="https://help.salesforce.com/s/articleView?id=sf.c360_a_limits_and_guidelines.htm">Limites e diretrizes do Data Cloud</a>.</p></td></tr><tr><td class="table--plain"><b>Permissões de espaço de dados</b></td><td class="table--plain"><p>Você deve estar atribuído a um espaço de dados e a um dos seguintes conjuntos de permissões no Data Cloud:</p><ul><li>Administrador de nuvem de dados do cliente</li><li>Data Cloud para administrador de marketing</li><li>Especialista em Data Cloud para a conscientização de dados de marketing</li></ul><p>Para obter mais informações, veja <a href="https://help.salesforce.com/s/articleView?id=sf.c360_a_data_spaces.htm" target="_blank">Gerenciar espaços de dados</a> e <a href="https://help.salesforce.com/s/articleView?id=sf.c360_a_data_space_permission_sets.htm" target="_blank">Gerenciar espaços de dados com conjuntos de permissões herdados</a>.</p></td></tr><tr><td class="table--plain"><p><b>Permissão de ingestão para Data Cloud</b></p></td><td class="table--plain"><p>Você deve ser atribuído ao seguinte para acesso de campo para ingestão no Data Cloud:</p><ul><li>Conector Data Cloud Salesforce</li></ul><p>Para obter mais informações, veja <a href="https://help.salesforce.com/s/articleView?id=sf.c360_a_enable_user_permissions_external_salesforce_org.htm">Habilitar permissões de objetos e campos</a>.</p></td></tr><tr><td class="table--plain"><b>Perfis do Salesforce</b></td><td class="table--plain"><p>Habilite o acesso ao perfil para:</p><ul><li>Permissões administrativas: API habilitada</li><li>Acesso ao aplicativo (aplicativo cliente externo ou aplicativo conectado): <i>NameOfApp</i></li></ul></td></tr><tr><td class="table--plain"><b>Licença e permissões do Tableau Prep</b></td><td class="table--plain">Licença Creator.Como criador, você precisa fazer login em sua conta organizacional do Salesforce e autenticar antes de selecionar Aplicativos e conjuntos de dados para gerar seus dados de fluxo.</td></tr></tbody></table>

### Salvar dados de fluxo em Data Cloud

Se você já usa a API de ingestão e chama manualmente as APIs para salvar conjuntos de dados no Data Cloud, você pode simplificar esse fluxo de trabalho usando o Tableau Prep.As configurações de pré-requisito são as mesmas do Tableau Prep.

Se esta for a primeira vez que você salva dados no Data Cloud, siga os requisitos de configuração em [Pré-requisitos de configuração do Data Cloud](#saveDC_setup).

1. Clique no ícone de adição ![Um botão com um sinal de mais.](/tableau/current/pt-br/prep/pt-br/Img/prep_addicon.png) em uma etapa e selecione Adicionar saída.
2. Na lista suspensa Salvar saída, selecione **Salesforce Data Cloud**.

![Um menu suspenso de opções para salvar sua saída.](/tableau/current/pt-br/prep/pt-br/Img/prep_saveDC.png)

4. Na seção Objeto, selecione a organização do Salesforce Data Cloud para fazer login.
    
    ![Exemplo de como salvar saída no Salesforce Data Cloud.](/tableau/current/pt-br/prep/pt-br/Img/prep_saveDCName.png)
5. No menu Salesforce Data Cloud, clique em Entrar.

Uma janela do navegador será aberta para _https://login.salesforce.com/_.

![A janela de autenticação do Salesforce Data Cloud solicita que os usuários façam logon usando o OAuth.](/tableau/current/pt-br/prep/pt-br/Img/prep_saveDC_login.png)

8. Faça login na organização Data Cloud usando seu nome de usuário e senha.
9. Na formulário Permitir acesso, clique em **Permitir**.

![O formulário Permitir acesso é exibido ao fazer logon no Data Cloud.](/tableau/current/pt-br/prep/pt-br/Img/prep_saveDC_allow.png)

11. Na seção Salvar saída para, insira o conector da API de ingestão e o Nome do objeto.

![Um formulário para salvar a saída no Salesforce Data Cloud.](/tableau/current/pt-br/prep/pt-br/Img/prep_saveDC_ingestion.png)

13. Para encontrar o nome do Conector de API de ingestão e Nome do objeto correspondente, faça o seguinte:
    - Faça login no Salesforce Data Cloud e navegue até Configuração do Data Cloud.
        
        ![O menu Configuração em uma organização do Salesforce mostrando a opção de menu Configuração do Data Cloud.](/tableau/current/pt-br/prep/pt-br/Img/prep_wtdb_DC_setup.png)
    - Na caixa Localização rápida, digite API de ingestão, então selecione API de ingestão nos resultados.
        
        ![O menu de localização rápida da configuração do Salesforce Org Data Cloud mostra a opção de menu da API de ingestão.](/tableau/current/pt-br/prep/pt-br/Img/prep_wtdb_DC_Ingestion_API_menu.png)
    - Na página API de ingestão, você verá os conectores disponíveis listados em Nome do conector.
        
        ![Página de ingestão da API do Salesforce Data Cloud mostrando a lista de nomes de conectores de ingestão de API.](/tableau/current/pt-br/prep/pt-br/Img/prep_wtdb_DC_Ingestion_API_Connectors.png)
    - Para encontrar o correspondente Nome do objeto para o conector que você deseja usar, selecione um conector na lista.Na página Detalhes do conector na seção Esquema, você verá os objetos correspondentes listados em Nome do objeto.
        
        ![Página de detalhes do conector da API de ingestão do Salesforce Data Cloud, mostrando os objetos correspondentes para o conector.](/tableau/current/pt-br/prep/pt-br/Img/prep_wtdb_DC_Ingestion_API_Connectors_Object.png)
14. A seção Opções de Gravação indica que as linhas existentes serão atualizadas se o valor especificado já existir em uma tabela, ou uma nova linha será inserida se o valor especificado ainda não existir.
15. Clique em Executar fluxo para executar o fluxo e gravar seus dados no Data Cloud.
16. Valide os dados no Data Cloud visualizando o status de execução no Data Stream e os objetos no Data Explorer.

#### Considerações

- É possível executar um fluxo por vez.A execução deve ser concluída no Data Cloud antes que outra saída Salvar possa ser executada.
- Os tempos de espera para salvar um fluxo no Data Cloud podem levar algum tempo para serem concluídos.Verifique o status no Data Cloud.
- Os dados são salvos no Data Cloud usando a função Upsert.Se um registro em um arquivo corresponder a um registro existente, o registro existente será atualizado com os valores dos seus dados.Se nenhuma correspondência for encontrada, o registro será criado como uma nova entidade.
- Para o Prep Conductor, se você agendar o mesmo fluxo para execução automática, os dados não serão atualizados.Isso ocorre porque apenas o Upsert é compatível.
- Você não pode cancelar o trabalho durante o processo de salvar no Data Cloud.
- Não há validação de campos salvos no Data Cloud.Valide os dados no Data Cloud.

### Pré-requisitos de configuração do Data Cloud

Estas etapas são um pré-requisito para salvar fluxos do Tableau Prep no Data Cloud.Para obter informações detalhadas sobre conceitos do Data Cloud e mapeamento de dados entre fontes de dados do Tableau e Data Cloud, consulte [Sobre a nuvem de dados do Salesforce](https://help.salesforce.com/s/articleView?id=sf.c360_a_data_cloud.htm).

#### Configurar o conector Salesforce API

Crie um fluxo de dados da API de ingestão a partir de seus objetos de origem fazendo upload de um arquivo de esquema no formato OpenAPI (OAS) com uma extensão de arquivo .yaml.O arquivo de esquema descreve como os dados do seu site são estruturados.Para obter mais informações, consulte o [Exemplos de arquivo YAML](#YMAL) e [API de ingestão.](https://help.salesforce.com/s/articleView?id=sf.c360_a_ingestion_api.htm)

1. Clique no ícone de engrenagem Configurar e depois Configuração da nuvem de dados.
2. Clique em API de ingestão.
3. Clique em Novo e forneça um nome de conector.
4. Na página de detalhes do novo conector, carregue um arquivo de esquema no formato OpenAPI (OAS) com uma extensão de arquivo `.yaml`.O arquivo de esquema descreve como os dados transferidos por meio da API são estruturados.

**Observação**: os esquemas da API de ingestão definiram requisitos.Veja [Requisitos de esquema](#saveDC_schemReq) antes da ingestão.

6. Clique Salvar no formulário Esquema de visualização.

#### Criar um fluxo de dados

Os fluxos de dados são uma fonte de dados trazida para o Data Cloud.Consiste nas conexões e nos dados associados ingeridos no Data Cloud.

1. Vá para o Iniciador de aplicativos e selecione Data Cloud.
2. Clique na guia Fluxo de dados.
3. Clique em Novo e selecione API de ingestão, então clique em Próximo.
4. Selecione a API de ingestão e os objetos.
5. Selecione o espaço de dados, a categoria e a chave primária e clique em Próximo.

Uma chave primária verdadeira deve ser usada para Data Cloud.Se não existir, você precisará criar um campo de fórmula para a chave primária.

Para Categoria, escolha entre Perfil, Engajamento ou Outro.Um campo de data e hora deve estar presente para objetos destinados à categoria de trabalho.Objetos do tipo perfil ou outros não impõem esse mesmo requisito.Para obter mais informações, veja [Categoria](https://help.salesforce.com/s/articleView?id=sf.c360_a_category.htm) e [Chave primária](https://help.salesforce.com/s/articleView?id=sf.c360_a_primary_key.htm).

8. Clique em Implantar.

Agora você tem um fluxo de dados e um objeto de lago de dados.Seu fluxo de dados agora pode ser adicionado a um espaço de dados.

![Uma página de fluxo de dados no Salesforce Data Cloud.](/tableau/current/pt-br/prep/pt-br/Img/prep_saveDC_data_stream.png)

#### Adicione seu fluxo de dados a um espaço de dados

Ao trazer dados de qualquer fonte para o Data Cloud, você associa os Objetos de lago de dados (DLOs) ao espaço de dados relevante com ou sem filtros.

1. Clique na guia Espaços de dados.

![Uma tabela de espaços de dados visualizados recentemente.](/tableau/current/pt-br/prep/pt-br/Img/prep_saveDCSF_recent.png)

3. Escolha o Espaço de dados padrão ou o nome do espaço de dados ao qual você está atribuído.
4. Clique em Adicionar dados.
5. Selecione o objeto de Lago de dados que você criou e clique em Próximo.
6. (Opcional) selecione filtros para o objeto.
7. Clique em Salvar.

#### Mapeie o objeto de Lago de dados para objetos do Salesforce

O mapeamento de dados relaciona os campos do Objeto de lago de dados aos campos do Objeto de modelo de dados (DMO).

1. Vá para a guia Fluxo de dados e selecione o fluxo de dados que você criou.
    
    ![Formulário de status de mapeamento de dados com o botão Iniciar.](/tableau/current/pt-br/prep/pt-br/Img/prep_saveDC_map.png)
2. Na seção Mapeamento de dados, clique em Começar.

A tela de mapeamento de campo mostra seus DLOs de origem à esquerda e DMOs de destino à direita.Para obter mais informações, consulte [Mapear objetos do modelo de dados](https://help.salesforce.com/s/articleView?id=sf.c360_a_map_custom_data_model_objects.htm).

#### Criar um aplicativo cliente externo ou aplicativo conectado para a API de ingestão do Data Cloud

Para enviar dados para o Data Cloud usando a API de ingestão, configure o Salesforce para usar um aplicativo cliente externo (recomendado) ou um aplicativo conectado (obsoleto).Para obter mais detalhes, consulte o seguinte na Ajuda do Salesforce:

- Para aplicativo cliente externo: [Definir as configurações de OAuth do aplicativo cliente externo](https://help.salesforce.com/s/articleView?id=xcloud.configure_external_client_app_oauth_settings.htm&type=5) e [Criar um aplicativo cliente externo](https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm&type=5)
- Para aplicativo conectado: [Habilitar configurações de OAuth para integração de API](https://help.salesforce.com/s/articleView?id=sf.connected_app_create_api_integration.htm) e [Criar um aplicativo conectado para API de ingestão do Data Cloud](https://help.salesforce.com/s/articleView?id=sf.c360_a_create_ingestion_api_connected_app.htm)

Como parte da configuração do seu aplicativo cliente externo ou aplicativo conectado para API de ingestão, você deve selecionar os seguintes escopos OAuth:

- Acesse e gerencie os dados da API de ingestão de Data Cloud (cdp\_ingest\_api)
- Gerencie dados de perfil do Data Cloud (cdp\_profile\_api)
- Execute consultas ANSI SQL nos dados do Data Cloud (cdp\_query\_api)
- Gerenciar dados do usuário por meio de APIs (api)
- Realizar solicitações em seu nome a qualquer momento (refresh\_token, offline\_access)

#### Requisitos de esquema

Para criar uma origem de API de ingestão no Data Cloud, o arquivo de esquema carregado deve atender a requisitos específicos.Consulte [Requisitos para esquema de API de ingestão](https://help.salesforce.com/s/articleView?id=sf.c360_a_ingestion_api_schema_req.htm).

- Os esquemas carregados devem estar em formato OpenAPI válido com extensão .yml ou .yaml.A versão 3.0.x do OpenAPI é suportada.
- Os objetos não podem ter objetos aninhados.
- Cada esquema deve ter pelo menos um objeto.Cada objeto deve ter pelo menos um campo.
- Os objetos não podem ter mais de 1.000 campos.
- Os objetos não podem ter mais de 80 caracteres.
- Os nomes dos objetos devem conter apenas a-z, A-Z, 0–9, \_, -.Sem caracteres Unicode.
- Os nomes dos campos devem conter apenas a-z, A-Z, 0–9, \_, -.Sem caracteres Unicode.
- Os nomes dos campos não podem ser nenhuma destas palavras reservadas: date\_id, location\_id, dat\_account\_currency, dat\_exchange\_rate, pacing\_period, pacing\_end\_date, row\_count, version.Os nomes dos campos não podem conter a cadeia de caracteres \_\_.
- Os nomes de campo não podem exceder 80 caracteres.
- Os campos atendem ao seguinte tipo e formato:
    - Para texto ou tipo booleano: cadeia de caracteres
    - Para tipo de número: número
    - Para tipo de data: cadeia de caracteres; formato: data-hora
- Os nomes dos objetos não podem ser duplicados; não diferencia maiúsculas de minúsculas.
- Os objetos não podem ter nomes de campos duplicados; não diferencia maiúsculas de minúsculas.
- Os campos de tipo de dados DateTime em suas cargas devem estar em ISO 8601 UTC Zulu com formato aaaa-MM-dd’T’HH:mm:ss.SSS’Z'.

Ao atualizar seu esquema, esteja ciente de que:

- Os tipos de dados de campo existentes não podem ser alterados.
- Ao atualizar um objeto, todos os campos existentes para esse objeto deverão estar presentes.
- Seu arquivo de esquema atualizado inclui apenas objetos alterados, portanto você não precisa fornecer todas as vezes uma lista abrangente de objetos.
- Um campo de data e hora deve estar presente para objetos destinados à categoria de trabalho.Objetos do tipo `profile` ou `other` não impõem esse mesmo requisito.

#### Exemplos de arquivo YAML

openapi: 3.0.3
  components:
    schemas:
      owner:
        type: object
        required:
          - id
          - name
          - region
          - createddate 
        properties: 
          id: 
            type: integer 
            format: int64 
          name: 
            type: string 
            maxLength: 50 
          region: 
            type: string 
            maxLength: 50 
          createddate: 
            type: string 
            format: date-time 
       car: 
         type: object 
         required: 
           - car\_id 
           - color 
           - createddate 
         properties: 
           car\_id: 
             type: integer 
             format: int64 
         color:
           type: string 
           maxLength: 50
         createddate: 
           type: string 
           format: date-time 

## Salvar dados de saída de fluxo no Amazon S3

_Disponível no Tableau Prep Builder 2024.2 e posterior, criação na Web e Tableau Cloud.Esse recurso ainda não está disponível no Tableau Server._

Você pode se conectar aos dados de qualquer um dos conectores suportados pelo Tableau Prep Builder ou pela Web e salvar a saída do fluxo como um arquivo .parquet ou .csv no Amazon S3.A saída pode ser salva como novos dados ou você pode substituir os dados S3 existentes.Para evitar a perda de dados, você pode usar a opção SQL personalizado para fazer uma cópia dos dados da tabela e executá-la antes de salvar os dados de fluxo no S3.

Salvar sua saída de fluxo e conectar-se ao conector S3 são independentes um do outro.Não é possível reutilizar uma conexão S3 existente usada como conexão de entrada do Tableau Prep.

O volume total de dados e o número de objetos que você pode armazenar no Amazon S3 são ilimitados.Os objetos individuais do Amazon S3 podem variar em tamanho, de no mínimo 0 bytes a no máximo 5 TB.O maior objeto que pode ser carregado em um único PUT é de 5 GB.Para objetos maiores que 100 MB, os clientes devem considerar o uso do recurso de upload em várias partes.Consulte [Fazendo upload e copiando objetos usando upload de várias partes](https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpuoverview.html).

#### Permissões

Para gravar no bucket do Amazon S3, você precisa da região do bucket, do nome do bucket, do ID da chave de acesso e da chave de acesso secreta.Para obter essas chaves, você precisará criar um usuário de gerenciamento de identidade e acesso (IAM) na AWS.Consulte [Gerenciar chaves de acesso para usuários do IAM](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_credentials_access-keys.html).

### Salvar dados de fluxo no Amazon S3

1. Clique no ícone de adição ![Um botão com um sinal de mais.](/tableau/current/pt-br/prep/pt-br/Img/prep_addicon.png) em uma etapa e selecione Adicionar saída.
2. Na lista suspensa Salvar saída, selecione **Banco de dados e Armazenamento na nuvem**.
3. Na seção Tabela > Conexão, selecione Amazon S3 (somente saída).
4. No formulário Amazon S3 (somente saída), adicione as seguintes informações:
    
    - **ID da chave de acesso**: a ID da chave que você usou para assinar as solicitações enviadas ao Amazon S3.
    - **Chave de acesso secreta**: credenciais de segurança (senhas, chaves de acesso) usadas para verificar se você tem permissão para acessar o recurso da AWS.
    - **Região do intervalo**: o local do bucket do Amazon S3 (endpoint da região da AWS).Por exemplo: us-east-2.
    - **Nome do intervalo**: o nome do bucket S3 em que você deseja gravar a saída do fluxo.Os nomes dos buckets de duas contas da AWS na mesma região não podem ser iguais.
    
    **Observação**: para encontrar sua região S3 e o nome do bucket, faça login em sua conta AWS S3 e navegue até o console AWS S3.
5. Clique em Fazer logon.
6. No campo S3 URI, insira o nome do arquivo `.csv` ou `.parquet`.Por padrão, o campo é preenchido com `s3://<your_bucket_name>`.O nome do arquivo deve incluir a extensão `.csv` ou `.parquet.`
    
    Você pode salvar a saída do fluxo como um novo objeto S3 ou substituir um objeto S3 existente.
    
    - Para um novo objeto S3, digite o nome do arquivo `.parquet` ou `.csv`.O URI é mostrado no texto de visualização.Por exemplo: `s3://<bucket_name><name_file.csv>`.
    - Para substituir um objeto S3 existente, digite o nome do arquivo `.parquet` ou `.csv` ou clique em Navegar para encontrar os arquivos S3 existentes `.parquet` ou `.csv`.
        
        **Observação**: a janela Procurar objeto mostrará apenas arquivos que foram salvos de logins anteriores no Amazon S3.
7. Para Opções de gravação, um novo objeto S3 é criado com os dados do seu fluxo.Se os dados já existirem, qualquer estrutura de dados ou propriedades existentes definidas para o objeto serão excluídas e substituídas por novos dados de fluxo.Todos os campos existentes no fluxo são adicionados ao novo objeto S3.
8. Clique em Executar para executar o fluxo e gravar seus dados para S3.
    
    Você pode verificar se os dados foram salvos no S3 fazendo login em sua conta AWS S3 e navegando até o console AWS S3.

## Outros artigos nesta seção