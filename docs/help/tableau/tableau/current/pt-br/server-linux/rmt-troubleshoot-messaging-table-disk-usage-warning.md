---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e352b4e3005d6a6b1106ecb960d54d5647c7dc197b79017e158a0d1b462c6bb1
title: Solucionar problemas de avisos de uso de disco de tabelas de mensagens
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/rmt-troubleshoot-messaging-table-disk-usage-warning.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/rmt-troubleshoot-messaging-table-disk-usage-warning.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3472789dfaf8a8b47a95a4ebd4f9c43b9e3c985cc559af18f79b3d4c9175d156
description: Resolve RMT messaging table disk usage warnings.
products:
  - Tableau Advanced Management
---
[Pular para o conteúdo principal](#main-content)

# Solucionar problemas de avisos de uso de disco de tabelas de mensagens

Em raras situações, você poderá ver um aviso de uso de espaço em disco na linha de comando após executar o `rmtadmin status` comando:

Internal RMT messaging tables total disk usage is now: <nn.nn> KB.

Uma mensagem é exibida quando o espaço em disco atinge ou excede o limite de aviso de 4 GB.

O banco de dados geralmente limpa tabelas desnecessárias automaticamente, mas se esse aviso for exibido, execute as seguintes etapas para limpar as tabelas manualmente:

1. Parar RMT Server:
    
    rmtadmin stop
2. Inicie o serviço de banco de dados:
    
    rmtadmin start --db
3. Limpe as tabelas desnecessárias:
    
    rmtadmin query "DROP SCHEMA hangfire CASCADE;" --outfile=drop\_hangfire\_schema\_output.zip --commit
4. Inicie o RMT Server:
    
    rmtadmin start

## Quem pode fazer isso

Você precisa ser a Resource Monitoring Tool Administrador para executar os comandos necessários.