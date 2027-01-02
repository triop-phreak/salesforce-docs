---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9850c95e459bf6a41198c12bb75e96b8ddd3fdf5586dd8da7ed3838e6a07bb85
title: Perguntas frequentes sobre o Tableau Bridge
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/to_bridge_faq.md
canonical_url: https://help.tableau.com/current/online/pt-br/to_bridge_faq.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 84408a1119761bc6b705993b3f771dd19384e2f11f5fefb1fd45abb9bffc3532
description: Frequently asked questions about Tableau Bridge.
products:
  - Tableau Cloud
---
[Pular para o conteúdo principal](#main-content)

# Perguntas frequentes sobre o Tableau Bridge

Encontre respostas para perguntas frequentes sobre o Tableau Bridge.

## Noções básicas do Bridge

### O que é o Tableau Bridge?

O Tableau Bridge é um cliente proxy que é executado em uma máquina em sua rede e é usado para conectar seus dados de rede privada ao Tableau Cloud. O Bridge é instalado atrás do firewall da sua organização. Ele pode acessar dados locais e de nuvem virtual (nuvem privada isolada hospedada em uma nuvem pública) por meio de uma conexão de saída estabelecida e segura de seus dados para Tableau Cloud.

Consulte [Usar o Tableau Bridge](https://help.tableau.com/current/online/pt-br/data_fresh_sync_section.htm).

### Qual a finalidade do Tableau Bridge?

Se alguns ou todos os seus dados estiverem no local ou em uma nuvem virtual que esteja atrás do firewall, você poderá usar o Bridge para acessar e conectar dados com segurança ao Tableau Cloud. Os dados podem variar de arquivos .csv em sua rede privada ou armazenados em um data warehouse.

O Bridge também mantém seus dados atualizados. Se você tem uma visualização que precisa ser atualizada à medida que os dados são modificados, o Bridge pode manter os dados atualizados no Tableau Cloud, ao atualizar as extrações automaticamente ou passar as consultas ao vivo para suas fontes de dados locais.

### Qual é o custo do Tableau Bridge?

O Tableau Bridge é um cliente gratuito com suporte usado com o Tableau Cloud.

### Quais são os sistemas operacionais compatíveis e os requisitos mínimos de hardware para o Tableau Bridge?

O Bridge é compatível com máquinas Windows de 64 bits e Linux. Para o Bridge for Linux, você deve criar uma imagem Docker personalizado. Para obter informações sobre os requisitos mínimos de hardware, consulte [Software e hardware recomendados.](https://help.tableau.com/current/online/pt-br/to_bridge_scale.htm#system)

### Precisamos de uma instalação separada do Tableau Bridge para cada Tableau Cloud local?

Sim. O Tableau Bridge só pode se conectar a um Tableau Cloud local a qualquer momento. A Tableau recomenda a instalação do cliente Bridge em uma máquina virtual dedicada atrás de seu firewall para que não concorra com os recursos de outros aplicativos. Apenas um cliente pode ser instalado em uma máquina. Para obter mais informações, consulte [Instalação do Bridge](https://help.tableau.com/current/online/pt-br/to_bridge_install.htm).

### Posso usar o Bridge mesmo se puder me conectar aos dados diretamente do Tableau Cloud?

Você não precisa usar o Bridge se Tableau Cloud conseguir acessar os dados diretamente. O Bridge atua como um proxy e, dependendo da taxa de transferência, é possível que o Bridge seja mais lento do que uma conexão direta com a fonte de dados.

### Como instalo o Bridge?

(Windows) Baixe o instalador na página [Downloads](https://www.tableau.com/pt-br/support/releases/bridge?_ga=2.221107416.1990179398.1663001829-720568525.1657234993) e siga as instruções em [Instalar o Bridge](https://help.tableau.com/current/online/pt-br/to_bridge_install.htm). Consulte [Software e hardware recomendados.](https://help.tableau.com/current/online/pt-br/to_bridge_scale.htm#system)

(Linux) Para usar o Bridge para Linux, você deve criar uma imagem personalizada do Docker, instalar o pacote RPM e, em seguida, executar o Bridge de dentro da imagem do contêiner.

## Segurança

### Como o Bridge mantém os dados seguros?

Todo o tráfego entre o Bridge e Tableau Cloud é protegido usando TLS. Bridge faz uma conexão de saída inicial; toda a comunicação é iniciada atrás de um firewall usando as portas 80 e 443. Após a conexão de saída inicial, a comunicação é bidirecional. Os dados em trânsito, para dentro e para fora do Tableau Bridge, são criptografados. O Bridge usa os seguintes protocolos, dependendo do tipo de conexão usado pelo conteúdo:

- Em conexões em tempo real e atualizações de extração que usam agendas de atualização Bridge, WebSockets (wss://) seguro.
- Em atualizações de extração que usam agendas do Bridge (herdado), HTTP Secure (https://).

Para garantir que os dados sejam transmitidos somente para o Tableau Cloud, você pode implementar a filtragem baseada em domínio nas conexões de saída (filtragem de proxy de encaminhamento) no cliente do Bridge.

Consulte [Segurança do Bridge](https://help.tableau.com/current/online/pt-br/to_bridge_security.htm).

### Existem outras maneiras de proteger os dados?

Você pode usar a lista de permissões para identificar sites que têm permissão para acessar seus dados e excluir sites que não estão incluídos na lista. Algumas fontes de dados são sempre “nativas da nuvem”, como Amazon Athena, Redshift, Azure SQL Database, Google Cloud SQL. Nesses casos, o Tableau Cloud espera conectar-se diretamente por meio da lista de permissões de IP por padrão quando o conector nativo for usado.

É possível configurar o Tableau Bridge para trabalhar com fontes de dados “nativos da nuvem” se os dados estiverem isolados da Internet em uma sub-rede privada (e, portanto, a lista de permissões de IP não é uma opção).

### Quais são as versões de que preciso?

- Você precisa de acesso à conta do Tableau Cloud usada para fazer login no cliente do o Tableau Bridge e no site associado aos dados.
- Para atribuir o cliente Bridge a um pool (pool a padrão ou nomeado), você precisa da função Site Administrator Creator ou Site Administrator Explorer.
- Para executar extrações de atualização:
    - Para agendas de atualização do Bridge, o usuário precisa de Creator ou Explorer (pode publicar). O cliente Bridge deve ser configurado corretamente pelo administrador de site.
    - Para agendas herdadas do Bridge, como o agendamento deve ser atribuído a um cliente Bridge específico, o usuário deve ser o proprietário desse cliente Bridge (se o cliente tiver apenas permissão de Creator ou Explorer \[pode publicar\]) ou ser um administrador do site.
- A função Creator (pode publicar) ou Explorer a licença de Gerenciamento de Dados são necessários para publicar conexões virtuais e atualizar dados com o Bridge.
- (Windows) A conta do Windows que está executando o Bridge precisa ter acesso a todas as fontes de dados às quais está sendo conectada.
- (Windows) A conta de usuário do Windows precisa ser um membro do grupo de administradores locais para executar o cliente no modo de serviço. Se o usuário não for um administrador local, ele poderá executar o cliente Bridge no modo Aplicativo, mas deverá permanecer conectado à máquina Windows.

### Quais credenciais são usadas ao acessar dados?

Para extrações com agendas do Bridge herdadas, as informações de acesso devem ser inseridas ao cliente Bridge. O proprietário do cliente Bridge deve efetuar login na máquina Windows e inserir manualmente as credenciais. Esse processo resulta em credenciais de banco de dados armazenadas no computador usando o gerenciador de credenciais do Windows.

Para agendas de atualização do Bridge, as credenciais podem ser inseridas para a fonte de dados publicada no Tableau Cloud.

Para fontes de dados acessadas por meio da autenticação do Windows, não há credenciais a serem inseridas, mas a conta do Windows na qual o Bridge está sendo executado deve ter acesso ao banco de dados de origem.

O Tableau Bridge oferece suporte a OAuth ao se conectar a dados privados que usam OAuth e dados públicos que usam OAuth quando são associados a dados privados. As credenciais salvas ou os conectores de chaves gerenciadas são aceitos pelo OAuth: o tipo de funcionalidade depende do conector que você usa. O Bridge oferece suporte a atualizações ao vivo e de extração para fontes de dados com autenticação OAuth.

**Observação**: o suporte para tokens de atualização de uso único (às vezes chamados de tokens de atualização de uso único, tokens de atualização contínuos ou rotação de tokens de atualização) para conexões OAuth foi adicionado em Tableau Cloud na versão 2025.2 (inverno de 2025) e adicionado ao Tableau Server com a versão 2025.3, se o IDP do provedor de fonte de dados oferecer suporte a ele. Eles ainda não são compatíveis em conexões Tableau Bridge com Tableau Cloud. Se você usar a configuração do OAuth externo para a conexão, consulte a [Documentação de configuração e uso do OAuth](https://tableau.github.io/connector-plugin-sdk/docs/oauth "Documentos de configuração do OAuth") no GitHub para obter mais informações.

O Tableau Bridge oferece suporte à autenticação integrada do Windows que usa Kerberos. Consulte [Autenticação integrada do Windows](https://learn.microsoft.com/pt-br/aspnet/web-api/overview/security/integrated-windows-authentication) no entanto, o Bridge não oferece suporte a conexões que usam Kerberos como mecanismo de autenticação independente.

### Quais são os requisitos de autenticação multifator?

Se a autenticação multifator (MFA) estiver habilitada com a autenticação do Tableau, a opção de cliente conectado deverá estar habilitada para o site permitir que os clientes Bridge sejam executados de forma autônoma e, se habilitada, oferecer suporte à autenticação multifator com a autenticação do Tableau. Se os clientes conectados estiverem desabilitados para o site, o Bridge só pode oferecer suporte à autenticação de nome de usuário e senha do Tableau.

Consulte [Acessar sites de clientes conectados](https://help.tableau.com/current/online/pt-br/to_connected_clients.htm#bridge)

## Conexões

### Quais tipos de conexão o Bridge aceita?

**Conexão de extração:** quando as fontes de dados ou conexões virtuais usam extrações, para se conectar a dados da rede privada, o Bridge pode ser usado para realizar atualizações programadas das extrações. Consulte [Requisitos adicionais para conexões de extrações](https://help.tableau.com/current/online/pt-br/to_bridge_client.htm#conn_extract).

**Conexão ao vivo**: o Bridge oferece suporte a fontes de dados ou conexões virtuais com conexões ao vivo a uma rede privada. Se o proprietário do conteúdo publicar uma fonte de dados ou conexão virtual que usa uma conexão em tempo real com dados que o Tableau Cloud detecta que não pode alcançar diretamente, as consultas em tempo real são usadas para manter o conteúdo atualizado. Consulte [Requisitos adicionais para conexões em tempo real](https://help.tableau.com/current/online/pt-br/to_bridge_client.htm#conn_live).

O tipo de dados que o Bridge pode suportar se enquadra em uma das seguintes categorias:

- Dados relacionais
- Dados do arquivo, incluindo arquivos de estatística (.sas7bdat), de texto ou do Excel.
- Dados na nuvem privada, incluindo Amazon Redshift, Teradata e Snowflake. Para obter mais informações, consulte [Conecte-se a dados de nuvem privada](https://help.tableau.com/current/online/pt-br/to_bridge_vpc.htm)
- (Limitados) Dados de JDBC.
- (Limitados) Dados de ODBC.
- SDK do Conector de dados da Web 2.0. Consulte [Manter dados atualizados](https://help.tableau.com/current/online/pt-br/to_keep_data_fresh.htm).
- Dados usados em uma fonte de dados de várias conexões (ou seja, fontes de dados que contêm uma união cruzada de banco de dados), quando todos os conectores são compatíveis com o Bridge. Para obter mais informações, consulte [Atualização de fontes de dados unidas entre bancos de dados no Tableau Bridge](https://kb.tableau.com/articles/HowTo/refreshing-federated-multi-connection-data-sources-on-tableau-bridge?lang=pt-br) na Base de dados de conhecimento do Tableau.

### Quais tipos de conexão não são compatíveis com o Bridge?

Conectores não compatíveis:

- Microsoft Analysis Services
- Microsoft PowerPivot
- Oracle Essbase
- SAP NetWeaver Business Warehouse
- Selecione conectores (.taco) criados com o [SDK do Tableau Connector](https://tableau.github.io/connector-plugin-sdk/docs/) e conectores disponíveis por meio do [Tableau Exchange.](https://exchange.tableau.com/connectors) Consulte [Conectores e tipos de dados](https://help.tableau.com/current/online/pt-br/to_sync_local_data.htm#Connecto).

Tipos de conexões não compatíveis:

- Conexões em tempo real a dados baseados em arquivos (excel, .csv etc)
- Conexões em tempo real com extrações do Google Cloud SQL, OData, Progress OpenEdge e Tableau
- Todas as conexões a dados baseados em cubo
- Snowflake quando usado com conexões virtuais

### O Bridge pode ser configurado para funcionar continuamente?

(Windows) O Bridge pode ser executado em dois modos diferentes: modo de aplicativo e modo de serviço. A Tableau recomenda que você execute o Bridge no modo de serviço. Se o seu cliente estiver configurado para ser executado no modo de serviço, você não precisa estar conectado ao computador que executa o cliente, mas seu computador deve estar ligado. Por padrão, o cliente é executado como um aplicativo. Isso significa que o usuário do Windows deve estar conectado ao computador em que o cliente está sendo executado para que as atualizações agendadas sejam concluídas. Após o login, o cliente Bridge é aberto na bandeja do sistema.

(Linux) O Bridge no Linux é executado em segundo plano Linux, o que equivale ao modo de serviço no Tableau Bridge no Windows.

Consulte[Modo Aplicativo e Serviço](https://help.tableau.com/current/online/pt-br/to_bridge_client.htm#application--versus-service-mode).

### Posso me conectar a uma fonte de dados inserida em uma pasta de trabalho?

Sim. O Tableau Bridge oferece suporte à publicação de uma pasta de trabalho diretamente no Tableau Cloud usando fontes de dados inseridas.

## Balanceamento de carga e pooling

### Como posso carregar atualizações de dados de balanceamento com o Bridge?

Você pode configurar um pool para distribuir tarefas de atualização de dados entre os clientes Bridge disponíveis. Os pools mapeiam para domínios, dando a você a capacidade de dedicar pools para manter dados específicos atualizados e manter a segurança, restringindo o acesso a domínios protegidos em sua rede privada.

Consulte [Configurar o pool de clientes do Bridge](https://help.tableau.com/current/online/pt-br/to_enable_bridge_live_connections.htm)

## Dimensionamento e implantação

### Como posso dimensionar com o Bridge?

Como ponto de partida, recomendamos configurar inicialmente pelo menos dois clientes do Tableau Bridge para redundância e, em muitas implantações do Bridge, é necessário mais de um cliente do Bridge para dar suporte às necessidades de atualização de dados.

Por padrão, o Bridge suporta até 10 atualizações simultâneas de extração de fonte de dados publicada. Este valor pode ser alterado com base na sua carga de trabalho e nos requisitos de hardware. Consulte [Alterar as configurações do cliente do Bridge](https://help.tableau.com/current/online/pt-br/to_sync_change_computer_site.htm). Determine quantas extrações de fonte de dados publicadas são necessárias na janela de tempo disponível. Em muitas situações, há vários blocos de tempo concentrados quando as extrações precisam ocorrer. Você precisa de clientes Bridge suficientes para concluir todas as atualizações de extração necessárias nesta janela de tempo. Por exemplo, se você tiver 7 horas de atualizações de extração para executar e uma janela de 4 horas para executá-las, 2 clientes Bridge seriam um número razoável a ser usado.

O Bridge aceita 16 consultas em tempo real por cliente Determine o número de usuários simultâneos. Os administradores de site podem monitorar o tráfego para fontes de dados com conexões em tempo real usando a exibição administrativa integrada no Tableau Cloud. Isso fornece uma visão de alto nível sobre a frequência com que fontes de dados específicas com conexões ativas estão sendo acessadas.

Como parte do piloto e do lançamento, você deve monitorar o uso ao longo do tempo.

Consulte [Planejar a implantação do Bridge](https://help.tableau.com/current/online/pt-br/to_bridge_scale.htm)

## Monitoramento

### Como posso monitorar o Bridge?

Você pode usar a exibição de administrador [o Tráfego para conectar fontes de dados conectadas](https://help.tableau.com/current/online/pt-br/adminview_bridge_datasources.htm) para ver o uso de fontes de dados com conexões em tempo real. Esta exibição pode ajudá-lo a determinar quais fontes de dados são mais usadas e quais são menos usadas.

A exibição administrativa [Extrações do Bridge](https://help.tableau.com/current/online/pt-br/adminview_bridge_extract.htm) captura atividades de atualizações de 30 dias executadas pelo Tableau Bridge. Apenas os trabalhos iniciados com êxito pelo cliente Bridge têm um registro na exibição de administração do Bridge Extract.

Na página Trabalhos, você pode passar o mouse sobre os trabalhos agendados que estão em andamento ou foram concluídos para ver informações sobre o cliente do Bridge e o pool que foi usado para o trabalho.

As informações do evento sobre os trabalhos do Tableau Bridge também aparecerão no registro de atividades. Consulte [bridge\_job](https://help.tableau.com/current/online/pt-br/activity_log_schema.htm#bridge-job) no tópico Referência do tipo de evento de site do registro de atividades.