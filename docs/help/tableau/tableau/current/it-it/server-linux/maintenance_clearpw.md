---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d7f257c66989389f61347fc566e8e29b634cf14b4ec9b2c510e5546eda5beb78
title: Cancellare le password di connessione dati salvate
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/maintenance_clearpw.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/maintenance_clearpw.htm
source_site: help.tableau.com
content_type: documentation
content_hash: de0735cfd9719ee730cbc1388ea1182ae28bc873f6eff7d707ab1890e378121b
description: Clear saved data connection passwords for all Tableau Server users.
---
[Passa al contenuto principale](#main-content)

# Cancellare le password di connessione dati salvate

In qualità di amministratore del server, se consenti agli utenti di salvare le password dell’origine dati, gli utenti possono salvare le password dell’origine dati tra più sessioni e in browser diversi in modo che non venga loro richiesto di specificare le credenziali ogni volta che si connettono a un’origine dati.

È possibile reimpostare le password dell’origine dati per tutti gli utenti di Tableau Server. In questo modo si forza l’accesso alle origini dati alla successiva visita di una vista che richiede l’autenticazione del database. Gli utenti del server possono inoltre cancellare le password di connessione dati salvate singolarmente utilizzando la pagina [Preferenze utente](https://help.tableau.com/current/pro/desktop/it-it/useracct.htm) .

### Per cancellare le password di connessione dati salvate per tutti gli utenti del server:

1. In un server con un unico sito, fai clic su Impostazioni\> Generale. In un server con più siti, fai clic su Gestisci tutti i siti, quindi su Impostazioni > Generale.
    
    ![Scheda Generale della pagina delle impostazioni del sito Tableau.](/tableau/current/it-it/server-linux/it-it/Img/maintenance1a.png)
2. In Credenziali salvate, fai clic su Cancella tutte le credenziali salvate.
    
    ![Impostazioni delle Credenziali salvate con il pulsante per cancellare tutte le credenziali salvate evidenziato.](/tableau/current/it-it/server-linux/it-it/Img/maintenance5.png)