---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2d5553acb56937d26be96eb46afff5750d531b00d76fe0f380106e81df89d229
title: Disinstallazione di Resource Monitoring Tool
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/rmt-admin-uninstallation.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/rmt-admin-uninstallation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: baa5c674836a0217185b41ebc26da630316422db8939ff423a44fb277c41a368
description: Uninstall the Tableau Resource Monitoring Tool and its components.
products:
  - Tableau Advanced Management
---
[Passa al contenuto principale](#main-content)

# Disinstallazione di Resource Monitoring Tool

Esistono due scenari di "disinstallazione" primari supportati da Resource Monitoring Tool:

- **Disinstallazione di Resource Monitoring Tool:** Resource Monitoring Tool può essere disinstallato utilizzando il comando `remove` che rimuove ciascun servizio Tableau Resource Monitoring Tool dal computer da cui esegui il comando. Rimuove anche i dati e gli account utente e i gruppi di Resource Monitoring Tool, ma conserva i file di configurazione, i log e i file di backup, spostandoli in una directory temporanea nella cartella `/opt/tableau/tabrmt/data`.
- **Cancellazione di Resource Monitoring Tool:** se desideri rimuovere completamente Resource Monitoring Tool da un computer, puoi utilizzare uno script fornito da Tableau per rimuovere Resource Monitoring Tool e tutti i file correlati. _In questo modo vengono rimossi tutti i dati e i componenti di Resource Monitoring Tool, pertanto esegui questa operazione solo se desideri ripristinare il computer a uno stato precedente all’installazione di Tableau._ Potresti dover eseguire questa operazione se consigliata dall’assistenza tecnica durante la risoluzione di un problema di installazione. Rimuovi completamente Resource Monitoring Tool senza disinstallare prima una qualsiasi versione. Lo script disinstalla tutte le versioni esistenti presenti nel computer. Se hai già disinstallato la versione esistente e vuoi rimuovere completamente Tableau, puoi trovare lo script in un percorso temporaneo.

## Disinstallazione di Resource Monitoring Tool con `remove`:

- Per le distribuzioni di tipo RHEL, tra cui CentOS:

`sudo yum remove tabrmt-master`

`sudo yum remove tabrmt-agent`

- Per le distribuzioni Ubuntu:

`sudo apt remove tabrmt-master`

`sudo apt remove tabrmt-agent`

## Cancellazione di Resource Monitoring Tool con lo script `tableau-rmt-obliterate`:

Se si verificano problemi durante la disinstallazione con il comando `remove`, puoi utilizzare lo script obliterate fornito da Tableau per rimuovere tutti i file di installazione dal computer. Per impostazione predefinita, lo script obliterate si trova in `/opt/tableau/tabrmt/master/install-scripts/tableau-rmt-obliterate` nel computer del server RMT e in `/opt/tableau/tabrmt/agent/install-scripts/tableau-rmt-obliterate` nei computer dell’agente.

Se hai già provato a disinstallare Resource Monitoring Tool con il comando `remove`, lo script obliterate viene copiato automaticamente in: `/var/tmp/tableau-rmt-obliterate`

Le informazioni per eseguire lo script sono descritte di seguito:

1. Come utente root, esegui questo comando nel computer del server RMT per disinstallare completamente il server RMT:
    
    `/var/tmp/tableau-rmt-obliterate -m -y -y -y`
2. Come utente root, esegui questo comando in ciascun computer dell’agente per disinstallare completamente gli agenti:
    
    `/var/tmp/tableau-rmt-obliterate -a -y -y -y`

Puoi forzare la rimozione di tutti i file, inclusi i log e i backup, utilizzando i parametri:

`-y`

Obbligatorio.

Rimuove Resource Monitoring Tool da questo computer. Deve essere specificato tre volte (`-y-y-y`) per confermare.

`-m`

Obbligatorio per disinstallare il server RMT.

Rimuove il server RMT.

`-a`

Obbligatorio per disinstallare l’agente.

Rimuove l’agente di Resource Monitoring Tool, se installato.

`-k`

Facoltativo.

Non copia i backup nella directory `logs-temp`.

`-g`

Facoltativo.

Non copia i log nella directory `logs-temp`.

## Chi può farlo

Per disinstallare Resource Monitoring Tool, devi disporre di tutti gli elementi seguenti:

- Autorizzazioni di amministratore sul computer in cui desideri installare Resource Monitoring Tool.
- Ruolo del sito Amministratore di Tableau Server.
- Account di amministratore per Resource Monitoring Tool.