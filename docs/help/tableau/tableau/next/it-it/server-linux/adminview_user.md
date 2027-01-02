---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6ed105a9bdc9441b1d7bda67d8a9801f747546604eb591a47934fb834e225ac6
title: Azioni per utente specifico
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/server-linux/adminview_user.md
canonical_url: https://help.tableau.com/v0.0/server-linux/it-it/adminview_user.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 836008e409d0a9491c8194cf2a234f9da8c2cf79cc7dc27f7d79909f58b0a87a
description: Use the Actions by Specific User view to see how an individual user works in Tableau Server.
---
[Passa al contenuto principale](#main-content)

# Azioni per utente specifico

La vista Azioni per utente specifico fornisce una panoramica sul funzionamento dei singoli utenti nell’installazione Tableau Server. Puoi filtrare la vista per nome utente, azioni e intervallo di tempo. Gli amministratori del server nelle installazioni multisito possono filtrare per sito.

![La visualizzazione mostra le azioni compiute da un utente sul server nell'ultima settimana, con linee distinte per ogni tipo di azione, tra cui accesso e interazioni, pubblicazioni e download e sottoscrizioni.](/tableau/next/it-it/server-linux/it-it/Img/adminview_user_specific.png)

Fino a tre gruppi diversi di linee temporali mostrano come un utente selezionato utilizza Tableau Server in un intervallo di tempo specificato (l’impostazione predefinita corrisponde agli ultimi 7 giorni). Se non sono state selezionate azioni per un particolare gruppo, o se non sono state intraprese azioni, il gruppo non viene visualizzato. I gruppi possibili sono:

- Accesso e interazione: consente di accedere alle attività, visualizzare l’accesso e l’utilizzo delle origini dati. Ossia, ogni interazione con un’origine dati da parte dell’utente selezionato, compresi gli aggiornamenti degli estratti programmati da quell’utente, o l’utente che accede a una cartella di lavoro associata a quella origine dati.
- Pubblica e scarica: mostra la pubblicazione e il download di flussi, cartelle di lavoro e origini dati.
- Sottoscrizioni: mostra il conteggio delle e-mail di sottoscrizione inviate per le cartelle di lavoro e le viste. Mostra anche i conteggi delle esecuzioni dei flussi.

Un grafico a barre nella parte inferiore della vista mostra gli elementi utilizzati dall’utente selezionato.

Utilizza la legenda in basso per visualizzare un sottoinsieme delle azioni visualizzate. Fai clic su una singola azione per evidenziare la linea per l’azione oppure **Ctrl+Clic** su più azioni per evidenziarne più di una. Per cancellare la selezione e visualizzare tutte le azioni selezionate, fai clic su qualsiasi azione nella legenda.