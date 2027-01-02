---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: aaeea78f0a7feee0e476621c016f8d28cc3c91844a4f52734754563454a9b5ef
title: Aggiungere utenti a un sito
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/sites_addusers.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/sites_addusers.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0b5611c24fb3181cbf2f758574e94eefe1e2a8d992f8d030d6d65777897bf08e
description: Add users to a Tableau Cloud site individually or via CSV import.
---
[Passa al contenuto principale](#main-content)

# Aggiungere utenti a un sito

Tutti gli utenti che hanno necessità di accedere a Tableau Server per sfogliare, pubblicare, modificare il contenuto o amministrare il sito devono essere aggiunti come utenti. Gli amministratori dispongono delle opzioni seguenti per aggiungere gli utenti:

- Questo articolo illustrerà in seguito come aggiungere un account utente locale o un account utente da Active Directory.
    
    Puoi inoltre aggiungere utenti importando un gruppo di Active Directory. Consulta [Creare gruppi tramite Active Directory](https://help.tableau.com/current/server-linux/it-it/groups_create_ad.htm).
    
    Per Tableau Server su Linux, tutte le comunicazioni delle directory esterne sono configurate e gestite con un archivio identità LDAP. Nel contesto della sincronizzazione di utenti e gruppi, Tableau Server configurato con l’archivio identità LDAP è equivalente ad Active Directory. Le funzioni di sincronizzazione di Active Directory in Tableau Server funzionano perfettamente con le soluzioni directory LDAP correttamente configurate.
- [Importare utenti](https://help.tableau.com/current/server-linux/it-it/users_import.htm) tramite un file CSV creato utilizzando [Linee guida per l’importazione di file CSV](https://help.tableau.com/current/server-linux/it-it/csvguidelines.htm).

## Accesso in qualità di amministratore del sito per la gestione degli utenti

Per impostazione predefinita gli amministratori dei siti possono aggiungere e rimuovere gli utenti di un sito. Nella pagina Impostazioni del sito gli amministratori del server possono revocare tale funzionalità, in modo che solamente gli amministratori del server possano gestire gli utenti del sito.

> [!TIP]
> 
> **Suggerimento**: i profili amministratore concedono agli utenti non amministratori funzionalità specifiche per la gestione di utenti e gruppi, senza aumentare l’accesso ai contenuti.

Un amministratore del sito può modificare un account utente locale esistente solo se l’amministratore dispone dell’accesso a tutti i siti di cui l’utente è membro. Ad esempio, se Utente1 è un membro dei siti A e B, un amministratore esclusivamente del sito B non può modificare il nome completo di Utente1 o reimpostare la password.

**Nota:** quando si utilizza l’autenticazione locale, se un amministratore del sito è in grado di aggiungere e rimuovere utenti, sarà in grado di verificare se un nome utente è configurato come utente su qualsiasi sito di Tableau Server

## Aggiungere utenti locali a un sito

1. Accedi a Tableau Server in qualità di amministratore e, se possibile, seleziona il sito.
2. Seleziona Utenti. Nella pagina Utenti fai clic su Aggiungi utenti e quindi su Crea nuovo utente.
    
    ![Finestra di dialogo con opzioni per aggiungere nuovi utenti o importare utenti da un file CSV.](/tableau/current/it-it/server-linux/it-it/Img/users1_local.png)
3. Immetti un nome utente. Con l’autenticazione locale, utilizzare un indirizzo e-mail per il nome utente è il modo migliore per evitare collisioni di nomi utente (ad esempio: _lrodriguez@example.com_ anziché _lrodriguez_).
    
    ![Modulo per la creazione di un nuovo account utente.](/tableau/current/it-it/server-linux/it-it/Img/users2_local.png)
    
    I nomi utente non sono sensibili alle maiuscole e minuscole. I caratteri non consentiti nei nomi utente includono il punto e virgola (;) e i due punti (:).
    
    Inoltre, puoi inserire informazioni nei campi seguenti:
    
    - Nome visualizzato: digita un nome visualizzato per l’utente (es. __Laura Rodriguez__).
    - Password: digita una password per l’utente.
    - Conferma password: ripeti la password.
    - E-mail: è facoltativa e può essere aggiunta in un secondo momento nelle impostazioni del profilo utente.
4. Seleziona un ruolo del sito.
    
    Per le definizioni dei ruoli del sito, consulta [Impostare i ruoli sul sito degli utenti](https://help.tableau.com/current/server-linux/it-it/users_site_roles.htm).
5. Fai clic su Crea utente.

## Aggiungere utenti di Active Directory a un sito

Prima di aggiungere degli utenti a un sito, rivedi [Gestione degli utenti nelle distribuzioni con archivi identità esterni](https://help.tableau.com/current/server-linux/it-it/users_manage_ad.htm) per comprendere il modo in cui più domini, denominazioni di dominio, NetBIOS e il formato dei nomi utente di Active Directory influenzino la gestione degli utenti di Tableau.

1. In un sito fai clic su Utenti, quindi su Aggiungi utenti e infine su Utenti Active Directory.
    
    ![Finestra di dialogo per scegliere come aggiungere utenti al sito.](/tableau/current/it-it/server-linux/it-it/Img/users_site_add_AD.png)
2. Immetti uno o più nomi utente (separati da punto e virgola).
    
    Ad esempio: _tdavis; jjohnson; hwilson_
    
    Se aggiungi un utente dallo stesso dominio di Active Directory del server in esecuzione, puoi digitare il nome utente AD senza il dominio. Si presuppone il dominio del server.
    
    **Nota:** non immettere il nome completo dell’utente in questo campo, poiché potrebbe provocare errori durante il processo di importazione.
3. Seleziona un ruolo del sito.
    
    Per le definizioni dei ruoli del sito, consulta [Impostare i ruoli sul sito degli utenti](https://help.tableau.com/current/server-linux/it-it/users_site_roles.htm).
4. Fai clic su Importa utenti.

## Rimuovere utenti locali

1. Accedi a Tableau Server in qualità di amministratore, seleziona il sito e apri la pagina Utenti.
2. Seleziona le caselle di controllo accanto ai nomi degli utenti e dal menu Azioni seleziona Rimuovi.
    
    Se un utente è membro solo del sito corrente e non dispone di contenuto proprio, l’utente viene rimosso dal server.
    
    Se un utente rimosso dal sito corrente è membro di altri siti nel server, il relativo stato rimane invariato in tali siti.

## Informazioni correlate

- Puoi inoltre [Aggiungere utenti a Tableau Server](https://help.tableau.com/current/server-linux/it-it/users_add.htm), senza alcuna affiliazione al sito.
- L’aggiornamento alla versione 2018.1 o successiva di Tableau Server da una versione pre-2018.1 senza attivare le licenze specifiche dell’utente influisce sugli utenti assegnati al ruolo del sito di Viewer nella versione del server pre-2018.1.
    
    Per maggiori informazioni, consulta la sezione "Licenze specifiche dell’utente" nella [Panoramica della gestione licenze](https://help.tableau.com/current/server-linux/it-it/license_server_overview.htm#User-based) e consulta [Impostare i ruoli sul sito degli utenti](https://help.tableau.com/current/server-linux/it-it/users_site_roles.htm).