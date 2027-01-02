---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4f1afc231500c9fc42f801551a68e79e6f5e8d3b2c2d6cc09ed0ac3f1af96b19
title: Disinstallazione di Resource Monitoring Tool
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/server/rmt-admin-uninstallation.md
canonical_url: https://help.tableau.com/v0.0/server/it-it/rmt-admin-uninstallation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 16d6685deb2beb378cdb95d7c8d03feac451bf179d0ed27ba329831a96da56da
description: Uninstall the Tableau Resource Monitoring Tool and its components.
products:
  - Tableau Advanced Management
---
[Passa al contenuto principale](#main-content)

# Disinstallazione di Resource Monitoring Tool

I programmi di installazione di Resource Monitoring Tool includono i programmi di disinstallazione. Se utilizzi Windows, dovresti poter eseguire la disinstallazione da **Aggiungi/Rimuovi programmi**.

**Nota:** in caso di problemi durante la disinstallazione di Resource Monitoring Tool, consulta [Risolvere gli errori di disinstallazione di RMT](https://help.tableau.com/v0.0/server/it-it/rmt-troubleshoot-uninstall.htm).

Per disinstallare il Resource Monitoring Tool, esegui la procedura seguente.

1. Per essere certo di eseguire una disinstallazione pulita, rimuovi tutti i seguenti programmi:
    
    Programmi installati sul server RMT:
    
    - Tableau Resource Monitoring Tool
    - Configurazione Erlang di Tableau Resource Monitoring Tool
    - Configurazione PostgreSQL di Tableau Resource Monitoring Tool
    - Prerequisiti di Tableau Resource Monitoring Tool
    - Impostazione prerequisiti di Tableau Resource Monitoring Tool
    - Configurazione RabbitMQ Tableau Resource Monitoring Tool
    
    Nei computer dell’agente, disinstalla l’agente Tableau Resource Monitoring Tool.
2. Dopo aver disinstallato tutti i programmi elencati in precedenza, elimina la directory di Tableau Resource Monitoring Tool dai computer del server RMT e dell’agente. Il percorso predefinito della directory dati è `C:\Program Files\Tableau\Tableau Resource Monitoring Tool`.
    
    **Nota:** se non elimini la directory di Tableau Resource Monitoring Tool, alcune informazioni come nomi utente, password e impostazioni di configurazione vengono mantenute e riutilizzate se in seguito esegui una reinstallazione di Resource Monitoring Tool.

## Chi può farlo

Per disinstallare Resource Monitoring Tool, devi disporre di tutti gli elementi seguenti:

- Autorizzazioni di amministratore sul computer in cui desideri installare Resource Monitoring Tool.
- Ruolo del sito Amministratore di Tableau Server.
- Account di amministratore per Resource Monitoring Tool.