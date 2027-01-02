---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: aae74882993b0301c8540a634818b1f19d06fc15c8c51b8d7f2c7d402f5d8607
title: Aggiungere utenti a un sito
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/sites_addusers.md
canonical_url: https://help.tableau.com/current/online/it-it/sites_addusers.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a91faae395656b97929cf9008686c3777d0c50d2ae2b6595adc013515f0af0eb
description: Add users to a Tableau Cloud site individually or via CSV import.
---
[Passa al contenuto principale](#main-content)

# Aggiungere utenti a un sito

Tutti gli utenti che hanno necessità di accedere a Tableau Cloud per sfogliare, pubblicare, modificare il contenuto o amministrare il sito devono essere aggiunti come utenti. Gli amministratori dispongono delle opzioni seguenti per aggiungere gli utenti:

- Immetti i nomi utenti (indirizzi e-mail) degli utenti singolarmente.
- [Importare utenti](https://help.tableau.com/current/online/it-it/users_import.htm) tramite un file CSV creato utilizzando [Linee guida per l’importazione di file CSV](https://help.tableau.com/current/online/it-it/csvguidelines.htm).

Questo argomento è destinato agli amministratori dei siti e illustra come aggiungere utenti a livello di sito. Per gli amministratori cloud che aggiungono utenti a Tableau Cloud Manager, consulta [Gestire gli utenti con Tableau Cloud Manager](https://help.tableau.com/current/online/it-it/cloud_manager_users.htm).

### Aggiungere utenti

1. Una volta effettuato l’accesso al sito Tableau Cloud, seleziona **Utenti**.
2. Nella pagina Utenti, fai clic su Aggiungi utenti e quindi su Aggiungi utenti tramite nome utente.
    
    ![](/tableau/current/it-it/online/it-it/Img/users_add_online.png)
3. Seleziona il metodo di autenticazione con cui desideri che gli utenti importati accedano a Tableau Cloud. Se sul sito non è configurata alcun metodo di autenticazione, agli utenti importati verrà assegnato quello Tableau con MFA.
    
    **Nota:** puoi passare alla pagina Utenti per modificare il tipo di autenticazione degli utenti in qualsiasi momento dopo averli aggiunti
4. Nella casella **Immetti nomi utente**, immetti i nomi utente degli utenti (in formato indirizzo e-mail). Se aggiungi più utenti, separa i nomi utente con un punto e virgola.
    
    Ad esempio, _tdavis@example.com; jjohnson@example.com; hwilson@example.com_
5. Seleziona un ruolo del sito dall’elenco a discesa per assegnare quel ruolo del sito a tutti gli utenti che desideri aggiungere.
    
    Per le definizioni dei ruoli del sito, consulta [Imposta i ruoli del sito degli utenti](https://help.tableau.com/current/online/it-it/users_site_roles.htm).
6. Fai clic su Aggiungi utenti.

Se il nome utente di un nuovo utente è già associato a un account su tableau.com, all’utente viene richiesto di accedere utilizzando l’indirizzo e-mail e la password esistenti per tale account.

Se il nome utente di un nuovo utente non è già associato a un account su tableau.com, all’utente viene richiesto di fornire nome, cognome e a password.

Finché l’utente non fornisce questi valori, la sua voce nell’elenco degli utenti Tableau Cloud riporta l’indirizzo e-mail preceduto da un punto. Ad esempio:

`.snguyen@example.com`

Una volta effettuato l’accesso da parte dell’utente, la voce viene aggiornata per mostrare il suo nome completo. Ad esempio:

`Susan Nguyen`