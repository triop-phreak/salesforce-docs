---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8cb94031b75dc57480b393ffeb9587b3d03a7896079f1c3587a963fc631e098f
title: Supporto dei client di Tableau per l’accesso SSO di Kerberos
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/kerberos_browser.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/kerberos_browser.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ef9238fa1ecda8e8634d1878c52bf6907d127dd3fe2e9e891a3fcfdfd86487d0
description: Understand Tableau client and OS support for Kerberos single sign-on.
---
[Passa al contenuto principale](#main-content)

# Supporto dei client di Tableau per l’accesso SSO di Kerberos

In questo articolo vengono descritti alcuni requisiti e dettagli per l’utilizzo dell’accesso Single Sign-On (SSO) di Kerberos con Tableau Server, in base al client di Tableau e al sistema operativo specifici.I client di Tableau trattati in questo articolo includono browser Web comuni, Tableau Desktop e l’app Tableau Mobile.

## Supporto generale del client browser

Per utilizzare l’accesso Single Sign-On (SSO) di Kerberos, è necessario che:

- Kerberos sia abilitato in Tableau Server.
- L’utente disponga di un nome utente e di una password per accedere a Tableau Server.
    
    **Nota:** quando l’accesso SSO di Kerberos ha esito negativo, gli utenti possono ricorrere alle proprie credenziali nome utente e password, se è configurato un fallback.
- L’utente sia autenticato in Active Directory tramite Kerberos nel client del computer o dispositivo mobile.In particolare, è necessario un ticket granting ticket (TGT) di Kerberos.

## Tableau Desktop e client browser

In Windows o Mac, puoi utilizzare l’accesso SSO di Kerberos per accedere a Tableau Server dalle versioni seguenti di Tableau Desktop o browser.Ove indicato, è necessaria la configurazione aggiuntiva.

Windows

- È supportata la versione 10.3 o successiva di Tableau Desktop.
- Internet Explorer: supportato, potrebbe richiedere configurazione. Vedi la [nota 1](#note1)
- Chrome: supportato, potrebbe richiedere configurazione. Vedi la [nota 1](#note1)
- Firefox: richiede configurazione. Vedi la [nota 2](#note2)
- Safari: non supportato

Mac OS X

- Tableau Desktop 10.3 o versione successiva
- Safari: supportato
- Chrome: vedi la [nota 3](#note3)
- Firefox: vedi la [nota 2](#note2)
- Internet Explorer: non supportato

## Client dell’app Tableau Mobile

In un dispositivo iOS o Android, puoi utilizzare le seguenti versioni di Tableau Mobile o del browser mobile per l’autenticazione Kerberos in Tableau Server:

iOS

- App Tableau Mobile: vedi la [nota 4](#note4)
- Safari: vedi la [nota 4](#note4)
- Chrome: non supportato

Android: vedi la [nota 5](#note5)

- App Tableau Mobile
- Chrome

## Note specifiche per sistema operativo e browser

Nelle seguenti note vengono descritti i requisiti di configurazione o i problemi relativi a specifiche combinazioni di sistema operativo e client.

### Nota 1: Internet Explorer o Chrome su desktop di Windows

L’accesso SSO di Kerberos è supportato sia in Internet Explorer sia in Chrome, ma richiede la configurazione in Opzioni internet di Windows:

1. Attiva l’Autenticazione integrata di Windows.
2. Verifica che l’URL di Tableau Server sia nell’area Intranet locale.
    
    In Internet Explorer puoi talvolta rilevare le aree Intranet e configurare questa impostazione.Se non è stato rilevato e configurato l’URL di Tableau Server, devi aggiungere manualmente l’URL all’area Intranet locale.

Per abilitare l’Autenticazione integrata di Windows:

1. Nel Pannello di controllo di Windows, apri **Opzioni internet**.
2. Nella scheda **Avanzate**, scorri fino alla sezione **Sicurezza**.
3. Seleziona **Attiva autenticazione integrata di Windows.**
4. Fai clic su **Applica**.

Per verificare o aggiungere l’URL di Tableau Server all’area Intranet locale:

1. Nel Pannello di controllo di Windows, apri **Opzioni internet**.
2. Nella scheda **Sicurezza**, seleziona **Intranet locale** e quindi fai clic su **Siti**.
3. Nella finestra di dialogo **Intranet locale**, fai clic su **Avanzate**.
    
    Nel campo **Web Siti**, cerca l’URL interno di Tableau Server.
    
    In alcune organizzazioni, gli amministratori IT utilizzeranno un carattere jolly (\*) per specificare gli URL interni.L’URL seguente, ad esempio, include tutti i server nello spazio dei nomi interno `example.lan` nell’area Intranet locale:
    
    `https://*.example.lan`
    
    L’immagine seguente mostra un URL specifico di `https://tableau.example.lan`.
    
    ![Finestra di dialogo dell’intranet locale per aggiungere o rimuovere siti Web da un’area.](/tableau/current/it-it/server-linux/it-it/Img/kerberos_intranet_zone.png)
4. Se nel campo **Siti Web**non è specificato l’URL di Tableau Server o un URL con caratteri jolly, immetti l’URL di Tableau Server nel campo **Aggiungi il sito Web all’area**, fai clic su **Aggiungi** e quindi su **OK**.
    
    Se l’URL di Tableau Server è già elencato nei Siti Web, chiudi la conversazione.

### Nota 2: Firefox su desktop di Windows o Mac OS X

Puoi utilizzare Firefox con l’accesso SSO di Kerberos in Windows o Mac per accedere a Tableau Server.A tale scopo, devi eseguire la procedura seguente per configurare Firefox in modo da supportare Kerberos:

1. In Firefox, immetti `about:config` nella barra degli indirizzi.
2. Fai clic su **Farò attenzione** quando ricevi un avviso riguardante la modifica delle impostazioni avanzate.
3. Immetti `negotiate` nella casella Cerca.
    
    ![Esempio di pagina di configurazione di Tableau Server in Firefox.](/tableau/current/it-it/server-linux/it-it/Img/kerberos_firefox.png)
4. Fai doppio clic su **network.negotiate-auth.allow-non-fqdn** e quindi imposta il valore su **true**.
5. Fai doppio clic su **network.negotiate-auth.trusted-uris** e immetti il nome di dominio completamente qualificato (FQDN) di Tableau Server.Ad esempio, `tableau.example.com`.

### Nota 3: Chrome su desktop di Mac OS X

In base alla documentazione Chrome, l’accesso SSO di Kerberos funziona su Mac quando avvii Chrome da una finestra di terminale con il comando seguente:

`open -a "Google Chrome.app" --args --auth-server-whitelist="tableauserver.example.com"`

in cui `tableauserver.example.com` è l’URL di Tableau Server nel tuo ambiente.

Tuttavia, sono stati rilevati risultati non coerenti nel test.Pertanto, se vuoi utilizzare l’accesso SSO di Kerberos in un Mac, è consigliabile utilizzare Safari o Firefox.Per maggiori informazioni, consulta la sezione _Autenticazione integrata_ in [HTTP authentication](http://www.chromium.org/developers/design-documents/http-authentication) nel sito The Chromium Project.

**Nota**: gli utenti possono comunque utilizzare Chrome su Mac OS X per accedere a Tableau Server, ma potrebbe venire richiesto di immettere il nome utente e la password (l’accesso Single Sign-On potrebbe non funzionare).

### Nota 4: Safari Mobile o Tableau Mobile su iOS

L’accesso SSO di Kerberos è supportato se iOS è configurato per Kerberos.Nel dispositivo iOS deve essere installato un profilo di configurazione dell’autenticazione Kerberos.Questa operazione viene in genere eseguita da un gruppo IT aziendale.Il Supporto di Tableau non può essere aiutarti a configurare i dispositivi iOS per Kerberos.Vedi l’[argomento relativo all’autenticazione](https://help.tableau.com/current/mobile/mobile-admin/it-it/admin_mobile_sso.htm#kerberos-ios-and-tableau-server-only) nella _Guida alla distribuzione di Tableau Mobile_.

### Nota 5: piattaforma Android

L’accesso SSO di Kerberos non è supportato nell’app Tableau Mobile sul sistema operativo Android.Puoi comunque utilizzare il tuo dispositivo Android e l’app Tableau Mobile o un browser mobile supportato per connetterti a Tableau Server se per Kerberos è configurato un fallback per quando l’accesso SSO non accetta l’autenticazione con nome utente e password.In questo scenario, anziché autenticarsi con Kerberos, agli utenti verrà richiesto di immettere le proprie credenziali quando accedono a Tableau Server.

### Ulteriori informazioni

- _Guida alla distribuzione di Tableau Mobile_: [Controllare l’autenticazione e l’accesso per Tableau Mobile](https://help.tableau.com/current/mobile/mobile-admin/it-it/admin_mobile_sso.htm)
- Vedi _Browser Web_ in [Specifiche tecniche di Tableau Server](https://www.tableau.com/it-it/products/techspecs#paragraph-id--211678)