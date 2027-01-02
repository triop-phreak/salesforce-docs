---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6522592d7d60c84c866f80c5eb6efd48b1001b10701cfaed54d73e44c282f748
title: Adicionar mais dados na etapa de entrada
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/prep/prep_add_input_data.md
canonical_url: https://help.tableau.com/current/prep/pt-br/prep_add_input_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 35851993794190f22873b659d31326359c9bd09988ef4a38e9ee4c0392e00f69
description: Add, refresh, replace, and union data in the input step of a Tableau Prep flow.
---
[Pular para o conteúdo principal](#main-content)

# Adicionar mais dados na etapa de entrada

**Observação**: a partir da versão 2020.4.1, é possível criar e editar fluxos no Tableau Server e Tableau Cloud. O conteúdo deste tópico se aplica a todas as plataformas, salvo observação específica. Para obter mais informações sobre os fluxos de criação na Web, consulte **Tableau Prep na Web** na ajuda do [Tableau Server](https://help.tableau.com/current/server/pt-br/prep_web_auth.htm) e [Tableau Cloud](https://help.tableau.com/current/online/pt-br/prep_web_auth.htm).

Depois de se conectar a fontes de dados e começar a construir o fluxo, talvez você queira atualizar as conexões de dados à medida que novos dados entram. Você também pode unir colunas ou linhas de conjuntos de dados na etapa de entrada para tornar o trabalho com fontes de dados maiores mais eficiente.

## Atualizar os dados da etapa de entrada ou altere sua conexão

Se os dados forem alterados em seus arquivos ou tabelas de entrada após você começar a trabalhar com o seu fluxo, é possível atualizar a etapa de entrada para introduzir os dados novos. Você também pode alterar e atualizar facilmente conexões de etapa de entrada individuais sem interromper seu fluxo.

### Atualizar a fonte de dados

Em uma sessão do Tableau Prep, você tem várias opções para atualizar os dados em seu fluxo. Embora a maioria dos tipos de dados possa ser atualizada usando as opções descritas nesta seção, há algumas limitações.

- **Entrada de arquivo**: você pode atualizar esses tipos de dados no Tableau Prep Builder e no Tableau Server. Você não pode atualizar este tipo de dados no Tableau Cloud. Em vez disso, você pode atualizar os dados do arquivo no Tableau Prep Builder e, em seguida, republicar o fluxo no Tableau Cloud.
- **Entradas do Google Drive, One Drive, Dropbox, Box**: para atualizar esses tipos de fonte de dados, edite e substitua a conexão.

#### Atualizar a fonte de dados no painel Fluxo

No painel Fluxo, clique com o botão direito do mouse na etapa de entrada que quiser atualizar e selecione Atualizar no menu.

![Um menu suspenso com a opção de atualizar os selecionados.](/tableau/current/pt-br/prep/pt-br/Img/prep_refresh_data.png)

#### Atualizar a fonte de dados no menu superior

A partir da versão 2026.1, você pode ver a última vez que uma fonte de dados foi atualizada em uma sessão de fluxo. Se a fonte de dados não foi atualizada na sessão de fluxo, o status da atualização aparece como Nunca. Quando você abrir o fluxo pela primeira vez, todas as fontes de dados na lista mostrarão o status Nunca. Esse status também não é atualizado pela execução de fluxos em uma agenda.

![No Tableau Prep, a lista de fontes de dados que estão no fluxo e a última vez que foram atualizadas.](/tableau/current/pt-br/prep/pt-br/Img/prep_refresh_data_list.png)

Selecione uma fonte de dados individual na lista para atualizá-la ou atualize todas as fontes de dados no fluxo clicando no botão Atualizar. As fontes de dados que não podem ser atualizadas usando esse método serão listadas, mas aparecerão esmaecidas.

Para atualizar uma fonte de dados no menu Atualizar, siga um destes procedimentos:

- No painel Fluxo no menu superior, clique no botão Atualizar para atualizar os dados de todas as etapas de entrada. Somente as fontes de dados que podem ser atualizadas usando esse método serão atualizadas.
    
    ![O ícone de atualização.](/tableau/current/pt-br/prep/pt-br/Img/prep_refresh_top_menu.png)
- Para atualizar a fonte de dados de uma única etapa de entrada, clique na seta suspensa ao lado do botão Atualizar e selecione a fonte de dados na lista.

### Substituir a fonte de dados

_Aplica-se a tipos de arquivo, fontes de dados e extrações no Tableau Prep Builder e na Web._

Atualize sua fonte de dados editando conexões de entrada individuais ou substituindo fontes de dados de fluxo individuais por uma fonte de dados diferente.

#### Editar a conexão

Use esta opção para atualizar suas credenciais ou substituir a fonte de dados pelo mesmo tipo de fonte de dados.

**Observação**: para manter o desempenho, o Tableau Prep exibe amostras de grandes conjuntos de dados. Se os seus dados forem incluídos na amostra, você poderá ou não ver seus novos dados no painel Perfil. Altere as configurações de como os dados são incluídos na amostra na guia Amostra de dados na etapa de entrada, mas isso pode afetar o desempenho. Para obter mais informações sobre como definir o tamanho da amostra de dados, consulte [Definir o tamanho da amostra de dados](https://help.tableau.com/current/prep/pt-br/prep_configure_dastaset.htm#sample).

1. No painel Conexões, clique com o botão direito do mouse ou clique em Ctrl (MacOS) na fonte de dados e selecione Editar.
    
    ![O menu do botão direito em uma conexão no painel de dados com a opção Editar destacada.](/tableau/current/pt-br/prep/pt-br/Img/prep_edit_connection.png)
2. Restabeleça sua conexão ao fazer logon no banco de dados ou ao selecionar novamente o arquivo ou a extração do Tableau.

#### Substituir a conexão de entrada

Substitua facilmente uma fonte de dados existente em seu fluxo por qualquer nova fonte de dados sem interromper a conexão do fluxo. Dependendo da versão do Tableau Prep, você pode arrastar e soltar uma nova fonte de dados sobre a fonte de dados antiga ou desconectar e reconectar manualmente a fonte de dados.

**Arrastar e soltar para substituir a conexão de entrada** (versão 20224. e posterior)

1. No painel Conexões, arraste a nova tabela para o painel de fluxo na parte superior da etapa de entrada que deseja substituir e solte-a na opção Substituir.
    
    ![Substituir um campo no Tableau Prep.](/tableau/current/pt-br/prep/pt-br/Img/prep_input_replace.png)
2. Reconfigure todas as configurações e corrija qualquer erro conforme necessário.
    
    ![Arraste e solte novas tabelas no painel de fluxo para substituir a conexão de entrada.](/tableau/current/pt-br/prep/pt-br/Img/prep_replace_input_settings.png)

Desconecte e reconecte manualmente uma fonte de dados de entrada (versão 2022.3 e anteriores)

1. No painel Fluxo, clique com o botão direito do mouse na etapa de entrada que quiser atualizar e selecione Remover no menu.
    
    ![Menu ao clicar com o botão direito do mouse em uma etapa de entrada de fluxo do Tableau Prep com a opção Remover destacada.](/tableau/current/pt-br/prep/pt-br/Img/prep_refresh1.png)
    
    Isso fará com que o seu fluxo entre em um estado de erro temporariamente.
    
    ![Um fluxo sem uma etapa de entrada mostrando um estado de erro.](/tableau/current/pt-br/prep/pt-br/Img/prep_refresh2.png)
2. Conecte-se à fonte de dados nova ou atualizada.
3. Arraste a tabela até o painel Fluxo na parte superior da segunda etapa do fluxo onde deseja adicionar a etapa de entrada. Solte-a na opção Adicionar para reconectá-la ao fluxo.
    
    ![Arrastando uma conexão para a tela do Tableau Prep e soltando-a para adicionar manualmente uma etapa de entrada ao fluxo.](/tableau/current/pt-br/prep/pt-br/Img/prep_refresh_remove.png)

## Unir linhas de arquivos e tabelas de banco de dada na etapa de entrada

_As uniões de linhas de entrada só podem ser editadas e criadas no Tableau Prep Builder, mas podem ser agendadas para execução na Web._

Ao trabalhar com vários arquivos ou tabelas de banco de dados de uma única fonte de dados, é possível aplicar filtros para pesquisar arquivos ou usar curingas para encontrar tabelas por meio de uma pesquisa curinga e depois unir essas linhas de dados para incluir todos os dados do arquivo ou da tabela na etapa de entrada. Para unir as linhas dos arquivos, eles devem estar no mesmo diretório ou no subdiretório.

**Observação**: esta opção não está disponível para extrações do Tableau.

Os novos arquivos que são adicionados à mesma pasta que corresponde aos critérios de filtragem serão incluídos automaticamente na união de linhas na próxima vez que abrir o fluxo ou executá-lo a partir da linha de comando.

Os arquivos de fluxo em pacote (.tflx) não coletarão novos arquivos automaticamente pois os arquivos já estão empacotados com o fluxo. Para incluir novos arquivos de fluxos em pacote, abra o arquivo de fluxo (.tfl) no Tableau Prep Builder para coletar novos arquivos e empacotar novamente o fluxo para incluir os dados do arquivo novo.

Para unir as linhas das tabelas de banco de dados, elas devem estar no mesmo banco de dados e a conexão deste deve oferecer suporte ao uso de uma pesquisa curinga. Os seguintes bancos de dados oferecem suporte a este tipo de união de linhas:

- Amazon Redshift
- Microsoft SQL Server
- MySQL
- Oracle
- PostgreSQL

Se adicionar ou remover arquivos ou tabelas após criar a união de linhas, é possível atualizar a etapa de entrada para atualizar o fluxo com os dados novos ou alterados.

Se precisar unir dados de fontes de dados diferentes, é possível fazer isso usando uma etapa de União de linhas. Para obter mais informações sobre a criação de etapas da União de linhas, consulte [Unir linhas de dados](https://help.tableau.com/current/prep/pt-br/prep_combine.htm#Union).

### Arquivos de união de linhas

Por padrão, o Tableau Prep Builder une todos os arquivos .csv no mesmo diretório que o arquivo .csv ao qual se conectou ou todas as planilhas no arquivo Excel ao qual se conectou.

Se desejar alterar a união de linhas padrão, você pode filtrar os critérios de filtragem a seguir para encontrar os arquivos ou planilhas que deseja incluir à união de linhas:

#### Critérios de filtro principal

No Tableau Prep Builder versão 2022.1.1 e anterior, você pode selecionar um dos seguintes critérios:

- Pesquisar em: selecione o diretório a ser usado para pesquisar por arquivos. Marque a caixa de seleção Incluir subpastas para incluir arquivos no subdiretório da pasta pai.
- Arquivos: escolha incluir ou excluir os arquivos que correspondem ao critério de pesquisa curinga.
- Padrão correspondente (xxx\*): insira um padrão de pesquisa curinga para encontrar arquivos que tenham esses caracteres no nome de arquivo. Por exemplo, se tiver inserido pedido\*, todos os arquivos que incluem o nome de arquivo “pedido” serão retornados. Deixe este campo em branco para incluir todos os arquivos no diretório especificado.

#### Filtros adicionais

_Compatível com o Tableau Prep Builder versão 2022.2.1 e posterior e para fluxos publicados no Tableau Cloud._

**Observação**: se você usar filtros adicionais em seu fluxo, o agendamento de fluxo está disponível apenas usando o Tableau Cloud. Você pode executar o fluxo manualmente no Tableau Prep Builder ou por meio da interface de linha de comando. Esse recurso não é compatível com o Tableau Server versão 2022.1 e anteriores.

Começando no Tableau Prep Builder versão 2022.2.1 e posterior, as opções de filtragem na busca de arquivos para união foram alteradas. Embora você ainda especifique um diretório e um subdiretório para pesquisar, agora é possível definir vários filtros para realizar uma pesquisa mais granular.

Essas opções de filtragem se aplicam aos tipos de arquivo Texto, Microsoft Excel e Estatística. Você pode selecionar vários filtros. Cada filtro é aplicado separadamente, na ordem em que você os seleciona, de cima para baixo. Os filtros não podem ser movidos uma vez adicionados, mas você pode excluir e adicionar filtros conforme necessário.

![Filtros adicionais no Tableau Prep.](/tableau/current/pt-br/prep/pt-br/Img/prep_wildcard_union_filters.png)

Selecione dentre os seguintes filtros:

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>Filtrar</th><th>Descrição</th></tr><tr><td>Nome do arquivo</td><td>Selecione <span class="uicontrol">Corresponder</span> ou <span class="uicontrol">Não corresponder</span> para obter um padrão de nome de arquivo. Por exemplo, "pedidos*".</td></tr><tr><td>Tamanho do arquivo</td><td><p>Filtre os arquivos selecionando um <span class="uicontrol">intervalo de tamanhos</span> ou <span class="uicontrol">classificado por tamanho</span>.</p><p><span class="uicontrol">Intervalo de tamanhos</span>: você pode selecionar uma das seguintes opções:</p><ul><li>Especifique um intervalo de valores.</li><li>Selecione um operador de <span class="uicontrol">Menor que</span>, <span class="uicontrol">Menor que ou igual a</span>, <span class="uicontrol">Maior ou igual a</span> ou <span class="uicontrol">Maior que</span> e aplique-o a um único valor.</li></ul><p><span class="uicontrol">Classificado por tamanho</span>: inclua ou exclua os N arquivos maiores ou menores.</p></td></tr><tr><td>Data de criação</td><td><p>Filtre os arquivos selecionando um <span class="uicontrol">intervalo de datas</span>, <span class="uicontrol">data relativa</span> ou <span class="uicontrol">classificado por data</span>.</p><p><span class="uicontrol">Intervalo de datas</span>: você pode selecionar uma das seguintes opções:</p><ul><li>Especifique um intervalo de data e hora.</li><li>Selecione um operador de <span class="uicontrol">Antes</span>, <span class="uicontrol">Antes ou igual a</span>, <span class="uicontrol">Depois ou igual a</span> ou <span class="uicontrol">Depois</span> e aplique-o a um único valor.</li></ul><p><span class="uicontrol">Data relativa</span>: inclua ou exclua um intervalo exato de anos, trimestres, meses, semanas ou dias. Além disso, é possível configurar uma referência relativa a uma data específica.</p><p class="note"><b>Observação:</b> os períodos de data "última" incluem a unidade de tempo atual completa, mesmo que algumas datas ainda não tenham ocorrido. Por exemplo, se você selecionar o último mês e a data atual for 7 de janeiro, o Tableau exibirá as datas de 1 a 31 de janeiro.</p><p><span class="uicontrol">Classificado por data</span>: inclui ou exclui os N arquivos mais recentes ou mais antigos.</p></td></tr><tr><td>Data de modificação</td><td><p>Filtre os arquivos selecionando um <span class="uicontrol">intervalo de datas</span>, <span class="uicontrol">data relativa</span> ou <span class="uicontrol">classificado por data</span>.</p><p><span class="uicontrol">Intervalo de datas</span>: você pode selecionar uma das seguintes opções:</p><ul><li>Especifique um intervalo de data e hora.</li><li>Selecione um operador de <span class="uicontrol">Antes</span>, <span class="uicontrol">Antes ou igual a</span>, <span class="uicontrol">Depois ou igual a</span> ou <span class="uicontrol">Depois</span> e aplique-o a um único valor.</li></ul><p><span class="uicontrol">Data relativa</span>: inclua ou exclua um intervalo exato de anos, trimestres, meses, semanas ou dias. Além disso, é possível configurar uma referência relativa a uma data específica.</p><p class="note"><b>Observação:</b> os períodos de data "última" incluem a unidade de tempo atual completa, mesmo que algumas datas ainda não tenham ocorrido. Por exemplo, se você selecionar o último mês e a data atual for 7 de janeiro, o Tableau exibirá as datas de 1 a 31 de janeiro.</p><p><span class="uicontrol">Classificado por data</span>: inclui ou exclui os N arquivos mais recentes ou mais antigos.</p></td></tr></tbody></table>

**Observação**: as instruções abaixo variam de acordo com a sua versão do Tableau Prep Builder.

#### Criar uma união de linhas de entrada

_Aplica-se ao Tableau Prep Builder versão 2021.4.1 e posteriores._

1. Clique no botão Adicionar conexão ![Um botão para adicionar uma conexão de dados.](/tableau/current/pt-br/prep/pt-br/Img/prep_addconnection.png) e, em Conectar, clique em Arquivo de texto para arquivos .csv, Microsoft Excel para arquivos Excel ou arquivo Estatístico para arquivos Estatísticos, em seguida selecione um arquivo a ser aberto.
2. No painel Entrada, selecione a guia Tabelas e, depois, selecione Tabelas de várias uniões de linha.
    
    ![Tabela de entrada com a origem escolhida como União de várias tabelas.](/tableau/current/pt-br/prep/pt-br/Img/prep_inputunion1.png)
3. Selecione uma pasta para pesquisar. Você também pode incluir todas as subpastas listadas em um determinado diretório para expandir sua pesquisa.
4. Clique em Adicionar filtro de arquivo e selecione uma das seguintes opções:
    
    - Nome do arquivo: insira um padrão de nome para pesquisar.
    - Tamanho do arquivo: pesquise por intervalo de tamanho ou classificado por tamanho.
    - Data de criação: pesquise por intervalo de datas, data relativa ou classificação por data.
    - Data de modificação: pesquise por intervalo de datas, data relativa ou classificação por data.
5. Clique em Adicionar filtro de arquivo novamente para adicionar mais filtros.
    
    Os resultados do filtro são mostrados na seção Tabelas incluídas.
    
    ![Tabela de entrada com duas tabelas incluídas.](/tableau/current/pt-br/prep/pt-br/Img/prep_inputunion2.png)
6. Clique em Aplicar para unir as linhas dos arquivos.

Ao adicionar uma nova etapa ao fluxo, é possível ver todos os arquivos adicionados ao conjunto de dados no campo Caminhos do arquivo no painel Perfil. Esse campo é adicionado automaticamente.

![Ao adicionar uma nova etapa ao fluxo, é possível ver todos os arquivos adicionados ao conjunto de dados no campo Caminhos do arquivo no painel Perfil](/tableau/current/pt-br/prep/pt-br/Img/prep_inputunion3.png)

Crie uma união de linhas de entrada (versão 2022.1.1 e anterior)

1. Clique no botão Adicionar conexão e no botão ![Um botão para adicionar uma conexão de dados.](/tableau/current/pt-br/prep/pt-br/Img/prep_addconnection.png), em Conectar, clique em Arquivo de texto para arquivos .csv ou Microsoft Excel para arquivos Excel, em seguida selecione um arquivo a ser aberto.
2. No painel Entrada, selecione a guia Vários arquivos, em seguida selecione União de linhas curinga.
    
    ![Uma união de entrada usando um padrão correspondente.](/tableau/current/pt-br/prep/pt-br/Img/prep_wildcard.png)
    
    O exemplo abaixo mostra uma união de linhas de entrada usando um padrão correspondente. O sinal de adição no ícone do arquivo na etapa de entrada Orders\_Central, no painel Fluxo, indica que essa etapa inclui uma união de linhas de entrada. Os arquivos na união de linhas estão listados em Arquivos incluídos.
    
    ![Uma união de entrada usando um padrão correspondente.](/tableau/current/pt-br/prep/pt-br/Img/prep_wildcard_apply.png)
3. Use as opções de pesquisa, arquivo e padrão correspondente para encontrar os arquivos dos quais deseja unir as linhas.
4. Clique em Aplicar para unir as linhas dos arquivos.

Ao adicionar uma nova etapa ao fluxo, é possível ver todos os arquivos adicionados ao conjunto de dados no campo Caminhos do arquivo no painel Perfil. Esse campo é adicionado automaticamente.

![Todos os arquivos adicionados ao conjunto de dados no campo Caminhos de arquivo no painel Perfil.](/tableau/current/pt-br/prep/pt-br/Img/prep_wildcard2.png)

### Tabelas de banco de dados de união de linhas

_Com suporte no Tableau Prep Builder versão 2018.3.1 e posteriores._

**Observação**: a interface de união de entrada para tabelas de banco de dados foi atualizada no Tableau Prep Builder versão 2022.2.1. Suas opções podem parecer diferente dependendo da versão.

1. Clique no botão Adicionar conexão![Um botão para adicionar uma conexão de dados.](/tableau/current/pt-br/prep/pt-br/Img/prep_addconnection.png) e, em Conectar, conecte-se a um banco de dados que ofereça suporte à união de linhas de entrada.
2. Arraste uma tabela até o painel Fluxo.
3. No painel Entrada, selecione a guia Tabelas e, depois, selecione Tabelas de várias uniões de linha.
    
    _Nas versões anteriores, selecione a guia Várias tabelas e, depois, selecione União de linhas curinga._
    
    ![A guia Tabelas no painel de entrada em um fluxo do Tableau Prep.](/tableau/current/pt-br/prep/pt-br/Img/prep_databaseunion_2022.2.png)
4. No campo Tabelas, selecione Incluir ou Excluir na opção suspensa e insira um padrão de correspondência para localizar as tabelas que deseja unir linhas.
    
    _Nas versões anteriores, use as opções de pesquisa, Tabelas e Padrão de correspondência._
    
    Apenas tabelas exibidas no painel Conexões na seção Tabelas podem ser incluídas na união de linhas. A pesquisa de união de linhas de entrada não pesquisa em todos os esquemas nem em toda a conexão com o banco de dados para encontrar tabelas.
5. Clique em Aplicar para unir as linhas de dados da tabela.
    
    Ao adicionar uma nova etapa ao fluxo, é possível ver todas as tabelas adicionadas ao conjunto de dados no campo Nomes de tabelas no painel Perfil. Esse campo é adicionado automaticamente.
    
    ![Um fluxo do Tableau Prep mostrando o campo Nomes de tabela adicionado após a união de linhas de várias tabelas na etapa de entrada.](/tableau/current/pt-br/prep/pt-br/Img/prep_database_tables_2022.2.png)

### Mesclar campos após uma união de linhas

Depois de criar uma união de linhas na etapa de entrada, você pode querer mesclar campos. É possível fazer isso em qualquer etapa subsequente, exceto nas etapas de entrada e de saída. Para obter mais informações, consulte [Opções adicionais para mesclar campos](https://help.tableau.com/current/prep/pt-br/prep_combine.htm#merge_fields).

## Unir colunas de dados na etapa de entrada

No Tableau Prep Builder (versão 2019.3.1 e posteriores) e na Web, quando você se conecta a bancos de dados que incluem tabelas com dados de relacionamento, o Tableau Prep detecta e mostra quais campos em uma tabela são identificados como identificador exclusivo e quais são identificados como campo relacionado, além de mostrar os nomes dos campos relacionados referentes a cada um.

Uma nova coluna chamada Chaves vinculadas é exibida no painel Entrada e mostra os seguintes relacionamentos, se existirem:

- ![Um ícone em forma de chave de casa. ](/tableau/current/pt-br/prep/pt-br/Img/prep_pirmary_key_icon.png) Identificador exclusivo. Este campo identifica exclusivamente cada linha na tabela. Pode haver vários identificadores exclusivos em uma tabela. Os valores nos campos devem ser únicos e não podem ser vazios ou nulos.
- ![O ícone de chave relacionado.](/tableau/current/pt-br/prep/pt-br/Img/prep_related_key_icon.png) Campo relacionado. Este campo relaciona a tabela a outra tabela no banco de dados. Pode haver vários campos relacionados em uma tabela.
- ![Um ícone com duas chaves e um link representa um identificador exclusivo em uma tabela e também relaciona a tabela a outra tabela no banco de dados.](/tableau/current/pt-br/prep/pt-br/Img/prep_combo_key_icon.png) Identificador exclusivo e campo relacionado. O campo é um identificador exclusivo nesta tabela e também relaciona a tabela a outra tabela no banco de dados.

![Descrições de chaves vinculadas em uma tabela de exemplo.](/tableau/current/pt-br/prep/pt-br/Img/prep_linked_keys1.png)

Você pode aproveitar essas relações para localizar e adicionar rapidamente as tabelas relacionadas ao fluxo ou criar uniões a partir da etapa de Entrada. Esse recurso está disponível para qualquer conector de banco de dados compatível que contenha relações de tabela definidas.

1. Conecte-se a um banco de dados (como o Microsoft SQL Server) que contém dados de relacionamento para campos, como identificadores exclusivos ou campos relacionados (chave estrangeira).
2. No painel Entrada, clique em um campo marcado como um campo relacionado ![O ícone de chave relacionado.](/tableau/current/pt-br/prep/pt-br/Img/prep_related_key_icon.png) ou como um identificador exclusivo e campo relacionado ![Um ícone com duas chaves e um link representa um identificador exclusivo em uma tabela e também relaciona a tabela a outra tabela no banco de dados.](/tableau/current/pt-br/prep/pt-br/Img/prep_combo_key_icon.png).
    
    Uma caixa de diálogo é aberta, exibindo uma lista de tabelas relacionadas.
3. Focalize com o mouse sobre a tabela que deseja adicionar ou unir colunas e clique no botão de símbolo de mais para adicionar a tabela ao fluxo, ou clique no botão de união de colunas para criar uma união de colunas com a tabela selecionada.
    
    ![O item de menu mostrando Tabelas relacionadas.](/tableau/current/pt-br/prep/pt-br/Img/prep_linked_keys2.png)
    
    Se você criar uma união de colunas, o Tableau Prep usará a relação de campo definida para unir colunas das tabelas e mostrará uma visualização das cláusulas de união de colunas que ele usará para criar a união de colunas.
    
    ![Um exemplo de chaves vinculadas de duas tabelas.](/tableau/current/pt-br/prep/pt-br/Img/prep_linked_keys3.png)
4. Como alternativa, pode-se unir colunas de tabelas relacionadas por meio do menu no painel Fluxo. Clique no ícone de mais ![Um botão com um sinal de mais.](/tableau/current/pt-br/prep/pt-br/Img/prep_addicon.png) e selecione Adicionar união de colunas para ver uma lista de tabelas relacionadas. O Tableau Prep cria a união de colunas com base nos campos que compõem a relação entre as duas tabelas.
    
    **Observação**: se a tabela não tiver relações de tabela definidas, essa opção não estará disponível.
    
    ![Item de menu mostrando como adicionar união de colunas com tabelas de exemplo.](/tableau/current/pt-br/prep/pt-br/Img/prep_linked_keys4.png)

Para obter mais informações sobre como trabalhar com uniões, consulte [Unir colunas de dados](https://help.tableau.com/current/prep/pt-br/prep_combine.htm#Join).