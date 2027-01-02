---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9c98c255440f211283eecde635a2486ba74eb7411700db7d16706ac133fed1ce
title: Distribuzione di Tableau Desktop e Tableau Prep Builder
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/blueprint/bp_client_software.md
canonical_url: https://help.tableau.com/current/blueprint/it-it/bp_client_software.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d3013aa1b24939a9a45c2705aa7a9d387641fe0a068a9e46441d9ba9c84100cb
description: Blueprint guidance on deploying Tableau Desktop and Prep Builder to Creator-licensed users.
---
[Passa al contenuto principale](#main-content)

# Distribuzione di Tableau Desktop e Tableau Prep Builder

> [!TIP]
> 
> Questo contenuto fa parte di Tableau Blueprint, un framework di valutazione della maturità che ti consente di approfondire e migliorare l’utilizzo dei dati nella tua organizzazione per aumentarne un impatto. Per iniziare il tuo percorso, esegui la [valutazione](https://www.tableau.com/en-us/learn/webinars/tableaus-blueprint-self-assessment) (in inglese).

Gli amministratori distribuiranno e installeranno [Tableau Desktop e Tableau Prep Builder](https://help.tableau.com/current/desktopdeploy/it-it/desktop_deploy_automate.htm) per gli utenti con licenza Creator.Se scegli di creare un file di installazione in forma di pacchetto, sarà possibile personalizzare l’installazione ed evitare di visualizzare messaggi per l’utente finale durante l’installazione.Installando Tableau Desktop o Tableau Prep Builder su un computer Windows o Mac, vengono installati i driver predefiniti per la connettività del database.Per un elenco completo dei driver predefiniti, consulta la sezione [Prima dell’installazione](https://help.tableau.com/current/desktopdeploy/it-it/desktop_deploy_intro.htm).Se preferisci evitare di installare alcuni o tutti questi driver, puoi personalizzare l’elenco dal riquadro Personalizza del programma di installazione di Tableau Desktop.Se sono necessari [driver aggiuntivi](http://tableau.com/it-it/support/drivers) oltre a quelli predefiniti, dovranno essere installati su ciascun computer.

Il supporto di desktop virtuali consente di ottimizzare le installazioni di Tableau sui desktop virtuali non permanenti o sui computer dei quali si ricrea l’immagine regolarmente.Se si attiva il supporto di desktop virtuali, dopo un periodo prestabilito verranno automaticamente disattivati i codici prodotto delle licenze di Tableau e la gestione delle licenze basata sull’accesso, se Tableau Desktop o Tableau Prep Builder non riescono a connettersi a un servizio di Tableau in hosting che conferma la validità della licenza.Non è quindi necessario aggiornare o disattivare, quando si utilizzano i codici prodotto delle licenze di Tableau o la gestione delle licenze basata sull’accesso.Nel caso dei desktop che utilizzano codici prodotto delle licenze di Tableau è necessario connettersi periodicamente a Internet.I desktop virtuali con gestione delle licenze basata sull’accesso devono poter comunicare con Tableau Server.Per maggiori informazioni, consulta [Configurare il supporto di desktop virtuali](https://help.tableau.com/current/desktopdeploy/it-it/desktop_deploy_license_deactivate.htm).

PROCEDURA CONSIGLIATA SUGGERITA:

Consigliamo vivamente di utilizzare la gestione delle licenze basata sull’accesso per ridurre gli errori in fase di attivazione, migliorare l’esperienza con il desktop virtuale ed eliminare la necessità di gestire i codici prodotto.  

Quando si utilizza la gestione delle licenze basata sull’accesso, in Tableau Server è possibile visualizzare l’utilizzo di Tableau Desktop con una vista amministrativa predefinita.Se si utilizzano i codici prodotto, è possibile impostare e configurare il reporting per le licenze di Tableau Desktop seguendo le istruzioni riportate nella sezione [Configurare il reporting per le licenze di Tableau Desktop](https://help.tableau.com/current/desktopdeploy/it-it/desktop_deploy_reporting_admin.htm) e continuare con la configurazione del server come indicato nella sezione relativa alla registrazione delle licenze.