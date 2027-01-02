---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fdb614e22ad268302b329b63d0d6a68c121732cce8fca3c20f3606ac4e6ab417
title: Solucionar problemas de avisos de uso de disco de tabelas de mensagens
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server/rmt-troubleshoot-messaging-table-disk-usage-warning.md
canonical_url: https://help.tableau.com/v0.0/server/pt-br/rmt-troubleshoot-messaging-table-disk-usage-warning.htm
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