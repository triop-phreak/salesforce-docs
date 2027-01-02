---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 54c70ebc2d82273dbd30ff0cca80c51cfb28ee596407fffca3b4fea89a9539bd
title: Accedere all’area di amministrazione di Tableau Server
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/sign_in_server_admin.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/sign_in_server_admin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 310fc6cd9a93b6990805c811a4fe379cda269f0d1f07036a2ba93b27c55e459f
description: Sign in to the Tableau Server admin area as a server administrator.
---
[Passa al contenuto principale](#main-content)

# Accedere all’area di amministrazione di Tableau Server

In qualità di amministratore del server in Tableau Server, puoi accedere alle impostazioni di amministrazione per configurare siti, utenti, progetti e per eseguire altre attività relative ai contenuti.

Se vuoi modificare le impostazioni server, come ad esempio il processore, la memorizzazione nella cache, l’autenticazione, la distribuzione distribuita e altre configurazioni correlate, consulta [Accedere all’interfaccia utente Web di Tableau Services Manager](https://help.tableau.com/current/server-linux/it-it/sign_in_tsm.htm).

Se esegui Tableau Desktop e desideri accedere a Tableau Server per pubblicare o accedere a contenuti e origini dati, consulta [Accedere a Tableau Server o Tableau Cloud da Tableau Desktop](https://help.tableau.com/current/pro/desktop/it-it/sign_in_server.htm).

Di seguito viene descritto come accedere alle pagine di amministrazione di Tableau Server:

1. Apri il browser e immetti l’URL del server.Ecco alcuni esempi di come potrebbe apparire l’URL:
    
    `http://localhost/` (se lavori direttamente sul computer del server)
    
    `http://MarketingServer/` (se conosci il nome del server)
    
    `http://10.0.0.2/` (se conosci l’indirizzo IP del server)
    
    Se il server _non_ utilizza la porta 80, devi includere nell’URL il numero di porta, come in questi esempi:
    
    `http://localhost:8000/`
    
    `http://MarketingServer:8080/`
    
    `http://10.0.0.2:8888/`
    
    ...dove `8000`, `8080` o `8888` è la porta configurata.
    
    Tableau Server visualizza una delle seguenti pagine a seconda che i [pool di identità](https://help.tableau.com/current/server-linux/it-it/identity_pools.htm) siano configurati o meno:
    
    - Se i pool di identità non sono configurati, visualizza una pagina in cui potrai immettere un nome utente e una password.
        
        ![La schermata di accesso a Tableau con i campi per nome utente e password.](/tableau/current/it-it/server-linux/it-it/Img/idpools_no_landing_page.png)
    
    - Se i pool di identità sono configurati, visualizza la pagina di destinazione di Tableau Server con le opzioni di accesso primario (pool iniziale con configurazione per TSM) e secondario (pool di identità).
        
        ![Pagina di destinazione per l’accesso a Tableau con opzioni di accesso separate per appaltatori generali e consulenti.](/tableau/current/it-it/server-linux/it-it/Img/idpools_landing_page.png)
2. Immetti le credenziali per l’amministratore del server che hai creato al termine dell’installazione di Tableau Server.
    
    Viene quindi visualizzata la pagina principale del sito predefinito e potrai creare utenti, siti e gestire il contenuto.

## Reimpostare l’account e la password dell’amministratore del server

Se hai perso la password per l’account amministratore iniziale del server, esegui questi comandi:

1. [tsm reset](https://help.tableau.com/current/server-linux/it-it/cli_reset_tsm.htm).
2. `tabcmd initialuser`.Vedi [initialuser](https://help.tableau.com/current/server-linux/it-it/tabcmd_cmd.htm#initialu).

## Altri articoli in questa sezione