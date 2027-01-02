---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d32fa642743d43d725a2e71dc7ecec8fc9d36550d141f609951caea8795c61c3
title: Importare utenti
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/online/users_import.md
canonical_url: https://help.tableau.com/v0.0/online/it-it/users_import.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b743fb75dbba334a922030d74d927caef51a46a4c3345d641b1bd1bbc18af292
description: Import users to a Tableau Cloud site from a CSV file.
---
[Passa al contenuto principale](#main-content)

# Importare utenti

Per automatizzare il processo di aggiunta degli utenti a un sito, puoi creare un file CSV contenente informazioni sugli utenti e quindi importare il file. Quando importi il file CSV, specifichi anche il tipo di autenticazione degli utenti.

Questo argomento è destinato agli amministratori dei siti e illustra come importare gli utenti in un sito specifico. Per informazioni su come importare utenti a livello di tenant in Tableau Cloud Manager come amministratore cloud, consulta [Gestire gli utenti con Tableau Cloud Manager](https://help.tableau.com/v0.0/online/it-it/cloud_manager_users.htm).

**Nota:** questo argomento contiene i passaggi per l’importazione, presupponendo che tu abbia già stato creato il file CSV. Se non hai ancora creato il file, consulta le [Linee guida per l’importazione di file CSV](https://help.tableau.com/v0.0/online/it-it/csvguidelines.htm) per un elenco dei requisiti di formato dei file e delle opzioni di importazione.

## Aggiungere utenti da un file CSV

1. Una volta effettuato l’accesso al sito Tableau Cloud, seleziona **Utenti**.
2. Fai clic su Aggiungi utenti, quindi su Importa utenti da file.
    
    ![Un amministratore del sito può aggiungere utenti tramite e-mail o importandoli da un file.](/tableau/next/it-it/online/it-it/Img/users_add_online.png)
    
    Le opzioni disponibili nella finestra di dialogo Importa utenti dipendono dal modo in cui gli utenti accedono al sito.
3. Se non hai ancora creato o abilitato una configurazione di autenticazione sul sito, vai alla fase successiva.
    
    Se sul sito è creata o abilitata una configurazione di autenticazione, puoi selezionare un metodo di autenticazione per i nuovi utenti.
    
    - Seleziona il metodo di autenticazione se hai creato e abilitato l'autenticazione Google, OIDC, SAML o Salesforce e desideri che gli utenti importati accedano a Tableau Cloud tramite quel provider di identità esterno (IdP).
    - Seleziona Tableau con MFA se desideri che questi utenti abbiano il nome utente predefinito (indirizzo e-mail) e l’autenticazione della password.
4. In Nome file, fai clic su Sfoglia, seleziona il file CSV e fai clic su **Apri**.
5. Per visualizzare le informazioni relative a un account, seleziona Visualizza dettagli.
    
    Per continuare, fai clic su Importa utenti, quindi su Esci nella finestra di dialogo finale.
    
    Se nel sito Tableau Cloud è già presente un utente e il file di importazione definisce un ruolo di sito diverso per l’utente, all’utente verrà assegnato il nuovo ruolo del sito definito nel file CSV, anche se è più restrittivo rispetto al ruolo del sito corrente. Ciò riguarda anche gli amministratori dei siti esistenti.