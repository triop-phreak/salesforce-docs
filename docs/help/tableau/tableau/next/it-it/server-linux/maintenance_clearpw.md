---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2bc79d36b5fae891f8576078eb8d221dfd24e1d8734d9d4d71ce90f33fe4c933
title: Cancellare le password di connessione dati salvate
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/server-linux/maintenance_clearpw.md
canonical_url: https://help.tableau.com/v0.0/server-linux/it-it/maintenance_clearpw.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9a2e0cc1215f9eacadab25a68092dd0cf72ec2e2334c8e603c7fd9640e607b57
description: Clear saved data connection passwords for all Tableau Server users.
---
[Passa al contenuto principale](#main-content)

# Cancellare le password di connessione dati salvate

In qualità di amministratore del server, se consenti agli utenti di salvare le password dell’origine dati, gli utenti possono salvare le password dell’origine dati tra più sessioni e in browser diversi in modo che non venga loro richiesto di specificare le credenziali ogni volta che si connettono a un’origine dati.

È possibile reimpostare le password dell’origine dati per tutti gli utenti di Tableau Server. In questo modo si forza l’accesso alle origini dati alla successiva visita di una vista che richiede l’autenticazione del database. Gli utenti del server possono inoltre cancellare le password di connessione dati salvate singolarmente utilizzando la pagina [Preferenze utente](https://help.tableau.com/current/pro/desktop/it-it/useracct.htm) .

### Per cancellare le password di connessione dati salvate per tutti gli utenti del server:

1. In un server con un unico sito, fai clic su Impostazioni\> Generale. In un server con più siti, fai clic su Gestisci tutti i siti, quindi su Impostazioni > Generale.
    
    ![Scheda Generale della pagina delle impostazioni del sito Tableau.](/tableau/next/it-it/server-linux/it-it/Img/maintenance1a.png)
2. In Credenziali salvate, fai clic su Cancella tutte le credenziali salvate.
    
    ![Impostazioni delle Credenziali salvate con il pulsante per cancellare tutte le credenziali salvate evidenziato.](/tableau/next/it-it/server-linux/it-it/Img/maintenance5.png)