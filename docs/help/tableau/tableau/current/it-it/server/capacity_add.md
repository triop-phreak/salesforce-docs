---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: db6b3d7c5928e9e5806f561557ed0c1640b06e8784a8a20726ab67042d34b4e4
title: Aggiungi capacità a Tableau Server
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/capacity_add.md
canonical_url: https://help.tableau.com/current/server/it-it/capacity_add.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c4672229c2b8243b42baa96b505df2409f989209cdad9871ebd919372a286a37
description: Add user or core capacity to Tableau Server by activating a new product key with existing keys.
---
[Passa al contenuto principale](#main-content)

# Aggiungi capacità a Tableau Server

Potresti dover aggiungere capacità all’installazione di Tableau Server per consentire di aumentare il numero di utenti (se disponi di una licenza basata su utenti) o il numero di core (se disponi di una licenza basata su core).

Tableau fornirà un nuovo codice prodotto che aggiunge capacità all’installazione esistente di Tableau Server. Devi attivare questa chiave e utilizzarla insieme ai codici prodotto esistenti per ottenere la capacità combinata. Ogni funzionalità (ad esempio, "Data Management") e tipo di licenza (ad esempio, "Explorer") richiede un codice. Per maggiori informazioni sul rapporto tra codici e licenze, consulta [Elenco licenze tsm](https://help.tableau.com/current/server/it-it/cli_licenses_tsm.htm#TSMLicenseList).

Segui i passaggi elencati in seguito per aggiungere un codice prodotto a Tableau Server.

Se Tableau Server non è connesso a Internet, devi eseguire un’attivazione offline. Consulta [Attivare Tableau Server offline](https://help.tableau.com/current/server/it-it/activate_off.htm).

**Nota:** se hai eseguito l’upgrade a Tableau Server 2021.1 o versione successiva, non è più necessario riavviare Tableau Server quando si aggiunge capacità. Per maggiori informazioni, consulta [Gestione delle licenze senza tempi di inattività](https://help.tableau.com/current/server/it-it/license_zero_downtime.htm).

1. Se il computer in cui è in esecuzione Tableau Server è stato configurato per connettersi a Internet tramite un proxy di inoltro, segui la procedura descritta nell’argomento [Configurare le operazioni del codice prodotto con il proxy di inoltro](https://help.tableau.com/current/server/it-it/activate_proxy.htm) prima di continuare.
2. Apri TSM in un browser:
    
    `https://<tsm-computer-name>:8850`
3. Fai clic su Gestione licenze nella scheda Configurazione, quindi su Attiva licenza:
    
    ![Pagina di configurazione delle licenze che visualizza un elenco delle licenze di Tableau Server e le relative date di scadenza.](/tableau/current/it-it/server/it-it/Img/licensing.png)
4. Immetti o incolla il nuovo codice prodotto e fai clic su **Attiva**:
    
    ![Popup di attivazione della licenza con un campo per immettere un codice prodotto di Tableau Server di 20 cifre.](/tableau/current/it-it/server/it-it/Img/license-activate02_tsm.png)
5. Dopo aver attivato la licenza, ti potrebbe essere chiesto di registrarti a Tableau. Nella pagina Registrazione inserisci i tuoi dati nei campi e fai clic su Registrati.
    
    ![Fase di registrazione della procedura guidata di attivazione di Tableau Server, con campi obbligatori per l’inserimento delle informazioni di contatto, delle informazioni aziendali e dei dettagli sulla regione.](/tableau/current/it-it/server/it-it/Img/install_02_register.png)

1. Se il computer in cui è in esecuzione Tableau Server è stato configurato per connettersi a Internet tramite un proxy di inoltro, segui la procedura descritta nell’argomento [Configurare le operazioni del codice prodotto con il proxy di inoltro](https://help.tableau.com/current/server/it-it/activate_proxy.htm) prima di continuare.
2. Copia il codice prodotto sul computer.
3. Esegui questo comando:
    
    `tsm licenses activate --license-key <license key>`
4. Dopo aver attivato la licenza, potresti dover registrarti a Tableau. Per farlo, crea un file di registrazione e poi passalo come opzione con il comando `tsm register`.
    
    1. Genera un modello che puoi modificare eseguendo il comando:
        
        `tsm register --template > /path/to/<registration_file>.json`
    2. Modifica il file modello per creare il file di registrazione completo.
        
        Ecco un esempio di un file di registrazione nel formato richiesto:
        
        {
         "zip" : "97403",
         "country" : "USA",
         "city" : "Springfield",
         "last\_name" : "Simpson",
         "industry" : "Energy",
         "eula" : "yes",
         "title" : "Safety Inspection Engineer",
         "phone" : "5558675309",
         "company" : "Example",
         "state" : "OR",
         "department" : "Engineering",
         "first\_name" : "Homer",
         "email" : "homer@example.com"
        }
    3. Dopo aver salvato le modifiche al file, passalo con l’opzione `--file` per registrare Tableau Server:
        
        `tsm register --file /path/to/<registration_file>.json`
        
        Ad esempio:
        
        `tsm register --file C:\Users\mwatson\Documents\tableau-reg-file.json`