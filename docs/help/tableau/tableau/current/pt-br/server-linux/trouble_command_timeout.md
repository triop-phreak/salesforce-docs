---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3a2e32489baec6b28d650dd98b4200dfdc8e9138a1eb56381ba3b48cfc7036bf
title: Tempo limite do comando do Tableau Services Manager (TSM)
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/trouble_command_timeout.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/trouble_command_timeout.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bf91f8c1a14a81953b8d131da966d8e0f08c465e73e86de3d818951d4c2feef8
description: Understand TSM command timeouts caused by repository failover.
---
[Pular para o conteúdo principal](#main-content)

# Tempo limite do comando do Tableau Services Manager (TSM)

Quando o Tableau Server for configurado com duas instâncias do repositório e ocorrer o failover para o repositório de backup, o TSM tentará reiniciar o repositório original para que ele fique disponível como um backup. Se isso não puder ser feito por algum motivo, os comandos do TSM subsequentes poderão falhar devido a tempos limite e aguardarão a recuperação do repositório original.

Dentre os comandos que podem ser afetados, estão:

- tsm maintenance restore
- tsm maintenance reindex-search
- tsm reset
- tsm security regenerate-internal-tokens
- tsm sites export
- tsm sites import

Se algum desses comandos falhar e você tiver um repositório que não está em recuperação, remova o repositório da topologia do servidor, aplique as alterações pendentes e inclua-o novamente.