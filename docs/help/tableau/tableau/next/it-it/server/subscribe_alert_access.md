---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d0101279636fc5d7d3302769eb6c15223e01c7b4cd19cadc20b5bebf11726dc2
title: Garantire l’accesso alle sottoscrizioni e agli avvisi basati su dati
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/server/subscribe_alert_access.md
canonical_url: https://help.tableau.com/v0.0/server/it-it/subscribe_alert_access.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 55c3360b3b5f8ee58c82695c5479bf34a1cbee63f10e1b11d63584230a3ad87e
description: Ensure users can access subscriptions and data-driven alerts.
---
[Passa al contenuto principale](#main-content)

# Garantire l’accesso alle sottoscrizioni e agli avvisi basati su dati

Per assicurarti che gli utenti visualizzino i pulsanti Sottoscrivi e Avviso nella barra degli strumenti di Tableau Server e possano ricevere messaggi e-mail correlati, esegui le operazioni seguenti:

- **Configura SMTP e le notifiche degli eventi su Tableau Server**: consulta [Configurare un sito per le sottoscrizioni](https://help.tableau.com/v0.0/server/it-it/subscribe.htm).
- **Verifica che gli utenti dispongano di un indirizzo e-mail in** Tableau Server: gli utenti possono aggiornare il loro indirizzo e-mail nella [pagina delle impostazioni dell’account](http://onlinehelp.tableau.com/current/pro/desktop/it-it/useracct.htm).
- **Incorpora le credenziali del database o non richiederle**: per inviare in una vista via e-mail, Tableau Server deve accedere ai dati senza l’intervento dell’utente. A tale scopo, è possibile utilizzare una cartella di lavoro con credenziali del database incorporate, un’origine dati Tableau Server o dati che non richiedono credenziali, ad esempio un file incluso nella cartella di lavoro in fase di pubblicazione.
- **Assicurati che gli utenti possano accedere alle cartelle di lavoro e alle viste necessarie**: l’accesso alle cartelle di lavoro e alle viste del server è controllato dall’autorizzazione Visualizza. Per ricevere immagini del contenuto nei messaggi e-mail, gli utenti devono inoltre disporre dell’autorizzazione Scarica immagine/PDF . Per maggiori informazioni, consulta [Autorizzazioni](https://help.tableau.com/v0.0/server/it-it/permissions.htm#permissioncapabilities).
- **Evita l’autenticazione attendibile per le viste incorporate**: se utilizzi i ticket con restrizioni (predefiniti) per eseguire il rendering di una vista incorporata, i pulsanti Sottoscrivi e Avviso non vengono visualizzati.
    
    (Solo avvisi) Assicurati che gli utenti possano accedere alle origini dati pubblicate con le funzionalità di visualizzazione e connessione.