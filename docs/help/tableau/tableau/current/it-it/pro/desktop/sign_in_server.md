---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2e1f271bff2b55f05a9bed5da135fc6efa9f897709fe1c1f6b4a5073cefe098b
title: Accedere a Tableau Server o Tableau Online
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/sign_in_server.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/sign_in_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d4bc224341f6c6f828198a0359f105ba9916e2492e5afc6bdeb990bf86cbf08d
description: Sign in to Tableau Server or Tableau Cloud from Tableau Desktop.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
---
[Passa al contenuto principale](#main-content)

# Accedere a Tableau Server o Tableau Cloud da Tableau Desktop

Per accedere al contenuto in Tableau Server o Tableau Cloud, devi eseguire l’accesso.

**Nota:** non puoi utilizzare Tableau Desktop Free Edition per accedere a Tableau Server o Tableau Cloud.Per maggiori informazioni su Free Edition, consulta [Confronto delle funzionalità di Tableau Desktop Public Edition, Free Edition e Professional Edition](https://help.tableau.com/current/pro/desktop/it-it/desktop_comparison.htm "Collegamento all’argomento della Guida sulle edizioni di Desktop").

## Accedere da Tableau Desktop

> [!TIP]
> 
> **Suggerimento**: il menu **Server** si applica sia a Tableau Cloud che a Tableau Server.

### Accedere a Tableau Cloud da Tableau Desktop

1. In Tableau Desktop, seleziona **Server** > **Accedi**.Fai clic su **Tableau Cloud** nell’angolo inferiore sinistro.
    
    ![Una finestra di accesso a Tableau Server con campi per indirizzo del server, nome utente e password.Il menu a discesa Connessione rapida è aperto e l'indirizzo del server è evidenziato.](/tableau/current/it-it/pro/desktop/it-it/Img/online_quickconnect.png)
2. Se il sito è impostato per l’utilizzo dell’autenticazione Tableau, immetti il nome utente (indirizzo e-mail) e la password utilizzati per Tableau Cloud, quindi fai clic su Accedi.
    
    Se l’autenticazione a più fattori (MFA) è abilitata con l’autenticazione Tableau, ti verrà chiesto di verificare la tua identità utilizzando la verifica selezionata durante il processo di registrazione MFA.Dopo aver verificato la tua identità, verrai reindirizzato al sito.
    
    **Note:** 
    
    - Se accedi a Tableau Cloud o ti registri per la prima volta per l’autenticazione a più fattori, consulta [Registrarsi per l’autenticazione a più fattori](https://help.tableau.com/current/online/it-it/to_signin.htm#mfa_register_user).
    - Devi eseguire Tableau Desktop 2021.1 e versioni successive per utilizzare l’autenticazione a più fattori con Tableau.
    - Non puoi accedere a Tableau Cloud Manager (TCM) da Tableau Desktop.
3. Se disponi di un accesso a più siti, seleziona quello che desideri utilizzare.
    
    ![Una pagina di accesso a Tableau Cloud con nome utente, menu a discesa per la selezione del sito e pulsante di accesso.](/tableau/current/it-it/pro/desktop/it-it/Img/online_signin.png)

### Accedere a Tableau Server da Tableau Desktop

1. In Tableau Desktop, seleziona Server > Accedi.Immetti il nome o l’indirizzo del tuo Tableau Server, quindi fai clic su Connetti.
    
    ![Finestra di accesso a Tableau Server con un campo indirizzo server, un pulsante Connetti e un pulsante Annulla](/tableau/current/it-it/pro/desktop/it-it/Img/desktopserversignin.png)
2. Esegui una delle seguenti operazioni, a seconda che Tableau Server sia configurato per i [pool di identità](https://help.tableau.com/current/server-linux/it-it/identity_pools.htm):
    
    - Immetti il nome utente e la password, quindi fai clic su Accedi.Se disponi di un accesso a più siti, seleziona quello che desideri utilizzare.Inoltre, puoi immettere il nome del sito e cercarlo.
        
        ![La schermata di accesso a Tableau con i campi per nome utente e password.](/tableau/current/it-it/pro/desktop/it-it/Img/idpools_no_landing_page.png)
    - Nella pagina di destinazione di Tableau Server seleziona l’opzione di accesso applicabile al tuo caso, inserisci il nome utente e la password, quindi fai clic su Accedi.
        
        ![Pagina di destinazione per l’accesso a Tableau con opzioni di accesso separate per appaltatori generali e consulenti.](/tableau/current/it-it/pro/desktop/it-it/Img/idpools_landing_page.png)

## Mantenere Tableau Desktop connesso automaticamente a Tableau Cloud oTableau Server

Quando ti connetti a Tableau Cloud o Tableau Server, Tableau Desktop mantiene la connessione da una sessione all’altra se non ti disconnetti.Al successivo avvio di Tableau Desktop, potrai accedere automaticamente alla connessione più recente.Puoi passare facilmente ad altri server e connessioni al sito disponibili.

Puoi visualizzare il server e il sito a cui hai effettuato l’accesso, e con quale nome utente hai effettuato l’accesso, in due posizioni:

- Il menu **Server** mostra il server e il sito a cui hai effettuato l’accesso.Disconnetti (nome utente) mostra invece il nome utente con hai eseguito l’accesso.
    
    ![Un menu di Tableau Server che mostra le opzioni per aprire una cartella di lavoro, pubblicare dati, disconnettersi e altro ancora.Il menu mostra anche lo stato di accesso attuale dell'utente.](/tableau/current/it-it/pro/desktop/it-it/Img/qs_connecteddesktop_2.png)
- Puoi ottenere le stesse informazioni utilizzando la barra di stato.Posiziona il puntatore del mouse sul nome utente per visualizzare il server e il sito correnti.

### Cambiare server o siti

Per cambiare server, nel menu Server , fai clic su Accedi a un altro server, quindi immetti il nome del server e le credenziali di accesso.

Se disponi dell’accesso a più siti, nel menu Server seleziona Accedi a un altro sito.Questa opzione è disponibile solo per i siti Tableau Server.

![Una finestra mostra un utente che ha effettuato l'accesso a un server Tableau, offrendo la possibilità di accedere a un altro server o di disconnettersi.](/tableau/current/it-it/pro/desktop/it-it/Img/qs_connecteddesktop_3.png)

### Disconnettersi o cancellare tutte le connessioni salvate

Quando accedi a un server e a un sito, Tableau Desktop archivia le credenziali in un token protetto che memorizza la tua connessione.Una volta attivato questo token, puoi accedere al server direttamente, senza dover effettuare l’accesso.

Fai clic su Server > Disconnetti per cancellare le credenziali di accesso per la connessione corrente.Per rimuovere tutte le connessioni al server esistenti, fai clic su Guida > Impostazioni e prestazioni > Cancella gli accessi al server salvati.

![Un menu che mostra le opzioni per cancellare gli accessi al server salvati e disabilitare gli aggiornamenti automatici del prodotto.](/tableau/current/it-it/pro/desktop/it-it/Img/qs_connecteddesktop_4.png)

Se non desideri salvare le credenziali di accesso ai server, un amministratore di Tableau Server potrà modificare le impostazioni del server per disabilitare i client connessi.Tieni presente che questa impostazione influisce anche su altri client Tableau, come Tableau Mobile.Per maggiori informazioni, consulta [Autenticazione per dispositivi connessi](https://help.tableau.com/current/server/it-it/help.htm#devices_connected_credentials.htm) nella Guida di Tableau Server.

### Risoluzione dei problemi

#### Errore Il certificato del server non è attendibile

Quando accedi a Tableau Cloud da Tableau Desktop utilizzando le credenziali di Tableau (TableauID), potrebbe verificarsi il seguente errore:

“_Il certificato del server non è attendibile”._

Questo errore può verificarsi quando la rete locale non è configurata per consentire l’accesso ai domini Tableau Cloud richiesti.Per risolvere il problema, chiedi all’amministratore del sito di configurare la rete in modo da consentire l'accesso da Tableau Cloud tramite browser ai domini richiesti.Per un elenco completo dei domini necessari, consulta [Indirizzi, proxy e porte richiesti](https://help.tableau.com/current/desktopdeploy/it-it/desktop_deploy_proxy.htm) nella Guida alla distribuzione di Tableau Desktop e Tableau Prep.

## Cambiare account utente da Tableau Desktop (solo tramite autenticazione Kerberos)

Se la tua organizzazione utilizza Tableau Desktop con l’autenticazione Kerberos e questa non va a buon fine, ti verrà richiesto di specificare un nome utente e una password.Per accedere con un utente diverso a scopo di test, esegui la procedura seguente:

1. Nel menu Server seleziona Cambia utente.
    
    ![Menu di Tableau Server con l'opzione Cambia utente evidenziata.](/tableau/current/it-it/pro/desktop/it-it/Img/examples_tableauserver5.png)
2. Nella finestra di dialogo Accesso a Tableau Server immetti il nuovo nome utente e la password.

Per accedere in seguito utilizzando le normali credenziali, seleziona Server > **Passa ad Auto**.

![Menu di Tableau Server con l'opzione Passa ad Auto evidenziata.](/tableau/current/it-it/pro/desktop/it-it/Img/examples_tableauserver4.png)

## Accedere direttamente a Tableau Cloud o Tableau Server

La modalità di accesso al sito Tableau Cloud o Tableau Server da un browser può variare in base alla configurazione dell’organizzazione.Potrebbe essere necessario visitare l’URL del sito o del server (ad esempio online.tableau.com o https://mytableauserver) oppure utilizzare un servizio Single Sign-On.

### Accedere con un altro account utente in un browser

Se hai effettuato l’accesso a un account errato, puoi passare a un altro utente.

1. Fai clic su Disconnetti nel menu utente posto nell’angolo superiore destro della pagina.
    
    ![Opzione Disconnetti](/tableau/current/it-it/pro/desktop/it-it/Img/useracct_menus.png)
    
    **Nota:** se non visualizzi un comando Disconnetti nel menu utente di Tableau Server, devi utilizzare l’interfaccia di disconnessione fornita dall’identity provider esterno della tua organizzazione (IdP).Per maggiori informazioni, contatta l’amministratore.
2. Digita il nome utente e la password, quindi fai clic su Accedi
    
    ![Schermata di accesso di Tableau.](/tableau/current/it-it/pro/desktop/it-it/Img/sign_in.png)

### Accedere a un sito specifico in un browser (solo tramite Tableau Server)

Se sei membro di più siti, ti verrà richiesto di selezionarne uno al momento dell’accesso al server.Fai clic su un nome sito visibile o cerca un nome da selezionare da un elenco di siti corrispondenti.

![Ricerca del sito Tableau.](/tableau/current/it-it/pro/desktop/it-it/Img/site_login_1.png)

Il nome del sito corrente viene visualizzato nel selettore del sito.

![Nome del sito visualizzato nel menu del sito](/tableau/current/it-it/pro/desktop/it-it/Img/site_menu_user_ex.png)