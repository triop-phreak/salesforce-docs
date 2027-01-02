---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f9c3075bb9d6aef3db953620c7b5d1ff343b826f83ab6d69de511f7b51e3cbef
title: Coletar dados com o Monitor de Desempenho do Windows
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/perf_collect_perfmon.md
canonical_url: https://help.tableau.com/current/server/pt-br/perf_collect_perfmon.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 18c2fe4e4babb9a968087761ca2d1665260f768f6439187b3939cf1ef3a2ec36
description: Collect server performance data using Windows Performance Monitor (PerfMon).
---
[Pular para o conteúdo principal](#main-content)

# Coletar dados com o Monitor de Desempenho do Windows

Para monitorar o uso do recurso e os processos do servidor, você pode usar o Monitor de Desempenho do Windows (PerfMon), que está incluído no Windows Server. Use o PerfMon para coletar informações detalhadas sobre o desempenho, incluindo a frequência de uso da CPU, a quantidade de memória usada, as informações sobre cada processo do Tableau Server, e assim por diante.

Para obter informações sobre a função de cada processo do Tableau Server, consulte [Processos do Tableau Server](https://help.tableau.com/current/server/pt-br/processes.htm).

**Isenção de responsabilidade**: estas informações se referem a um produto de terceiros. Este exemplo não é um endosso deste produto em relação a qualquer outro produto da concorrência.

Antes de usar o PerfMon, configure um conjunto de coletores de dados, o modo pelo qual o PerfMon armazena os dados que coleta. Para coletar informações sobre os processos do Tableau Server com PerfMon, o Tableau Server deve estar em execução quando você criar o conjunto de coletores de dados. Os dados que você coleta no PerfMon são frequentemente referidos como contadores de desempenho.

## Como coletar dados com o Monitor de desempenho do Windows

### Etapa 1: criar um novo conjunto de coletor de dados

1. Clique no menu Iniciar do Windows e pesquise "desempenho".
2. Clique com o botão direito do mouse em **Monitor de Desempenho** e, em seguida, em **Executar como administrador**.
3. No painel esquerdo, clique em **Conjuntos de Coletores de Dados**.
4. No painel direito, clique com o botão direito do mouse em **Definido pelo Usuário**, clique em Novo e, em seguida, em **Conjunto de Coletores de Dados**.
5. No assistente **Criar Novo Conjunto de Coletores de Dados**, insira um nome para o conjunto de coletores de dados. Por exemplo, você pode inserir **Desempenho do Tableau Server**.
6. Selecione **Criar Manualmente (Avançado)** e, em seguida, em **Avançar**.
7. Em **Criar Logs de Dados**, selecione **Contadores de Desempenho** e clique em **Avançar**.

### Etapa 2: selecionar contadores de desempenho

1. Defina o intervalo de amostra para 30 segundos.
2. Clique em **Adicionar**.
3. Selecione o computador ao qual deseja registrar os dados de desempenho.
    
    Se você executa o Tableau Server em um único computador, selecione **<Computador Local>**. Se você executa o Tableau Server em vários computadores, deve repetir algumas dessas etapas para coletar os dados sobre cada computador.
4. Selecione os contadores de desempenho da lista.
    
    A tabela a seguir lista alguns contadores de desempenho que recomendamos para rastrear o desempenho do Tableau Server.
    
    <table class="simple-table"><colgroup><col class="col-20pc"><col class="col-20pc"><col></colgroup><thead><tr><th>Categoria</th><th>Contadores de desempenho</th><th>Observações</th></tr></thead><tbody><tr><td><p>Disco lógico</p></td><td><p>Tamanho da fila do disco atual</p><p>Bytes de leitura em disco por seg.</p><p>Bytes de gravação em disco por seg.</p></td><td><p>O número das solicitações de gravação pendentes e a quantidade de bytes lidos e gravados à unidade de disco rígido do servidor. Selecione esses contadores para o disco no qual você instalou o Tableau Server (denominado <em>instância</em> no PerfMon).</p></td></tr><tr><td>Memória</td><td><p>% de bytes comprometidos em uso</p><p>MBytes disponíveis</p></td><td>A porcentagem de memória virtual em uso e a quantidade de memória disponível em megabytes.</td></tr><tr><td>Informações do processador</td><td><p>% de tempo do processador</p><p>% do utilitário do processador</p></td><td>A porcentagem de tempo que o processador está ativo e a porcentagem da capacidade de processamento sendo usada pelo processador.</td></tr><tr><td><p>Processo</p></td><td><p>% de tempo do processador</p><p>Bytes privados</p></td><td><p>A porcentagem da capacidade de processamento sendo usada por um determinado processo, e a quantidade de memória reservada para o processo. Selecione esses dois contadores para os processos a seguir (denominados <i>instâncias</i> no PerfMon):</p><ul><li><code>run-backgrounder</code> (Processador em segundo plano)</li><li><code>run-dataserver</code> (Servidor de dados)</li><li><code>redis-server</code> (Servidor de cache)</li><li><code>hyperd</code> (Processador de dados)</li><li><code>run-vizqlserver</code> (VizQL Server)</li></ul></td></tr></tbody></table>
    
    Para selecionar cada contador de desempenho:
    
    1. Clique duas vezes para selecionar uma categoria na lista suspensa.
    2. Selecione o contador ou contadores de desempenho que deseja usar.
    3. Em Instâncias do objeto selecionado, se apropriado, selecione o processo (ou instância) sobre o qual deseja coletar as informações.
        
        ![Uma caixa de diálogo que lista contadores disponíveis e adicionados.](/tableau/current/pt-br/server/pt-br/Img/everybody_perfmon_add_counters.png)
    4. Clique em **Adicionar**.
    5. Se você executa o Tableau Server em vários computadores, volte à etapa 3, selecione outro computador e, em seguida, repita as etapas acima.
        
        **Importante:** dependendo de como você configurou os processos do servidor para execução entre os computadores, deve monitorar somente um subconjunto de processos listados para cada computador. Por exemplo, é uma prática recomendada isolar os processos do processador em segundo plano em um computador separado. Como resultado, para aquele computador, você apenas monitoraria os processos do processador em segundo plano.
    6. Clique em **OK** e, em seguida, em **Avançar**.

### Etapa 3: Salvar o conjunto de coletores de dados

1. Navegue para o diretório no qual você deseja armazenar os dados e clique em **Avançar**.
    
    **Importante:** deve-se armazenar os dados em um local acessível pelo Tableau. Por exemplo, você pode desejar armazenar os dados em uma unidade de rede. Se não tiver uma unidade de rede mapeada, clique com o botão direito em **Este PC** e selecione **Adicionar um local de rede**.
2. Clique em **Concluir**.
3. No painel esquerdo da janela principal **Monitor de desempenho**, selecione o conjunto do coletor de dados criado.
4. No painel direito, clique com o botão direito do mouse no contador de desempenho **DataCollector01** e clique em **Propriedades**.
5. Selecione **Separado por vírgula** como o formato de registro e, em seguida, clique em **OK**.

### Etapa 4: Executar o conjunto dos coletores de dados

No painel esquerdo, clique com o botão direito no nome do conjunto do coletor de dados que você criou e clique em **Iniciar**. A ferramenta de Monitor de Desempenho do Windows começa a monitorar o seus servidor e a armazenar as informações no local especificado.

### Etapa 5: permitir acesso remoto para vários computadores

Para que o PerfMon colete dados sobre outros computadores, você precisa certificar-se de que eles possam ser acessados — ou seja, de que estejam na mesma rede e não tenham regras de firewall evitando o acesso. As regras de firewall que você precisa definir diferem de acordo com as versões do Windows, então você pode precisar entrar em contato com o seu administrador de rede para obter informações. Além disso, você deve certificar-se de que uma conta de usuário Run As tenha permissão para coletar os dados nos computadores remotos. Como padrão, o PerfMon executa o conjunto de coletor de dados como o usuário SYSTEM. Para alterar o usuário Run As, conclua as seguintes etapas:

1. No painel esquerdo do PerfMon, abra o nó Conjuntos do Coletor de Dados e, em seguida, o nó **Definido pelo Usuário**.
2. Clique com o botão direito do mouse no nome do conjunto do coletor de dados e, em seguida, clique em Propriedades.
3. Na seção **Run As** da guia **Geral**, clique no botão **Alterar** e especifique uma conta diferente.