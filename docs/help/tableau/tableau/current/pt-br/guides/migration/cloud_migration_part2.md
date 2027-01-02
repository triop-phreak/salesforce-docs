---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0f707f1dbd733f1f84e889780ba28d42d2e0f3cc53c62413ede0b17c98543b88
title: Criar e configurar um site do Tableau Cloud
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/guides/migration/cloud_migration_part2.md
canonical_url: https://help.tableau.com/current/guides/migration/pt-br/cloud_migration_part2.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 498f2bd6dbf1ec1ec468db206bf9b9257b0e30697b1b49029d003a58e347d1dd
description: Você está no Guia de migração manual do Tableau Cloud
---
[Pular para o conteúdo principal](#main-content)

# Criar e configurar um site do Tableau Cloud

Você está no [Guia de migração manual do Tableau Cloud.](https://help.tableau.com/current/guides/migration/pt-br/emg_intro.htm) Esse guia descreve como migrar manualmente implantações do Tableau Server com menos de 100 usuários para o Tableau Cloud.

O processo de migração descrito neste guia começa trabalhando com seu gerente de conta para fazer a transição de suas licenças do Tableau Server para o Cloud. Se quiser testar o Tableau Cloud antes da migração, você também pode [testar o Tableau Cloud](https://www.tableau.com/pt-br/products/trial) a qualquer momento.

## Etapa 1: trabalhar com um gerente de contas da Tableau para fazer a transição do licenciamento

A primeira etapa da migração é trabalhar com o gerente de contas para fazer a transição do licenciamento do servidor para a nuvem. Feito isso, você tem 60 dias de acesso aos dois produtos. A maioria dos clientes com 100 usuários ou menos conclui esse processo de migração em uma semana, portanto, deve haver tempo suficiente para acessar os dois produtos durante a transição. Você pode trabalhar com seu gerente de contas se precisar de mais tempo.

## Etapa 2: criar sites adicionais do Tableau Cloud

Se você criou vários sites no Tableau Server, talvez queira criar sites equivalentes no Tableau Cloud usando [Tableau Cloud Manager](https://help.tableau.com/current/online/pt-br/cloud_manager_intro.htm). Como administrador de nuvem, você pode [adicionar sites](https://help.tableau.com/current/online/pt-br/cloud_manager_sites.htm) para separar ambientes de conteúdo, gerenciar usuários e licenças e controlar permissões. O número de sites do Tableau Cloud que você pode criar depende da edição do Tableau adquirida.

Depois de criar sites adicionais, continue com as etapas restantes deste tópico para cada site.

## Etapa 3: especificar um método de autenticação

O método de autenticação padrão será Nome de usuário e Senha (TableauID). A autenticação multifator é necessária para os usuários do TableauID para garantir o acesso seguro ao Tableau Cloud. Também oferecemos suporte a muitas opções de logon único de padrões do setor. Para obter mais informações, consulte [Autenticação](https://help.tableau.com/current/online/pt-br/security_auth.htm) para determinar qual método de autenticação faz mais sentido para sua organização.

## Etapa 4: familiarizar-se com o site

Percorra as [configurações do site](https://help.tableau.com/current/online/pt-br/sites_add.htm) e certifique-se de que estejam configuradas adequadamente para as necessidades da sua organização.

## Etapa 5: configurar a conectividade de dados

A forma como o Tableau Cloud se conecta aos dados difere de acordo com o local onde os dados são armazenados. Cada método pode exigir uma preparação diferente e é apresentado abaixo. Se você não tiver certeza de qual opção é a certa para você, entre em contato com seu gerente de conta.

### Dados de nuvem publicamente disponíveis

Dados de nuvem publicamente disponíveis incluem Google Drive, Dropbox, OneDrive e Snowflake, por exemplo.

Se a conexão for um banco de dados, pode ser necessário habilitar o Tableau Cloud para consultá-lo. Para habilitar a conectividade, consulte [Autorizar acesso aos dados na nuvem publicados no Tableau Cloud](https://help.tableau.com/current/pro/desktop/pt-br/publish_tableau_online_ip_authorization.htm).

Para arquivos simples como Excel e arquivos .csv: recomendamos salvar esses arquivos em um armazenamento na nuvem como Google Drive, Dropbox ou OneDrive. Você pode habilitar a conectividade direta com os dados do Tableau Cloud. Se essa não for uma opção, você precisará configurar o Tableau Bridge para manter a conectividade com arquivos simples salvos localmente.

### No local, arquivos locais ou dados de nuvem privada

Arquivos locais, dados de nuvem privada e dados locais podem ser SQL Server, Oracle ou arquivos locais do Excel, por exemplo.

Se você tiver requisitos de dados privados, precisará instalar e configurar o [Tableau Bridge](https://help.tableau.com/current/online/pt-br/to_bridge_install.htm) . O Tableau Bridge fornece comunicação segura entre o Tableau Cloud e os dados protegidos por firewalls. Instale o Bridge atrás de seu firewall em um computador separado que tenha acesso aos seus dados. Consulte [Sobre o Cliente do Bridge](https://help.tableau.com/current/online/pt-br/to_bridge_client.htm).

Opcional: para arquivos locais (Excel, CSV etc.), você pode salvá-los em um armazenamento na nuvem, como Google Drive, Dropbox, Onebox, em vez de usar o Tableau Bridge.

## Fluxo de trabalho de migração

Este guia é organizado de acordo com um processo passo a passo para migrar para o Tableau Cloud:

1. [Planejamento da sua migração](https://help.tableau.com/current/guides/migration/pt-br/cloud_migration_part1.htm)
2. **Você está aqui:** Criar e configurar site do Tableau Cloud 00
3. [Migrar conexões virtuais](https://help.tableau.com/current/guides/migration/pt-br/cloud_migration_part2-5.htm)
4. [Migrar fontes de dados, pastas de trabalho e fluxos do Prep para o Tableau Cloud](https://help.tableau.com/current/guides/migration/pt-br/cloud_migration_part3.htm)
5. [Recrie agendamentos de atualização para o Tableau Cloud](https://help.tableau.com/current/guides/migration/pt-br/cloud_migration_part4.htm)
6. [Configurar permissão e acesso a conteúdo para usuários migrados](https://help.tableau.com/current/guides/migration/pt-br/cloud_migration_part5.htm)
7. [Adicionar usuários remanescentes ao Tableau Nuvem](https://help.tableau.com/current/guides/migration/pt-br/cloud_migration_part6.htm)
8. [Lista de verificação de migração do usuário final](https://help.tableau.com/current/guides/migration/pt-br/cloud_migration_part7.htm)