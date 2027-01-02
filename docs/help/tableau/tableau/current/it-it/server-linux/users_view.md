---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b320adfcc203a302386965b059d70307b8754e62ff04a237b727fa9aed67103e
title: Visualizzare, gestire o rimuovere gli utenti
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/users_view.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/users_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2718e1082a4342af6e849fe6f9e05d82f2b023117f8855bf4c42ae1b6cfdef82
description: View, manage, or remove users on a Tableau Cloud site.
---
[Passa al contenuto principale](#main-content)

# Visualizzare, gestire o rimuovere gli utenti

Gli amministratori del server possono gestire gli utenti di un sito, ad esempio aggiungere e rimuovere utenti, impostare i gruppi di cui fanno parte, configurare i relativi ruoli del sito e così via. Gli amministratori del server possono gestire gli utenti su più siti contemporaneamente dalla pagina Tutti i siti.

> [!TIP]
> 
> **Suggerimento**: i [Profili amministratore](https://help.tableau.com/current/server-linux/it-it/admin_profiles.htm) concedono agli utenti non amministratori funzionalità specifiche per la gestione di utenti e gruppi, senza aumentare l’accesso ai contenuti.

Visualizzare e gestire gli utenti in un sito

Accedi a un sito come amministratore del sito o come utente con un profilo amministratore con funzionalità sufficienti, quindi seleziona Utenti. In questa pagina, per gestire gli utenti, puoi eseguire una delle operazioni seguenti:

- Impostare l’appartenenza a un gruppo, configurare il ruolo del sito o rimuovere l’utente dal sito. Se hai configurato il sito per l’accesso SAML Single Sign-On, puoi impostare il tipo di autenticazione degli utenti selezionati. Se il server è configurato per i criteri password e il blocco dell’accesso all’account, puoi sbloccare l’accesso all’account bloccato di un utente. Se il tuo server è configurato per uno o più [pool di identità](https://help.tableau.com/current/server-linux/it-it/identity_pools.htm), puoi aggiungere o rimuovere utenti.
    
    ![Elenco degli utenti del sito con il menu delle azioni.](/tableau/current/it-it/server-linux/it-it/Img/user_site_remove_server.png)
- Seleziona un nome utente per visualizzarne i dettagli, ad esempio i loro contenuti, le viste alle quali si sono abbonati e le loro impostazioni di account.
    
    La pagina Impostazioni dell’utente è disponibile quando si verificano le condizioni seguenti:
    
    - L’utente è membro solo dei siti controllati dall’amministratore del sito
    - Gli amministratori dei siti possono gestire gli utenti per impostazione predefinita. Gli amministratori di Tableau Server possono modificare questo accesso per gli amministratori del sito.
    
    ![Profilo utente con Impostazioni evidenziato.](/tableau/current/it-it/server-linux/it-it/Img/user_site_view_settings2.png)
    
    Se il server è configurato per utilizzare il sistema di gestione interno degli utenti (autenticazione locale), puoi modificare i campi **Nome visualizzato**, E-mail e **Password** degli utenti aggiunti. Se apporti molte modifiche, importare le modifiche da un file CSV potrebbe risultare più facile. Per informazioni dettagliate, consulta [Importare utenti](https://help.tableau.com/current/server-linux/it-it/users_import.htm).

Visualizzare e modificare gli utenti del server

Accedi a Tableau Server come amministratore del server. Nel menu del sito, seleziona Gestisci tutti i siti, quindi seleziona Utenti.

Gestire l’appartenenza ai siti degli utenti

Per impostazione predefinita, gli amministratori del server e del sito oppure un utente con un profilo amministratore con funzionalità sufficienti può gestire gli utenti a livello di singolo sito. Gli amministratori del server possono inoltre gestire gli utenti e i relativi ruoli in più siti. Puoi farlo scegliendo Tutti i siti (a livello di server).

1. Nel menu del sito, seleziona **Gestisci tutti i siti**, quindi seleziona Utenti.
2. Nella pagina Utenti del server, seleziona le caselle di controllo accanto agli utenti, quindi Azioni > Appartenenza ai siti.
3. Seleziona uno o più siti e un ruolo del sito per ogni sito, quindi fai clic su Salva.

Cercare utenti (o gruppi o siti)

Per cercare un utente (o un gruppo o un sito) specifico, utilizza l’attivazione del filtro in alto a destra per visualizzare la casella di ricerca e il filtro dei ruoli del sito. Utilizza quindi la casella di ricerca o i filtri per trovare gli utenti (o il gruppo group o il sito) che stai cercando. L’operazione di ricerca controlla i nomi visualizzati e gli attributi nome utente.

La casella di ricerca supporta il carattere jolly (\*). Ad esempio, se cerchi `John*`, troverai tutti i nomi che iniziano con _John_.

Inoltre:

- A partire da Tableau Server 2021.4.1, puoi utilizzare il carattere jolly (\*) con un carattere speciale per cercare nomi che contengono caratteri speciali, ad esempio `sync-*` o `*sync-*`.
- A partire da Tableau Server 2022.1.13, quando cerchi nomi con segni diacritici, i nomi devono essere inseriti con i segni diacritici esatti per restituire risultati pertinenti. Ad esempio, per cercare _José_, inserisci `José`. Se cerchi `Jose` non verranno restituiti risultati.
- A partire da Tableau Server 2022.3.5, puoi utilizzare il carattere jolly (\*) con le condizioni AND o OR quando filtri i nomi utente. Ad esempio, se cerchi `*aw* AND John*` vengono restituiti tutti gli utenti i cui nomi utente contengono _aw_ e i cui nomi iniziano con _John_.
    - Tieni presente che il carattere jolly con AND o OR è disponibile solo quando filtri i nomi utente, non i nomi visualizzati.

![Barra di ricerca e menu a discesa per filtrare in base al ruolo sul sito.](/tableau/current/it-it/server-linux/it-it/Img/user_view_search.png)

Rimuovere utenti da un sito

Puoi rimuovere un utente solo se non è proprietario di contenuti, ad esempio progetti, cartelle di lavoro, viste, origini dati, raccolte o avvisi. Se tenti di rimuovere un utente che possiede contenuti, il ruolo dell’utente sarà impostato su **Senza licenza**, ma l’utente non verrà rimosso.

Se per il gruppo predefinito All Users è stata abilitata l’impostazione Concedi ruolo all’accesso, il contenuto dell’utente deve essere riassegnato a un altro utente o rimosso prima di poter annullare la licenza dell’utente o rimuoverlo. Per maggiori informazioni su Concedi ruolo all’accesso, consulta [Rimozione degli utenti interessati da Concedi ruolo all’accesso](https://help.tableau.com/current/server-linux/it-it/grant_role.htm#remove). Per maggiori informazioni sulla modifica della proprietà dei contenuti, consulta [Gestire la proprietà dei contenuti](https://help.tableau.com/current/server-linux/it-it/owner.htm).[Gestire la proprietà dei contenuti](https://help.tableau.com/current/server-linux/it-it/owner.htm)

**Nota:** in Tableau Server, quando un amministratore rimuove un utente da un sito (e l’utente appartiene solo a quel sito), l’utente viene eliminato anche dal server.

1. Accedi a un sito come amministratore o come utente con un profilo amministratore con funzionalità sufficienti e passa alla pagina Utenti. Seleziona uno o più utenti da rimuovere, quindi seleziona Azioni > Rimuovi dal sito.
    
    ![Elenco degli utenti del sito con il menu delle azioni.](/tableau/current/it-it/server-linux/it-it/Img/user_site_remove_server.png)
2. Fai clic sul pulsante **Rimuovi utente** nella finestra di dialogo di conferma.

Rimuovere utenti dal server

Puoi rimuovere un utente solo se l’utente non possiede alcun contenuto (progetti, cartelle di lavoro, viste o origini dati). Se tenti di rimuovere un utente che possiede contenuti, il ruolo dell’utente sarà impostato su Senza licenza, ma l’utente non verrà rimosso.

Se un utente è membro di più siti ed è proprietario di contenuti in uno di questi siti, viene rimosso dai siti nei quali non ha contenuti. L’utente rimane membro dei siti nei quali è proprietario di contenuti, ma viene declassato al ruolo del sito Unlicensed.

1. Nel menu del sito, fai clic su Gestisci tutti i siti, quindi seleziona Utenti. In un ambiente a un solo sito, fai clic su Utenti.
    
    Seleziona uno o più utenti da eliminare, quindi fai clic su Azioni > Elimina.
    
    ![Modulo per eliminare utenti in Tableau Server.](/tableau/current/it-it/server-linux/it-it/Img/user_srvr_delete.png)
2. Fai clic su **Elimina** nella finestra di dialogo di conferma.

Modificare le password degli utenti di un singolo sito

Per modificare la password di un utente che appartiene a un singolo sito, accedi a Tableau Server come amministratore del sito o del server o come utente con un profilo amministratore con funzionalità sufficienti.

1. Verifica che nel menu sia selezionato il sito corretto.
2. Fai clic su Utenti.
3. Fai clic sul nome visualizzato di un utente.
4. Fai clic su Impostazioni.
5. Fai clic sul collegamento Cambia password, modifica la password, quindi fai clic su Salva password.
    
    ![Fai clic sul collegamento Cambia password in Impostazioni utente.](/tableau/current/it-it/server-linux/it-it/Img/users_change_password.png)

Modificare le password degli utenti di più siti

Per modificare la password di un utente che appartiene a più siti, accedi a Tableau Server come amministratore del server.

1. Nel menu del sito, fai clic su Gestisci tutti i siti.
2. Fai clic su Utenti.
3. Fai clic sul nome visualizzato di un utente.
4. Fai clic sul collegamento Cambia password, modifica la password, quindi fai clic su Salva password.
    
    ![Modulo per cambiare la password.](/tableau/current/it-it/server-linux/it-it/Img/users_change_password2.png)