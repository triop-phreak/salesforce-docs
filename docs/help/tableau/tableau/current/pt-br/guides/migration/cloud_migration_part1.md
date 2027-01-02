---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2e7d1c0a485eae12046cf7679aaa4e62de6311ace9a1fb3e58ba844bf562af33
title: Planejamento da sua migração
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/guides/migration/cloud_migration_part1.md
canonical_url: https://help.tableau.com/current/guides/migration/pt-br/cloud_migration_part1.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 99df4f0317dadfc84bba3d472c69e2171b7b2fc2eb93b031f637ce0a5d0645be
description: Você está no Guia de migração manual do Tableau Cloud
---
[Pular para o conteúdo principal](#main-content)

# Planejamento da sua migração

Você está no [Guia de migração manual do Tableau Cloud.](https://help.tableau.com/current/guides/migration/pt-br/emg_intro.htm) Esse guia descreve como migrar manualmente implantações do Tableau Server com menos de 100 usuários para o Tableau Cloud.

Este tópico orienta você sobre duas importantes tarefas de planejamento que você deve concluir antes da migração: sua estratégia de conectividade de dados e estabelecimento de seu mecanismo de autenticação. Você pode encontrar uma lista resumida das diferenças de recursos no tópico de ajuda do Tableau Server, _Considerações técnicas para migração do Tableau Server para o Tableau Cloud_ ([Windows](https://help.tableau.com/current/server/pt-br/migrate_server_to_cloud_overview.htm) | [Linux](https://help.tableau.com/current/server-linux/pt-br/migrate_server_to_cloud_overview.htm)). Execute a [Avaliação de preparação técnica para migração para o Tableau Cloud](https://exchange.tableau.com/products/921) para entender se há algum caso de uso que precise ser adaptado antes de migrar para o Tableau Cloud.

## Saiba mais sobre o Tableau Cloud

Se você é novo no Tableau Cloud, é recomendável que saiba mais sobre a plataforma inscrevendo-se em um [curso autoguiado](https://www.tableau.com/pt-br/learn/training/elearning) online. Esses cursos podem servir como uma introdução ao Tableau Cloud e fornecerão algum contexto ao planejar sua migração.

Se você estiver familiarizado com a administração do Tableau Server hoje, descobrirá que muitas de suas tarefas são basicamente as mesmas no Tableau Cloud. Com a mudança para o Tableau Cloud, porém, as tarefas relacionadas à implantação e gerenciamento do software serão tratadas pelo Tableau como um serviço gerenciado. Nós faremos as atualizações. Acesse a postagem do blog [Devo mover minhas análises para o Tableau Cloud?](https://www.tableau.com/pt-br/blog/should-i-move-my-analytics-cloud) para obter mais detalhes. Com o Tableau Cloud, você poderá concentrar mais energia em garantir uma conectividade de dados sem problemas, equipar os usuários com as melhores práticas e desenvolver uma comunidade analítica. Para obter mais detalhes sobre o que envolve o gerenciamento de um site do Tableau Cloud, bem como vários recursos para você começar como administrador, visite a página [Administrador do site do Tableau Cloud](https://www.tableau.com/pt-br/learn/get-started/online-admin) .

## Planejando sua estratégia de dados para Tableau Cloud

O Tableau Cloud pode se conectar a dezenas de fontes de dados, mas é essencial que você desenvolva um plano de conectividade de dados antes de iniciar uma migração. Nesta seção, mostraremos a melhor maneira de fazer isso e descreveremos as duas maneiras pelas quais o Tableau Cloud se conecta aos dados.

O objetivo neste momento é validar que você pode atender aos seus requisitos de dados atuais após a migração para o Tableau Cloud.

### Arrumando a casa: seu conteúdo traz alegria?

Antes de começar a avaliar os vários tipos de dados e como você migrará todas as suas fontes de dados, pastas de trabalho e projetos para o Tableau Cloud, recomendamos que você use essa migração como uma oportunidade para fazer uma limpeza doméstica. A maioria das organizações que executam o Tableau Server por mais de um ou dois anos coleta uma certa quantidade de conteúdo obsoleto: pastas de trabalho, fontes de dados, projetos e fluxos. Recomendamos seguir estas etapas antes de migrar:

- Você pode usar a exibição de administração de _conteúdo obsoleto_ ([Windows](https://help.tableau.com/current/server/pt-br/adminview-stale-content.htm) | [Linux](https://help.tableau.com/current/server-linux/pt-br/adminview-stale-content.htm)) no Tableau Server para identificar o conteúdo que não está mais em uso. Geralmente não faz sentido mover conteúdo antigo e arquivado para o Tableau Cloud. Deixe-o de lado!
- Como a maioria das organizações que executam o Tableau Server há algum tempo, sua hierarquia de conteúdo e estrutura de permissão provavelmente "evoluíram" de forma orgânica e provavelmente um pouco confusa. Ao planejar a migração, desenvolva uma estratégia que otimizará estruturas de projeto, grupo e permissões em seu novo site do Tableau Cloud.
- Se você for um cliente do Tableau Data Management, use as ferramentas para gerenciar a limpeza, a combinação e o processamento de dados para a movimentação pendente.

### Otimizar o desempenho do painel

Quando se trata de desempenho, uma boa regra geral é que, se seus painéis forem lentos no Tableau Server, provavelmente também estarão lentos no Tableau Cloud. Antes de migrar, resolva os problemas de desempenho do painel usando as etapas em [Otimizar o desempenho da pasta de trabalho](https://help.tableau.com/current/pro/desktop/pt-br/performance_tips.htm). Fazer ajustes antes da migração garante que você aproveite o mesmo desempenho aprimorado no Tableau Cloud.

### Faça uma lista e crie uma estratégia de fonte de dados

Depois de limpar o conteúdo existente, é hora de fazer um inventário de suas fontes de dados. O objetivo deste exercício é determinar como você dará suporte aos usuários em sua organização com as fontes de dados que eles estão usando atualmente.

Para cada fonte de dados:

- Verifique-o com a tabela de conectores do Tableau Cloud na seção a seguir. Se forem compatíveis, você terá um caminho direto a seguir. Caso não estejam na tabela...
- Verifique com [Conectividade com Bridge](https://help.tableau.com/current/online/pt-br/to_sync_local_data.htm), para determinar se o seu tipo de dados é compatível com o Tableau Bridge.
- Se a fonte de dados for um arquivo estático, o Tableau Cloud aceitará o upload de Excel ou fontes de dados baseadas em texto (.xlsx, .csv, .tsv) diretamente do navegador ou do Tableau Desktop. O tamanho máximo do arquivo que você pode carregar é 1 GB. Mais provavelmente, seus usuários estão se conectando a esses tipos de arquivos em um diretório compartilhado e comum. Nesse caso, você pode enviar esses arquivos para um espaço de nuvem pública, como Google Drive, Dropbox ou OneDrive, por exemplo. Ou você pode usar o Bridge. Você (ou seus usuários) pode então configurar o Tableau Cloud para se conectar a esses espaços para uma conexão de dados em tempo real.
- Execute a [Avaliação de preparação técnica para migração para o Tableau Cloud](https://exchange.tableau.com/products/921) para entender se há algum caso de uso que precise ser adaptado antes de migrar para o Tableau Cloud.

#### Conectores compatíveis do Tableau Cloud

Os seguintes conectores são compatíveis em Tableau Cloud

<table style="width: 100%;"><colgroup><col><col><col></colgroup><tbody><tr><td><p>Alibaba AnalyticsDB para MySQL‡</p><p>Alibaba Data Lake Analytics‡</p><p>Amazon Athena‡</p><p>Amazon Aurora para MySQL‡</p><p>Amazon EMR&nbsp;Hadoop Hive‡</p><p>Amazon Redshift‡</p><p>Apache Drill‡</p><p>Azure Data Lake Storage Gen2‡</p><p>Azure Synapse Analytics&nbsp;(compatível com o SQL&nbsp;Server)</p><p>Box‡</p><p>Cloudera Hadoop‡</p><p>Databricks‡</p><p>Datorama by Salesforce‡</p><p>Denodo‡</p><p>Dremio by Dremio‡</p></td><td><p>Dropbox*‡</p><p>Esri Connector‡</p><p>Exasol‡</p><p>Google BigQuery*‡</p><p>Google Cloud SQL&nbsp;(compatível com MySQL)‡§</p><p>Google Drive‡</p><p>Hortonworks Hadoop Hive</p><p>Impala‡</p><p>Kyvos‡</p><p>MariaDB‡</p><p>Microsoft Azure SQL&nbsp;Database‡</p><p>Microsoft Azure Synapse Analytics‡</p><p>Microsoft SQL Server‡</p><p>MongoDB BI&nbsp;Connector‡</p><p>MySQL‡</p></td><td><p>OData‡</p><p>OneDrive*‡</p><p>Oracle‡</p><p>Pivotal Greenplum Database‡</p><p>PostgreSQL‡</p><p>Presto‡</p><p>Qubole Presto‡</p><p>Salesforce‡</p><p>SAP HANA (somente para conexões virtuais)‡</p><p>Listas do SharePoint‡</p><p>SingleStore (anteriormente MemSQL)‡</p><p>Snowflake‡</p><p>Spark SQL‡</p><p>Teradata**‡</p><p>Vertica‡</p></td></tr></tbody></table>

\*Para obter mais informações sobre o uso do padrão OAuth 2.0 para conexões Google BigQuery, OneDrive e Dropbox no Tableau Cloud, consulte [Conexões OAuth](https://help.tableau.com/current/online/pt-br/protected_auth.htm).

\*\*Atualmente, a criação na Web da Teradata não aceita a funcionalidade de banda de consulta. Consulte [Teradata](https://help.tableau.com/current/pro/desktop/pt-br/examples_teradata.htm) para obter mais detalhes.

‡Aceita conexões virtuais se você tiver o Data Management. Consulte [Sobre conexões virtuais e políticas de dados](https://help.tableau.com/current/online/pt-br/dm_vconn_overview.htm) na ajuda do Tableau Cloud para obter detalhes.

§O Tableau Cloud não oferece suporte a SSL usando o Google Cloud SQL.

## Contas de usuário e autenticação

A segunda etapa essencial do planejamento é identificar o mecanismo de autenticação que você gostaria de usar para os usuários do Tableau Cloud.

A conta de usuário padrão no Tableau Cloud é chamada TableauID. A TableauID requer autenticação multifator (MFA) para garantir acesso seguro ao Tableau Cloud. Consulte [Sobre autenticação multifator e Tableau Cloud](https://help.tableau.com/current/online/pt-br/security_auth.htm#mfa_requirement) na documentação do Tableau Cloud.

Se sua organização usa um provedor de identidade (IdP) para habilitar a autenticação, provavelmente você pode usá-lo para o Tableau Cloud. Oferecemos suporte nativo à autenticação Salesforce e ao Google OpenID. Você também pode configurar o SAML para Azure, Okta, OneLogin, AD FS, PingOne ou qualquer IdP que dê suporte à autenticação SAML 2.0 padrão.

Antes de prosseguir, consulte as opções de [autenticação](https://help.tableau.com/current/online/pt-br/security_auth.htm) do Tableau Cloud para desenvolver um plano.

Se sua organização gerencia identidades com Azure AD, Okta ou OneLogin, você também pode provisionar automaticamente usuários e grupos no Tableau Cloud. Consulte [Automatizar o provisionamento de usuários e sincronização de grupos por meio de um provedor de identidade externo](https://help.tableau.com/current/online/pt-br/scim_config_online.htm).

## Fluxo de trabalho de migração

Este guia é organizado de acordo com um processo passo a passo para migrar para o Tableau Cloud:

1. **Você está aqui**: Planejamento da sua migração
2. [Criar e configurar um site do Tableau Cloud](https://help.tableau.com/current/guides/migration/pt-br/cloud_migration_part2.htm)
3. [Migrar conexões virtuais](https://help.tableau.com/current/guides/migration/pt-br/cloud_migration_part2-5.htm)
4. [Migrar fontes de dados, pastas de trabalho e fluxos do Prep para o Tableau Cloud](https://help.tableau.com/current/guides/migration/pt-br/cloud_migration_part3.htm)
5. [Recrie agendamentos de atualização para o Tableau Cloud](https://help.tableau.com/current/guides/migration/pt-br/cloud_migration_part4.htm)
6. [Configurar permissão e acesso a conteúdo para usuários migrados](https://help.tableau.com/current/guides/migration/pt-br/cloud_migration_part5.htm)
7. [Adicionar usuários remanescentes ao Tableau Nuvem](https://help.tableau.com/current/guides/migration/pt-br/cloud_migration_part6.htm)
8. [Lista de verificação de migração do usuário final](https://help.tableau.com/current/guides/migration/pt-br/cloud_migration_part7.htm)