---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: feaea9b8648cb05b905cd79c816abfef1d41847bd2e22d234ad4711ea50565bd
title: Aggiungere gli utenti rimanenti a Tableau Cloud
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/guides/migration/cloud_migration_part6.md
canonical_url: https://help.tableau.com/current/guides/migration/it-it/cloud_migration_part6.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b5fdbe1d2945808bfb301919b5630a1cb2dcac1cf05425bc81b10c1c0d8dbe26
description: Sei nella Guida alla migrazione manuale di Tableau Cloud
---
[Passa al contenuto principale](#main-content)

# Aggiungere gli utenti rimanenti a Tableau Cloud

Sei nella [Guida alla migrazione manuale di Tableau Cloud.](https://help.tableau.com/current/guides/migration/it-it/emg_intro.htm) Questa guida descrive come eseguire la migrazione manuale delle distribuzioni di Tableau Server con meno di 100 utenti a Tableau Cloud.

Dopo aver eseguito la migrazione di tutti i contenuti e configurato i progetti, i gruppi e le autorizzazioni, puoi aggiungere il resto degli utenti (o tutti gli utenti).

In questo argomento viene descritto come aggiungere utenti all'interno di un sito. Per aggiungere o rimuovere utenti e modificare i loro ruoli su più siti, gli amministratori cloud possono utilizzare Tableau Cloud Manager. Per ulteriori informazioni, consulta [Gestire gli utenti con Tableau Cloud Manager](https://help.tableau.com/current/online/it-it/cloud_manager_users.htm).

## Aggiungere utenti

Non appena aggiungi gli utenti, questi saranno in grado di accedere ai contenuti. Assicurati di seguire le procedure in [Configurare le autorizzazioni e l’accesso ai contenuti per gli utenti migrati](https://help.tableau.com/current/guides/migration/it-it/cloud_migration_part5.htm) prima di aggiungere gli utenti.

È inoltre consigliabile conoscere i ruoli del sito degli utenti prima di eseguire la migrazione a Tableau Cloud. Vedi [Impostare i ruoli sul sito degli utenti](https://help.tableau.com/current/online/it-it/users_site_roles.htm).

Puoi aggiungere gli utenti manualmente come illustrato di seguito. Se gli utenti sono molto numerosi e vuoi importarli in batch con un file CSV, consulta [Importare utenti](https://help.tableau.com/current/online/it-it/users_import.htm).

### Aggiungere gli utenti manualmente

1. Una volta effettuato l’accesso al sito Tableau Server, seleziona **Utenti**.
2. Nella pagina Utenti, fai clic su Aggiungi utenti e quindi su Aggiungi utenti tramite nome utente.
    
    ![](/tableau/current/it-it/guides/migration/it-it/Img/users_add_online.png)
3. Seleziona il metodo di autenticazione con cui desideri che gli utenti importati accedano a Tableau Cloud. Se sul sito non è configurata alcun metodo di autenticazione, agli utenti importati verrà assegnato quello Tableau con MFA.
    
    **Nota:** puoi passare alla pagina Utenti per modificare il tipo di autenticazione degli utenti in qualsiasi momento dopo averli aggiunti
4. Nella casella **Immetti nomi utente**, immetti i nomi utente degli utenti (in formato indirizzo e-mail). Se aggiungi più utenti, separa i nomi utente con un punto e virgola.
    
    Ad esempio, _tdavis@example.com; jjohnson@example.com; hwilson@example.com_
5. Seleziona un ruolo del sito dall’elenco a discesa per assegnare quel ruolo del sito a tutti gli utenti che desideri aggiungere.
    
    Per le definizioni dei ruoli del sito, consulta [Imposta i ruoli del sito degli utenti](https://help.tableau.com/current/online/it-it/users_site_roles.htm).
6. Fai clic su Aggiungi utenti.

Se il nome utente di un nuovo utente è già associato a un account su tableau.com, all’utente viene richiesto di accedere utilizzando l’indirizzo e-mail e la password esistenti per tale account.

Se il nome utente di un nuovo utente non è già associato a un account su tableau.com, all’utente viene richiesto di fornire nome, cognome e a password.

Finché l’utente non fornisce questi valori, la sua voce nell’elenco degli utenti Tableau Server riporta l’indirizzo e-mail preceduto da un punto. Ad esempio:

`.snguyen@example.com`

Una volta effettuato l’accesso da parte dell’utente, la voce viene aggiornata per mostrare il suo nome completo. Ad esempio:

`Susan Nguyen`

## Flusso di lavoro della migrazione

Questa guida è organizzata secondo un processo in più fasi per la migrazione a Tableau Cloud:

1. [Pianificare la migrazione](https://help.tableau.com/current/guides/migration/it-it/cloud_migration_part1.htm)
2. [Creare e configurare un sito di Tableau Cloud](https://help.tableau.com/current/guides/migration/it-it/cloud_migration_part2.htm)
3. [Eseguire la migrazione delle connessioni virtuali](https://help.tableau.com/current/guides/migration/it-it/cloud_migration_part2-5.htm)
4. [Eseguire la migrazione di origini dati, cartelle di lavoro e flussi di Prep in Tableau Cloud](https://help.tableau.com/current/guides/migration/it-it/cloud_migration_part3.htm)
5. [Ricreare le pianificazioni di aggiornamento per Tableau Cloud](https://help.tableau.com/current/guides/migration/it-it/cloud_migration_part4.htm)
6. [Configurare le autorizzazioni e l’accesso ai contenuti per gli utenti migrati](https://help.tableau.com/current/guides/migration/it-it/cloud_migration_part5.htm)
7. **Ti trovi qui**: Aggiungere gli utenti a Tableau Cloud
8. [Elenco di controllo per la migrazione degli utenti finali](https://help.tableau.com/current/guides/migration/it-it/cloud_migration_part7.htm)