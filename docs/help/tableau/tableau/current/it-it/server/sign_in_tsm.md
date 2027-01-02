---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a9cd97bcefe4a2ba50671191e1ca2010d07dd24b2f657bf587e16c7b9848f3ef
title: Accedere all’interfaccia utente Web di Tableau Services Manager
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/sign_in_tsm.md
canonical_url: https://help.tableau.com/current/server/it-it/sign_in_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 54cba8e071c0bda25186e2e2fc7c6fc71e76ad86b2a73a5739465d0cb028bb41
description: Sign in to the Tableau Services Manager (TSM) web UI.
---
[Passa al contenuto principale](#main-content)

# Accedere all’interfaccia utente Web di Tableau Services Manager

In questo argomento viene spiegato come accedere all’interfaccia utente Web di Tableau Services Manager (TSM). Le pagine Web di TSM vengono utilizzate per configurare le impostazioni di Tableau Server, ad esempio l’autenticazione utente, i processi server, la memorizzazione nella cache e altre impostazioni specifiche del server. Inoltre, puoi configurare TSM da una shell della linea di comando. Consulta [Riferimento della riga di comando tsm](https://help.tableau.com/current/server/it-it/tsm.htm).

> [!IMPORTANT]
> 
> **Importante:** l’accesso a TSM _non_ equivale all’accesso a Tableau Server. TSM viene utilizzato per configurare il server e richiede un account con privilegi amministrativi sul computer sul quale TSM è in esecuzione. A seconda dell’organizzazione dell’azienda, l’amministratore di TSM potrebbe essere un utente che non dispone di un account di Tableau Server. Un amministratore di Tableau Server ha accesso alle pagine amministrative per la creazione e la modifica di siti, utenti, prodotti e altre attività relative ai contenuti. Per informazioni sull’accesso a Tableau Server in qualità di amministratore di Tableau Server, consulta [Accedere all’area di amministrazione di Tableau Server](https://help.tableau.com/current/server/it-it/sign_in_server_admin.htm).

Se utilizzi Tableau Desktop e desideri accedere a Tableau Server per pubblicare o accedere al contenuto e alle origini dati, consulta [Accedere a Tableau Server tramite Tableau Desktop](https://help.tableau.com/current/pro/desktop/it-it/sign_in_server.htm).

## Requisiti

- L’account utilizzato per accedere a TSM deve disporre delle autorizzazioni per apportare modifiche al computer locale in cui è installato Tableau Server.
    
    Per impostazione predefinita, l’account utilizzato per accedere a TSM deve essere un membro del gruppo Administrators nel computer Windows in cui è installato Tableau Server. In alternativa, puoi specificare un gruppo Windows per l’amministrazione di TSM. Vedi [Configurare un gruppo di amministrazione di TSM personalizzato](https://help.tableau.com/current/server/it-it/security_tsm_admin_group.htm).
- Se esegui una distribuzione distribuita di Tableau Server, immetti il nome host o l’indirizzo IP del computer che esegue il nodo iniziale. Le credenziali immesse devono disporre dell’accesso di amministratore al computer che esegue il nodo iniziale, come indicato in precedenza.
- Specifica un protocollo HTTPS nell’URL del server. Tableau Server installa un certificato autofirmato come parte del processo di installazione. Pertanto, il protocollo deve essere specificato come `https`. Per maggiori informazioni sul certificato autofirmato e sull’attendibilità del certificato per le connessioni in TSM, consulta [Connettere i client TSM](https://help.tableau.com/current/server/it-it/tsm_overview.htm#Connecti).
- Specifica la porta per l’interfaccia utente Web di TSM (`8850`) nell’URL.
- Se è in esecuzione un firewall locale, apri la porta 8850.
- Devi specificare il nome host o l’indirizzo IP del computer che esegue TSM. Se hai configurato una soluzione di bilanciamento del carico o proxy per Tableau Server, non specificare l’indirizzo del servizio di bilanciamento del carico o del proxy.
- Come procedura consigliata di sicurezza, non esporre la porta TSM (per impostazione predefinita, `8850`) a Internet.

## Accedere all’interfaccia utente Web di TSM

1. Apri un browser, immetti l’URL di Tableau Server e aggiungi la porta UI Web TSM dedicata.
    
    Ecco alcuni esempi di come potrebbe apparire l’URL:
    
    `https://localhost:8850/` (se lavori direttamente sul computer del server)
    
    `https://MarketingServer:8850/` (se conosci il nome del server)
    
    `https://10.0.0.2:8850/` (se conosci l’indirizzo IP del server)
2. Nella pagina di accesso visualizzata, immetti il nome utente e la password dell’amministratore.
    
    **Nota:** Tableau Server crea e configura un certificato autofirmato durante il processo di installazione. Questo certificato viene utilizzato per crittografare il traffico verso l’interfaccia utente Web di TSM. Poiché si tratta di un certificato autofirmato, il browser non lo considera attendibile per impostazione predefinita. Se accedi all’interfaccia utente Web di TSM da un computer remoto (ad esempio un computer non presente nel cluster di Tableau Server), il browser visualizzerà un avviso relativo all’attendibilità del certificato prima di consentire la connessione.
    
    ![pagina di accesso per Tableau Services Manager; richiede un account con diritti di amministratore locale](/tableau/current/it-it/server/it-it/Img/login-tsm-gui.png)