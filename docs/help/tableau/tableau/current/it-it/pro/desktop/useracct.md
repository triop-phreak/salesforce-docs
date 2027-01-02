---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 443cadf39f95e31d3fe68548ad7ccc36fc27572b3692af2ba9746821bbf9d40f
title: Gestire le impostazioni dell’account
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/useracct.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/useracct.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bf76a05ad9dc305944bba08090745df60cf2a6fb2abca03791abf093026d18ca
description: Manage your Tableau Cloud or Tableau Server account settings, credentials, and personal access tokens.
products:
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Gestire le impostazioni dell’account

Nella pagina Impostazioni account di Tableau Server e Tableau Cloud gestire credenziali, impostazioni e-mail e opzioni dell’interfaccia utente in un’unica posizione.

## Accedere alla pagina Impostazioni account

Nella parte superiore di una pagina, fai clic sull’immagine del profilo o sulle iniziali, quindi seleziona **Impostazioni account**.

![Menu a discesa con l’opzione Impostazioni account.](/tableau/current/it-it/pro/desktop/it-it/Img/useracct_menus_acct.png)

### Immagine del profilo

Per modificare l’immagine del profilo, fai clic sull’immagine o sulle iniziali correnti nella pagina Impostazioni account.

![Menu a discesa con l’opzione Impostazioni account](/tableau/current/it-it/pro/desktop/it-it/Img/useracct_profile_image.png)

### Account

In Account puoi esaminare il nome utente utilizzato per accedere a Tableau Server o Tableau Cloud.

In Tableau Server, accanto a E-mail, puoi immettere un indirizzo e-mail su cui ricevere le notifiche.

In Tableau Cloud, accanto a Indirizzo e-mail, puoi immettere un indirizzo e-mail diverso dal tuo nome utente.Puoi eseguire questa azione solo se sei un amministratore del sito e stai modificando il tuo indirizzo e-mail.L’indirizzo e-mail viene utilizzato solo per le notifiche e non per l’accesso.

## Gestire i metodi di verifica dell’autenticazione a più fattori

