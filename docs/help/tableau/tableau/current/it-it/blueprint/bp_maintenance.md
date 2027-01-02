---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ff0ff00312b3cd71018c859ee84ae86ecd11f857dcd2ba39d3f8d6d76debc76e
title: Manutenzione di Tableau
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/blueprint/bp_maintenance.md
canonical_url: https://help.tableau.com/current/blueprint/it-it/bp_maintenance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: be3266622ea25216b009e48e754a571ebb4763023db32dea40dfb7ad76775df8
description: Blueprint overview of regular maintenance activities that keep a Tableau deployment running smoothly.
---
[Passa al contenuto principale](#main-content)

# Manutenzione di Tableau

> [!TIP]
> 
> Questo contenuto fa parte di Tableau Blueprint, un framework di valutazione della maturità che ti consente di approfondire e migliorare l’utilizzo dei dati nella tua organizzazione per aumentarne un impatto. Per iniziare il tuo percorso, esegui la [valutazione](https://www.tableau.com/en-us/learn/webinars/tableaus-blueprint-self-assessment) (in inglese).

Via via che il ricorso all’analisi aumenta all’interno dell’organizzazione, Tableau diventerà indispensabile per le decisioni aziendali basate sui dati. Con una manutenzione regolare la tua distribuzione di Tableau sarà sempre in ottime condizioni; il monitoraggio dei dati è essenziale per molte decisioni riguardanti la manutenzione.

Potrai rendere operativi i processi di gestione delle modifiche per supportare un utilizzo più intenso dell’analisi, con ottimizzazione delle prestazioni, test del carico e programmazione della capacità per Tableau Server. Gli upgrade di Tableau Server e di Tableau Cloud devono essere pianificati ed eseguiti insieme ai piani di comunicazione, formazione e assistenza, per passare a una nuova versione di Tableau.

## Tableau Server

Gli amministratori di Tableau Server controlleranno le condizioni del server, ne analizzeranno e monitoreranno l’attività, gestiranno le attività pianificate ed eseguiranno altre attività di manutenzione. Le attività di manutenzione di Tableau Server sono elencate nella tabella seguente:

<table class="table--plain"><thead><tr><th><p>Attività</p></th><th><p>Descrizione</p></th><th><p>Con</p></th><th><p>Frequenza</p></th></tr></thead><tbody><tr><td><p>Sincronizzazione Active Directory</p></td><td><p>Sincronizza i gruppi di Active Directory</p></td><td><p>Impostazioni di Tableau Server</p></td><td><p>Ogni giorno</p></td></tr><tr><td><p>Backup dell’ambiente di produzione</p></td><td><p>Crea una copia dei contenuti e delle impostazioni all’esterno del cluster di Tableau Server, che viene conservata per sette giorni</p></td><td><p>TSM CLI</p></td><td><p>Ogni giorno</p></td></tr><tr><td><p>Ripristino delle condizioni di produzione nell’ambiente di test</p></td><td><p>Riporta l’ambiente di test allo stato attuale dell’ambiente di produzione</p></td><td><p>TSM CLI</p></td><td><p>Prima di un test di carico, di provare un upgrade o di partecipare al programma beta</p></td></tr><tr><td><p>Manutenzione del database /</p><p>Pulizia del file di log</p></td><td><p>Rimuove e archivia i file di log, i file temporanei e le righe dalla tabella http_requests nel database PostgreSQL di Tableau Server</p></td><td><p>TSM CLI</p></td><td><p>Ogni mese</p><p>&nbsp;</p></td></tr><tr><td><p>Test di carico /<br>Pianificazione della capacità</p></td><td><p>Permette di capire quale sia la capacità del tuo Tableau Server rispetto all’ambiente, ai dati, al carico di lavoro e al profilo di utilizzo</p></td><td><p>TabJolt (solo Windows)</p></td><td><p>Ogni tre mesi</p></td></tr><tr><td><p>Gestione delle risorse</p></td><td><p>Archivia i contenuti non aggiornati a cui non si accede da 180 giorni</p></td><td><p>Vista amministratore</p></td><td><p>Da due a quattro volte all’anno, prima di un upgrade</p></td></tr><tr><td><p>Upgrade</p></td><td><p>Procedura che consente di valutare nuove versioni e pianificare/eseguire l’upgrade</p></td><td><p>TSM CLI</p></td><td><p>Frequenza concordata tra sponsor e team di progetto</p></td></tr></tbody></table>

## Tableau Cloud

Tra i vantaggi di Tableau Cloud c’è il fatto che la manutenzione viene svolta da Tableau, perché è una piattaforma di analisi SaaS. Le attività di manutenzione necessarie sono quindi ridotte al minimo:

<table class="table--plain"><colgroup><col style="width: 135px;"><col style="width: 460px;"><col style="width: 83px;"><col></colgroup><thead><tr><th><p>Attività</p></th><th><p>Descrizione</p></th><th><p>Con</p></th><th><p>Frequenza</p></th></tr></thead><tbody><tr><td><p>Gestione dei contenuti inutilizzati</p></td><td><p>Archivia i contenuti non aggiornati a cui non si accede da 180 giorni</p></td><td><p>Vista amministratore</p></td><td><p>Da due a quattro volte all’anno</p></td></tr><tr><td><p>Upgrade dei client</p></td><td><p>Procedura che consente di valutare nuove versioni e pianificare/eseguire l’upgrade del client</p></td><td><p>Test dei client</p></td><td><p>Secondo i programmi di rilascio</p></td></tr></tbody></table>

## Altri articoli in questa sezione