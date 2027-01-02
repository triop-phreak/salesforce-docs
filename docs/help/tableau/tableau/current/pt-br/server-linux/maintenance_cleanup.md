---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 013f314e3142da4ad53064ebd2c2b6de5ab0cb249b6e92094051b36d518be999
title: Remover arquivos desnecessários
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/maintenance_cleanup.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/maintenance_cleanup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7ff9d311ebba559e27915efe1bd87d8fe881d63f8ba2841a9911c8a9b128e6c3
description: Monitor disk space and remove unneeded files on Tableau Server.
---
[Pular para o conteúdo principal](#main-content)

# Remover arquivos desnecessários

Como prática recomendada, você deve monitorar regularmente o uso do espaço em disco do servidor. Se o computador do Tableau Server tiver pouco espaço em disco, o impacto pode ser significativo, inclusive causando uma falha. Se você perceber que o espaço está acabando, pode arquivar o que quiser salvar e limpar arquivos desnecessários, liberando espaço para o Tableau.

## Monitorar uso do espaço em disco

Há várias coisas que você pode fazer para monitorar o uso do espaço em disco:

- Notificações: configure o Tableau Server para enviar notificações quando o espaço em disco atingir níveis predeterminados. Para obter mais informações, consulte [Configurar notificação de evento do servidor](https://help.tableau.com/current/server-linux/pt-br/email.htm).
- Exibições administrativas: use uma exibição administrativa pré-construída para ajudar a monitorar o uso do espaço em disco. Para obter mais informações, consulte [Espaço em disco do servidor](https://help.tableau.com/current/server-linux/pt-br/adminview_space_all_nodes.htm).

## Reduzir o uso do espaço em disco

Para disponibilizar mais espaço em disco, execute as seguintes etapas:

- Armazene arquivos de registro: o Tableau Server gera arquivos de registro ao ser executado. Eles podem ser úteis ao solucionar problemas, e quando você está trabalhando com o Suporte do Tableau, mas não precisa deixá-los no lugar indefinidamente. Para economizar espaço em disco sem perder os registros, você pode arquivá-los com o comando `tsm maintenance ziplogs` e, em seguida, copiar o arquivo ziplogs em um computador que não faz parte da instalação do Tableau para manter em segurança. Para obter mais informações, consulte [Instantâneos do arquivo de log (Arquivar logs)](https://help.tableau.com/current/server-linux/pt-br/logs_archive.htm).
- Limpe arquivos indesejados: depois de arquivar os registros que deseja salvar, use o comando `tsm maintenance cleanup` para remover arquivos de registro com mais de sete dias, arquivos temporários e, opcionalmente, linhas da tabela `http_requests` no repositório do Tableau Server. Execute o comando cleanup regularmente. Para obter mais informações sobre quais arquivos são removidos, consulte [tsm maintenance cleanup](https://help.tableau.com/current/server-linux/pt-br/cli_maintenance_tsm.htm#cleanup).
- Remova outros arquivos: com o tempo o Tableau Server pode gerar arquivos que não precisam ser mantidos. Além dos arquivos mencionados acima, fique atento a arquivos como backups antigos de versões anteriores. Os arquivos de backup do Tableau Server têm uma extensão `.tsbak`. Recomendamos fazer backup regular do Tableau e salvar os arquivos de backup em um computador que não faz parte da instalação do Tableau Server para uma manutenção segura, mas uma vez que você salvar o arquivo em outro local, poderá excluí-lo do computador do Tableau. Para obter mais informações sobre arquivos de backup, incluindo como criá-los e onde eles são salvos, consulte [Fazer backup dos dados do Tableau Server](https://help.tableau.com/current/server-linux/pt-br/db_backup.htm).