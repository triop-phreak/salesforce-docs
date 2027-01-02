---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5d94c87ba3a54e55b4f44fcd721aa94e2fc329543a4f83131e20ca38fd410c75
title: Disinstallazione di Resource Monitoring Tool
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/rmt-admin-uninstallation.md
canonical_url: https://help.tableau.com/current/server/it-it/rmt-admin-uninstallation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 603c90055019165788b7fc72a895fbadabbf9507837d5875d15341da7c84f886
description: Uninstall the Tableau Resource Monitoring Tool and its components.
products:
  - Tableau Advanced Management
---
[Passa al contenuto principale](#main-content)

# Disinstallazione di Resource Monitoring Tool

I programmi di installazione di Resource Monitoring Tool includono i programmi di disinstallazione. Se utilizzi Windows, dovresti poter eseguire la disinstallazione da **Aggiungi/Rimuovi programmi**.

**Nota:** in caso di problemi durante la disinstallazione di Resource Monitoring Tool, consulta [Risolvere gli errori di disinstallazione di RMT](https://help.tableau.com/current/server/it-it/rmt-troubleshoot-uninstall.htm).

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