Dopo che [Tableau con MFA](https://help.tableau.com/current/online/it-it/to_signin.htm#mfa_register_user) è stato abilitato e hai registrato il tuo metodo di verifica, utilizzi le credenziali e il metodo di verifica di Tableau ogni volta che accedi a Tableau Cloud.

Per aggiungere o rimuovere metodi di verifica, puoi fare clic sul collegamento Gestisci i miei metodi di verifica per effettuare le seguenti operazioni:

- Aggiungi ulteriori metodi di verifica a scopo di backup
- Elimina i metodi di verifica esistenti se non ti servono più

Per maggiori informazioni, consulta [Gestire i metodi di verifica](https://help.tableau.com/current/online/it-it/to_signin.htm#mfa_manage_methods) nella Guida di Tableau Cloud.

## Gestire credenziali e password

Quando accedi a una cartella di lavoro o a un’origine dati con una connessione attiva ai dati e che richiede l’accesso, Tableau ti chiede di salvare la password.Se accetti, memorizza le credenziali in un cookie o in un token di accesso, a seconda del tipo di dati.Puoi rimuovere queste credenziali se non utilizzi più i dati o se hai superato il numero massimo di credenziali salvate e vuoi creare spazio per nuove credenziali.

In Credenziali salvate, esegui una delle operazioni seguenti:

- Seleziona il collegamento Elimina accanto a un singolo token di accesso.
- Seleziona **Cancella tutte le credenziali salvate**.

Quando cancelli tutte le credenziali, gli elementi seguenti vengono rimossi dal tuo account utente:

- Le password utilizzate per accedere alle origini dati pubblicate o alle cartelle di lavoro collegate.
- I token di accesso per connessioni dati OAuth, ad esempio per i dati di Google o Salesforce.com.
    
    **Attenzione:** la rimozione di un token di accesso ha l’effetto di una "modifica dei blocchi".Se hai archiviato il token con le cartelle di lavoro o le origini dati pubblicate, quando elimini il token viene rimosso anche l’accesso ai dati da parte di tali cartelle di lavoro e origini dati. Se il token è incorporato in una connessione di estrazione e l’estrazione viene aggiornata in una pianificazione, gli aggiornamenti non potranno essere completati fino a quando non incorpori le nuove credenziali o il token di accesso nella connessione.

## Creare e gestire i token di accesso personali

Crea token di accesso personali (PAT) per autenticare le attività automatizzate con l’API REST di Tableau.È consigliabile creare un PAT per ogni attività di automazione che richiede l’autenticazione.Creando i PAT per questo scopo, potrai gestire in modo più semplice molte attività automatizzate quando è necessario rimuoverne una.Per rimuovere immediatamente un’attività, è sufficiente revocare il PAT associato a tale attività.

**Nota:** se l’autenticazione a più fattori (MFA) è abilitata con l’autenticazione Tableau, i token di accesso personali sono obbligatori.Devi utilizzare un PAT, invece di nome utente e password, per inviare una richiesta di accesso dell’API REST di Tableau a Tableau Cloud.Per maggiori informazioni, consulta [Tableau con MFA](https://help.tableau.com/current/online/it-it/to_signin.htm#mfa_register_user) nella Guida di Tableau Cloud.

### Creare un token di accesso personale

Questa procedura richiede la copia di un segreto in un file.Il segreto è la stringa da includere negli script di automazione che verrà utilizzata per l’autenticazione in Tableau Cloud o Tableau Server.Considera il segreto come una password: proteggilo e non condividerlo con altri utenti.

1. In Token di accesso personali immetti un nome descrittivo per il token nel campo Nome token, quindi fai clic su Crea token.
2. Nella finestra di dialogo Token di accesso personale fai clic sul pulsante Copia segreto.
    
    ![Finestra di dialogo che mostra il tuo token di accesso personale segreto.](/tableau/current/it-it/pro/desktop/it-it/Img/pats_secret.png)
3. Incolla il segreto in un file e conservalo in un luogo sicuro.
4. Al termine, fai clic sul pulsante Chiudi.

**Nota:** se utilizzi Tableau Server, puoi avere fino a 10 PAT per impostazione predefinita.Se utilizzi Tableau Cloud, puoi avere fino a 104 PAT.

### Controllare la scadenza di un token di accesso personale

La scadenza dei PAT in Tableau Cloud dipende dall’impostazione del sito per i PAT.La scadenza predefinita dei PAT creati in Tableau Server è di un anno.

1. In Token di accesso personali identifica il nome del PAT.
2. Accanto al nome del PAT, controlla la data di scadenza.

**Nota:** quando scadono, i PAT vengono rimossi dalla pagina Impostazioni account.

### Revocare un token di accesso personale

1. In Token di accesso personali, identifica il nome del token da revocare.
2. Fai clic su Revoca token (in Tableau Cloud) o Revoca (in Tableau Server) accanto al nome del token.
3. Nella finestra di dialogo Elimina fai clic sul pulsante Elimina per revocare il PAT.

## Rimuovere i client connessi

La prima volta che accedi a Tableau Server o Tableau Cloud da un _client connesso_ di Tableau come Tableau Desktop, Tableau Prep Builder o Tableau Mobile, un token di aggiornamento sicuro viene creato e archiviato nel tuo account.Questo token di aggiornamento consente di accedere al sito dal client connesso, senza dover eseguire l’accesso ogni volta.

Puoi eliminare un client connesso (token di aggiornamento) se non lo utilizzi più oppure se vuoi aggiungere un nuovo client, ma viene visualizzato un errore che segnala che stai già utilizzando il numero massimo di client connessi.Dopo aver rimosso un client connesso dall’account, al momento dell’accesso a Tableau Server o Tableau Cloud da tale client, dovrai fornire le credenziali.

- Nella sezione Client connessi fai clic su Elimina accanto al client che desideri rimuovere.

## Modificare le impostazioni di notifica

Le notifiche sono messaggi che ti consentono di sapere quando succede qualcosa ai contenuti di tua proprietà, che vengono condivisi con te o in cui vieni @menzionato.

Nella sezione Notifiche puoi selezionare i tipi di notifiche che desideri ricevere.Puoi ricevere le notifiche tramite e-mail, sul sito di Tableau o nell’area di lavoro di Slack, se l’amministratore ha connesso il tuo sito a Slack.I tipi di notifiche che ricevi, come avvisi basati sui dati, citazioni nei commenti e condivisioni, dipendono dalle impostazioni del sito e del server.

Quando abiliti l’opzione In Tableau, puoi visualizzare le notifiche facendo clic sull’icona a forma di campana nell’angolo superiore destro del browser e aggiornare le impostazioni facendo clic sull’icona a forma di ingranaggio.

![Notifiche per l’utente nell’account](/tableau/current/it-it/pro/desktop/it-it/Img/useracct_menu_notifications_23_1.png)

**Nota:** ricrea le impostazioni delle notifiche durante l’upgrade dalla versione 2020.4 o precedente alla versione 2021.1 e successive.Le impostazioni delle notifiche precedenti non vengono spostate automaticamente nell’impostazione Notifiche.

## Modificare le impostazioni di abbonamento

1. In **Fuso orario dell’abbonamento**, seleziona il fuso orario delle pianificazioni create.
2. Per modificare gli abbonamenti, fai clic su **Abbonamenti** nella parte superiore della pagina, quindi seleziona una cartella di lavoro o una vista.
3. Nel menu a discesa Azioni, seleziona **Modifica pianificazione**, **Modifica oggetto**, **Cambia modalità vista vuota** o **Annulla iscrizione**.
    
    L’opzione vista vuota consente di inviare e-mail di abbonamento solo se in una vista sono presenti dati.È una scelta ideale per gli avvisi con priorità alta.

## Abilitare o disabilitare gli avvisi basati sui dati

Scegli di abilitare o disabilitare le e-mail per gli avvisi sul tuo sito causati da errori ripetuti.

## Abilitare o disabilitare il messaggio sulle funzionalità di Data Management

(Solo Tableau Cloud) Scegli di nascondere o mostrare il messaggio sulle funzionalità di Data Management.Se non hai acquistato la licenza di Data Management, le informazioni sulle funzionalità disponibili verranno visualizzate quando si effettua l’accesso a Tableau Cloud.

![Messaggio su Data Management](/tableau/current/it-it/pro/desktop/it-it/Img/useracct_DM.png)

## Modificare la pagina iniziale

Per modificare la pagina iniziale da visualizzare all’accesso, passa alla pagina desiderata, fai clic sul tuo nome nell’area superiore destra della pagina, quindi fai clic su **Imposta come pagina iniziale**.Per applicare le modifiche della pagina iniziale, ricarica completamente la pagina o esci ed effettua nuovamente l’accesso.

![Menu dell’account utente](/tableau/current/it-it/pro/desktop/it-it/Img/useracct_menus_startpage.png)

Per tornare alla pagina iniziale predefinita, fai clic sul nome utente e quindi su Impostazioni account.Nella della pagina iniziale, fai clic su **Ripristina pagina predefinita**.Qui viene visualizzato anche l’URL della pagina iniziale corrente, fai clic sul collegamento per passare alla pagina.

![Istruzioni su come modificare la pagina iniziale.Pulsante con la frase “Ripristina alle impostazioni predefinite...”.](/tableau/current/it-it/pro/desktop/it-it/Img/mycontent_startpage.png)

## Modificare la lingua e le impostazioni locali

L’impostazione Lingua consente di specificare la lingua visualizzata per le opzioni dell’interfaccia utente.Le impostazioni locali influiscono sulle viste, ad esempio sulla modalità di formattazione dei numeri o sulla valuta utilizzata.

Modifica la lingua e le impostazioni locali, quindi fai clic su Salva modifiche.La lingua e le impostazioni locali vengono aggiornate immediatamente.

![Modulo con campi per la lingua e le impostazioni locali e con un pulsante per salvare le modifiche.](/tableau/current/it-it/pro/desktop/it-it/Img/mycontent_langlocale.png)

**Nota:** se utilizzi Tableau Server e vuoi selezionare una lingua attualmente non supportata, contatta l’amministratore.

## Modificare il fuso orario per le attività pianificate

Questa impostazione determina il fuso orario utilizzato per le attività pianificate create.Si applica alle pianificazioni personalizzate per le sottoscrizioni, gli aggiornamenti delle estrazioni e le attività di flusso.

Per modificare il fuso orario, seleziona il fuso orario preferito dal menu a discesa, quindi fai clic su Salva modifiche.Se il tuo fuso orario non è presente nell’elenco, seleziona Mostra tutti i fusi orari.

![](/tableau/current/it-it/pro/desktop/it-it/Img/time_zone_scheduled_tasks.png)

## Modificare il nome visualizzato, la password o l’indirizzo e-mail in Tableau Server

### Modificare il nome visualizzato

Se Tableau Server è configurato per utilizzare il sistema di gestione degli utenti interno (autenticazione locale) anziché Active Directory, puoi modificare il nome visualizzato.Seleziona il testo del nome visualizzato e immetti il nuovo nome da visualizzare, quindi fare clic su Salva modifiche.

![Modulo con campi per il nome utente, il nome visualizzato, l’e-mail e un pulsante per salvare le modifiche.](/tableau/current/it-it/pro/desktop/it-it/Img/mycontent_displayname1.png)

### Modificare la password

Se Tableau Server è configurato per utilizzare il sistema di gestione degli utenti interno (autenticazione locale) anziché Active Directory, puoi modificare la password facendo clic su Cambia password.Fai clic su Salva password per salvare le modifiche.

![Modulo con campi per il nome utente, il nome visualizzato, l’e-mail e un pulsante per cambiare la password.](/tableau/current/it-it/pro/desktop/it-it/Img/mycontent_password1.png)

### Modificare l’indirizzo e-mail

Se ti abboni a viste o ricevi avvisi relativi ai dati su Tableau Server, l’account e-mail correlato viene visualizzato nella pagina Impostazioni account.Immetti il nuovo indirizzo e-mail nella casella di testo **E-mail**, quindi fai clic su **Salva modifiche**.

![Modulo con campi per un nome utente, un nome visualizzato, un indirizzo e-mail e un pulsante per salvare le modifiche.Include anche un link per cambiare la password.](/tableau/current/it-it/pro/desktop/it-it/Img/mycontent_email.png)

**Nota**: a partire da Tableau Server 2022.3.7, puoi aggiornare il tuo indirizzo e-mail se per il tuo sito è configurato lo standard SAML specifico del sito.In Tableau Server 2022.3.6 e versioni precedenti, solo gli amministratori possono modificare l’indirizzo e-mail di un utente.Se non riesci a modificare il tuo indirizzo e-mail, contatta l’amministratore per richiedere una modifica.

## Modificare il nome visualizzato o la password in Tableau Cloud

Se il sito non è impostato per l’accesso Single Sign-On (SSO), il nome visualizzato e la password di Tableau Cloud si basano sulle credenziali di Tableau.Le credenziali di Tableau consentono l’accesso a Tableau Cloud, al sito Web di Tableau, al Portale clienti e ad altre risorse.

#### Se non hai effettuato l'accesso a Tableau Cloud e hai dimenticato la password

Per reimpostare la password, vai a **https://online.tableau.com**, inserisci l'URI del tuo sito (se richiesto), inserisci l'indirizzo e-mail che utilizzi per accedere a Tableau Cloud, quindi fai clic sul collegamento Password dimenticata.Segui quindi le istruzioni contenute nell’e-mail ricevuta.

#### Se hai effettuato l'accesso a Tableau Cloud e desideri aggiornare la password o il nome visualizzato

1. Apri la pagina Impostazioni account personale e fai clic su Cambia password.
    
    Verrai reindirizzato al sito Web di Tableau.
2. Se richiesto, accedi utilizzando le credenziali di Tableau Cloud, quindi seleziona il collegamento Cambia password nella parte superiore della pagina.
    
    - Nei campi indicati, digita la password corrente e quella nuova, conferma la nuova password e fare clic su Cambia password.
        
        ![](/tableau/current/it-it/pro/desktop/it-it/Img/user_online_change_password.png)
    - Per modificare il nome visualizzato, fai clic su Gestisci account.
        
        ![](/tableau/current/it-it/pro/desktop/it-it/Img/user_online_dislpayname.png)
        
        Nella pagina Profilo utente, modifica il nome o il cognome, aggiorna eventuali altre informazioni che potrebbero non essere aggiornate e fai clic su Aggiorna.

**Nota:** quando modifichi il nome visualizzato o la password, vieni indirizzati al di fuori di Tableau Cloud, al profilo del tuo account TableauID.Puoi anche accedere al tuo profilo TableauID passando al sito Web di [Tableau](http://www.tableau.com/it-it/) e facendo clic su Accedi.