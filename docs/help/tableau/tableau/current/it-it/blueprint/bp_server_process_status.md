---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4b810e1d291224cf3cb4efd3f3a0b8825e6e073379fa417e7c03b6523bbbad8c
title: Stato dei processi di Tableau Server
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/blueprint/bp_server_process_status.md
canonical_url: https://help.tableau.com/current/blueprint/it-it/bp_server_process_status.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 62afd22f44a115af5f7d5301e994a98bb5804273157957cb0234b07a35d56ff0
description: Blueprint reference for interpreting Tableau Server process statuses such as Active, Busy, and Passive.
---
[Passa al contenuto principale](#main-content)

# Stato dei processi di Tableau Server

> [!TIP]
> 
> Questo contenuto fa parte di Tableau Blueprint, un framework di valutazione della maturità che ti consente di approfondire e migliorare l’utilizzo dei dati nella tua organizzazione per aumentarne un impatto. Per iniziare il tuo percorso, esegui la [valutazione](https://www.tableau.com/en-us/learn/webinars/tableaus-blueprint-self-assessment) (in inglese).

Nota: questo argomento si riferisce solo a Tableau Server.

Quando Tableau Server funziona correttamente, nella maggior parte dei casi i processi saranno visualizzati come attivi, occupati o passivi (repository). L’elenco seguente mostra i possibili stati di un processo:

- Attivo: il processo funziona come previsto. Consulta la sezione Archivio file in [Risoluzione dei problemi dei processi del server](https://help.tableau.com/current/server/it-it/service_status_troubleshoot.htm) per i dettagli sui possibili stati attivi.

- Occupato: il processo sta svolgendo delle attività. Per ulteriori informazioni, consulta le sezioni Archivio file e Repository in [Risoluzione dei problemi dei processi del server](https://help.tableau.com/current/server/it-it/service_status_troubleshoot.htm).

- Passivo: il repository è in modalità passiva.

- Senza licenza: il processo è privo di licenza.

- Inattivo: il processo non è attivo. Le implicazioni sono diverse in base al processo.

- Stato non disponibile: Tableau Server non è in grado di determinare lo stato del processo.

Per individuare lo stato dei processi, vai alla [pagina di stato di Tableau Server](https://help.tableau.com/current/server/it-it/service_viewstatus.htm) o alla [pagina di stato di Tableau Services Manager](https://help.tableau.com/current/server/it-it/sign_in_tsm.htm). Queste pagine trattano i processi di Tableau Server e contengono dei link alla documentazione sulla risoluzione dei problemi qualora un processo non venga eseguito come previsto. Passando il puntatore del mouse sull’indicatore di stato di un processo, le informazioni mostrano il nome del nodo e la porta su cui il processo è in esecuzione.  
  
![/var/folders/9n/n72\_qt994kb\_ds5srmg219ld6pmw9\_/T/com.microsoft.Word/WebArchiveCopyPasteTempFiles/1\_updated.png](/tableau/current/it-it/blueprint/it-it/Img/bp_server_process_status_635x369.png)

Dalla versione 2019.3, compreso nella stessa licenza di [Tableau Advanced Management](https://help.tableau.com/current/server/it-it/itm_intro.htm), [Resource Monitoring Tool](https://help.tableau.com/current/server/it-it/rmt-intro.htm) offre una panoramica completa dell’integrità di Tableau Server in un’interfaccia utente basata sul Web per tutte le funzionalità, indicando anche lo stato dei processi. Resource Monitoring Tool interroga la pagina http://{TableauServerUrl}/admin/systeminfo.xml di Tableau Server ogni 15 secondi (per impostazione predefinita) per verificare lo stato. Se il suo stato è offline o non risponde entro 30 secondi per tre intervalli di polling consecutivi, viene registrato un incidente critico. Per ulteriori informazioni, consulta la sezione [Ambiente non accessibile](https://help.tableau.com/current/server/it-it/rmt-incidents-environment-down.htm).

Per l’integrazione con strumenti di monitoraggio esterni, utilizza l’API REST TSM per conoscere lo [stato](https://help.tableau.com/v0.0/api/tsm_api/en-us/docs/tsm-reference.htm#status) di ciascun processo.

PROCEDURA CONSIGLIATA SUGGERITA:

In caso di errore, consulta la sezione [Risoluzione dei problemi dei processi del server](https://help.tableau.com/current/server/it-it/service_status_troubleshoot.htm) nella Guida online e crea un’istantanea del log se devi contattare l’assistenza di Tableau per ulteriore assistenza.