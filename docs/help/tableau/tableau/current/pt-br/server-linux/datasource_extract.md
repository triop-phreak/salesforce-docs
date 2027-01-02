---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 68e94295fdd59dd969857784050af3c9ae58f0a63c1e3c91b210850286659b2e
title: Criar extrações na Web
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/datasource_extract.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/datasource_extract.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 71856b6c4423992905c5b20af876649506328e927cd19292f4684e55a5bab26a
description: Create data source extracts on the web to improve performance and enable more analytical functions.
---
[Pular para o conteúdo principal](#main-content)

# Criar extrações na Web

Você pode extrair suas fontes de dados na Web (sem usar o Tableau Desktop) para melhorar o desempenho da fonte de dados e aceitar funções analíticas adicionais.Quando você extrair sua fonte de dados, o Tableau copiará os dados do seu armazenamento remoto de dados para o Tableau Server ou Tableau Cloud.Para saber mais sobre os benefícios de extrair seus dados, consulte [Extrair seus dados](https://help.tableau.com/current/pro/desktop/pt-br/extracting_data.htm). Na Web, você pode extrair enquanto estiver na Criação da Web ou enquanto estiver no Servidor de conteúdo.

## Criar extrações na criação na Web

Agora é possível criar extrações diretamente na criação na Web, com configurações de extração padrão.

### Extrair uma fonte de dados incorporada na criação na Web

![Página da fonte de dados mostrando o tipo de conexão de extração](/tableau/current/pt-br/server-linux/pt-br/Img/datasource_extract1w_border.png)

Conclua as etapas a seguir para criar uma extração na criação na Web.

> [!TIP]
> 
> **Dica**: recomenda-se finalizar seu modelo de dados antes de criar a extração.A criação da extração pode levar muito tempo, e a extração é invalidada por qualquer alteração no seu modelo de dados, como a adição de novas tabelas lógicas.

1. Selecione a guia Fonte de dados no canto inferior esquerdo do painel de criação na Web.Para novas pastas de trabalho, você começará na guia Fonte de dados.
2. No canto superior direito, altere o tipo de conexão de Em tempo real para Extração.
3. Selecione Criar extração.Você verá a caixa de diálogo Criar extração.

A criação da extração pode levar muito tempo, e você pode fechar a sessão durante a criação.Para garantir que a criação da sua extração não seja perdida, na caixa de diálogo, escolha Notificar-me quando estiver concluído para especificar um local para que a pasta de trabalho extraída seja salva.Se o extração for bem-sucedido, sua pasta de trabalho será salva no local especificado e você receberá uma notificação de que poderá continuar a sessão de criação na Web.

Se sua criação de extração falhar, você receberá uma notificação de que não foi possível criar a extração e poderá restaurar suas alterações não salvas, reabrindo a pasta de trabalho original na criação na Web.

### Defina suas configurações de extração

Você pode configurar uma ou mais das opções a seguir para informar o Tableau como armazenar, definir os filtros e limitar a quantidade de dados na extração.

![Página de extração de dados mostrando a seleção de tabelas lógicas ou físicas](/tableau/current/pt-br/server-linux/pt-br/Img/incremental_refresh_extract_data.png)

**Decidir como os dados de extração devem ser armazenados**

Você pode escolher que o Tableau armazene os dados em sua extração usando uma de duas estruturas (esquemas): tabelas lógicas (esquema desnormalizado) ou várias físicas (esquema normalizado).Para obter mais informações sobre tabelas lógicas e físicas, consulte [O modelo de dados do Tableau](https://help.tableau.com/current/pro/desktop/pt-br/datasource_datamodel.htm).A opção escolhida depende do que você precisa.

Tabelas lógicas

Tabelas lógicas armazenam dados usando uma tabela de extração para cada tabela lógica na fonte de dados.Tabelas físicas que definem uma tabela lógica são mescladas e armazenadas com essa tabela lógica.Por exemplo, se uma fonte de dados fosse composta por uma única tabela lógica, os dados seriam armazenados em uma tabela única.

Se uma fonte de dados fosse composta por três tabelas lógicas (cada uma com várias tabelas físicas), os dados da extração seriam armazenados em três tabelas - uma para cada tabela lógica.

Selecione Tabelas lógicas que desejar limitar o volume de dados na extração com propriedades de extração adicionais, como filtros de extração, agregação, N principal ou outros recursos que requerem dados desnormalizados.Use também quando os dados utilizarem as funções de passagem (RAWSQL).Essa é a estrutura padrão usada pelo Tableau para armazenar dados de extração.

Se usar essa opção quando sua extração contiver uniões de colunas, as uniões serão aplicadas quando a extração for criada.  

Tabelas físicas

Tabelas físicas armazenam dados usando uma tabela de extração para cada tabela física na fonte de dados.

Selecione Tabelas físicas se a extração é composta por tabelas combinadas com uma ou mais uniões de igualdade e atende às condições de uso da opção Tabelas físicas listadas abaixo.Se usar essa opção, as uniões de colunas serão executadas no momento da consulta.

Essa opção pode aprimorar consideravelmente o desempenho e ajudar a reduzir o tamanho do arquivo de extração.Para obter mais informações sobre como o Tableau recomenda o uso da opção Tabelas físicas, consulte [Dicas de uso da opção Tabelas físicas](https://help.tableau.com/current/pro/desktop/pt-br/extracting_data.htm#noramlized_tips) na ajuda do Tableau Desktop.

Em alguns casos, é possível usar essa opção como uma solução alternativa para segurança a nível de linha.Para obter mais informações sobre a segurança de nível de linha usando o Tableau, consulte [Restringir acesso no nível de linha dos dados](https://help.tableau.com/current/pro/desktop/pt-br/publish_userfilters.htm) na ajuda do Tableau Desktop.  

### Condições de uso da opção Tabelas físicas

Para armazenar a extração usando a opção Tabelas físicas, os dados na extração devem atender a todas as condições listadas abaixo.

- Todas as uniões de colunas entre tabelas físicas são uniões de igualdade (=).
- Os tipos de dados das colunas usadas para relações uniões de colunas são idênticos.
- Nenhuma função de passagem (RAWSQL) usada.
- Nenhuma atualização incremental configurada.
- Nenhum filtro de extração configurado.
- Nenhum N principal ou amostragem configurados.
- Quando a extração é armazenada como tabelas físicas, não é possível anexar dados a ela.
- Em tabelas lógicas, não é possível anexar dados a extrações com mais de uma tabela lógica.

**Observação:** as opções Tabelas lógicas e Tabelas físicas afetam somente a maneira como os dados na extração são armazenados.As opções não afetam como as tabelas na extração são exibidas na página Fonte de dados.

**Determinar a quantidade de dados para a extração** 

Selecione Adicionar para definir um ou mais filtros a fim de limitar a quantidade de dados a serem extraídos com base em campos e em seus valores.

**Agregar os dados na extração** 

Selecione Agregar dados para dimensões visíveis para agregar as medidas utilizando a opção padrão.A agregação dos dados consolida as linhas, pode minimizar o tamanho do arquivo de extração e aumentar o desempenho.

Ao optar por agregar os dados, também é possível selecionar Agregar datas para um nível de data especificado, como Ano, Mês etc. Os exemplos seguintes mostram como os dados serão extraídos para cada opção de agregação disponível.

<table class="TableStyle-Basic-Border" style="mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-family: Merriweather;"><span class="uicontrol">Dados originais</span></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-family: Merriweather;"><img src="https://help.tableau.com/current/server-linux/pt-br/Img/aggregate1.png" style="text-align: center;" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-family: Merriweather;">Cada registro é mostrado como uma linha separada.Há sete linhas em seus dados.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-family: Merriweather;"><span class="uicontrol">Agregar dados para dimensões visíveis</span><p><i>(sem acumular)</i></p></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-family: Merriweather;"><img src="https://help.tableau.com/current/server-linux/pt-br/Img/aggregate2.png" style="text-align: center;" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-family: Merriweather;">Registros com a mesma data e região foram agregados em uma única linha.Há cinco linhas na extração.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="font-family: Merriweather;"><span class="uicontrol">Agregar dados para dimensões visíveis<br></span><i>(acumular datas até Mês)</i></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="font-family: Merriweather;"><img src="https://help.tableau.com/current/server-linux/pt-br/Img/aggregate3.png" style="text-align: center;" alt=""></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="font-family: Merriweather;">As datas foram acumuladas até o nível de Mês e os registros com a mesma região foram agregados em uma única linha.Há três linhas na extração.</td></tr></tbody></table>

Escolher quais colunas extrair

Selecione o número de linhas que deseja extrair.

Você pode extrair todas as linhas ou as linhas N superiores.Primeiro, o Tableau aplica os filtros e a agregação e, em seguida, extrai o número de linhas dos resultados filtrados e agregados.O número de opções de linhas depende do tipo de fonte de dados da qual você está extraindo.

**Observações:**

- Nem todas as fontes de dados oferecem suporte à amostragem.Portanto, a opção Amostragem pode não estar disponível na caixa de diálogo Extrair dados.
- Qualquer campo ocultado em primeiro lugar na página Fonte de dados ou na guia da planilha será excluído da extração.

Definir as Configurações de atualização incremental

A maioria das fontes de dados oferecem suporte à atualização incremental.Em vez de atualizar toda a extração, você pode configurá-la para adicionar apenas as linhas que são novas desde a última vez em que extraiu os dados.

Por exemplo, talvez haja uma fonte de dados que seja atualizada diariamente com as novas transações de vendas.Em vez de recriar toda a extração a cada dia, você pode apenas adicionar as novas transações que ocorreram no dia.Para ter atualização incremental como opção ao agendar uma atualização, você deve primeiro definir as configurações.

Periodicamente, você pode querer fazer uma atualização completa para garantir que tenha os dados mais atualizados.

**Observação:** se a estrutura de dados das alterações de dados de origem (por exemplo, uma nova coluna for adicionada), você precisará fazer uma atualização completa da extração antes de poder começar a fazer atualizações incrementais novamente.

### Configurar atualização incremental

Siga as etapas abaixo para configurar a atualização incremental de uma extração.Certifique-se de ter selecionado Todas as linhas na seção Número de linhas.

As atualizações incrementais somente pode ser definida quando você está extraindo em todas as linhas no banco de dados.Não é possível atualizar de forma incremental uma amostra de extração.

1. Expanda a seção Atualização incremental.
2. Marque a caixa **Atualização incremental**.
3. Escolha uma tabela para atualizar.
4. Selecione uma coluna a ser usada para identificar novas linhas.
5. (Opcional) Insira uma quantidade de tempo e uma unidade de tempo nos campos Intervalo mínimo de datas para atualização para extrair novos dados adicionados desde a última atualização e também substituir um subintervalo de dados existentes na extração para capturar alterações que podem ter ocorrido na fonte de dados.Você tem a opção de definir o período de várias maneiras, de segundos a anos, neste campo.Por exemplo, você pode inserir “2” e “meses” para que a atualização da extração obtenha todas as novas linhas, além de atualizar os dados dos dois meses anteriores.

**Observação**: configurar atualizações de extração junto com uma data mínima para atualização pode ser complexo de entender.Antes de usar, consulte [Configurar uma atualização de extração incremental](https://help.tableau.com/current/pro/desktop/pt-br/extracting_refresh.htm#configure-an-incremental-extract-refresh).

![](/tableau/current/pt-br/server-linux/pt-br/Img/subrange_incremental_refresh.png)

### Usar configurações avançada

Você pode expandir as **Configurações avançadas** para estabelecer como novas linhas são recuperadas.

**Observação:** se você definiu um intervalo mínimo de datas para atualização, o recurso Configurações avançadas não estará acessível.

Configurações avançadas permitem substituir as últimas linhas adicionadas atualizando valores iguais ou maiores que o último valor registrado ou reter as últimas linhas adicionadas apenas atualizando a extração com valores maiores que o último valor registrado.

Na primeira abordagem, o Tableau permite que os usuários atualizem extrações de forma incremental com uma coluna-chave não exclusiva, como data, data e hora ou ID.

Este método adiciona uma nova etapa ao executar uma atualização incremental.O Tableau primeiro excluirá as linhas da extração que sejam iguais ao valor mais alto visto anteriormente.O Tableau então consulta todas as linhas maiores ou iguais ao valor mais alto anterior, que coletará todas as linhas excluídas e quaisquer novas.

Por outro lado, você ainda pode optar por não substituir as últimas linhas adicionadas e adicionar apenas linhas com valores maiores que o último valor registrado.

Para finalizar, selecione **Criar extração**.

#### Considerações ao atualizar extrações

**Edição de uma extração:**

Se você estiver editando uma extração existente, a última atualização será mostrada para que seja possível assegurar que a extração com os dados corretos está sendo atualizada.

**Atualização completa:**

A atualização completa substitui todas as linhas pelos dados da fonte de dados original sempre que você atualiza a extração.Uma atualização completa pode demorar mais e ser cara no banco de dados.

**Precisão de data/hora e extrações:**

O processador de dados, que é o mecanismo subjacente usado pelo Tableau para criar extrações, armazena os valores de tempo com a precisão de até 3 casas decimais.

Se você especificar uma coluna de data e hora ou de carimbo de data e hora para Identificar novas linhas usando coluna e o seu banco de dados usar uma precisão maior que a do Tableau, pode ser que você receba linhas duplicadas após uma atualização em incrementos.

Por exemplo, se o banco de dados tem duas linhas, sendo uma com o valor de data e hora de 2015-03-13 17:30:56.502352 e outra com 2015-03-13 17:30:56.502852, o Tableau armazenará ambas as linhas usando um valor de data e hora de 2015-03-13 17:30:56.502 criando, assim, linhas duplicadas.

### Limitações

- Não é possível criar extrações para fontes de dados inseridas que fazem referência a fontes de dados publicadas.Como solução alternativa, crie a extração diretamente na fonte de dados publicada.Para obter mais informações, consulte Extrair uma fonte de dados publicada no servidor de conteúdo.
- Você não pode criar extrações para fontes de dados baseadas em arquivos.As fontes de dados baseadas em arquivos já possuem recursos especiais de desempenho e a adição de extração não oferece benefícios de desempenho.
- Esse recurso não se aplica a fontes de dados baseadas no Bridge no Tableau Cloud.
- Limitação de SQL personalizado: consultas SQL personalizadas não são compatíveis com configurações avançadas.Os usuários que dependem de SQL personalizado precisarão ajustar sua abordagem se desejarem usar as configurações avançadas para atualização incremental.

## Criar extrações no servidor de conteúdo

### Extrair uma fonte de dados publicada no servidor de conteúdo

![Página de fontes de dados mostrando a opção de extração no menu](/tableau/current/pt-br/server-linux/pt-br/Img/datasource_extract2_wborder.png)

Conclua as etapas a seguir para extrair uma fonte de dados publicada.

1. Faça login como administrador ou como proprietário da fonte de dados.
2. Na guia Conteúdo, selecione Explorar e, em seguida, Fonte de dados.
3. Selecione uma fonte de dados clicando no nome da Fonte de dados.
4. Na parte superior da tela, o nome da Fonte de dados, selecione o menu suspenso que diz **Em tempo real**.
5. Altere o tipo de conexão de **Em tempo real** para **Extração**. Se a criptografia de extração no recurso em repouso estiver ativada no site, selecione **Criptografado** ou **Não criptografado**.
6. Se você vir uma mensagem de erro sobre credenciais inseridas, insira as credenciais na fonte de dados.Para fazer isso, escolha **Editar conexão**.Selecione “Senha inserida em conexão” e depois escolha **Salvar**.

### Extrair uma fonte de dados inserida no servidor de conteúdo

![A opção de extração no menu de ações da página de fontes de dados](/tableau/current/pt-br/server-linux/pt-br/Img/datasource_extract3w_border.png)

Conclua as etapas a seguir para extrair uma ou mais fontes de dados que estão inseridas em uma pasta de trabalho publicada.

1. Faça login como administrador ou como proprietário da fonte de dados.
2. Navegue até a pasta de trabalho publicada.
3. Navegue até a guia Fontes de dados
4. Selecione uma ou mais fontes de dados.
5. Escolha o botão **Ação**.
6. Selecione **Extração**.Se a criptografia de extração no recurso em repouso estiver ativada no site, selecione **Criptografado** ou **Não criptografado**.

### Limitações

- As credenciais de conexão devem ser inseridas na fonte de dados.
- Não é possível criar extrações para fontes de dados inseridas que fazem referência a fontes de dados publicadas.Como solução alternativa, [crie a extração diretamente na fonte de dados publicada](#extract-published-data-source).
- Você não pode criar extrações para fontes de dados baseadas em arquivos.As fontes de dados baseadas em arquivos já possuem recursos especiais de desempenho e a adição de extração não oferece benefícios de desempenho.
- A partir da versão 2023.1, alterar uma conexão ativa para um extrato no Servidor de conteúdo removerá todos os filtros de extrato que foram criados anteriormente no Tableau Desktop ou Criação na Web.
- Esse recurso não se aplica a fontes de dados baseadas no Bridge no Tableau Cloud.

## Manter dados de extraídos atualizados

Depois que os dados são extraídos, você pode configurar opcionalmente uma agenda de atualização de extração para mantê-los atualizados.Para obter mais informações, consulte [Atualizar dados em uma agenda](https://help.tableau.com/current/server-linux/pt-br/schedule_add.htm).

## Monitorar e gerenciar extrações

Os administradores de servidor podem monitorar a criação na exibição de administrador **Tarefas em segundo plano para extrações.**Para obter mais informações, consulte [Tarefas em segundo plano para extrações](https://help.tableau.com/current/server-linux/pt-br/adminview_backgrnd.htm).

Os administradores de servidores podem gerenciar extrações na página Trabalhos.Para obter mais informações, consulte [Gerenciar trabalhos do Processador em segundo plano no Tableau Server](https://help.tableau.com/current/server-linux/pt-br/server_backgrounder_job_management.htm).

Os trabalhos de criação de extração, como trabalhos de atualização de extração, tem um limite máximo de consulta antes do tempo limite.Isso é para evitar que os trabalhos sejam executados para sempre e usem uma quantidade ilimitada de recursos do servidor.O tempo limite de consulta à extração pode ser configurado por administradores de servidor usando a configuração da interface da linha de comando TSM `backgrounder.querylimit`Para obter mais informações, consulte [Opções do tsm configuration set](https://help.tableau.com/current/server-linux/pt-br/cli_configuration-set_tsm.htm).

Os administradores de servidores podem gerenciar a criação na Web.Para obter mais informações, consulte [Definir acesso de criação na Web ou funções de um site](https://help.tableau.com/current/server-linux/pt-br/web_author_enable.htm).