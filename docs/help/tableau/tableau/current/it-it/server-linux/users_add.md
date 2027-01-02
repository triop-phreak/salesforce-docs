---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a10d9681ceb00e86562237de101feb0dbf56853c20b8af193247346a779ee4f5
title: Aggiungere utenti a Tableau Server
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/users_add.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/users_add.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5b513a3d16a1197ab1ab15147f5611dff9cd9411f1a23b9ae7fed0c4e0b3f985
description: Add users to Tableau Server one at a time or in batches.
---
[Passa al contenuto principale](#main-content)

# Aggiungere utenti a Tableau Server

Puoi aggiungere utenti a Tableau Server uno alla volta o in gruppo. Puoi aggiungerli al server come utenti senza licenza, e quindi aggiungerli ai siti e assegnare ruoli del sito man mano che li inserisci in Tableau Server In alternativa, puoi aggiungere utenti ai siti e specificare i relativi ruoli nello stesso momento, e a quel punto saranno pronti per l’accesso.

## Prima di iniziare

- Se Tableau Server è configurato con un archivio identità esterno Active Directory, consulta [Gestione degli utenti nelle distribuzioni con archivi identità esterni](https://help.tableau.com/current/server-linux/it-it/users_manage_ad.htm) per comprendere il modo in cui più domini, denominazioni di dominio, NetBIOS e il formato dei nomi utente Active Directory influenzano la gestione degli utenti Tableau.
    
    **Nota:** nel contesto della sincronizzazione di utenti e gruppi, Tableau Server configurato con un archivio identità LDAP è equivalente ad Active Directory. Le funzioni di sincronizzazione di Active Directory in Tableau Server funzionano perfettamente con le soluzioni directory LDAP correttamente configurate.
- Verifica di avere licenze utente e di ruolo sufficienti per la base di utenti. Se tenti di aggiungere un utente per un ruolo del sito per cui non disponi di una licenza, verrà visualizzato un errore.
- Per aggiungere licenze utente alla distribuzione di Tableau Server, visita il [portale clienti Tableau](http://customer.tableausoftware.com/) per acquistare le licenze e i codici del prodotto corrispondente. Dopo avere acquistato le licenze, consulta [Aggiungi capacità a Tableau Server](https://help.tableau.com/current/server-linux/it-it/capacity_add.htm) per aggiornare il server con i nuovi codici.
- Nella procedura nell’argomento seguente viene descritto come aggiungere un singolo utente e assegnare un relativo ruolo del sito. Per aggiungere utenti in batch, consulta [Importare utenti](https://help.tableau.com/current/server-linux/it-it/users_import.htm).

## Quando aggiungere utenti a livello di server e a livello di sito

In un ambiente con sito singolo gli amministratori del server possono aggiungere utenti nella pagina Utenti .

![Opzione per aggiungere utenti in Tableau Cloud.](/tableau/current/it-it/server-linux/it-it/Img/sites_add_user_ss_list.png)

Dopo aver aggiunto un sito a Tableau Server, questo diventa un server a più siti con una pagina Utenti server (tutti gli utenti del server di ogni sito vengono visualizzati in questa posizione) e una pagina Utenti del sito. Solo gli amministratori del server possono accedere alla pagina Utenti server, mentre sia gli amministratori del sito che gli amministratori del server possono accedere alla pagina Utenti del sito .

![Utente del sito in Tableau Cloud.](/tableau/current/it-it/server-linux/it-it/Img/sites_add_user_siteusers.png)

La pagina Utenti server è l’unico luogo in cui è possibile assegnare utenti a più siti, eliminare utenti dal server e, se il server utilizza l’autenticazione locale, reimpostare le password utente.

![Elenco di utenti di Tableau Server con l’opzione per aggiungere utenti.](/tableau/current/it-it/server-linux/it-it/Img/sites_addusers1.png)

## Aggiungere un utente al server

Quando si aggiunge un utente, il workflow cambia a seconda che almeno un [pool di identità](https://help.tableau.com/current/server-linux/it-it/identity_pools.htm) sia configurato per Tableau Server.

### Nessun pool di identità configurato

Se non sono configurati pool di identità, ovvero Tableau Server utilizza solo il provisioning e l’autenticazione degli utenti configurati durante l’installazione di Tableau Server (noto anche come pool iniziale (configurato TSM)), esegui la procedura descritta di seguito per aggiungere un utente.

1. Nel menu del sito, seleziona Gestisci tutti i siti > Utenti, quindi fai clic su Aggiungi utenti.
    
    Per aggiungere un utente a un sito, seleziona il sito e passa alla pagina Utenti.
    
    ![Opzione per aggiungere utenti in Tableau Server.](/tableau/current/it-it/server-linux/it-it/Img/sites_adduser_srv.png)
2. Esegui una di queste operazioni:
    
    - Se il server è configurato per l’**autenticazione locale**, fai clic su Nuovo utente e immetti un nome utente. Il modo migliore per evitare conflitti di nomi utente con l’autenticazione locale consiste nel fornire un indirizzo e-mail per il nome utente. Ad esempio, _rbianchi@example.com_ anziché _rbianchi_.
        
        I nomi utente non sono sensibili alle maiuscole e minuscole. I caratteri non consentiti nei nomi utente includono il punto e virgola (;) e la virgola (,).
    - Se il server è configurato per l’**autenticazione di Active Directory**, fai clic su Utenti Active Directory. Se aggiungi un utente dallo stesso dominio di Active Directory in Tableau Server esecuzione, verrà presupposto il dominio del server e potrai digitare il nome utente AD senza il dominio.
        
        **Nota:** non immettere il nome completo dell’utente, poiché potrebbe provocare errori durante il processo di importazione.
3. Se il server utilizza l’autenticazione locale, fornisci quanto segue:
    
    - Nome visualizzato: digita un nome visualizzato per l’utente (ad esempio _Mario Rossi_).
    - Password: digita una password per l’utente.
    - Conferma password: ripeti la password.
    - E-mail: è facoltativa e può essere aggiunta in un secondo momento nelle impostazioni del profilo utente.
    - Gli utenti selezionati sono amministratori del server: specifica se l’utente deve essere un amministratore del server.
    - Nome (appartenenza ai siti)/Ruolo del sito: se l’utente non è un amministratore del server, puoi assegnare un utente a zero o più siti, insieme a un ruolo del sito per ogni sito. Al momento non dovrai scegliere l’appartenenza al sito e il ruolo del sito. Se non specifichi l’appartenenza al sito e il ruolo del sito per un nuovo utente del server, l’utente verrà aggiunto come solo utente server, con un ruolo del sito di Senza licenza. Per i dettagli, consulta [Impostare i ruoli sul sito degli utenti](https://help.tableau.com/current/server-linux/it-it/users_site_roles.htm).
4. Fai clic su Crea.
    
    ![Aggiungere un nuovo utente in un modulo di Tableau Server.](/tableau/current/it-it/server-linux/it-it/Img/sites_adduser_srv2.png)

### Uno o più pool di identità configurati

Quando si aggiunge un utente, se sono configurati uno o più pool di identità, è necessario prima selezionare un pool di identità o il file pool iniziale (configurato TSM), ovvero il provisioning e l’autenticazione degli utenti configurati in TSM durante l’installazione di Tableau Server.

1. Nel menu del sito, seleziona Gestisci tutti i siti > Utenti, quindi fai clic su Aggiungi utenti > Crea nuovo utente..
    
    Per aggiungere un utente a un sito, seleziona il sito e passa alla pagina Utenti.
    
    ![Opzione per aggiungere utenti in Tableau Server.](/tableau/current/it-it/server-linux/it-it/Img/sites_adduser_srv_create_new_user.png)
2. Nella finestra di dialogo Aggiungi nuovi utenti, seleziona il pool di identità a cui desideri aggiungere l’utente.
    
    ![Aggiungere nuovi utenti da un pool iniziale.](/tableau/current/it-it/server-linux/it-it/Img/sites_adduser_idpool_select.png)
3. Esegui una di queste operazioni:
    
    - Se il pool di identità selezionato nel passaggio 2 è configurato per archivio identità LOCALE e autenticazione LOCALE:
        
        1. Nella finestra di dialogo Nuovo utente, nella casella di testo Nome utente, inserisci un nome utente. Il modo migliore per evitare conflitti di nomi utente con l’autenticazione locale consiste nel fornire un indirizzo e-mail per il nome utente. Ad esempio, _rbianchi@example.com_ anziché _rbianchi_.
            
            I nomi utente non sono sensibili alle maiuscole e minuscole. I caratteri non consentiti nei nomi utente includono il punto e virgola (;) e la virgola (,).
            
            ![Finestra di dialogo Aggiungi nuovi utenti.](/tableau/current/it-it/server-linux/it-it/Img/sites_adduser_idpool_local_newuser.png)
        2. Immetti la seguente informazione:
            
            - Nome visualizzato: digita un nome visualizzato per l’utente (ad esempio _Mario Rossi_).
            - Password: digita una password per l’utente.
            - Conferma password: ripeti la password.
            - E-mail (facoltativa): è facoltativa e può essere aggiunta in un secondo momento nelle impostazioni del profilo utente.
            - Gli utenti selezionati sono amministratori del server: specifica se l’utente deve essere un amministratore del server.
            - Ruolo del sito: se l’utente non è un amministratore del server, puoi assegnare un ruolo del sito. Al momento non dovrai scegliere il ruolo del sito. Se non specifichi il ruolo del sito per un nuovo utente, l’utente verrà aggiunto come solo utente server, con un ruolo del sito di Senza licenza. Per i dettagli, consulta [Impostare i ruoli sul sito degli utenti](https://help.tableau.com/current/server-linux/it-it/users_site_roles.htm).
        3. Al termine, fai clic su Crea utente.
    - Se il pool di identità selezionato nel passaggio 2 è configurato per l’archivio identità LOCALE con autenticazione OIDC:
        
        1. Nella finestra di dialogo Nuovo utente, nella casella di testo Nome utente, inserisci un nome utente. Il modo migliore per evitare conflitti di nomi utente con l’autenticazione locale consiste nel fornire un indirizzo e-mail per il nome utente. Ad esempio, _rbianchi@example.com_ anziché _rbianchi_.
            
            I nomi utente non sono sensibili alle maiuscole e minuscole. I caratteri non consentiti nei nomi utente includono il punto e virgola (;) e la virgola (,).
            
            ![Finestra di dialogo Aggiungi nuovi utenti.](/tableau/current/it-it/server-linux/it-it/Img/sites_adduser_idpool_local_newuser_ad.png)
        2. Immetti la seguente informazione:
            
            - Nome visualizzato: digita un nome visualizzato per l’utente (ad esempio _Mario Rossi_).
            - Password: digita una password per l’utente.
            - Identificatore (facoltativo): digita l’identificatore desideri associare all’utente. Gli identificatori servono per scopi di corrispondenza dell’identità. Per ulteriori informazioni, consulta [Nomi utente e identificatori in Tableau](https://help.tableau.com/current/server-linux/it-it/identity_pools.htm#usernames_identifiers).
            - E-mail (facoltativa): è facoltativa e può essere aggiunta in un secondo momento nelle impostazioni del profilo utente.
            - Sito e ruolo del sito: se l’utente non è un amministratore del server, puoi assegnare un utente a zero o più siti, insieme a un ruolo del sito per ogni sito. Al momento non dovrai scegliere l’appartenenza al sito e il ruolo del sito. Se non specifichi l’appartenenza al sito e il ruolo del sito per un nuovo utente del server, l’utente verrà aggiunto come solo utente server, con un ruolo del sito di Senza licenza. Per i dettagli, consulta [Impostare i ruoli sul sito degli utenti](https://help.tableau.com/current/server-linux/it-it/users_site_roles.htm).
            - Rendi gli utenti selezionati amministratori del server: specifica se l’utente deve essere un amministratore del server.
        3. Al termine, fai clic su Crea utente.
    - Se il pool di identità selezionato nel passaggio 2 è configurato per archivio identità ACTIVE\_DIRECTORY o LDAP:
        
        1. Digita il nome utente AD o LDAP senza il dominio. In questo workflow aggiungi un utente dallo stesso dominio di Active Directory con cui è stato configurato Tableau Server in TSM durante l’installazione di Tableau Server. Pertanto, verrà assunto il dominio del server e potrai digitare il nome utente AD o LDAP senza il dominio.
            
            **Nota:** non immettere il nome completo dell’utente, poiché potrebbe provocare errori durante il processo di importazione.
            
            ![Importare utenti da Active Directory.](/tableau/current/it-it/server-linux/it-it/Img/sites_adduser_idpool_ad.png)
        2. Al termine, fai clic su Importa utenti.