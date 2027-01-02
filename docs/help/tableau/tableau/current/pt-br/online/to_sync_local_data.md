---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4fc4ea2d81dcff75837e53c2f67006223438f0b9add63d04277ae1862d5160e6
title: Conectividade com o Bridge
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/to_sync_local_data.md
canonical_url: https://help.tableau.com/current/online/pt-br/to_sync_local_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 93f686ff35a1d9dce3aa1089c6d00072378d8ab5df5229bbe2602eb6345a07ec
description: Understand Tableau Bridge connectivity with private network data.
products:
  - Tableau Cloud
---
[Pular para o conteúdo principal](#main-content)

# Conectividade com o Bridge

Quando as fontes de dados ou conexões virtuais se conectam aos dados da rede privada que o Tableau Cloud não pode acessar diretamente, o Tableau Bridge é usado para facilitar a conectividade.

## Tipos de conexão

O Tableau Bridge oferece suporte a dados locais ou em uma nuvem virtual protegida por firewall. Os dados podem variar de arquivos CSV em sua rede privada ou armazenados em um data warehouse.

Para dados na nuvem que o Tableau Cloud pode acessar diretamente, configurar programações de atualização diretamente com o Tableau Cloud será quase sempre uma escolha melhor. Como exemplo, você pode se conectar a um banco de dados MySQL hospedado em uma plataforma em nuvem. Em um cenário como este, você pode configurar uma agenda de atualização para extrações que se conectam a esse tipo de dados diretamente com o Tableau Cloud.

**Atualizações de extrações**

Quando as fontes de dados ou conexões virtuais usam extrações para se conectar a dados da rede privada, o Bridge pode ser usado para realizar atualizações programadas das extrações. As atualizações podem ser agendadas, na maioria dos casos, pelo proprietário do conteúdo como parte do processo de publicação. Para obter os requisitos de atualização de extração, consulte [Requisitos adicionais para conexões de extração](https://help.tableau.com/current/online/pt-br/to_bridge_client.htm#conn_extract).

**Conexões em tempo real**

O Bridge oferece suporte a fontes de dados ou conexões virtuais com conexões em tempo real para dados locais usando um recurso chamado consultas em tempo real. Se o proprietário do conteúdo publicar uma fonte de dados ou conexão virtual que usa uma conexão em tempo real com dados que o Tableau Cloud detecta que não pode alcançar diretamente, as consultas em tempo real são usadas automaticamente usadas. Para obter os requisitos de consulta em tempo real, consulte [Requisitos adicionais para conexões em tempo real](https://help.tableau.com/current/online/pt-br/to_bridge_client.htm#conn_live).

- O Bridge não oferece suporte à conexões em tempo real para algumas fontes de dados em nuvem. Isso inclui Google Cloud SQL, OData e Progress OpenEdge. Use conexões de extração para manter os dados atualizados.
- O Bridge não oferece suporte à conexões em tempo real para algumas fontes de dados baseadas em nuvem privada. Isso inclui Google Drive, Box, OneDrive, Dropbox e Azure Data Lake Storage Gen2. Use conexões de extração para manter os dados atualizados.
- Conexões em tempo real com dados baseados em arquivo, como CSV, texto, Excel, estatísticos (.sas7bdat) não são aceitas.

**Conexões virtuais**

O Bridge oferece suporte a conexões virtuais que fornecem um ponto de acesso central compartilhável para dados.

- Snowflake não é aceito quando usado com conexões virtuais.
- O OAuth para conexões virtuais não é compatível quando usado com o Tableau Bridge.

**Dados do arquivo**

A versão mais recente do cliente Windows e do Bridge for Linux para Contêineres oferece suporte a dados de arquivo de extração, incluindo CSV, Excel, texto, estatísticos (.sas7bdat), PDF e Extração arquivos espaciais.

- As atualizações de extração para arquivos de fontes de dados publicados são aceitas. Recomendamos o uso do formato UNC para conectividade de dados de arquivo. Se você estiver se conectando a um caminho de arquivo local, deverá usar o pool Padrão.
- As atualizações de extração para arquivos de fonte de dados inseridos são aceitas. Você deve usar um pool configurado para fontes de dados inseridas, e o caminho do arquivo deve usar o formato UNC.
- Não há suporte para atualizações de extração e consultas ao vivo de arquivos Hyper em um compartilhamento de arquivos.
- Atualizações de extração não são possíveis para fontes de dados que se conectam a arquivos simples quando a pasta de trabalho é carregada diretamente de um navegador.
- Conexões em tempo real a dados baseados em arquivos não são aceitas.
- A atualização de dados de arquivo simples usando o Bridge não é compatível com fluxos do Prep Conductor. Para habilitar atualizações de fluxo bem-sucedidas do Prep Conductor, mova o arquivo simples para um local acessível diretamente pelo Tableau Cloud (Google Drive, Box, Dropbox etc.).

**Conexões a dados baseados em cubo**

Não há suporte para dados baseados em cubo.

**Fontes de dados inseridas**

O Tableau Bridge oferece suporte a fontes de dados inseridas em pastas de trabalho.

- Conexões em tempo real para dados de arquivos como CSV, texto, Excel, estatísticas (.sas7bdat) não são aceitas.
- O pool padrão não oferece suporte a fontes de dados inseridas. Você deve usar um pool que tenha sido configurado. Para obter mais informações, consulte [Configurar o pool de clientes do Bridge](https://help.tableau.com/current/online/pt-br/to_enable_bridge_live_connections.htm)

**Fontes de dados publicadas**

As extrações agendadas de fontes de dados publicadas não oferecem suporte a vários pools.

**Tableau Prep Builder**

A partir da versão 2025.1, há suporte para conexões de rede privada do Tableau Prep por meio do Tableau Bridge. O cliente do Tableau Bridge deve ser configurado para usar um pool de clientes do Bridge (não o pool padrão). Para obter mais informações, consulte [Configurar o pool de clientes do Bridge](https://help.tableau.com/current/online/pt-br/to_enable_bridge_live_connections.htm)

Você pode usar um cliente Tableau Bridge para conectar-se e atualizar seus dados no Tableau Cloud. Para obter mais informações, consulte "Bancos de dados" na seção Tableau Cloud de [Publicar um fluxo de Tableau Prep Builder](https://help.tableau.com/current/prep/pt-br/prep_conductor_publish_flow.htm#publish-a-flow-from-tableau-prep-builder).

A partir da versão 2026.2, ao criar fluxos do Tableau Prep no Tableau Cloud, você poderá se conectar a fontes de dados SAP HANA locais que incluem variáveis ​​e parâmetros por meio do Tableau Bridge. Para obter mais informações, consulte Conectar-se aos dados do SAP HANA em [Conectar-se a dados](https://help.tableau.com/current/prep/pt-br/prep_connect.htm#connect-via-builtin-connectors-for-popular-data-types).

O Bridge não suporta o seguinte:

- Executar o Tableau Prep Conductor para atualizar fluxos do Tableau Prep que se conectam a arquivos simples.
    
    Para habilitar atualizações de fluxo bem-sucedidas do Prep Conductor, mova o arquivo simples para um local acessível diretamente pelo Tableau Cloud (Google Drive, Box, Dropbox etc.).
- [A gravação de dados de saída em bancos de dados externos](https://help.tableau.com/current/prep/pt-br/prep_save_share.htm#write_to_DB) usando o Bridge com fluxos do Prep Conductor.

**Funções de atributo do usuário**

[Funções de atributos do usuário](https://help.tableau.com/current/api/embedding_api/pt-br/docs/embedding_api_user_attributes.html) não são compatíveis com fluxos de trabalho do Tableau Bridge.

## Conectores e tipos de dados

O Bridge oferece suporte a uma combinação de conectores compatíveis com [Tableau Desktop](https://help.tableau.com/current/pro/desktop/pt-br/exampleconnections_overview.htm) e [Tableau Cloud](https://help.tableau.com/current/online/pt-br/to_connect_live_sql.htm#connectors). Os conectores não aceitos e as limitações para conectores e tipos de dados estão listados abaixo.

**Incluir arquivos externos**

Incluir arquivos externos não é compatível. Consulte [Conectando-se a arquivos simples e extrações baseadas em arquivos](#remote-share) abaixo.

**Dados na nuvem privada**

Na maioria dos casos, o Tableau Cloud detectará automaticamente o cliente Bridge. Em alguns casos, você pode precisar configurar a conexão manualmente, para garantir que o Bridge seja usado. Para obter mais informações, consulte [Conecte-se a dados de nuvem privada](https://help.tableau.com/current/online/pt-br/to_bridge_vpc.htm)

**Conectores não compatíveis**

- Conectores criados por terceiros que não estão no Tableau Exchange não são aceitos.
- Alguns conectores do Exchange não são aceitos. Veja a seção abaixo.
- AWS S3
- Microsoft Analysis Services.
- Microsoft PowerPivot.
- Oracle Essbase.
- SAP NetWeaver Business Warehouse.

**Conectores do Exchange**

O Tableau Bridge pode ser usado para consultar dados usando os conectores selecionados disponíveis no [Página do conector do Tableau Exchange](https://exchange.tableau.com/connectors). Os conectores do Exchange compatíveis são os seguintes:

- Actian JDBC
- Actian ODBC
- Conector Altinity para ClickHouse
- AtScale
- Clique inicial
- Countbase Analytics
- Data Virtuality JDBC
- Camada semântica dbt
- Denodo JDBC
- Dr.Sum JDBC
- Exasol JDBC
- Firebolt
- Conector BI do Guidanz
- Incorta
- Jethro ODBC
- Looker
- Interface SQL do MongoDB
- MotherDuck/DuckDB
- Oracle NetSuite
- Palantir Foundry
- Conector da API REST
- Salesforce Warehouse Cloud Intelligence
- Salesforce Marketing Cloud
- SAP SuccessFactors
- ServiceNow
- Listas do SharePoint (JDBC)
- SingleStoreDB JDBC
- StarRocks
- Starburst
- Stratio Crossdata

Actian JDBC, Altinity Connector for ClickHouse, Guidanz BI Connector, Couchbase Analytics, Stratio Crossdata, Data Virtuality JDBC, Jethro ODBC, Oracle NetSuite, SAP SuccessFactors, ServiceNow e SingleStoreDB JDBC.

Para usar os conectores do Exchange com o Tableau Bridge, siga estas etapas para cada conector do Exchange e cada cliente do Bridge no pool que acessará a fonte de dados de destino.

1. Baixe o arquivo .taco da [Página do conector do Tableau Exchange](https://exchange.tableau.com/connectors).
2. Adicionar o arquivo .taco para o diretório do conector do repositório do Tableau.
    
    - No Windows: `C:\Users[Windows User]\Documents\My Tableau Bridge Repository\Connectors`
    - No Linux: `/root/Documents/My_Tableau_Bridge_Repository/Connectors`
    - Para o Data Connect, execute o seguinte comando para criar o diretório do Conector na sua imagem base: `mkdir -p /home/tableau/Documents/My_Tableau_Bridge_Repository/Connectors`
3. Siga as instruções no Tableau Exchange do seu conector para baixar o driver necessário.
4. Instale o driver no cliente do Bridge.
5. Reinicie o cliente do Bridge.

**Conectores que não aceitam conexões em tempo real**

- Google Cloud SQL
- OData
- Progress OpenEdge
- Arquivos simples

**SAP HANA**

A configuração padrão é compatível.

**Snowflake**

Snowflake não é aceito quando usado com conexões virtuais.

**Dados usados em uma fonte de dados com múltiplas conexões**

O Tableau Bridge pode ser usado para atualizar fontes de dados unidas entre bancos de dados. As conexões do banco de dados definidas na pasta de trabalho ou na fonte de dados determinam como você pode publicar e manter os dados atualizados no Tableau Cloud. Desde que todas as conexões de dados individuais sejam de um tipo que o Tableau Bridge possa atualizar, a fonte de dados unida entre bancos de dados poderá ser atualizada.

**Outros bancos de dados**

- O Tableau fornece um suporte limitado ao cliente para conexões usando JDBC. Consulte [Suporte do Tableau para outras conexões de banco de dados (JDBC).](https://help.tableau.com/current/pro/desktop/pt-br/examples_otherdatabases_jdbc.htm#tableau-support-for-other-databases-jdbc-connections)
- O Tableau fornece um suporte limitado ao cliente para conexões usando ODBC. Consulte [Suporte do Tableau para outras conexões de banco de dados (ODBC).](https://help.tableau.com/current/pro/desktop/pt-br/examples_otherdatabases.htm#tableau-support-for-other-databases-odbc-connections)

**Conectores de dados da Web**

- O Bridge não consegue se conectar aos dados do Web Data Connector 3.0. Para obter mais informações, consulte [Conector criado com o SDK do Web Data Connector 3.0](https://help.tableau.com/current/pro/desktop/pt-br/examples_wdc_connector_sdk.htm).
- O Web Data 2.0 está obsoleto desde a versão 2023.1. Consulte [Web Data Connector 2.0](https://help.tableau.com/current/pro/desktop/pt-br/examples_web_data_connector.htm).
- O Tableau não aceita conectores ou outros programas gravados na interface com a API do WDC.

## Criação na Web com o Tableau Bridge

Ao criar exibições de dados ou trabalhar diretamente na Web no Tableau Cloud, o Tableau Bridge fornece suporte completo de consulta para uma ampla variedade de bancos de dados e ambientes de dados na nuvem:

- **Conectores nomeados**: você pode estabelecer conexões de dados totalmente novas diretamente durante as sessões de criação na Web para quaisquer conectores nomeados com suporte expostos no painel de conexão do Tableau Cloud.
- **Conectores não nomeados/genéricos**: a criação na Web é totalmente compatível com determinados conectores de banco de dados não nomeados ao modificar conteúdo que já aponta para uma arquitetura funcional pré-existente apoiada pelo Bridge. Isso inclui:
    
    - A opção Editar fonte de dados pode não estar disponível para todos os conectores não nomeados.
    - Edição de uma fonte de dados inserida dentro de uma pasta de trabalho existente e em funcionamento.

O Tableau não oferece suporte à edição de fontes de dados publicadas por meio da criação na Web em todos os cenários. As limitações são as seguintes:

- A opção **Editar fonte de dados** pode não estar disponível para fontes de dados publicadas que usam conectores não nomeados (genéricos). O botão aparece esmaecido.
- A edição de uma fonte de dados publicada ao vivo que contém diversas conexões com fontes de dados do Bridge não é suportada atualmente e resultará em erro.

### Requisitos do agente do Bridge

Um cliente Bridge ativo deve estar conectado e atribuído a um pool para que as sessões de criação na Web funcionem. Se um agente não estiver disponível, o Tableau Cloud pode tentar uma conexão direta com o banco de dados.

Esse comportamento de fallback pode:

- Acione erros de conexão genéricos que ocultam a causa verdadeira (um agente do Bridge ausente ou off-line).
- Causa falhas inesperadas para organizações que exigem que todo o tráfego seja roteado por meio do Bridge para segurança de rede privada.

Para evitar erros inesperados, verifique se pelo menos um cliente do Bridge está online e em pool antes de iniciar uma sessão de criação na Web.

### Requisitos operacionais

Para garantir o bom funcionamento da edição web, os administradores do site devem verificar os seguintes pré-requisitos básicos:

- Alinhamento das regras de roteamento: Em todos os cenários, o domínio do banco de dados ou o endereço do host de destino deve estar ativamente registrado em um pool nomeado de Bridge explicitamente definido.
- Disponibilidade de drivers: Para todos os cenários de edição de banco de dados, os drivers de banco de dados correspondentes exigidos pela sua infraestrutura de destino devem ser instalados manualmente diretamente na máquina host física que executa o cliente Bridge ativo.
- Regras de proxy e rede: Em configurações de nuvem privada especializadas ou restritas, pode ser necessário publicar as fontes de dados. Consulte [Conecte-se a dados de nuvem privada](https://help.tableau.com/current/online/pt-br/to_bridge_vpc.htm) para obter mais informações.
- Tempos limite da sessão: todas as interações de criação na Web, sessões de consulta de dados e modificações analíticas pesadas na Web permanecem sujeitas a guardrails padrão operacionais do Tableau Cloud, incluindo um tempo limite de processamento de 2 horas.

### Erros durante a criação na Web com o Bridge

As mensagens de erro exibidas durante falhas de criação na Web podem não indicar claramente um problema relacionado ao Bridge. Os cenários comuns são os seguintes:

- Um erro de tempo limite de rede ou logon (por exemplo, “Ocorreu um erro específico da instância ou relacionado à rede” ou “Tempo limite de logon expirou”) pode indicar que o Tableau Cloud retorna a uma tentativa de conexão direta em vez de roteamento por meio do Bridge. Verifique se o cliente do Bridge está conectado e atribuído ao pool correto.
- O erro **NO\_POOLED\_AGENTS\_ASSIGNED\_NAMED\_POOL** indica que nenhum agente do Bridge está atribuído ao pool nomeado configurado para seu site. Atribua um cliente do Bridge ativo para resolver isso.
- Se o botão **Editar fonte de dados** estiver esmaecido, a fonte de dados usa um conector não nomeado para o qual a edição por meio da criação na Web não é suportada no momento.

## Bridge para Linux

O Tableau Bridge oferece suporte a um sistema operacional baseado em Linux projetado para cargas de trabalho de contêiner. Limitações e diferenças incluem:

- O Bridge para Linux não oferece suporte a programações herdadas.
- O Bridge para Linux é executado em segundo plano, o que equivale ao modo de serviço no Tableau Bridge no Windows.
- Para salvar arquivos de registro, copie os arquivos ou pastas entre o contêiner do Docker e o sistema de arquivos local.
- Atualmente, o Bridge para Linux é instalado executando comandos em um contêiner em execução usando executáveis do docker.
- O Bridge para Linux não oferece suporte à autenticação integrada do Windows.
- O Bridge para Linux oferece suporte apenas a conectores do Exchange que têm um driver Linux.

### Conectando-se a arquivos simples e extrações baseadas em arquivos

A partir do lançamento de fevereiro de 2025, você pode configurar o Bridge para Linux para se conectar a compartilhamentos remotos.

Ao contrário das pastas de trabalho, que às vezes podem “Incluir arquivos externos” como um carregamento estático, as fontes de dados publicadas conectadas a arquivos simples precisam do Tableau Bridge para todas as atividades de atualização:

- O Tableau Cloud não oferece suporte à incorporação de arquivos físicos simples em uma fonte de dados publicada independente.
- Ao publicar, verifique se a fonte de dados aponta para um caminho UNC completo (por exemplo, \\\\InternalServer\\Data\\file.xlsx). Se “Incluir arquivos externos” for selecionado durante a publicação de uma fonte autônoma, isso pode fazer com que o Bridge procure o arquivo em um diretório de nuvem temporário que não existe, resultando em falhas de atualização.

Sempre deixe a opção “Incluir arquivos externos” desmarcada ao publicar fontes de dados independentes destinadas à atualização do Bridge.

![](/tableau/current/pt-br/online/pt-br/Img/to_bridge_liinux_map_drive_557x470.png "para")

#### Configurar compartilhamento remoto

1. Crie e defina permissões de acesso no compartilhamento remoto. Por exemplo, `SharedWB_1`. O caminho UNC resultante para este computador, host1, seria `//host1/SharedWB_1`.
2. No computador host onde você está executando o cliente Bridge, monte o compartilhamento remoto no sistema de arquivos local. Por exemplo, `/mnt/remotes/H1_WB`.
3. Em um arquivo de texto, crie um mapa UNC usando o formato: `//<remote UNC>:/<local mount>`. Por exemplo, `//host1/SharedWB_1:/mnt/remotes/H1_WB`.
4. Configure o compartilhamento remoto para o Docker, incluindo o seguinte conteúdo no arquivo Docker. O exemplo de configuração de compartilhamento remoto abaixo corresponde ao diagrama acima.
    
    dnf install -y cifs-utils
    export CRED=/mnt/remotes/creds/
    mkdir -p $CRED && chmod 700 $CRED
    
    # Prepare credential files for host\_1 ($CRED/.h1) and host\_2 ($CRED/.h2)
    #    credential file format should be:
    #          username=...
    #          password=...
    chmod 600 $CRED/.h1
    chmod 600 $CRED/.h2
    
    # Add these CIFS entries to /etc/fstab (this will be automatically mounted on
    # reboot)
    cat >> /etc/fstab << EOE
    //host\_1/SharedWB\_1    /mnt/remotes/H1\_WB    cifs    credentials=/mnt/remotes/creds/.h1    0    0
    //host\_1/SharedDS\_1    /mnt/remotes/H1\_DS    cifs    credentials=/mnt/remotes/creds/.h1    0    0
    //host\_2/SharedWB\_1    /mnt/remotes/H2\_WB    cifs    credentials=/mnt/remotes/creds/.h2    0    0
    //host\_2/SharedDS\_1    /mnt/remotes/H2\_DS    cifs    credentials=/mnt/remotes/creds/.h2    0    0
    EOE
    
    # and mount fstab entries
    mount /mnt/remotes/H1\_WB
    mount /mnt/remotes/H1\_DS
    mount /mnt/remotes/H2\_WB
    mount /mnt/remotes/H2\_DS
    
    # Create the UNC map file
    cat > /mnt/remotes/uncmap << EOM
    //host\_1/SharedWB\_1:/mnt/remotes/H1\_WB
    //host\_1/SharedDS\_1:/mnt/remotes/H1\_DS
    //host\_2/SharedWB\_1:/mnt/remotes/H2\_WB
    //host\_2/SharedDS\_1:/mnt/remotes/H2\_DS
    EOM
    						
    
    O cliente Bridge lê periodicamente o arquivo de mapa UNC para verificar alterações. Para evitar que o Bridge reinicie após alterações, mantenha os diretórios montados e a localização do arquivo de mapa UNC no mesmo diretório.
5. Execute a seguir para término da configuração de:
    
    docker container run \\
    ...
    -e TABLEAU\_BRIDGE\_UNC\_MAP\_OVERRIDE='/mnt/remotes/uncmap' \\
    --mount type=bind,source="/mnt/remotes",target=/mnt/remotes \\
    ...

## Autenticação

A opção de cliente conectado deve estar habilitada para o site para permitir que os clientes do Tableau Bridge sejam executados sem supervisão e, se habilitada, ofereça suporte à autenticação multifator com a autenticação do Tableau. Se os clientes conectados estiverem desabilitados para o site, o Bridge só pode oferecer suporte à autenticação de nome de usuário e senha do Tableau.

**OAuth**

- O Tableau Bridge para Windows e o Bridge para Linux não oferecem suporte a OAuth for Azure SQL, Azure Synapse e Dremio.
- O OAuth com fontes de dados incorporadas e publicadas para Google Drive e OneDrive não é aceito.
- Ao usar seu próprio provedor de identidade (IdP) com o conector Amazon Athena, você deve configurar o arquivo de configuração do cliente OAuth. [Consulte Use seu próprio provedor de identidade com o Amazon Athena](https://help.tableau.com/current/pro/desktop/pt-br/amazon_athena_idp.htm).

**Autenticação do Windows**

A conta de usuário do Windows deve ser um membro do grupo de administradores locais para executar o cliente no modo de serviço. Se o usuário não for um administrador local, ele poderá executar o cliente Bridge no modo Aplicativo, mas deverá permanecer conectado à máquina Windows.

**Kerberos**

O Bridge no Windows aceita autenticação integrada do Windows através da conta “run-as”, tanto para arquivos quanto para alguns bancos de dados.

**Observação:**o Tableau Bridge não oferece suporte à representação de SQL usando SQL inicial.

## Outros artigos nesta seção