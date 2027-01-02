---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bf75a766ab3a86127aab1c4a066fe5d8ed3fa64bc90785d3f52f88dd8b4a2822
title: Considerações técnicas para migração do Tableau Server para o Tableau Cloud
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/migrate_server_to_cloud_overview.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/migrate_server_to_cloud_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6f9a38f2daa1962147fc453bdacdd6c130e255df29bf6b78dad781af56bc62ee
description: Understand technical considerations for migrating from Tableau Server to Tableau Cloud.
---
[Pular para o conteúdo principal](#main-content)

# Considerações técnicas para migração do Tableau Server para o Tableau Cloud

Este tópico aborda a maioria das considerações técnicas que podem surgir em uma migração do Tableau Server para o Tableau Cloud. Ele foi escrito para administradores que gerenciam atualmente o Tableau Server e que estão considerando uma migração para o Tableau Cloud. Recomendamos que você revise este tópico como a etapa principal do seu plano de migração. Além disso, trabalhe com sua equipe de conta para entender se uma migração faz sentido para sua organização.

O tópico reflete os recursos do produto no Tableau Server 2023.3.

Para obter informações adicionais e para iniciar uma migração para o Tableau Cloud, visite o site [Migração para nuvem do Tableau](https://www.tableau.com/pt-br/solutions/tableau-migration) em Tableau.com.

## Esboço resumido

Este tópico está organizado em quatro áreas principais que são familiares aos administradores do Tableau. As tabelas a seguir mostram uma comparação resumida de recursos entre o Tableau Cloud e o Tableau Server em cada área principal. Para obter mais informações sobre um determinado recurso, consulte a seção correspondente posteriormente neste tópico.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 34%;"><col style="width: 33%;"><col style="width: 33%;"></colgroup><tbody><tr><th colspan="3">Segurança, administração e governança</th></tr><tr><td>&nbsp;</td><th>Tableau Cloud</th><th>Tableau Server</th></tr><tr><td>Conformidade</td><td>Consulte o portal <a href="https://compliance.salesforce.com/en" target="_blank">Conformidade do Salesforce</a>. O acesso a este site pode exigir permissão do gerente da sua conta.</td><td>Gerenciado pelo cliente</td></tr><tr><td>Hospedagem e atualizações</td><td>Gerenciado pela Tableau</td><td>Gerenciado pelo cliente</td></tr><tr><td>Administração no nível Site</td><td>Padrão de site único</td><td>Gerenciado pelo cliente</td></tr><tr><td>Dados de telemetria</td><td>Limitados</td><td>Gerenciado pelo cliente</td></tr><tr><td>Dados de observabilidade</td><td><a href="https://help.tableau.com/current/online/pt-br/adminview_insights.htm" target="_blank">Informações administrativas</a> com <a href="https://help.tableau.com/current/online/pt-br/activity_log_overview.htm" target="_blank">Registro de atividade</a></td><td>Gerenciado pelo cliente com acesso ao repositório e <a href="https://help.tableau.com/current/server/pt-br/activity_log_overview.htm" target="_blank">Registro de atividade</a></td></tr></tbody></table>

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 34%;"><col style="width: 33%;"><col style="width: 33%;"></colgroup><tbody><tr><th colspan="3">Conectividade dos dados</th></tr><tr><td>&nbsp;</td><th>Tableau Cloud</th><th>Tableau Server</th></tr><tr><td>Arquivos</td><td>Suportado</td><td>Suportado</td></tr><tr><td>Aplicativos e bancos de dados</td><td>Suportado, com limitações específicas do banco de dados</td><td>Suportado</td></tr><tr><td>Conectividade personalizada</td><td>Suporte limitado</td><td>Suportado</td></tr><tr><td>Fontes de dados de cubo</td><td>Não suportado</td><td>Suportado</td></tr></tbody></table>

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 34%;"><col style="width: 33%;"><col style="width: 33%;"></colgroup><tbody><tr><th colspan="3">Gerenciamento e licenciamento de usuários</th></tr><tr><td>&nbsp;</td><th>Tableau Cloud</th><th>Tableau Server</th></tr><tr><td>Licenciamento</td><td><p>Interno: baseado em função</p><p>Externo: baseado em função e uso</p></td><td><p>Interno: baseado em função e núcleo</p><p>Externo: baseado em função e núcleo</p></td></tr><tr><td>SSO</td><td>Suportado</td><td>Suportado</td></tr><tr><td>Active Directory, Kerberos, LDAP directory</td><td>Não suportado</td><td>Suportado</td></tr><tr><td>Gerenciamento automatizado de usuários e grupos</td><td>Okta, OneLogin, Azure AD e <a href="https://github.com/tableau/TabProvision" target="_blank">ferramentas personalizadas</a></td><td>Active Directory, LDAP</td></tr></tbody></table>

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 34%;"><col style="width: 33%;"><col style="width: 33%;"></colgroup><tbody><tr><th colspan="3">Extensibilidade e integrações externas</th></tr><tr><td>&nbsp;</td><th>Tableau Cloud</th><th>Tableau Server</th></tr><tr><td>Ferramentas automatizadas por meio de APIs</td><td>Suportado</td><td>Suportado</td></tr><tr><td>Integração R e Python</td><td>Suportado</td><td>Suportado</td></tr><tr><td>Incorporado</td><td>Suportado</td><td>Suportado</td></tr><tr><td>Personalização</td><td>Suporte limitado</td><td>Suportado</td></tr></tbody></table>

## Segurança, administração e governança

### Segurança e conformidade

Garanta que as certificações de segurança do Tableau Cloud atendam aos requisitos da sua organização. O Tableau Cloud está em conformidade com ISO 27001/27017/27018 e SOC 2/3 e atende aos requisitos de privacidade de dados, como os descritos no GDPR. Para ver uma lista completa e atualizada de certificações, acesse o portal [Conformidade do Salesforce](https://compliance.salesforce.com/en). O acesso a este site pode exigir permissão do gerente da sua conta.

Além disso, o Tableau Cloud e o Salesforce aderem aos mais rígidos padrões de segurança e privacidade de dados regionais. Os dados do cliente nunca saem da região em que estão hospedados. O Salesforce adota um modelo de responsabilidade compartilhada. Neste modelo, trabalhamos com você para garantir que todos os controles adequados de segurança e conformidade sejam habilitados pelo Salesforce e pela sua organização.

### Hospedagem e atualizações

O Tableau hospeda e gerencia o Tableau Cloud para clientes. O Tableau Cloud sempre executa a versão mais recente do Tableau. As principais atualizações são concluídas sem tempo de inatividade. a manutenção de rotina (atividades como atualizações, backups, ajuste de desempenho, etc.) é realizada para minimizar o desperdício. Caso seja necessário tempo de inatividade, a manutenção ocorre durante janelas pré-comunicadas. Para obter mais informações sobre o cronograma de manutenção do Tableau e como se inscrever para receber notificações de manutenção do Tableau Trust, consulte [Manutenção do sistema Tableau Cloud](https://help.tableau.com/current/online/pt-br/to_maintenance_schedule.htm).

O Tableau Cloud é executado na Amazon Web Services. Você pode optar por implantar seu site em qualquer uma das regiões da AWS listadas [aqui](https://help.tableau.com/current/pro/desktop/pt-br/publish_tableau_online_ip_authorization.htm).

O Tableau faz backups diários do ambiente para recuperação de desastres. No entanto, esses backups têm como objetivo restaurar o sistema como um todo. Os clientes são responsáveis por manter backups de todos os arquivos que desejam recuperar caso sejam removidos ou excluídos do Tableau Cloud.

### Administração no nível Site

Por padrão, as implantações do Tableau Cloud fornecem um único site para implantação do Tableau aos seus usuários. Um modelo de site único simplifica a administração do ambiente, ao mesmo tempo que permite cenários de governança abrangentes, conforme recomendado em [Projeto](https://help.tableau.com/current/blueprint/pt-br/bp_governance_in_tableau.htm#content-governance-in-tableau).

Para garantir um desempenho consistente em toda a plataforma, o Tableau Cloud restringe sites com limites de capacidade. Consulte [Capacidade do site do Tableau Cloud](https://help.tableau.com/current/online/pt-br/to_site_capacity.htm) para obter uma lista de tipos de capacidade e licenças associadas. As restrições de capacidade incluem limites para armazenamento geral e para tarefas que você pode realizar no site. Você pode avaliar se algum dos seus casos de uso seria afetado por esses limites conectando-se ao repositório do Tableau Server e comparando o uso com os limites de capacidade do site. Para obter mais informações sobre como se conectar ao repositório, consulte [Coletar dados com o repositório do Tableau Server](https://help.tableau.com/current/server-linux/pt-br/perf_collect_server_repo.htm)

### Dados de observabilidade

No Tableau Cloud, não é possível conectar-se diretamente ao banco de dados do repositório do Tableau Server. Em vez disso, os administradores do site têm acesso a um projeto chamado Informações administrativas que contém painéis de observabilidade e fontes de dados pré-construídos. [Consulte Usar as Informações administrativas para criar Exibições personalizadas](https://help.tableau.com/current/online/pt-br/adminview_insights.htm). Informações administrativas ajuda você a entender uso, desempenho, licenciamento, gerenciamento de usuários e muito mais. Você também pode usar as fontes de dados fornecidas para criar relatórios personalizados ou aproveitar as vantagens dos aceleradores criados com base nesses dados. Por exemplo, veja o [Acelerador de tempos de carregamento do painel](https://exchange.tableau.com/products/834). A retenção de dados padrão em Informações administrativas é de 90 dias. Com o Advanced Management você recebe um período de retenção estendido de 365 dias e tem acesso a [Registro de atividade](https://help.tableau.com/current/online/pt-br/activity_log_overview.htm) para dados de observabilidade mais detalhados.

### Exibir desempenho de carregamento

Exibir desempenho de carregamento pode variar entre o Tableau Cloud e o Tableau Server devido a diferenças nas configurações do ambiente do servidor e na disponibilidade de recursos. Esse desempenho é influenciado por uma série de fatores, incluindo:

- **Multilocação:** o Tableau Cloud é um ambiente multilocatário onde os recursos são compartilhados entre todos os sites do pod.
- **Configurações otimizadas do servidor:** a infraestrutura e as configurações do Tableau Server podem ser ajustadas para o desempenho do conteúdo, enquanto as configurações do Tableau Cloud são predefinidas.
- **Capacidade de recursos:** as velocidades de leitura/gravação de CPU, RAM e armazenamento disponíveis influenciam os tempos de análise, consulta e renderização.
- **Tráfego para exibições:** o volume de solicitações afeta diretamente a utilização de recursos e a carga nos processos envolvidos com os carregamentos de exibição.
- **Atividade de usuário mútua:** tarefas com uso intensivo de recursos executadas por outros usuários no mesmo pod podem afetar o desempenho.

## Conectividade dos dados

A localização dos seus dados determina qual das duas opções de conectividade você usa com o Tableau Cloud:

- O Tableau Cloud pode se conectar diretamente às fontes de dados em nuvem listadas abaixo. Para conexões diretas, alguns bancos de dados exigem autorização do Tableau Cloud para acessar essas fontes de dados antes da conexão. Consulte [Autorizar acesso a dados na nuvem publicados no Tableau Cloud](https://help.tableau.com/current/pro/desktop/pt-br/publish_tableau_online_ip_authorization.htm).
    
    Conectores compatíveis do Tableau Cloud
    
    <table style="width: 100%;"><colgroup><col><col><col></colgroup><tbody><tr><td><p>Alibaba AnalyticsDB para MySQL‡</p><p>Alibaba Data Lake Analytics‡</p><p>Amazon Athena‡</p><p>Amazon Aurora para MySQL‡</p><p>Amazon EMR&nbsp;Hadoop Hive‡</p><p>Amazon Redshift‡</p><p>Apache Drill‡</p><p>Azure Data Lake Storage Gen2‡</p><p>Azure Synapse Analytics&nbsp;(compatível com o SQL&nbsp;Server)</p><p>Box‡</p><p>Cloudera Hadoop‡</p><p>Databricks‡</p><p>Datorama by Salesforce‡</p><p>Denodo‡</p><p>Dremio by Dremio‡</p></td><td><p>Dropbox*‡</p><p>Esri Connector‡</p><p>Exasol‡</p><p>Google BigQuery*‡</p><p>Google Cloud SQL&nbsp;(compatível com MySQL)‡§</p><p>Google Drive‡</p><p>Hortonworks Hadoop Hive</p><p>Impala‡</p><p>Kyvos‡</p><p>MariaDB‡</p><p>Microsoft Azure SQL&nbsp;Database‡</p><p>Microsoft Azure Synapse Analytics‡</p><p>Microsoft SQL Server‡</p><p>MongoDB BI&nbsp;Connector‡</p><p>MySQL‡</p></td><td><p>OData‡</p><p>OneDrive*‡</p><p>Oracle‡</p><p>Pivotal Greenplum Database‡</p><p>PostgreSQL‡</p><p>Presto‡</p><p>Qubole Presto‡</p><p>Salesforce‡</p><p>SAP HANA (somente para conexões virtuais)‡</p><p>Listas do SharePoint‡</p><p>SingleStore (anteriormente MemSQL)‡</p><p>Snowflake‡</p><p>Spark SQL‡</p><p>Teradata**‡</p><p>Vertica‡</p></td></tr></tbody></table>
    
    \*Para obter mais informações sobre o uso do padrão OAuth 2.0 para conexões Google BigQuery, OneDrive e Dropbox no Tableau Cloud, consulte [Conexões OAuth](https://help.tableau.com/current/online/pt-br/protected_auth.htm).
    
    \*\*Atualmente, a criação na Web da Teradata não aceita a funcionalidade de banda de consulta. Consulte [Teradata](https://help.tableau.com/current/pro/desktop/pt-br/examples_teradata.htm) para obter mais detalhes.
    
    ‡Aceita conexões virtuais se você tiver o Data Management. Consulte [Sobre conexões virtuais e políticas de dados](https://help.tableau.com/current/online/pt-br/dm_vconn_overview.htm) na ajuda do Tableau Cloud para obter detalhes.
    
    §O Tableau Cloud não oferece suporte a SSL usando o Google Cloud SQL.
- Para dados armazenados localmente ou em uma rede de nuvem privada, você pode implantar o Tableau Bridge. Para obter uma lista de todos os conectores compatíveis ou não com o Tableau Bridge, consulte [Conectividade com Bridge](https://help.tableau.com/current/online/pt-br/to_sync_local_data.htm).

Se suas pastas de trabalho contiverem extrações de fontes de dados inseridas que levam mais de 10 minutos para serem atualizadas, recomendamos publicar cada fonte de dados separadamente da pasta de trabalho e depois atualizá-las individualmente. Essa abordagem evita tempos limite para consultas de longa duração. Para obter mais informações, consulte [Otimizar o desempenho de atualização do Bridge](https://help.tableau.com/current/online/pt-br/to_bridge_eds_performance.htm) e [Publicar uma fonte de dados](https://help.tableau.com/current/pro/desktop/pt-br/publish_datasources.htm).

### Arquivos

O Tableau Cloud oferece suporte a vários tipos de arquivo. Arquivos hospedados em plataformas de nuvem como Google Drive, Dropbox, Box e S3 podem usar conectores diretos do Tableau Cloud para oferecer suporte a conexões em tempo real e de extração. O Tableau Bridge oferece suporte a conexões de dados baseadas em arquivo para extrações, mas não oferece suporte à conectividade em tempo real com dados baseados em arquivo.

### Aplicativos e bancos de dados

O Tableau Cloud oferece suporte à maioria dos mesmos conectores compatíveis com o Tableau Server, mas há algumas diferenças. Alguns bancos de dados exigem configuração específica para permitir a conectividade direta do Tableau Cloud. Consulte [Permitir conexões diretas com dados hospedados em uma plataforma de nuvem](https://help.tableau.com/current/online/pt-br/to_connect_live_sql.htm).

O Tableau Cloud e o Tableau Bridge não dão suporte à autenticação em um banco de dados usando Kerberos.

### Conectividade personalizada

O Tableau Cloud foi projetado para usar o mesmo conector de banco de dados para todos os clientes do Tableau Cloud e, portanto, não oferece suporte a soluções de conectividade específicas do cliente. As duas exceções notáveis são a Hyper API e o Tableau Bridge, que podem ser usados para estender ou personalizar sua conectividade. A Hyper API pode criar extrações que podem ser publicadas no Tableau Cloud. O Tableau Bridge pode ser usado para estender algumas opções de conectividade, por exemplo, ODBC, JDBC e conectores de dados da Web. Consulte [Conectividade com o Bridge](https://help.tableau.com/current/online/pt-br/to_sync_local_data.htm)

Não é possível personalizar a conectividade com o Conector SDK (.taco) no Tableau Cloud ou com o Tableau Bridge.

Se você estiver usando Conexões Virtuais como parte da oferta de Gerenciamento de Dados, poderá haver diferenças específicas para o conector desejado. Verifique se o Tableau Cloud ou o Tableau Bridge oferecem suporte ao seu cenário.

### Fontes de dados de cubo

O Tableau Cloud trabalho não oferece suporte às Fontes de dados Cube. Em vez disso, recomendamos que você se conecte diretamente ao banco de dados subjacente no qual o cubo foi criado para maior flexibilidade em sua análise.

### Preparação de dados

O Tableau Bridge trabalho não dá suporte à execução de fluxos do Tableau Prep com o Prep Conductor. Em vez disso, siga o processo no artigo da base de conhecimento, [Como executar fluxos do Tableau Prep Conductor com dados locais no Tableau Cloud](https://kb.tableau.com/articles/howto/how-to-run-tableau-prep-conductor-flows-with-on-premises-data-in-tableau-cloud?lang=pt-br), para automatizar a preparação de dados.

## Licenciamento e gerenciamento do usuário

### Licenciamento

O Tableau Cloud oferece suporte ao licenciamento com planos de assinatura baseados em funções. Saiba mais na página [Preços do Tableau](https://www.tableau.com/pt-br/pricing/teams-orgs). Para eliminar tarefas de gerenciamento de chaves, o Tableau Cloud usa como padrão licenciar usuários com gerenciamento de licenças baseado em login ([LBLM](https://help.tableau.com/current/online/pt-br/license_lblm.htm)). Licenças perpétuas herdadas e licenciamento baseado em núcleo de servidor não são aceitas.

O Tableau Cloud não oferece um usuário “convidado”. No entanto, os aplicativos conectados podem ser usados para fornecer conteúdo para uso mais amplo em sua organização. Consulte [Uso de aplicativos conectados do Tableau para integração de aplicativos](https://help.tableau.com/current/online/pt-br/connected_apps.htm).

Se você estiver licenciando o Tableau Cloud para usuários fora da sua organização, o licenciamento baseado em uso para esses casos de uso externos estará disponível. Consulte [Aumente a receita e reduza os custos com o licenciamento baseado no uso do Tableau Embedded Analytics](https://www.tableau.com/pt-br/blog/usage-based-licensing-scale-embedded-analytics-more-flexibility).

### Logon único

O Tableau Cloud oferece suporte ao logon único (SSO) por meio de SAML e OIDC. São aceitas integrações diretas com Okta, Azure AD, One Login, Salesforce, PingOne e muito mais.

Todos os usuários que acessam o Tableau Cloud devem utilizar a autenticação multifator (MFA) para autenticar no Tableau Cloud.

Se não estiver usando um provedor de SSO, você poderá usar o tipo de autenticação integrado do Tableau Cloud, TableauID com MFA. Você também pode criar soluções personalizadas com SAML ou usar [Aplicativos conectados](https://help.tableau.com/current/online/pt-br/connected_apps.htm) para soluções inseridas.

Para obter mais informações, consulte a seção [Autenticação](https://help.tableau.com/current/online/pt-br/security_auth.htm) na ajuda do Tableau Cloud.

### Active Directory, Kerberos e LDAP

O Tableau Cloud dados não oferece suporte à integração direta com o Active Directory. No entanto você pode [configurar SAML com Azure AD](https://help.tableau.com/current/online/pt-br/saml_config_azure_ad.htm) para integração com o Tableau Cloud.

Além disso, a maioria dos IdPs tem uma integração com o Active Directory que seria suficiente para autenticação com o Tableau Cloud. Por exemplo, veja [Integração com Active Directory (Okta)](https://help.okta.com/pt-br/Content/Topics/Directory/ad-agent-main.htm).

O Tableau Cloud dados não oferece suporte à autenticação Kerberos nem ao uso de LDAP como armazenamento de identidades.

### Gerenciamento automatizado de usuários e grupos

O Tableau Cloud usa o sistema para gerenciamento de identidade entre domínios (SCIM) para automatizar a troca de informações de identidade do usuário. Há diversas configurações específicas de IdP disponíveis no Tableau Cloud. Consulte [Automatizar o provisionamento de usuários e sincronização de grupos por meio de um provedor de identidade externo](https://help.tableau.com/current/online/pt-br/scim_config_online.htm).

A [API REST do Tableau](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api.htm) e [tabcmd2.0](https://help.tableau.com/current/online/pt-br/tabcmd.htm) aceita muitas tarefas de automação de usuários e grupos.

O Tableau Cloud dados não oferece suporte à integração direta com o Active Directory para provisionamento de usuários ou grupos.

## Extensibilidade e integrações externas

### Ferramentas automatizadas

O Tableau Cloud oferece suporte a APIs REST, APIs Javascript, APIs de metadados, APIs de painel, Webhooks e incorporação em páginas HTML para usuários autenticados. Consulte [Ferramentas para desenvolvedores do Tableau](https://www.tableau.com/pt-br/developer/tools) Para maiores informações.

Recomendamos que você verifique seus casos de uso antes da migração.

Há algumas diferenças que você deve conhecer ao planejar sua estratégia de ferramentas automatizadas para o Tableau Cloud:

- O Tableau Server oferece suporte a APIs REST para administração em nível de servidor. O Tableau Cloud oferece suporte à administração em nível de site.
- O Tableau Server oferece suporte a uma lista global de conectores de dados da Web. O Tableau Cloud requer o uso do Bridge para executar atualizações de extração para conectores de dados da Web.
- Os conectores no Tableau Exchange são compatíveis apenas com o Tableau Server.

As APIs compatíveis com o Tableau Cloud são otimizadas para autenticação com tokens de acesso pessoal (PATs) do Tableau. Planeje refatorar suas ferramentas para usar a autenticação PAT como parte da migração para o Tableau Cloud. Consulte [Tokens de acesso pessoal](https://help.tableau.com/current/online/pt-br/security_personal_access_tokens.htm).

### Extensibilidade

O Tableau Cloud oferece suporte a extensões de análise com R e Python. Consulte [Configurar conexão com extensões do Analytics](https://help.tableau.com/current/online/pt-br/config_r_tabpy.htm). No entanto, o Tableau Bridge não oferece suporte a extensões analíticas, portanto, essas extensões só são compatíveis com fontes de dados que não exigem o Tableau Bridge.

O Tableau Cloud dados não oferece suporte a [Etapas de script R ou Python em um fluxo de preparação](https://help.tableau.com/current/prep/pt-br/prep_scripts.htm) criados ou publicados no Tableau Cloud.

### Incorporado

O Tableau Cloud oferece suporte à incorporação do Tableau em outros aplicativos. Ele oferece suporte à API de incorporação, a diversas opções de SSO e à API REST do Tableau para gerenciamento de usuários e conteúdo.

Há duas diferenças principais para incorporação com o Tableau Cloud e o Tableau Server:

- O Tableau Cloud oferece suporte a um modelo de licenciamento baseado em função de assinatura ou a um modelo de licenciamento baseado em uso para cenários de incorporação.
- O Tableau Cloud usa um modelo de locatário único. Para garantir a separação dos dados, você pode usar vários métodos diferentes. A estratégia de separação de dados que você usará será determinada pelas necessidades do seu negócio e pela solução de incorporação. Os seguintes tópicos de ajuda do Tableau Cloud fornecem mais informações:
    - [Usar projetos para gerenciar o acesso ao conteúdo](https://help.tableau.com/current/online/pt-br/projects.htm)
    - [Uso de aplicativos conectados do Tableau para integração de aplicativos](https://help.tableau.com/current/online/pt-br/connected_apps.htm)
    - [Gerenciar Visibilidade do usuário do site](https://help.tableau.com/current/online/pt-br/user_visibility.htm)
    - [Permissões](https://help.tableau.com/current/online/pt-br/permissions.htm)

### Personalizações

O Tableau Cloud permite personalizar alguns aspectos da experiência do usuário, como idioma, localidade, logotipos personalizados e imagens de projeto personalizadas. Consulte Personalizar configurações de site e conteúdo.

O Tableau Cloud não oferece suporte a URLs personalizadas, fontes personalizadas ou banners de boas-vindas personalizados.