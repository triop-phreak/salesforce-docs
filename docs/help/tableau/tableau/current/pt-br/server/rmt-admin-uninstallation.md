---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c8449623298732978e5dad4b6e55bbdf2bdbe6c00ff9b350611dfe955554a859
title: Desinstalação do Resource Monitoring Tool
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/rmt-admin-uninstallation.md
canonical_url: https://help.tableau.com/current/server/pt-br/rmt-admin-uninstallation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4263270cc313789e9233fa8dad2f4c4ec2ac324c7c599c4e2045d057303c3a83
description: Uninstall the Tableau Resource Monitoring Tool and its components.
products:
  - Tableau Advanced Management
---
[Pular para o conteúdo principal](#main-content)

# Desinstalação do Resource Monitoring Tool

Os instaladores do Resource Monitoring Tool incluem desinstaladores. Se estiver executando no Windows, execute a desinstalação em **Adicionar / Remover Programas**.

**Observação:** se você tiver problemas ao tentar desinstalar o Resource Monitoring Tool, consulte [Solucionar erros de desinstalação do RMT](https://help.tableau.com/current/server/pt-br/rmt-troubleshoot-uninstall.htm).

Use as etapas a seguir para desinstalar o Resource Monitoring Tool.

1. Para garantir uma desinstalação limpa, remova todos os programas a seguir:
    
    Programas instalados no Servidor RMT:
    
    - Resource Monitoring Tool do Tableau
    - Resource Monitoring Tool do Tableau Configuração Erlang
    - Resource Monitoring Tool do Tableau Configuração PostgreSQL
    - Resource Monitoring Tool do Tableau Pré-requisitos
    - Resource Monitoring Tool do Tableau Instalação dos pré-requisitos
    - Resource Monitoring Tool do Tableau Configuração RabbitMQ
    
    Nas máquinas Agent, desinstale o Agent do. Resource Monitoring Tool do Tableau
2. Depois de desinstalar todos os programas listados acima, exclua o diretório da Resource Monitoring Tool do Tableau nas máquinas do RMT Server e no Agent. A localização padrão do diretório de dados é `C:\Program Files\Tableau\Tableau Resource Monitoring Tool`.
    
    **Observação:** se você não excluir o diretório da Resource Monitoring Tool do Tableau, algumas informações como o nome de usuário, as senhas e as definições de configuração serão mantidas e reutilizadas se você for para uma reinstalação subsequente do Resource Monitoring Tool.

## Quem pode fazer isso

Para desinstalar o Resource Monitoring Tool, você deve ter o seguinte:

- Permissões de administrador na máquina que você está instalando o Resource Monitoring Tool.
- Função de site Administrador no Tableau Server.
- Resource Monitoring Tool Conta de administrador.