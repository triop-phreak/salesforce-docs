---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dbff727e1bf84c88fa47d368e02b36d3ae0520f766d2dc1df4184d782bc7cc1e
title: Agendar atualizações de extração para uma conexão virtual
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/dm_vconn_extract.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/dm_vconn_extract.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2b67d24473f319d36f6f07815bcb4f15193a23a695c8af3b41c64654996346ce
description: Schedule extract refreshes for the tables in a virtual connection to keep data fresh.
products:
  - Tableau Data Management
---
[Pular para o conteúdo principal](#main-content)

# Agendar atualizações de extração para uma conexão virtual

Um dos benefícios das conexões virtuais é que você pode reutilizar a mesma extração várias vezes, reduzindo a proliferação de dados e removendo trabalhos de atualização de extração redundantes. Para garantir que os dados de extração sejam atualizados para qualquer conteúdo que use uma conexão virtual, você pode criar um agendamento de atualização de extração para as tabelas em sua conexão depois de publicar a conexão.

Você também pode agendar atualizações de extração de fontes de dados e pastas de trabalho que usam conexões virtuais. Veja [Agendar atualizações no Tableau Cloud](https://help.tableau.com/current/online/pt-br/schedule_add.htm) e [Atualizar dados em uma agenda](https://help.tableau.com/current/server/pt-br/schedule_add.htm) (TableauServer).

## Extrair tabelas

Consulte [Extrair dados da tabela](https://help.tableau.com/current/online/pt-br/dm_vconn_create_conn.htm#vconn_extract_table_data).

## Agendar atualizações de extração no Tableau Server

1. Navegue até a página de conexão virtual. (Na página Inicial ou Explorar, clique em Conexões virtuais no menu suspenso e selecione a conexão virtual.)
2. No topo da página, um título deve dizer Os dados são extraídos. Se ele diz Dados estão ativos, atualize seu navegador.
3. Selecione a guia Tarefas agendadas e clique em +Nova tarefa.
4. A caixa de diálogo Criar tarefa agendada é aberta. A caixa de diálogo Criar tarefa agendada parece diferente no Tableau Server e no Tableau Cloud. Se você estiver usando o Tableau Cloud, consulte [Agendar atualizações de extração para uma conexão virtual](https://help.tableau.com/current/online/pt-br/dm_vconn_extract.htm#schedule-extract-refreshes-on-tableau-cloud) na Ajuda do produto Tableau Cloud.
5. Selecione uma agenda no menu suspenso
6. Para casos em que várias tabelas usam extrações, selecione Dependente ou Independente. (No Tableau Server 2023.3 e versões anteriores, essas opções eram “Manter tabelas sincronizadas” e “Atualizar tabelas de forma independente”, mas o significado subjacente é o mesmo.)
    - Dependente significa que nenhuma das extrações será atualizada se uma ou mais tarefas de atualização de extração de tabelas falharem.
    - Independente significa que o sucesso ou a falha do trabalho de extração de uma tabela não afeta a atualização ou não das extrações de outras tabelas.
7. Selecione Tipo de atualização. Você pode configurar o tipo de extração no editor de conexão virtual. Para obter mais informações, consulte a seção Extrações incrementais de [Criar uma página de conexão virtual](https://help.tableau.com/current/server-linux/pt-br/dm_vconn_create_conn.htm#incremental-extract). (No Tableau Server 2023.3 e versões anteriores, as conexões virtuais não oferecem suporte a extrações incrementais, portanto você não verá essas opções.)
    - Completo significa que as tarefas de atualização de extração completa serão executadas em todas as extrações na conexão virtual, independentemente de estarem configuradas para atualização de extração completa ou atualização de extração incremental.
    - Incremental significa que os trabalhos de atualização de extração incremental serão executados em todas as extrações incrementais na conexão virtual. Para todas as outras extrações na conexão virtual, serão executados trabalhos completos de atualização de extração.
8. Selecionar Adicionar ou editar tabelas para selecionar as tabelas que deseja atualizar.
9. Selecione OK.
10. Selecione Aplicar.
![](/tableau/current/pt-br/server-linux/pt-br/Img/dm_vconn_server_extract_sched.png)

## Limite de tempo para atualizações de extrações

Para garantir que as tarefas de atualização de longa duração não ocupem todos os recursos do sistema e não impeçam atualizações de outras extrações em seu site, as atualizações de extração para uma conexão virtual estão sujeitas a um limite de tempo de duas horas. Para obter mais informações sobre o limite de tempo para tarefas de atualização e sugestões para resolver esses erros, consulte [Limite de tempo para atualizações de extrações](https://help.tableau.com/current/online/pt-br/schedule_add.htm#timeout). Observação: a partir do Tableau Cloud de junho de 2024 e do Tableau Server 2024.2, as conexões virtuais oferecem suporte à atualização incremental para extrações de tabela. Antes dessa versão, as conexões virtuais davam suporte apenas a atualizações completas.

## Quem pode fazer isso

Para publicar uma conexão virtual ou definir permissões, você deve

- ter credenciais para o banco de dados ao qual a conexão virtual se conecta e
- ser um servidor ou administrador de site ou um Creator.

## Próxima etapa

Depois de agendar atualizações de extração para uma conexão virtual, você pode [Use uma conexão virtual](https://help.tableau.com/current/server-linux/pt-br/dm_vconn_use.htm)