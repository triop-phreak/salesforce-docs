---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6d7615f44e53365883ad04a424af20355a77a426c818a31d507ac502b6104fc5
title: Arquivos de registro do Tableau Server
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/rmt-admin-tableau-logs.md
canonical_url: https://help.tableau.com/current/server/pt-br/rmt-admin-tableau-logs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a92bb268ea5f392a534b1de01eea9d74c2e72659610e8a87a761bed3aab521fa
description: Understand which Tableau Server log files the RMT Agent monitors.
products:
  - Tableau Advanced Management
---
[Pular para o conteúdo principal](#main-content)

# Arquivos de registro do Tableau Server

Os agentes do Resource Monitoring Tool do Tableau monitoram os arquivos de registro do Tableau em tempo quase real e enviam mensagens de registro ao Servidor RMT para processamento e geração de relatórios.

Abaixo está uma lista dos arquivos de registro específicos do Tableau que são monitorados.

Todos os caminhos de diretório são relativos ao diretório de dados do Tableau Server. Por padrão, isso está em: `%PROGRAMDATA%\Tableau\Tableau Server\data\tabsvc`

| Diretório | Nome do arquivo |
| --- | --- |
| `logs\backgrounder` | `backgrounder-*.log` |
| `logs\httpd` | `*.log` |
| `logs\vizportal` | `vizportal-*.log` |
| `logs\dataserver` | `dataserver_*.txt` |
| `logs\vizqlserver` | `vizqlserver_*.txt` |