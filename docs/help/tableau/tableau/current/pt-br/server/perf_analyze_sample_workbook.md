---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9e8485543d351ae4b3f6cae63ec27ae9e99ebce2ddd3c096fe14d6cdcfc0868a
title: Analisar os dados com a Pasta de trabalho de desempenho de exemplo
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/perf_analyze_sample_workbook.md
canonical_url: https://help.tableau.com/current/server/pt-br/perf_analyze_sample_workbook.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8ce5bf57630aaf81d4d39589fdb61f6f0de924deca63128341d42b64f82c06dd
description: Analyze server data using the sample performance workbook for Tableau Server.
---
[Pular para o conteúdo principal](#main-content)

# Analisar os dados com a Pasta de trabalho de desempenho de exemplo

**Importante:** Antes de ler este tópico, é necessário concluir as etapas em [Coletar dados com o Monitor de Desempenho do Windows](https://help.tableau.com/current/server/pt-br/perf_collect_perfmon.htm) e [Coletar dados com o repositório do Tableau Server](https://help.tableau.com/current/server/pt-br/perf_collect_server_repo.htm).

Para começar a analisar os dados coletados com o Monitor de Desempenho do Windows (PerfMon) e com o repositório do Tableau Server, baixe e use o exemplo de pasta de trabalho de desempenho fornecido pelo Tableau. A pasta de trabalho de exemplo contém planilhas para alguns dos indicadores de desempenho mais importantes, incluindo CPU e utilização de memória por processo, atividade do disco, tempos de carregamento da exibição e muito mais. Após baixar a pasta de trabalho, use-a como um ponto de partida para a sua exploração dos dados e estenda-a para atender às suas necessidades.

## Baixar a pasta de trabalho de desempenho de exemplo

1. Na pasta de trabalho inserida abaixo, clique no botão Baixar no canto inferior direito.
2. Navegue até o diretório onde foi feito o download da pasta de trabalho e clique duas vezes na pasta de trabalho para abri-la no Tableau Desktop.

## Editar as conexões para o repositório do Tableau Server

Após abrir a pasta de trabalho, você deve editar as conexões de dados, a fim de apontar para o repositório do PostgreSQL para a instalação do Tableau Server.

A pasta de trabalho de exemplo inclui as conexões de fonte de dados a seguir:

- **Tarefas em segundo plano** - uma conexão com o repositório do Tableau Server que une as tabelas `_background_tasks` e `_sites`.
- **Eventos do histórico**—uma conexão com o repositório do Tableau Server que une as tabelas `historical_events`, `hist_users` e `historical_event_types`.
- **Uso do recurso** — uma conexão com os dados coletados no PerfMon.
- **Sessões e tempos de carregamento** - uma conexão com o repositório do Tableau Server que une as tabelas `_users`, `_http_requests`, `_sessions` e `_sites`.

1. Em qualquer uma das planilhas da pasta de trabalho, clique com o botão direito do mouse na fonte de dados **Tarefas em segundo plano** no painel **Dados** e clique em **Editar fonte de dados**. (Observe que talvez seja necessário clicar com o botão direito do mouse em um painel e clicar em Reexibir todas as planilhas.)
    
    ![A caixa de diálogo Conexão do PostgreSQL exibe campos onde você pode inserir o endereço do servidor, o nome do usuário e a senha.](/tableau/current/pt-br/server/pt-br/Img/perf_repo_connection_workbook.png)
2. Substitua o endereço do servidor pelo nome do host ou endereço IP do seu servidor.
3. Insira a senha definida para o usuário `readonly`.
4. Clique em **OK**.
5. Repita as etapas acima para a fonte de dados **Sessões e tempos de carregamento**.

## Editar as conexões para os dados do PerfMon

1. Clique na guia **Fonte de dados**.
2. Na lista fonte de dados, selecione **Uso do recurso**.
    
    ![Selecione Uso do recurso na lista suspensa.](/tableau/current/pt-br/server/pt-br/Img/perf_ds_resource_usage.png)
3. No menu, clique em **Dados** > **Uso do recurso** > **Editar conexão**.
4. Navegue até o diretório onde você armazenou os dados do PerfMon.
5. Selecione o arquivo e clique em **Abrir**.

## Substituir as referências nos campos do PerfMon

Como os dados coletados no PerfMon incluem referências para nomes de host específicos, o usuário precisa substituir as referências na pasta de trabalho por nomes de campos específicos. Por exemplo, ao clicar na planilha da **CPU**, você pode observar que a maioria dos campos tem um ponto de exclamação vermelho ao lado. Isso indica que o campo está ausente na nova fonte de dados.

![Referências de fontes de dados quebradas são exibidas com um ponto de exclamação vermelho próximo a elas.](/tableau/current/pt-br/server/pt-br/Img/perf_broken_ds_reference.png)

Para mapear os campos em seus dados para os campos na pasta de trabalho, siga estas etapas:

1. Navegue até a planilha **CPU** ou até qualquer uma das planilhas que usam a fonte de dados Uso do recurso.
2. Clique com o botão direito do mouse na lista **Medidas**, que tem um ponto de exclamação vermelho ao lado.
3. Clique em **Substituir referências**.
4. Selecione o campo correspondente na caixa de diálogo.
    
    Como exemplo, experimente substituir as referências para **\\\\YOUR-SERVER\\LogicalDisk(C:)\\Current Disk Queue Length**.

## Atualizar cálculos

A pasta de trabalho de exemplo inclui cálculos que agregam a utilização do processador para múltiplos processos. Para exibir os dados de todos os processos em seu servidor, é preciso editar os cálculos para incluir instâncias adicionais de processos do servidor.

Por exemplo, o cálculo VizQL Server CPU % inclui uma referência a um processo:

\[\\\\YOUR-SERVER\\Process(vizqlserver)\\% Processor Time\]

No entanto, se o servidor executar mais de um processo de servidor VizQL, será necessário agregar o processo adicional ao cálculo. Por exemplo, insira o seguinte:

_\[\\\\YOUR-SERVER\\Process(vizqlserver)\\% Processor Time\] + \[\\\\YOUR-SERVER\\Process(vizqlserver#1)\\% Processor Time\]_

## Remover o filtro de data da extração

Para limitar a quantidade de dados incluídos na pasta de trabalho de desempenho de amostra (e reduzir o tamanho do download), a pasta de trabalho tem um filtro de data na extração incluída. As visualizações na pasta de trabalho ficam em branco até que o filtro de data seja removido.

1. Clique na guia Fonte de dados.
2. Na parte superior direita, clique em Editar.
    
    ![Clique em Editar ao lado dos botões de opção Conexão.](/tableau/current/pt-br/server/pt-br/Img/perf_edit_extract.png)
3. Selecione o filtro da fonte de dados.
4. Clique em Remover.
    
    ![Clique no botão Remover.](/tableau/current/pt-br/server/pt-br/Img/perf_remove_date_filter.png)

## Publicar no Tableau Server

Opcionalmente, ao terminar de atualizar a pasta de trabalho de desempenho, é possível publicá-la no Tableau Server para que as exibições na pasta de trabalho sejam acessíveis na interface do Tableau Server.