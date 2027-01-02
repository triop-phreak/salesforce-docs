---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3c9336297257625404ec395bf4f2abbd70630fbf204960b85ba2143b3080ee23
title: Creare un gruppo locale
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/groups_create_local.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/groups_create_local.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fb901533d78972c9c77d0feb206c0dea7eb7fcce212f65d2fc158fe317c6dbf3
description: Create a local group and optionally grant a minimum site role on sign in.
---
[Passa al contenuto principale](#main-content)

# Creare un gruppo locale

I gruppi locali vengono creati utilizzando il sistema di gestione utenti interno di Tableau Server. Dopo aver creato un gruppo, puoi aggiungere e rimuovere utenti, nonché impostare un ruolo minimo sul sito da concedere agli utenti del gruppo al momento dell’accesso.

1. In un sito, fai clic su **Gruppi**, quindi su Gruppo locale.
    
    ![Finestra di dialogo per la creazione di un nuovo gruppo di directory locale o attivo.](/tableau/current/it-it/server-linux/it-it/Img/grantrole_atgroup.png)
2. Digita un nome per il gruppo.
3. Per impostare un ruolo minimo sul sito per il gruppo, seleziona Concedi ruolo all’accesso e seleziona un ruolo minimo sul sito dall’elenco a discesa.
    
    ![Modulo di creazione Nuovo gruppo locale.](/tableau/current/it-it/server-linux/it-it/Img/grant_localgroup.png)
4. Fai clic su Crea.

## Appartenenza ai gruppi dinamica con le asserzioni

A partire da Tableau Server 2024.2, se hai configurato l’autenticazione SAML o utilizzi le app connesse a Tableau per incorporare i flussi di lavoro, puoi controllare dinamicamente l’appartenenza ai gruppi tramite le asserzioni. Una volta configurata, in fase di esecuzione durante l’autenticazione degli utenti, Tableau riceve l’asserzione e quindi valuta l’appartenenza ai gruppi e quindi il contenuto le cui autorizzazioni dipendono da tali gruppi. Gli utenti vengono assegnati al gruppo in base all’asserzione e l’appartenenza è effettiva solo se gli utenti hanno effettuato l’accesso.

Il processo per controllare dinamicamente l’appartenenza ai gruppi tramite le asserzioni richiede 1) l’abilitazione dell’impostazione e 2) la verifica che le attestazioni di appartenenza ai gruppi siano incluse nelle asserzioni.

**Nota:** gli utenti aggiunti dinamicamente tramite asserzioni non vengono visualizzati come utenti in Tableau Server.

### Fase 1. Attivare l’impostazione

Questa funzionalità prevede due impostazioni, una a livello di server e una a livello di sito. L’impostazione a livello di sito può essere attivata solo se prima è stata abilitata l’impostazione a livello di server. Valuta la possibilità di attivare l’impostazione a livello di sito se hai configurato SAML del sito o app connesse.

Per motivi di sicurezza, l’appartenenza ai gruppi viene convalidata in un flusso di lavoro di autenticazione solo se l’impostazione è attivata.

1. Accedi a Tableau Server e passa alla pagina Impostazioni.
    
    **Nota:** per un server multi-sito, passa alla pagina Impostazioni per tutti i siti.
2. Sotto l’intestazione Asserzioni per l’appartenenza ai gruppi, seleziona la casella di controllo Consenti le asserzioni di gruppo per abilitare l’appartenenza ai gruppi tramite asserzioni SAML o JWT.
    
    ![](/tableau/current/it-it/server-linux/it-it/Img/abac_assertions_setting_server.png)
3. (Facoltativo) Se hai configurato SAML del sito o app connesse a livello di sito, procedi come segue:
    
    1. Passa al sito, vai alla pagina Impostazioni, quindi sotto l’intestazione Asserzioni per l’appartenenza ai gruppi, seleziona la casella di controllo Consenti le asserzioni di gruppo per abilitare l’appartenenza ai gruppi tramite asserzioni SAML o JWT.
    2. Seleziona la casella di controllo del tipo di asserzione applicabile da abilitare.

Per maggiori informazioni sulle impostazioni, consulta uno dei seguenti argomenti:

- A livello di server: [Impostazioni del server (Generale e Personalizzazione)](https://help.tableau.com/current/server-linux/it-it/maintenance_set.htm)
- A livello di sito: [Informazioni di riferimento su Impostazioni del sito](https://help.tableau.com/current/server-linux/it-it/sites_add.htm)

### Fase 2. Verificare che le attestazioni di appartenenza ai gruppi siano incluse nell’asserzione

Per specificare l’appartenenza ai gruppi, è necessario includere due attestazioni di appartenenza ai gruppi personalizzate nella rispettiva asserzione SAML, OIDC o JWT. Le due attestazioni di appartenenza ai gruppi personalizzate sono:

- Gruppo: `https://tableau.com/groups`
- Nomi dei gruppi: questi nomi devono corrispondere esattamente ai nomi dei gruppi locali in Tableau Server.

Ad esempio per le asserzioni, consulta una delle seguenti sezioni:

- [Appartenenza ai gruppi dinamica con asserzioni SAML](https://help.tableau.com/current/server-linux/it-it/saml_requ.htm#assertions)
- App connesse - Trust diretto: [Token JWT di esempio](https://help.tableau.com/current/server-linux/it-it/connected_apps_direct.htm#example)