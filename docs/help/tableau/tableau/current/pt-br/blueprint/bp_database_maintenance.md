---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 00a4387705d793f3c40e1204bb5a0aeabb23d81aa6914c53d363a4d9833a5f5d
title: Manutenção do banco de dados
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/blueprint/bp_database_maintenance.md
canonical_url: https://help.tableau.com/current/blueprint/pt-br/bp_database_maintenance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ac675ba05bf8bc669d213f678ee3b9e1ab9f58999793e14ff3dbda58528fa147
description: Blueprint guidance on Tableau Server database maintenance to free disk space by clearing old files.
---
[Pular para o conteúdo principal](#main-content)

# Manutenção do banco de dados

> [!TIP]
> 
> Este conteúdo faz parte do Tableau Blueprint, uma estrutura de maturidade que permite ampliar e melhorar a forma como sua organização usa dados para gerar impacto. Para começar sua jornada, faça nossa [avaliação](https://www.tableau.com/pt-br/learn/webinars/tableaus-blueprint-self-assessment).

Observação: este tópico se aplica somente ao Tableau Server.

A manutenção do banco de dados libera espaço na implantação do Tableau Server excluindo arquivos antigos, entre eles arquivos de registro, arquivos temporários e linhas da tabela http\_requests. Se você estiver executando o Tableau Server em uma implantação distribuída, execute o [comando de limpeza de manutenção do TSM](https://help.tableau.com/current/server/pt-br/cli_maintenance_tsm.htm#tsm-maintenance-cleanup) no nó que está executando o processo do Controlador do TSM. Por padrão, o controlador está localizado no nó inicial do cluster ([Windows](https://help.tableau.com/current/server/pt-br/cli_maintenance_tsm.htm) | [Linux](https://help.tableau.com/current/server-linux/pt-br/cli_maintenance_tsm.htm)).

Observação: se você precisar de dados históricos disponíveis em http\_requests para análise de auditoria, extraia os dados da tabela http\_requests para outro banco de dados antes de executar os comandos de limpeza. Se o seu script de backup incluir comandos de limpeza, os dados na tabela http\_requests serão truncados.