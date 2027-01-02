---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 40d9a9f94a90c79c9dab0274ad4ae3cf506bc2b475664c35a868f28714dbb3d9
title: Arquivos de registro do Tableau Server
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server-linux/rmt-admin-tableau-logs.md
canonical_url: https://help.tableau.com/v0.0/server-linux/pt-br/rmt-admin-tableau-logs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f56e81842293f894322a6b71f6d70c9287bb0de8f5fd3cb50c14350e525de20d
description: Understand which Tableau Server log files the RMT Agent monitors.
products:
  - Tableau Advanced Management
---
[Pular para o conteúdo principal](#main-content)

# Arquivos de registro do Tableau Server

Os agentes do Resource Monitoring Tool do Tableau monitoram os arquivos de registro do Tableau em tempo quase real e enviam mensagens de registro ao Servidor RMT para processamento e geração de relatórios.

Abaixo está uma lista dos arquivos de registro específicos do Tableau que são monitorados.

Todos os caminhos de diretório são relativos ao diretório de dados do Tableau Server. Por padrão, isso está em: `/var/opt/tableau/tabrmt/data/tabsvc`

| Diretório | Nome do arquivo |
| --- | --- |
| `logs\backgrounder` | `backgrounder-*.log` |
| `logs\httpd` | `*.log` |
| `logs\vizportal` | `vizportal-*.log` |
| `logs\dataserver` | `dataserver_*.txt` |
| `logs\vizqlserver` | `vizqlserver_*.txt` |