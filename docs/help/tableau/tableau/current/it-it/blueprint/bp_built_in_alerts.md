---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 67f768cb89d2f63470e4c3c057c273656f9dff2288dde0f36e94a637401afee1
title: Avvisi integrati
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/blueprint/bp_built_in_alerts.md
canonical_url: https://help.tableau.com/current/blueprint/it-it/bp_built_in_alerts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5ee8010cb7740a18fdbecef4eaea50ceaac2015fb1bfa9d998eea8d3eb9c2451
description: Blueprint overview of built-in Tableau Server and Cloud alerts for process and service health.
---
[Passa al contenuto principale](#main-content)

# Avvisi integrati

> [!TIP]
> 
> Questo contenuto fa parte di Tableau Blueprint, un framework di valutazione della maturità che ti consente di approfondire e migliorare l’utilizzo dei dati nella tua organizzazione per aumentarne un impatto. Per iniziare il tuo percorso, esegui la [valutazione](https://www.tableau.com/en-us/learn/webinars/tableaus-blueprint-self-assessment) (in inglese).

## Tableau Server

Se i processi di Tableau Server si interrompono, l’esecuzione dell’applicazione ne risentirà o addirittura verrà interrotta, in base a quale processo si interrompe. Nella fase di installazione e configurazione ([Windows](https://help.tableau.com/current/server/it-it/install_config_top.htm) | [Linux](https://help.tableau.com/current/server-linux/it-it/install_config_top.htm)), Tableau Server viene [configurato con un server SMTP di posta elettronica](https://help.tableau.com/current/server/it-it/config_smtp.htm) per inviare ai contatti della lista di distribuzione specificati comunicazioni relative [agli avvisi e agli errori di sistema](https://help.tableau.com/current/server/it-it/email.htm). Quando gli avvisi di sistema sono abilitati, riceverai via email notifiche relative al fatto che i processi siano attivi o meno, oltre che ai casi di failover e ai limiti di spazio sull’unità. Di seguito trovi le impostazioni consigliate.

![Finestra di dialogo per la configurazione delle notifiche e-mail per gli eventi del server.](/tableau/current/it-it/blueprint/it-it/Img/bp_built_in_alerts.png)

PROCEDURA CONSIGLIATA SUGGERITA:

Abilita il monitoraggio dell’integrità del sistema in Tableau Services Manager, per sapere quali processi sono attivi a quali no e per ricevere informazioni sui casi di failover, report delle licenze e dati relativi allo spazio su disco. Per le notifiche, utilizza un gruppo di distribuzione di e-mail per gli amministratori, anziché indirizzi e-mail personali. Se utilizzi [Resource Monitoring Tool](https://help.tableau.com/current/server/it-it/rmt-intro.htm), tieni sincronizzate le soglie.

## Tableau Cloud

Gli amministratori del sito Tableau Cloud devono iscriversi agli aggiornamenti di [Salesforce Trust](https://status.salesforce.com/products/tableau) per ricevere notifiche via e-mail o SMS quando in Tableau viene creato, aggiornato o risolto un caso. È possibile visitare in qualsiasi momento la pagina di [Salesforce Trust](https://status.salesforce.com/products/tableau) per visualizzare lo stato del sistema.

In caso di errori durante l’aggiornamento dell’estrazione, l’amministratore del sito Tableau Cloud deve consentire a Tableau Cloud di inviare comunicazioni via e-mail al proprietario di un’origine dati se l’aggiornamento pianificato dell’estrazione non viene completato correttamente. Il proprietario dell’origine dati può quindi disattivare singolarmente le e-mail nelle impostazioni del proprio account. Per ulteriori informazioni, consulta la sezione [Avvisare quando l’aggiornamento dell’estrazione non va a buon fine](https://help.tableau.com/current/online/it-it/to_refresh_enable_emails.htm). Per le origini dati aggiornate tramite Tableau Bridge, le notifiche possono variare. Per maggiori informazioni, consulta [Gestire gli avvisi e-mail per Bridge](https://help.tableau.com/current/online/it-it/to_bridge_alerts.htm).