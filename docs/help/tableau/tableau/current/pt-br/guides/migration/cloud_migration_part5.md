---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ed098cd7ef10a683d07b4b4d9fa14a7afc495be63e26413e835e66aa95ca3393
title: Configurar permissão e acesso a conteúdo para usuários migrados
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/guides/migration/cloud_migration_part5.md
canonical_url: https://help.tableau.com/current/guides/migration/pt-br/cloud_migration_part5.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1587afd4de1a190169c77907feb46253eef3f66a307a404d13f6ba0fa5b3e3f3
description: Você está no Guia de migração manual do Tableau Cloud
---
[Pular para o conteúdo principal](#main-content)

# Configurar permissão e acesso a conteúdo para usuários migrados

Você está no [Guia de migração manual do Tableau Cloud.](https://help.tableau.com/current/guides/migration/pt-br/emg_intro.htm) Esse guia descreve como migrar manualmente implantações do Tableau Server com menos de 100 usuários para o Tableau Cloud.

Agora que você adicionou suas fontes de dados, pastas de trabalho e fluxos do Prep ao Tableau Cloud, você está pronto para adicionar seus usuários. Antes de fazermos isso, é importante entender como o Tableau determina quem tem acesso a quais dados. O Tableau Cloud permite que você designe quem tem acesso ao conteúdo e permite restringir o acesso aos dados em uma fonte de dados.

Usaremos ferramentas de acesso ao conteúdo para restringir quem tem acesso a um item de conteúdo e ferramentas de segurança em nível de linha para restringir os dados que um usuário pode ver em uma fonte de dados.

## Acesso ao conteúdo

Projetos, projetos aninhados e itens de conteúdo individuais estão todos sujeitos a regras de permissão. Você pode ver como essas regras são usadas em seu ambiente do Tableau Server e recriá-las no Tableau Cloud. Consulte [Permissões](https://help.tableau.com/current/online/pt-br/permissions.htm).

## Segurança em nível de linha

Se você tiver fontes de dados ou pastas de trabalho com segurança em nível de linha, os cálculos e as permissões de segurança em nível de linha precisarão ser atualizados para o Tableau Cloud, porque os nomes de usuários e de grupos podem mudar durante uma conversão. Consulte [Restringir o acesso no nível da linha de dados](https://help.tableau.com/current/pro/desktop/pt-br/publish_userfilters.htm) e [Criar uma política de dados para segurança no nível da linha](https://help.tableau.com/current/online/pt-br/dm_vconn_create_rlspolicy.htm).

## Fluxo de trabalho de migração

Este guia é organizado de acordo com um processo passo a passo para migrar para o Tableau Cloud:

1. [Planejamento da sua migração](https://help.tableau.com/current/guides/migration/pt-br/cloud_migration_part1.htm)
2. [Criar e configurar um site do Tableau Cloud](https://help.tableau.com/current/guides/migration/pt-br/cloud_migration_part2.htm)
3. [Migrar conexões virtuais](https://help.tableau.com/current/guides/migration/pt-br/cloud_migration_part2-5.htm)
4. [Migrar fontes de dados, pastas de trabalho e fluxos do Prep para o Tableau Cloud](https://help.tableau.com/current/guides/migration/pt-br/cloud_migration_part3.htm)
5. [Recrie agendamentos de atualização para o Tableau Cloud](https://help.tableau.com/current/guides/migration/pt-br/cloud_migration_part4.htm)
6. **Você está aqui**: Configurar permissão e acesso a conteúdo para usuários migrados
7. [Adicionar usuários remanescentes ao Tableau Nuvem](https://help.tableau.com/current/guides/migration/pt-br/cloud_migration_part6.htm)
8. [Lista de verificação de migração do usuário final](https://help.tableau.com/current/guides/migration/pt-br/cloud_migration_part7.htm)