---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2fbf81d27f4e339085902fadb2e84a70b2ecf6e6f843062fb11e959fb85c9c90
title: Recrie agendamentos de atualização para o Tableau Cloud
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/guides/migration/cloud_migration_part4.md
canonical_url: https://help.tableau.com/current/guides/migration/pt-br/cloud_migration_part4.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2cd60d3eaccb05596b993595b7bd02a25511f5c772ee6a3defde29273510936a
description: Você está no Guia de migração manual do Tableau Cloud
---
[Pular para o conteúdo principal](#main-content)

# Recrie agendamentos de atualização para o Tableau Cloud

Você está no [Guia de migração manual do Tableau Cloud.](https://help.tableau.com/current/guides/migration/pt-br/emg_intro.htm) Esse guia descreve como migrar manualmente implantações do Tableau Server com menos de 100 usuários para o Tableau Cloud.

## Estabeleça novos agendamentos de atualização para fontes de dados de extração

- Para extrair fontes de dados, navegue até a fonte de dados publicada ou incorporada no Tableau Cloud. Selecione Atualizações de extração > Nova atualização de extração > Selecione um agendamento de extração.
    
    Para fontes de dados que exigem o Tableau Bridge, verifique se o Bridge está configurado para a conexão antes de estabelecer atualizações de extração. Consulte [Usar o Bridge para dados privados em nuvem](https://help.tableau.com/current/online/pt-br/to_bridge_vpc.htm).

## Estabeleça novas agendas de atualização para fluxos do Tableau Prep

Os fluxos de agendamento estão disponíveis apenas para clientes de gerenciamento de dados.

- Para estabelecer novas agendas de atualização para o fluxo do Tableau Prep, navegue até o fluxo no Tableau Cloud. Selecione Atividades agendadas > Nova tarefa > Selecione e configure a agenda. Faça o mesmo para quaisquer Tarefas vinculadas. Para obter mais informações, consulte [Agendar tarefa de fluxo](https://help.tableau.com/current/online/pt-br/prep_conductor_schedule_flow_task.htm).

Agendamentos personalizados para fluxos não são compatíveis com o Tableau Cloud.

## Fluxo de trabalho de migração

Este guia é organizado de acordo com um processo passo a passo para migrar para o Tableau Cloud:

1. [Planejamento da sua migração](https://help.tableau.com/current/guides/migration/pt-br/cloud_migration_part1.htm)
2. [Criar e configurar um site do Tableau Cloud](https://help.tableau.com/current/guides/migration/pt-br/cloud_migration_part2.htm)
3. [Migrar conexões virtuais](https://help.tableau.com/current/guides/migration/pt-br/cloud_migration_part2-5.htm)
4. [Migrar fontes de dados, pastas de trabalho e fluxos do Prep para o Tableau Cloud](https://help.tableau.com/current/guides/migration/pt-br/cloud_migration_part3.htm)
5. **Você está aqui**: Recriar agendas de atualização para o Tableau Cloud
6. [Configurar permissão e acesso a conteúdo para usuários migrados](https://help.tableau.com/current/guides/migration/pt-br/cloud_migration_part5.htm)
7. [Adicionar usuários remanescentes ao Tableau Nuvem](https://help.tableau.com/current/guides/migration/pt-br/cloud_migration_part6.htm)
8. [Lista de verificação de migração do usuário final](https://help.tableau.com/current/guides/migration/pt-br/cloud_migration_part7.htm)