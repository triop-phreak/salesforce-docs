---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7a859de7c71902b7cd6dd6016610d23f78b6c66134705d66a442fd6dc3af8fc6
title: Conectar o Tableau Prep aos seus dados
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/prep/prep_connect.md
canonical_url: https://help.tableau.com/current/prep/pt-br/prep_connect.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 07187570fef209efe1328654e6db728e20d7ee009a7cac538360468244811fe8
description: Connect Tableau Prep to your data using built-in, custom, and published connectors.
---
[Pular para o conteúdo principal](#main-content)

# Conectar a dados

> [!WARNING]
> 
> A partir de 14 de outubro de 2025, o Data Cloud foi renomeado como Data 360. Durante essa transição, você pode ver referências a Data Cloud em nosso aplicativo e documentação. Embora o nome seja novo, a funcionalidade e o conteúdo permanecem inalterados.

O Tableau Prep ajuda você a limpar e moldar seus dados para análise.A primeira etapa neste processo é identificar os dados com os quais você trabalhará.

As informações deste tópico se aplicam a todas as plataformas, salvo observação específica.Para obter mais informações sobre os fluxos de criação na Web, consulte [Tableau Prep na Web](https://help.tableau.com/current/server/pt-br/prep_web_auth.htm) na ajuda do Tableau Server.

Você pode se conectar aos seus dados usando qualquer um dos seguintes:

- [Conectores inseridos para tipos de dados populares](#AboutConnectors)
- [Conectores personalizados para outros tipos de dados](#custom-connectors)
- [Fontes de dados publicadas](#published_datasource)
- [Extrações de dados do Tableau](#data_extract)
- [Tableau Catalog](#catalog)

## Conectar-se por meio de conectores inseridos para tipos de dados populares

A maneira mais comum de se conectar aos dados é usar os conectores inseridos no Tableau Prep Builder.Eles estão disponíveis para os tipos de dados mais populares e novos conectores são adicionados frequentemente com novas versões do Tableau Prep Builder.Para ver a lista de conectores disponíveis, abra o Tableau Prep Builder ou inicie um fluxo na Web e clique no botão Adicionar conexão![Um botão para adicionar uma conexão de dados.](/tableau/current/pt-br/prep/pt-br/Img/prep_addconnection.png) para ver os conectores disponíveis listados em Conectar no painel esquerdo.

A maioria dos conectores inseridos funcionam da mesma forma em todas as nossas plataformas e são descritos no tópico [Conectores com suporte](https://help.tableau.com/current/pro/desktop/pt-br/exampleconnections_overview.htm) na Ajuda do Tableau Desktop.

**Observação**: ao conectar-se a uma fonte de dados, não use o nome reservado “Número de registros” para um nome de campo ou campo calculado.Usar esse nome reservado resultará em um erro relacionado à permissão.

### Considerações ao usar conectores integrados

- Os tipos de dados VARBINARY ou BINARY não são compatíveis.Se você se conectar a uma fonte de dados que inclua esse tipo de dados, esses campos não serão incluídos na lista de campos na etapa de entrada.Para obter mais informações, consulte [Tableau Prep Builder: colunas VARBINARY e BINARY excluídas silenciosamente durante a ingestão de dados](https://help.salesforce.com/s/articleView?id=005390299&type=1) na Base de dados de conhecimento.
- Se você abrir um fluxo em uma versão cujo conector não é compatível, ele poderá abrir com erros ou não executar a menos que as conexões de dados sejam removidas.
- Ao usar um conector baseado em MySQL, o comportamento padrão é ter uma conexão segura quando o SSL está ativado.No entanto, o Tableau Prep Builder não oferece suporte a conexões SSL baseadas em certificado personalizadas para conectores baseados em MySQL.
- A partir da versão 2025.1, você pode se conectar a fontes de dados locais, publicar seu fluxo no Tableau Cloud e executá-lo conforme uma programação.A partir da versão 2026.3.1, isso também inclui o Snowflake acessado por uma rede privada (a partir da versão 2026.3.1).Isso requer um cliente Tableau Bridge configurado em um pool de clientes Bridge, com o domínio do seu banco de dados ou servidor adicionado à Lista de permissões de rede privada.Ao se conectar no Tableau Prep Builder ou na Web, certifique-se de que a URL do servidor corresponda ao domínio configurado no pool de clientes do Bridge.Para obter mais informações, consulte a seção [Bancos de dados](https://help.tableau.com/current/prep/pt-br/prep_conductor_publish_flow.htm#cloud_databases) no tópico “Publicar um fluxo no Tableau Server ou Tableau Cloud”.
- Não é possível executar o Tableau Prep Conductor para atualizar fluxos do Tableau Prep que se conectam a arquivos simples por meio do Bridge.Para habilitar atualizações de fluxo bem-sucedidas do Prep Conductor, mova o arquivo simples para um local acessível diretamente pelo Tableau Cloud (Google Drive, Box, Dropbox etc.)
- Alguns conectores, detalhados nas seções abaixo, têm requisitos diferentes ao usá-los com o Tableau Prep Builder.
- A partir da versão 2025.3, ao se conectar ao Tableau Server ou ao Tableau Cloud do Tableau Prep Builder, você pode selecionar se deseja autenticar usando o navegador inserido fornecido com o Tableau Prep ou usar o navegador padrão para sua máquina.Para obter mais informações, consulte [Publicar um fluxo para o Tableau Server ou Tableau Cloud](https://help.tableau.com/current/prep/pt-br/prep_conductor_publish_flow.htm#before-you-publish).
- A partir da versão 2026.3, se as configurações de otimização de fluxo estiverem ativadas para Ativar todos os recursos de otimização ou Permitir unificar tabelas na mesma conexão de banco de dados, o Tableau Prep transfere o máximo de trabalho de processamento possível diretamente para o mecanismo de banco de dados de origem, em vez de realizá-lo no computador local ou no Tableau Server usando o Hyper.Para obter mais informações, consulte [Otimizar o desempenho do fluxo](https://help.tableau.com/current/prep/pt-br/prep_optimize_performance.htm).
    
    - **Mantenha estas opções ativadas quando**: estiver trabalhando com tabelas de banco de dados grandes e indexadas e quiser que o Tableau Prep aproveite a indexação nativa do banco de dados e a capacidade de processamento para minimizar o uso de memória local e a transferência de rede.
    - **Alternar para Personalizar ou desativar quando**:
        
        - Você enfrenta tempos limite de consulta de banco de dados ou erros de sobrecarga do servidor.
        - Você vê resultados inesperados de união de colunas ou erros relacionados a agrupamento em campos de cadeia de caracteres.
        - Seu driver de banco de dados tem dificuldade com subconsultas SQL complexas geradas.

Conectar-se às fontes de dados de nuvem via Tableau Server ou Tableau Cloud

Você pode se conectar a fontes de dados na nuvem do Tableau Prep, do mesmo modo em que no Tableau Desktop; porém, se quiser publicar fluxos que se conectem a fontes de dados na nuvem e executá-los em uma agenda no seu servidor, será necessário configurar suas credenciais no Tableau Server ou no Tableau Cloud.

Você configura suas credenciais na guia Configurações na página Minhas configurações de conta e se conecta à entrada do conector de nuvem usando essas mesmas credenciais.

#### Tableau Prep Builder

Ao publicar o fluxo, na caixa de diálogo Publicar, clique em Editar para editar a conexão e, em seguida, no menu suspenso Autenticação, selecione Inserir <suas credenciais>.

Você também pode adicionar credenciais apenas na caixa de diálogo de publicação (Tableau Prep Builder versão 2020.1.1 e posterior) ao publicar seu fluxo e, em seguida, inseri-las automaticamente nele na publicação.Para obter mais informações, consulte [Publicar um fluxo no Tableau Prep Builder](https://help.tableau.com/current/prep/pt-br/prep_conductor_publish_flow.htm#Publish).

Se você não tiver as credenciais salvas configuradas e selecionar Solicitar ao usuário no menu suspenso Autenticação, após publicar o fluxo, edite a conexão e insira suas credenciais na guia Conexões do Tableau Server ou do Tableau Cloud ou ocorrerá falha na execução do fluxo.

#### Tableau Prep na Web

Na autoria da Web, você pode inserir credenciais do menu superior em Arquivo > Credenciais de conexão. Para obter mais informações, consulte [Publicando fluxos](https://help.tableau.com/current/server/pt-br/prep_web_auth.htm#publishing-flows) na ajuda do Tableau Server.

![O menu Arquivo mostra o submenu de Credenciais de conexão, Incorporar no fluxo publicado, para incorporar suas credenciais de conexão de dados em um fluxo quando ele é publicado.](/tableau/current/pt-br/prep/pt-br/Img/prep_embed_credentials.png)

No Tableau Prep Builder versão 2019.4.1, os seguintes conectores de nuvem foram adicionados e também estão disponíveis na criação ou edição de fluxos na Web:

- Box
- DropBox
- Google Drive
- OneDrive

Para obter mais informações sobre como se conectar aos dados usando esses conectores, consulte o tópico [específico do conector](https://help.tableau.com/current/pro/desktop/pt-br/exampleconnections_overview.htm) na ajuda do Tableau Desktop.

Conectar aos seus dados do Salesforce

_Com suporte na versão Tableau Prep Builder 2020.2.1 e posteriores, e quando os fluxos de criação são na Web, a partir da Versão 2020.4 do Tableau Server e Tableau Cloud._

O Tableau Prep Builder oferece suporte à conexão com dados usando o conector do Salesforce, assim como o Tableau Desktop, mas com algumas diferenças.

- O Tableau Prep Builder é compatível com qualquer tipo de união de colunas que queira fazer.
- O SQL personalizado pode ser criado no Tableau Prep Builder 2022.1.1 ou posterior.Os fluxos que usam SQL personalizado podem ser executados e as etapas existentes podem ser editadas em 2020.2.1 ou posterior.
- O uso de uma conexão padrão para criar sua própria conexão personalizada não é compatível no momento.
- Você não pode alterar o nome da fonte de dados padrão para algo único ou personalizado.
- Se você planeja publicar fluxos no Tableau Server e deseja usar credenciais salvas, o administrador do servidor precisa configurar o Tableau Server com uma ID do cliente OAuth e uma senha no conector.Para obter mais informações, consulte [Alterar Salesforce.com OAuth para Credenciais salvas](https://help.tableau.com/current/server/pt-br/config_oauth_sfdc.htm) na ajuda do Tableau Server.
- Para executar a atualização incremental nas entradas de fluxo que usam o conector Salesforce, você deve usar a versão 2021.1.2 ou posterior do Tableau Prep Builder.Para obter mais informações sobre o uso da atualização incremental, consulte [Atualizar dados de fluxo usando a atualização incremental](https://help.tableau.com/current/prep/pt-br/prep_incremental_refresh.htm).

O Tableau Prep importa os dados criando uma extração.Atualmente, apenas extrações são compatíveis com o Salesforce.A extração inicial pode levar algum tempo para carregar, dependendo da quantidade de dados incluídos.Você verá um temporizador na etapa de Entrada enquanto os dados são carregados.

Para obter informações gerais sobre o uso do conector do Salesforce, consulte [Salesforce](https://help.tableau.com/current/pro/desktop/pt-br/examples_salesforce.htm) na ajuda do Tableau Desktop e da Criação na Web.

Conectar-se o ao Salesforce Data Cloud

Você pode se conectar a dados que usam o Salesforce Data Cloud usando o conector do Salesforce Data Cloud (lançado no Tableau Cloud em outubro de 2023).Para obter mais informações, consulte [Conectar a criação na Web do Tableau Cloud ao Salesforce Data Cloud](https://help.tableau.com/current/online/pt-br/config_oauth_sfdc_cdp_online.htm).

Para se conectar aos dados do Salesforce Data Cloud, use o conector do Salesforce Data Cloud.O conector Salesforce Data Cloud reconhece Data Spaces, apresenta rótulos de objetos mais claros e é alimentado por consultas aceleradas.

1. No painel Conexões, selecione Salesforce Dados na lista de conectores do Server.
2. Na caixa de diálogo Salesforce Data Cloud, clique em Entrar.
3. Entre no Salesforce com seu nome de usuário e sua senha.
4. Selecione Permitir.
5. Feche o painel do navegador.
6. No Tableau Prep, selecione um espaço de dados para ver as tabelas.
7. Selecione a tabelas.

Conectar-se aos dados do Google BigQuery

O Tableau Prep Builder oferece suporte à conexão com dados usando o Google BigQuery, igual ao Tableau Desktop.

Você deve configurar credenciais para permitir que o Tableau Prep se comunique com o Google BigQuery.Se você planeja publicar fluxos no Tableau Server ou Tableau Cloud, as conexões OAuth também deverão ser configuradas para esses aplicativos.

**Observação**: no momento, o Tableau Prep não é compatível com os atributos de personalização do Google BigQuery.

- [Configurar OAuth para Google](https://help.tableau.com/current/server/pt-br/config_oauth_google.htm) - Configurar conexões OAuth para o Tableau Server.
- [Conexões OAuth](https://help.tableau.com/current/online/pt-br/protected_auth.htm) - Configure conexões Oauth para o Tableau Cloud.

#### Configure o SSL para se conectar ao Google BigQuery (apenas MacOS)

Se estiver usando o Tableau Prep Builder no Mac e um proxy para se conectar ao Big Query, você precisa modificar a configuração do SSL para se conectar ao Google BigQuery

**Observação**: não são necessárias etapas adicionais para os usuários do Windows.

Para configurar o SSL para conexões OAuth ao Google BigQuery, conclua as seguintes etapas:

1. Exporte o certificado SSL do seu proxy para um arquivo, por exemplo proxy.cer.Você pode encontrar o certificado em `Applications > Utilities > Keychain Access >System > Certificates (under Category)`.
2. Localize a versão do java que você está usando para executar Tableau Prep Builder.Por exemplo: `/Applications/Tableau Prep Builder 2020.4.app/Plugins/jre/lib/security/cacerts`
3. Abra o prompt de comando do Terminal e execute o seguinte comando para sua versão do Tableau Prep Builder:
    
    **Observação**: o comando keytool deve ser executado no diretório que contém a versão de java que você está usando para executar o Tableau Prep Builder.Você pode ter que mudar os diretórios antes de executar esse comando.Por exemplo, `cd /Users/tableau_user/Desktop/SSL.cer -keystore Tableau Prep Builder 2020.1.1/Plugins/jre/bin`.Em seguida, execute o comando keytool.
    
    `keytool –import –trustcacerts –file /Users/tableau_user/Desktop/SSL.cer -keystore Tableau Prep Builder <version>/Plugins/jre/lib/security/cacerts -storepass changeit`
    
    **Exemplo**: `keytool –import –trustcacerts –file /Users/tableau_user/Desktop/SSL.cer -keystore Tableau Prep Builder 2020.4.1/Plugins/jre/lib/security/cacerts -storepass changeit`

Se receber um erro FileNotFoundException (Acesso negado) ao executar o comando keytool, tente executar o comando com permissões elevadas.Por exemplo: `sudo keytool –import –trustcacerts –file /Users/tableau_user/Desktop/SSL.cer -keystore Tableau Prep Builder 2020.4.1/Plugins/jre/lib/security/cacerts -storepass changeit`.

#### Configurar e gerenciar as credenciais do Google BigQuery

As credenciais que você usa para se conectar ao Google BigQuery em sua etapa de Entrada devem corresponder às credenciais definidas na guia Configurações na página Minhas configurações de conta do Google BigQuery em Tableau Server ou Tableau Cloud.

Se você selecionar credenciais diferentes ou nenhuma credencial em sua configuração de autenticação ao publicar seu fluxo, o fluxo falhará com um erro de autenticação até que você edite a conexão para o fluxo no Tableau Server ou Tableau Cloud.

Para editar as credenciais, faça o seguinte:

1. No Tableau Server ou Tableau Cloud, na guia Conexões, na conexão Google BigQuery, clique em Mais ações![O menu Mais opções é representado por 3 pontos.](/tableau/current/pt-br/prep/pt-br/Img/prep_moreoptions_icon.png) .
2. Selecione Editar Conexão.
3. Selecione as credenciais salvas que estão configuradas na guia Configurações na página Minhas configurações de conta.

#### Entrar usando o arquivo de conta de serviço (JSON)

_Com suporte no Tableau Prep Builder versão 2021.3.1 e posteriores.O acesso à conta de serviço não está disponível durante a criação de fluxos na Web_.

1. Adicione uma Conta de Serviço como uma credencial salva.Para obter mais informações, consulte [Alterar o Google OAuth para credenciais salvas](https://help.tableau.com/current/server/pt-br/config_oauth_google.htm).
2. Entre no Google BigQuery usando seu e-mail ou telefone e selecione Próximo.
3. Em Autenticação, selecione Entrar usando o arquivo de conta de serviço (JSON).
4. Digite o caminho do arquivo ou use o botão Procurar para procurá-lo.
5. Clique em Fazer logon.
6. Digite sua senha para continuar.
7. Selecione Aceitar para permitir que o Tableau possa acessar os dados do Google BigQuery.Você será solicitado a fechar o navegador.

#### Entrar usando OAuth

_Com suporte na versão Tableau Prep Builder 2020.2.1 e posteriores, e quando os fluxos de criação são na Web, a partir da Versão 2020.4 do Tableau Server e Tableau Cloud._

1. Entre no Google BigQuery usando seu e-mail ou telefone e selecione Próximo.
2. Em Autenticação, selecione Entrar usando OAuth.
3. Clique em Fazer logon.
4. Digite sua senha para continuar.
5. Selecione Aceitar para permitir que o Tableau possa acessar os dados do Google BigQuery.Você será solicitado a fechar o navegador.

Para obter mais informações sobre a definição e o gerenciamento de suas credenciais, consulte os seguintes tópicos:

[Gerenciar as configurações da sua conta](https://help.tableau.com/current/pro/desktop/pt-br/useracct.htm) na ajuda do Tableau Desktop e da Criação na Web.

[Publicar um fluxo no Tableau Prep Builder](https://help.tableau.com/current/prep/pt-br/prep_conductor_publish_flow.htm#Publish)para obter informações sobre a configuração das opções de autenticação ao publicar um fluxo.

[Ver e solucionar erros](https://help.tableau.com/current/server/pt-br/prep_conductor_monitor_flow.htm#view-and-resolve-errors) para obter informações sobre a resolução de erros de conexão no Tableau Server ou no Tableau Cloud.

Conectar ao Snowflake

_Compatível com o Tableau Prep Builder e o Tableau Cloud a partir da versão 2026.3.1._

O Tableau Prep é compatível com a conexão com instâncias do Snowflake em redes privadas ou que usam o Private Link.Ao executar fluxos do Prep no Tableau Cloud, as consultas são roteadas com segurança pelo seu pool de clientes do Tableau Bridge, em vez de passar pela internet.

#### Pré-requisitos

1. Certifique-se de que o cliente do Tableau Bridge esteja configurado para usar um pool de clientes do Bridge (não o pool padrão) no Tableau Cloud, em Configurações > Bridge.
2. Adicione o endereço do servidor Snowflake (por exemplo: privatelink.snowflakecomputing.com) à Lista de permissões de rede privada do seu pool de clientes nomeado do Tableau Bridge.

Para obter mais informações, consulte [Configurar pools](https://help.tableau.com/current/online/pt-br/to_enable_bridge_live_connections.htm).

#### Conectar e publicar

1. No Tableau Prep Builder, entre no Tableau Cloud (Servidor > Entrar).
2. No painel Conexões, selecione Snowflake.Em seguida, insira suas credenciais do servidor e selecione seu banco de dados e esquema.
3. Crie seu fluxo e, na etapa de saída, selecione Salvar saída em como Fonte de dados publicada.
4. No menu superior, selecione Servidor > Publicar fluxo.
5. Na caixa de diálogo Publicar fluxo, na seção Conexões, selecione Editar.
6. Marque a caixa de seleção Conexão direta, incorpore suas credenciais e publique o fluxo.
7. Abra o fluxo no Tableau Cloud e, em seguida, execute o fluxo.

Conexão com os dados do SAP HANA

_Com suporte na versão Tableau Prep Builder 2019.2.1 e posteriores, e quando os fluxos de criação são na Web, a partir da Versão 2020.4 do Tableau Server e Tableau Cloud._

O Tableau Prep Builder, o Tableau Server e o Tableau Cloud oferecem suporte à conexão com dados usando o conector do SAP HANA, assim como o Tableau Desktop, mas com algumas diferenças.

Conecte-se ao banco de dados usando o mesmo procedimento que usaria no Tableau Desktop.Para obter mais informações consulte [SAP HANA](https://help.tableau.com/current/pro/desktop/pt-br/examples_saphana.htm).Após conectar-se e procurar sua tabela, arraste-a para a tela para começar a criar o fluxo.

**Observação**: esse conector requer o Tableau Server versão 2019.2 e posterior para executar o fluxo de acordo com uma agenda.Se você estiver usando uma versão anterior do servidor, poderá atualizar os dados de fluxo usando a interface da linha de comandos.Para obter mais informações sobre a execução de fluxos na linha de comando, consulte [Atualizar arquivos de saída de fluxo a partir da linha de comando](https://help.tableau.com/current/prep/pt-br/prep_run_commandline.htm).Para obter mais informações sobre a compatibilidade de versão, consulte [Compatibilidade de versão com o Tableau Prep](https://help.tableau.com/current/prep/pt-br/prep_conductor_compatibility.htm).

- Se seu banco de dados SAP HANA incluir variáveis e parâmetros, você precisará inserir esses dados na seção Variáveis e parâmetros na guia Configurações da etapa de entrada para definir esses valores.Para conferir versões do Tableau Prep mais antigas (2026.1 e anteriores), navegue até a guia Variáveis e parâmetros na etapa de entrada.
- A conexão com fontes de dados SAP HANA que usam valores de variáveis e parâmetros só é compatível com fontes de dados em tempo real.Essa opção não é compatível com fontes de dados SAP HANA publicadas.
- A partir do Tableau Cloud versão 2026.2, você pode se conectar a fontes de dados SAP HANA locais que incluem variáveis e parâmetros por meio do Tableau Bridge.
- A partir do Tableau Prep Builder versão 2019.2.2 e na Web a partir da versão 2020.4.1, você pode usar o SQL inicial para consultar sua conexão.Se você tiver vários valores para uma variável, poderá selecionar o valor de que precisa em uma lista suspensa.

**Inserir variáveis e parâmetros**

1. Conexão com sua fonte de dados do SAP HANA.
2. No painel Entrada, na guia Configurações, selecione as variáveis e os operandos que deseja usar.
    
    ![Entrada SAP HANA para parâmetros e variáveis](/tableau/current/pt-br/prep/pt-br/Img/prep_SAPHANA_262.png)
    
    Nas versões anteriores (2026.1 e anteriores), selecione a guia Variáveis e parâmetros e, em seguida, selecione as variáveis e os operandos que deseja usar.
    
    ![Se você tiver vários valores para uma variável, poderá selecionar o valor de que precisa em uma lista suspensa.](/tableau/current/pt-br/prep/pt-br/Img/prep_SAPHANA.png)
3. Selecione de uma lista de valores predefinidos ou insira valores personalizados para consultar seu banco de dados e retornar os valores necessários ou adicionar outras variáveis.Para adicionar variáveis, clique no botão de adição ![Um botão com um sinal de mais.](/tableau/current/pt-br/prep/pt-br/Img/prep_addicon.png) na seção Variáveis e selecione uma variável e um operando, em seguida, insira um valor personalizado.
    
    ![Para adicionar mais valores, clique no sinal de mais na seção Variáveis, selecione uma variável e um operando e, em seguida, insira um valor personalizado.](/tableau/current/pt-br/prep/pt-br/Img/prep_SAPHANA2.png)

Conectar-se a arquivos espaciais e bancos de dados

_Com suporte na versão Tableau Prep Builder 2020.4.1 e posteriores, e quando os fluxos de criação são na Web, a partir da Versão 2020.4 do Tableau Server e Tableau Cloud._

Você pode se conectar a arquivos espaciais e fontes de dados espaciais no Tableau Prep Builder ou ao criar ou editar fluxos na Web.

**Observação**: tipos de arquivo .shp não são compatíveis no momento na Web.Se precisar se conectar a esse tipo de arquivo, conecte-se a ele no Tableau Prep Builder e publique o fluxo no servidor.

O Tableau Prep oferece suporte aos seguintes tipos de conexão:

- Formatos de arquivo espacial
    - Tableau Prep Builder: Esri Shapefiles, Bancos de dados geográficos do arquivo Esri, KML, TopoJSON, GeoJSON, extrações, MapInfo MID/MIF, arquivos TAB e shapefiles compactados.
    - Tableau Server e Tableau Cloud: shapefiles compactados, KML, TopoJSON, GeoJSON, bancos de dados geográficos de arquivos Esri e extrações.
- Bancos de dados espaciais (Amazon Redshift, Microsoft SQL Server, Oracle e PostgreSQL).

A partir da versão 2026.1, você pode criar campos calculados usando funções espaciais e unir colunas de dados espaciais na etapa de União de colunas por meio do operador de interseções.Para obter mais informações, consulte [Criar cálculos espaciais e uniões de colunas](https://help.tableau.com/current/prep/pt-br/prep_spatial_calculations_and_joins.htm).

Você também pode combinar tabelas espaciais com tabelas não espaciais usando um padrão de dados espaciais de união e saída para um arquivo de extração (.hyper).No momento, não há suporte para a exibição de dados espaciais em uma visualização de mapa no Tableau Prep.

#### Operações de limpeza compatíveis

Durante o trabalho com dados de arquivos espaciais, algumas operações de limpeza não são compatíveis.Apenas as seguintes operações de limpeza estão disponíveis no Tableau Prep ao trabalhar com dados de arquivos de formato.

- Filtros: somente para remover valores nulos ou desconhecidos
- Renomear campo
- Duplicar Campo
- Manter apenas o campo
- Remover campo
- Criar campo calculado

#### Antes de se conectar

Antes de se conectar a arquivos espaciais, certifique-se de que os seguintes arquivos estejam no mesmo diretório:

- **Shapefiles Esri**: a pasta deve conter arquivos .shp, .shx, .dbf, and .prj, bem como arquivos .zip ou Esri shapefile.
- **Para bancos de dados geográficos do arquivo Esri**: a pasta deve conter .gdb ou .zip do arquivo .gdb do banco de dados geográficos do arquivo.
- **Para arquivos KML:** a pasta deve conter o arquivo kml.(Nenhum outro arquivo é necessário.)
- **Para arquivos GeoJSON**: a pasta deve conter o arquivo .geojson (Nenhum outro arquivo é necessário.)
- **Para arquivos TopoJSON**: a pasta deve conter o arquivo .json ou .topojson.(Nenhum outro arquivo é necessário.)

#### Conectar-se a arquivos espaciais

1. Execute um destes procedimentos:
    
    - Abra o Tableau Prep Builder e clique no botão Adicionar conexão![Um botão para adicionar uma conexão de dados.](/tableau/current/pt-br/prep/pt-br/Img/prep_addconnection.png).
    - Abra Tableau Server ou Tableau Cloud.No menu Explorar, clique em Novo > Fluxo.
2. Na lista de conectores, selecione Arquivos espaciais.
    
    Os campos espaciais recebem tipos de dados espaciais e não podem ser alterados.Se os campos vierem de um arquivo espacial, o campo será atribuído a um nome de campo padrão de "Geometria".Se os campos vierem de um banco de dados espacial, os nomes de campo do banco de dados são mostrados.Se o Tableau não puder determinar o tipo de dados, o campo será "Nulo".
    
    ![Tableau Prep com dados espaciais.](/tableau/current/pt-br/prep/pt-br/Img/prep_spatial.png)

Conectar-se usando ODBC

_Com suporte noTableau Prep Builder versão 2019.2.2 e posterior.Este tipo de conector ainda não é suportado quando há fluxos de criação na Web._

Se você precisar se conectar a fontes de dados que não estão listadas no painel Conexões, poderá se conectar a qualquer fonte de dados usando o conector Outros Bancos de Dados (ODBC) que ofereça suporte ao padrão SQL e implemente a API ODBC.A conexão a dados usando o conector Outros bancos de dados (ODBC) funciona de forma semelhante a como você pode usá-lo no Tableau Desktop; no entanto há algumas diferenças:

- Você só pode se conectar usando a opção DSN (nome da fonte de dados ).
- Para publicar e executar seu fluxo no Tableau Server, o servidor deve ser configurado usando um DSN correspondente.
    
    **Observação**: a execução de fluxos na linha de comando que incluem o conector Outros bancos de dados (ODBC) não é suportada no momento.
- Há uma única experiência de conexão para Windows e MacOS.Não há suporte para a solicitação de atributos de conexão para drivers ODBC (Windows).
- Somente drivers de 64 bits são compatíveis com o Tableau Prep Builder.

#### Antes de se conectar

Para se conectar aos dados usando o conector Outros bancos de dados (ODBC), instale o driver de banco de dados e defina e configure seu DSN (nome da fonte de dados).Para publicar e executar fluxos no Tableau Server, o servidor também deve ser configurado com um DSN correspondente.

> [!IMPORTANT]
> 
> **Importante**: o Tableau Prep Builder só oferece suporte a drivers de 64 bits.Se você já tiver um driver de 32 bits definido e configurado, talvez seja necessário desinstalá-lo e instalar a versão de 64 bits se o driver não permitir que ambas as versões sejam instaladas ao mesmo tempo.

1. Crie um DSN usando o Administrador da fonte de dados ODBC (64 bits) (Windows) ou um utilitário do Gerenciador ODBC (MacOS).
    
    Se você não tiver o utilitário instalado no Mac, poderá fazer o download em ([www.odbcmanager.net](http://www.odbcmanager.net/), por exemplo) ou poderá editar manualmente o arquivo odbc.ini.
2. No Administrador da Fonte de Dados ODBC (64 bits) (Windows) ou no utilitário do Gerenciador ODBC (MacOS), adicione uma nova fonte de dados e selecione o driver para a fonte de dados e, em seguida, clique em Concluir.
    
    ![Lista de drivers para configurar uma nova fonte de dados no Tableau Prep.](/tableau/current/pt-br/prep/pt-br/Img/prep_odbc_driver_setup.png)
3. Na caixa de diálogo Configuração do driver de ODBC, insira as informações de configuração como nome do servidor, porta, nome de usuário e senha.Clique em Testar (se a caixa de diálogo tiver essa opção) para verificar se a conexão está configurada corretamente; em seguida, salve sua configuração.
    
    **Observação**: o Tableau Prep Builder não oferece suporte ao aviso de atributos de conexão; portanto, você deve definir essas informações ao configurar o DNS.
    
    Esse exemplo mostra a caixa de diálogo de configuração de um Conector MySQL.
    
    ![Janela de configuração da fonte de dados do Conector MySQL.](/tableau/current/pt-br/prep/pt-br/Img/prep_odbc_driver_setup2.png)

#### Conectar usando outros bancos de dados (ODBC)

1. Abra o Tableau Prep Builder e clique no botão Adicionar conexão![Um botão para adicionar uma conexão de dados.](/tableau/current/pt-br/prep/pt-br/Img/prep_addconnection.png).
2. Na lista de conectores, selecione Outros bancos de dados (ODBC).
3. Na caixa de diálogo Outros bancos de dados (ODBC), selecione um DSN na lista suspensa e digite o nome de usuário e a senha.Em seguida, clique em Registrar.
    
    ![Janela de logon Outros bancos de dados.](/tableau/current/pt-br/prep/pt-br/Img/prep_ODBC_signin.png)
4. No painel Conexões, selecione seu banco de dados na lista suspensa.
    
    ![Lista de conexões de outros bancos de dados do Tableau Prep.](/tableau/current/pt-br/prep/pt-br/Img/prep_ODBC_connection.png)

Conectar-se aos dados do Microsoft Excel e limpe com o Interpretador de dados

_Compatível apenas com conexões diretas do Microsoft Excel.O Interpretador de Dados não está atualmente disponível para arquivos do Excel armazenados em unidades de nuvem._

**Observação**: não é possível executar o Tableau Prep Conductor para atualizar fluxos do Tableau Prep que se conectam a arquivos simples por meio do Bridge.Para habilitar atualizações de fluxo bem-sucedidas do Prep Conductor, mova o arquivo simples para um local acessível diretamente pelo Tableau Cloud (Google Drive, Box, Dropbox etc.)

Ao trabalhar com arquivos Microsoft Excel, é possível usar o Interpretador de dados para detectar subtabelas nos dados e remover informações irrelevantes, de forma a ajudar a preparar os dados para análise.Quando o Interpretador de dados é ativado, ele detecta essas subtabelas e as lista na seção Tabelas do painel Conexões.Em seguida é possível arrastá-las até o painel Fluxo.

Se o Interpretador de dados for desativado, essas tabelas serão removidas do painel Conexões.Se as tabelas já estiverem em uso no fluxo, esta ação resultará em erros de fluxo dos dados ausentes.

**Observação**: atualmente, o Interpretador de dados detecta apenas subtabelas em planilhas do Excel e não oferece suporte à especificação da linha inicial de arquivos de texto e planilhas.Além disso, as tabelas detectadas pelo Interpretador de dados não estão incluídas nos resultados de pesquisa da União de linhas curinga.

O exemplo abaixo mostra os resultados do uso do Interpretador de dados em uma planilha do Excel no painel Conexões.O Interpretador de dados detectou duas subtabelas adicionais.

<table><tbody><tr><th>Antes do Interpretador de dados</th><th>Depois do Interpretador de dados</th></tr><tr><td><img src="https://help.tableau.com/current/prep/pt-br/Img/prep_DIbefore.png" alt="A caixa de seleção Usar Interpretador de dados no painel Conexões no Tableau Prep."></td><td><img src="https://help.tableau.com/current/prep/pt-br/Img/prep_DIafter.png" alt="Os resultados do Interpretador de dados aparecem na seção Tabelas do painel Conexões no Tableau Prep, mostrando uma lista de subtabelas encontradas."></td></tr></tbody></table>

Para usar o Interpretador de dados, conclua as etapas abaixo:

1. Selecione Conectar a dados e, em seguida, Microsoft Excel.
2. Selecione seu arquivo e clique em Abrir.
3. Marque a caixa de seleção Usar Interpretador de dados.
4. Arraste a nova tabela até o painel **Fluxo** para incluí-la no fluxo.Para remover a tabela antiga, clique com o botão direito do mouse na etapa de entrada da antiga tabela e selecione Remover.

## Conectar-se usando conectores personalizados

Quando o Tableau Prep não fornece um conector inserido para seus dados baseados em ODBC e JDBC, você pode usar um conector personalizado.É possível:

- Use um conector desenvolvido por um parceiro.Para obter mais informações sobre conectores na troca, consulte [Use conectores desenvolvidos por parceiros](#partner_connect).
- Usar um conector do cliente criado com o Tableau Connector SDK.O Connector SDK fornece ferramentas para criar um conector personalizado para dados baseados em ODBC ou JDBC.Para obter mais informações, consulte [Conectores criados com o Tableau Connector SDK](https://help.tableau.com/current/pro/desktop/pt-br/examples_connector_sdk.htm) na ajuda do Tableau Desktop.

Os conectores personalizados para dados baseados em ODBC e JDBC são compatíveis com o Tableau Prep Builder versão 2020.4.1 e posterior.

Para desenvolvedores de conectores, consulte [Executar seu conector](https://tableau.github.io/connector-plugin-sdk/docs/run-taco) para obter mais informações.

Alguns conectores personalizados exigem a instalação de um driver adicional.Se solicitado durante o processo de conexão, siga as instruções para baixar e instalar o driver necessário.No momento, conector personalizado não pode ser usados com o Tableau Cloud.

#### Use conectores desenvolvidos por parceiros

Os conectores criados por parceiros ou outros conectores personalizados estão disponíveis no painel Conectar.Esses conectores estão listados em Conexões adicionais e também estão disponíveis na página [Conectores do Tableau Exchange](https://extensiongallery.tableau.com/connectors).

1. Clique em Conexões no painel esquerdo.
2. Na seção Conectores adicionais, no painel Conectar, clique no conector que deseja usar.
3. Clique em Instalar e reiniciar o Tableau.
    
    Depois que o conector é instalado, ele aparece na seção **Para um servidor** do painel Conectar.

**Observação**: se você receber um aviso de que os conectores não podem ser carregados, instale o arquivo .taco necessário na página [Conectores do Tableau Exchange](https://extensiongallery.tableau.com/connectors).Se você for solicitado a instalar os drivers, vá para [Tableau Exchange](https://extensiongallery.tableau.com/connectors) para obter instruções e locais de download do driver.

## Conectar a fontes de dados publicadas

As fontes de dados publicadas são aquelas que você pode compartilhar com outras pessoas.Quando quiser disponibilizar uma fonte de dados para outros usuários, você pode publicá-la no Tableau Prep Builder (versão 2019.3.1 e posterior) para Tableau Server ou Tableau Cloud, ou como saída do fluxo.

Você pode usar uma fonte de dados publicada como fonte de dados de entrada para o fluxo, caso esteja trabalhando no Tableau Prep Builder ou na Web.

**Observação**: quando você publica um fluxo que inclui uma fonte de dados publicada como uma entrada, o editor é atribuído como o proprietário padrão do fluxo.Quando o fluxo é executado, ele usa o proprietário do fluxo da conta Run As .Para obter mais informações sobre a conta Run As, consulte [Conta de serviço Run As](https://help.tableau.com/current/server/pt-br/runas.htm).Somente o administrador do Site ou do Servidor pode alterar o proprietário do fluxo no Tableau Server ou Tableau Cloud e somente para ele próprio.

O Tableau Prep Builder é compatível com:

- Fontes de dados publicadas com filtros de usuário ou funções a partir do Tableau Prep Builder versão 2021.1.3.
- Conexões a um único servidor e site.O login em um servidor diferente ou no mesmo servidor e site diferente não é suportado.Você deve usar o mesmo servidor ou conexão de site para fazer o seguinte:
    
    - Conectar-se à fonte de dados publicada.
    - Publicar saída de fluxo para Tableau Server ou Tableau Cloud.
    - Programar a execução do fluxo no Tableau Server ou Tableau Cloud.
    
    Se seu fluxo usar fontes de dados publicadas e você sair do servidor, isso interromperá a conexão do fluxo.O fluxo estará em um estado de erro e você não poderá ver os dados da fonte de dados publicada no painel de perfil ou na grade de dados.

**Observação:** o Tableau Prep Builder não oferece suporte a fontes de dados publicadas que incluem dados multidimensionais (cubo), conexões de vários servidores ou fontes de dados publicadas com tabelas relacionadas.

Tableau Server e Tableau Cloud são compatíveis com:

- Fontes de dados publicadas com filtros de usuário ou funções a partir do Tableau Server e Tableau Cloud versão 2021.2.
- Criação ou edição de um fluxo na Web usando uma fonte de dados publicada (Tableau Server ou Tableau Cloud versão 2020.4 e posterior)
- Conexão a fontes de dados publicadas (Tableau Server e Tableau Cloud versão 2019.3 e posterior)
    
    **Observação:** as versões anteriores do Tableau Server podem não oferecer suporte a todos os recursos da fonte de dados publicada.

#### Sobre credenciais e permissões:

- Você deve receber uma função do Explorer ou superior no site do servidor que você está conectado, para se conectar a fontes de dados publicadas.Apenas os Creators podem criar ou editar fluxos na Web.Para obter mais informações sobre funções de site, consulte [Definir funções dos usuários no site](https://help.tableau.com/current/server/pt-br/users_site_roles.htm) na ajuda do Tableau Server.
- No Tableau Prep Builder, o acesso à fonte de dados é autorizado com base na identidade do usuário conectado ao servidor.Você verá apenas os dados aos quais tem acesso.
- Em criação na Web do Prep (Tableau Server e Tableau Cloud), o acesso à fonte de dados também é autorizado com base na identidade do usuário conectado ao servidor.Você verá apenas os dados aos quais tem acesso.
    
    No entanto, quando você executa o fluxo manualmente ou usando um planejamento, o acesso à fonte de dados é autorizado com base na identidade do proprietário do fluxo.O último usuário a publicar um fluxo se torna o novo proprietário do fluxo.
- Os administradores do site e do servidor podem alterar o proprietário do fluxo, mas apenas para eles próprios.
- As credenciais devem ser inseridas para se conectar à fonte de dados publicada.
    
    **Dica:** se as credenciais não forem inseridas à fonte de dados, atualize a fonte de dados para incluir as credenciais inseridas.

### Utilização de fontes de dados publicadas em seu fluxo

Para se conectar a uma fonte de dados publicada e usá-la no fluxo, siga as instruções da versão do Tableau Prep:

Tableau Prep Builder versão 2020.2.2 e posterior e na Web

Conecte-se às fontes de dados publicadas e mais que são armazenadas no Tableau Server ou no Tableau Cloud diretamente do painel Conectar.Se você tiver o [Data Management](https://www.tableau.com/pt-br/products/add-ons/data-management) com o Tableau Catalog ativado, você também poderá procurar e se conectar a bancos de dados e tabelas e visualizar ou filtrar por metadados sobre as fontes de dados, como descrições, avisos de qualidade de dados e certificações.

Para obter mais informações sobre Tableau Catalog, consulte "Sobre o Tableau Catalog”, na Ajuda do [Tableau Server](https://help.tableau.com/current/server/pt-br/dm_catalog_overview.htm) ou do [Tableau Cloud](https://help.tableau.com/current/online/pt-br/dm_catalog_overview.htm).

1. Abra o Tableau Prep Builder e clique no botão Adicionar conexão![Um botão para adicionar uma conexão de dados.](/tableau/current/pt-br/prep/pt-br/Img/prep_addconnection.png).
    
    Em criação na Web, na página Início, clique em Criar > Fluxo ou na página Explorar, clique em Novo > Fluxo.Em seguida, clique em Conectar a dados.
2. No painel Conectar, em Pesquisar dados, selecione Tableau Server.
    
    ![Conexão do Tableau Prep com o Tableau Server.](/tableau/current/pt-br/prep/pt-br/Img/prep_SearchDataCatalog.png)
3. Entre para conectar-se ao seu servidor ou site.
    
    Na criação na Web, a caixa de diálogo Pesquisar dados é aberta para o servidor ao qual você está conectado.A partir da versão 2025.3, você também pode selecionar o método de autenticação do servidor (navegador inserido ou navegador padrão).Para obter mais informações, consulte [Publicar um fluxo para o Tableau Server ou Tableau Cloud](https://help.tableau.com/current/prep/pt-br/prep_conductor_publish_flow.htm#before-you-publish).
4. Na caixa de diálogo Pesquisar dados, pesquise a partir de uma lista de fontes de dados publicadas disponíveis.Use a opção de filtro para filtrar por tipo de conexão e fontes de dados certificadas.
5. Selecione a fonte de dados que deseja usar e clique em Conectar.
    
    Se não tiver permissão para se conectar a uma fonte de dados, a linha e o botão Conectar são esmaecidos.
    
    **Observação**: a lista suspensa Tipo de conteúdo não será mostrada se você não tiver o Data Management com o Tableau Catalog ativado.Apenas fontes de dados publicadas são mostradas na lista.
    
    ![Painel Pesquisar por dados com o tipo de conteúdo Fontes de dados selecionado.](/tableau/current/pt-br/prep/pt-br/Img/prep_SearchDataCatalog2.png)
6. A fonte de dados é adicionada ao painel Fluxo.No painel Conexões, selecione fontes de dados adicionais ou use a opção de pesquisa para localizar a fonte de dados e arrastá-la até o painel Fluxo para criar o fluxo.A guia Tableau Server no painel Entrada mostra detalhes sobre a fonte de dados publicada.
    
    ![Um fluxo do Tableau Prep mostra uma lista de fontes de dados pesquisáveis no painel Conexões.](/tableau/current/pt-br/prep/pt-br/Img/prep_dai_metadata.png)
7. (Opcional) Se você tiver o Data Management com o Tableau Catalog ativado, use a lista suspensa Tipo de conteúdo para procurar por bancos de dados e tabelas.
    
    ![Painel Pesquisar por dados com o tipo de conteúdo Fontes de dados selecionado.](/tableau/current/pt-br/prep/pt-br/Img/prep_SearchDataCatalog3.png)
    
    Use a opção de filtro no canto superior direito para filtrar os resultados por tipo de conexão, avisos de qualidade de dados e certificações.
    
    ![Uma barra de pesquisa com filtros para tipo de conexão, avisos de qualidade de dados e certificação.](/tableau/current/pt-br/prep/pt-br/Img/prep_connectto_filter.png)

Tableau Prep Builder versão 2020.2.1 e posteriores

1. Abra o Tableau Prep Builder e clique no botão Adicionar conexão![Um botão para adicionar uma conexão de dados.](/tableau/current/pt-br/prep/pt-br/Img/prep_addconnection.png).
2. Na lista de conectores, selecione Tableau Server.
    
    ![O painel Conectar do Tableau Prep mostra a conexão do Tableau Server destacada.](/tableau/current/pt-br/prep/pt-br/Img/prep_connect_dai.png)
3. Entre para conectar-se ao seu servidor ou site.
4. Selecione a fonte de dados ou use a opção de pesquisa para localizar a fonte de dados e arraste-a até o painel de fluxo para iniciar o fluxo.A guia Tableau Server no painel Entrada mostra detalhes sobre a fonte de dados publicada.
    
    ![Um fluxo do Tableau Prep mostra uma lista de fontes de dados pesquisáveis no painel Conexões.](/tableau/current/pt-br/prep/pt-br/Img/prep_dai_metadata.png)

## Conectar-se a conexões virtuais

_Compatível com o Tableau Prep Builder versão 2021.4.1 e posterior e o Tableau Server e Tableau Cloud versão 2021.4 e posterior.O Data Management é necessário para usar este recurso._

Você pode se conectar aos dados usando conexões virtuais para seus fluxos.As conexões virtuais são um recurso compartilhável que fornece um ponto de acesso central aos dados.

#### Considerações ao se conectar a conexões virtuais:

- As credenciais do banco de dados são inseridas à conexão virtual.Você só precisa entrar em seu servidor para acessar as tabelas na conexão virtual.
- As políticas de dados que aplicam a segurança em nível de linha podem ser incluídas na conexão virtual.Apenas tabelas, campos e valores aos quais você tem acesso são mostrados ao trabalhar e executar seus fluxos.
- A segurança em nível de linha em conexões virtuais não se aplica à saída de fluxo.Todos os usuários com acesso à saída do fluxo veem os mesmos dados.
- SQL personalizado e SQL inicial não são compatíveis.
- Parâmetros não são compatíveis.Para obter mais informações sobre como usar parâmetros em seu fluxo, consulte [Criar e usar parâmetros em fluxos](https://help.tableau.com/current/prep/pt-br/prep_parameters.htm) .

Para obter mais informações sobre as conexões virtuais e as políticas de dados, consulte a ajuda do [Tableau Server](https://help.tableau.com/current/server/pt-br/dm_vconn_overview.htm) ou [Tableau Cloud](https://help.tableau.com/current/online/pt-br/dm_vconn_overview.htm).

1. Abra o Tableau Prep Builder e clique no botão Adicionar conexão![Um botão para adicionar uma conexão de dados.](/tableau/current/pt-br/prep/pt-br/Img/prep_addconnection.png).
    
    Em criação na Web, na página Início, clique em Criar > Fluxo ou na página Explorar, clique em Novo > Fluxo.Em seguida, clique em Conectar a dados.
2. No painel Conectar, em Pesquisar dados, selecione Tableau Server.
    
    ![Conexão do Tableau Prep com o Tableau Server.](/tableau/current/pt-br/prep/pt-br/Img/prep_SearchDataCatalog.png)
3. Entre para conectar-se ao seu servidor ou site.
    
    Na autoria da Web, a caixa de diálogo Pesquisar dados é aberta para o servidor em que você está conectado.
4. Clique Digitar tudo.
    
    ![](/tableau/current/pt-br/prep/pt-br/Img/prep_search_vconn.png)
5. Selecione Conexão virtual.
    
    ![](/tableau/current/pt-br/prep/pt-br/Img/prep_select_vconn.png)
6. Selecione a fonte de dados que deseja usar e clique em Conectar.
7. A fonte de dados é adicionada ao painel Fluxo.No painel Conexões, você pode selecionar na lista de tabelas incluídas na conexão virtual e arrastá-las para a área de janela de fluxo para iniciar o fluxo.
    
    ![Tabelas do Tableau Prep e visualização de dados.](/tableau/current/pt-br/prep/pt-br/Img/prep_virtual_connections3.png)

**Observação**: se você vir as operações Renomear no painel Alterações ao conectar-se a uma conexão virtual, não as remova.O Tableau Prep gera automaticamente essas operações para mapear e exibir o nome amigável do campo.

## Conectar-se às extrações de dados do Tableau

Você pode se conectar a uma extração de dados como entrada para seu fluxo de dados.Extrações são subconjuntos de dados salvos que você pode criar usando filtros e configurando outros limites.As extrações são salvas como arquivos .hyper.

Para obter mais informações sobre como usar extrações com Tableau Prep Builder, consulte [Salvar e compartilhar seu trabalho](https://help.tableau.com/current/prep/pt-br/prep_save_share.htm).

## Conectar-se aos dados por meio do Tableau Catalog

Se você tiver o [Data Management](https://www.tableau.com/pt-br/products/add-ons/data-management) com o Tableau Catalog ativado, também poderá procurar e se conectar a bancos de dados, arquivos e tabelas armazenados no Tableau Server ou Tableau Cloud.

Para obter mais informações sobre o Tableau Catalog, consulte "Sobre o Tableau Catalog”, na Ajuda do [Tableau Server](https://help.tableau.com/current/server/pt-br/dm_catalog_overview.htm) ou do [Tableau Cloud](https://help.tableau.com/current/online/pt-br/dm_catalog_overview.htm).

## Outras opções de conexão

Ao se conectar, você também verá as seguintes opções, dependendo da conexão escolhida.

### Usar SQL personalizado para conectar-se aos dados.

Se você sabe exatamente as informações que precisa de um banco de dados e entende como escrever consultas SQL, você pode usar consultas SQL personalizadas para se conectar aos dados da forma que puder no Tableau Desktop.É possível usar o SQL personalizado para unir linhas de dados em tabelas, reformular campos para realizar uniões de colunas cruzadas entre bancos de dados, reestruturar ou reduzir o tamanho dos dados para análise e assim em diante.

1. Conecte-se à sua fonte de dados e, no painel Conexões, no campo Banco de dados, selecione um banco de dados.
2. Clique no link SQL personalizado para abrir a guia SQL personalizado.
    
    ![A guia SQL personalizado em uma etapa de entrada de fluxo do Tableau Prep, em que você pode inserir uma consulta SQL para se conectar aos dados.](/tableau/current/pt-br/prep/pt-br/Img/prep_custom_sql.png)
3. Digite ou cole a consulta na caixa de texto e, em seguida, clique em Executar para executar sua consulta.
    
    ![A guia SQL personalizado em uma etapa de entrada de fluxo do Tableau Prep mostra um exemplo de consulta SQL.](/tableau/current/pt-br/prep/pt-br/Img/prep_custom_SQL2.png)
4. Adicione uma etapa de limpeza no painel de fluxo para ver se apenas campos relevantes da consulta SQL personalizada são adicionados ao seu fluxo.

### Usar SQL inicial para consultar suas conexões

_Com suporte na versão Tableau Prep Builder 2019.2.2 e posteriores, e quando os fluxos de criação são na Web, a partir da versão 2020.4.1._

Você pode especificar um comando SQL inicial que será executado quando for feita uma conexão no banco de dados compatível.Por exemplo, ao se conectar ao Amazon Redshift, você pode inserir uma instrução SQL para aplicar um filtro ao se conectar ao banco de dados como na adição de filtros na etapa de entrada.O comando SQL será aplicado antes que os dados sejam amostrados e carregados no Tableau Prep.

A partir do Tableau Prep Builder (versão 2020.1.3) e na Web, você também pode incluir parâmetros para passar dados de nome, versão e nome de fluxo do aplicativo e incluir dados de rastreamento ao consultar sua fonte de dados.

### Executar o SQL inicial

Para atualizar os dados e executar o comando SQL inicial, siga um dos seguintes procedimentos:

- Altere o comando SQL inicial e atualize a etapa de entrada para restabelecer a conexão.
- Execute o fluxo.O comando SQL inicial é executado antes do processamento de todos os dados.
- Execute o fluxo no Tableau Server ou Tableau Cloud.O SQL inicial é executado sempre que o fluxo é executado como parte da experiência de carregamento de dados

**Observação**: [Data Management](https://www.tableau.com/pt-br/products/add-ons/data-management) é necessário para executar o seu fluxo no Tableau Server ou Tableau Cloud.Para obter mais informações sobre o Data Management, consulte [Sobre o Data Management](https://help.tableau.com/current/server/pt-br/dm_overview.htm).

![Um formulário para conexão com o Amazon Redshift.](/tableau/current/pt-br/prep/pt-br/Img/prep_initialSQL.png)

1. No painel Conexões, selecione um conector na lista que suporta o SQL inicial.
2. Clique no link Mostrar SQL inicial para expandir a caixa de diálogo e insira suas instruções SQL.

### Incluir parâmetros em uma instrução de SQL inicial

_Com suporte na versão Tableau Prep Builder 2020.1.3 e posteriores, e quando os fluxos de criação são na Web, a partir da versão 2020.4.1._

Você pode passar os seguintes parâmetros para sua fonte de dados com o objetivo de adicionar detalhes adicionais sobre o aplicativo Tableau Prep, versão e nome de fluxo.Os parâmetros TableauServerUser e TableauServerUserFull não são suportados atualmente.

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr><th>Parâmetro</th><th>Descrição</th><th>Valor retornado</th></tr><tr><td>TableauApp</td><td>O aplicativo que está sendo usado para acessar sua fonte de dados.</td><td><p>Prep Builder</p><p>Prep Conductor</p></td></tr><tr><td>TableauVersion</td><td>O número da versão do aplicativo.</td><td><p><span class="mc-variable Variables.TabsProductPrepBuilder variable">Tableau Prep Builder</span>: retorna a versão exata.Por exemplo, 2020.4.1</p><p>Tableau Prep Conductor, retorna a versão principal do servidor onde o Tableau Prep Conductor está habilitado.Por exemplo, 2020.4</p></td></tr><tr><td>FlowName</td><td>O nome do arquivo .tfl em <span class="mc-variable Variables.TabsProductPrepBuilder variable">Tableau Prep Builder</span></td><td>Exemplo: Entertainment Data_Cleaned</td></tr></tbody></table>

## Outros artigos nesta seção