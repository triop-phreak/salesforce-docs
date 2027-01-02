---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 39d933518361b5a84b46dcb8d37508b642f943bed11da033cc1d1b1bb42e2eef
title: Configurare SSL per le comunicazioni interne a Postgres
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/ssl_config_postgres.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/ssl_config_postgres.htm
source_site: help.tableau.com
content_type: documentation
content_hash: de1d8460726b8d44284bed2bdee59a36159ff26ab47e2d7117d0a5a9648d0028
description: Configure SSL for internal Postgres repository communication.
---
[Passa al contenuto principale](#main-content)

# Configurare SSL per le comunicazioni interne a Postgres

Puoi configurare Tableau Server per utilizzare SSL (TLS) per le comunicazioni crittografate tra il repository Postgres e altri componenti del server. Per impostazione predefinita le comunicazioni interne ai componenti di Tableau Server non sono crittografate.

Quando abiliti il supporto per SSL interno, puoi configurare anche il supporto per le connessioni dirette al repository dai client Tableau, ad esempio Tableau Desktop, Tableau Mobile, API REST e i browser Web.

**Nota:** a partire dalla versione 2026.2.0 puoi utilizzare certificati personalizzati per la comunicazione Postgres. Quando i certificati personalizzati sono abilitati per Postgres, non puoi utilizzare l’interfaccia utente di TSM per apportare modifiche. Per abilitare i certificati personalizzati, devi utilizzare la riga di comando di TSM. Per informazioni dettagliate su come abilitare i certificati di repository personalizzati, consulta [tsm security repository-ssl enable](https://help.tableau.com/current/server-linux/it-it/cli_security_tsm.htm#postres-ssl-enable).

1. Apri TSM in un browser con privilegi di amministratore del server:
    
    https://<nome-computer-tsm>:8850
    
    Per maggiori informazioni, consulta [Accedere all’interfaccia utente Web di Tableau Services Manager](https://help.tableau.com/current/server-linux/it-it/sign_in_tsm.htm).
2. Nella scheda Configurazione, seleziona Sicurezza > SSL del repository.
    
    ![Schermata delle impostazioni SSL del repository TSM](/tableau/current/it-it/server-linux/it-it/Img/postgres-ssl-config.png "Schermata delle impostazioni SSL del repository TSM")
3. Seleziona una delle opzioni per l’utilizzo di SSL del repository.
    
    - Necessario per tutte le connessioni: utilizza SSL per le comunicazioni interne a Tableau Server e richiede SSL per i client Tableau e gli eventuali client esterni (non Tableau) che si connettono direttamente al repository Postgres, inclusi quelli che utilizzano l’utente **tableau** o **readonly**.
        
        **Importante:** a meno che non si completino i passaggi descritti in [Configurare SSL Postgres per consentire le connessioni dirette da client](https://help.tableau.com/current/server-linux/it-it/ssl_config_direct_cx.htm) per inserire i file di certificato nel percorso corretto nei computer client, i client Tableau e i client Postgres esterni non saranno in grado di convalidare l’identità del repository di Tableau confrontando i certificati nei computer client con il certificato SSL del computer del repository.
    - Opzionale per connessioni utente: quando questa opzione è abilitata, Tableau utilizza SSL per le comunicazioni interne a Tableau Server e supporta, ma non richiede, SSL per le connessioni dirette al server da parte dei client Tableau e dei client esterni.
    - Disattivo per tutte le connessioni (predefinito): le comunicazioni interne al server non sono crittografate e non richiede l’utilizzo di SSL per le connessioni dirette da parte dei client.
4. Fai clic su OK.
    
    Le prime due opzioni generano i file di certificato del server, **server.crt** e server.key, che devi collocare nel percorso seguente.
    
    `/var/opt/tableau/tableau_server/data/tabsvc/config/pgsql_<version>/security`
    
    Utilizza questo file con estensione crt se devi configurare i client per le connessioni dirette.

Per abilitare SSL per il traffico interno tra i componenti del server, esegui i comandi seguenti:

`tsm security repository-ssl enable`

`tsm pending-changes apply`

### Funzioni del comando

`repository-ssl enable` genera i file di certificato del server che devi collocare nel percorso seguente:

`/var/opt/tableau/tableau_server/data/tabsvc/config/pgsql_<version>/security`

Per impostazione predefinita, questo comando richiede SSL per il traffico tra il repository e altri componenti server in Tableau Server, nonché per connessioni dirette dai client Tableau (comprese le connessioni tramite gli utenti **tableau** o **readonly**).

Per completare la configurazione, devi inoltre eseguire i passaggi descritti in [Configurare SSL Postgres per consentire le connessioni dirette da client](https://help.tableau.com/current/server-linux/it-it/ssl_config_direct_cx.htm), per posizionare i file di certificato nel percorso corretto nei computer client.

Se le modifiche in sospeso richiedono il riavvio del server, il comando `pending-changes apply` visualizzerà un messaggio per segnalare che verrà eseguito un riavvio. Questo messaggio viene visualizzato anche se il server è stato arrestato, ma in questo caso il riavvio non viene eseguito. Puoi eliminare la richiesta usando l’opzione `--ignore-prompt`, ma questo non modifica il comportamento del riavvio. Se le modifiche non richiedono un riavvio, vengono applicate senza visualizzare alcun messaggio. Per maggiori informazioni, consulta [tsm pending-changes apply](https://help.tableau.com/current/server-linux/it-it/cli_pending-changes.htm#pending-changes-apply).

### Opzione per abilitare repository-ssl

Se richiedi SSL solo per le comunicazioni interne a Tableau Server e non per le connessioni dirette dalle app dei client, utilizza l’opzione seguente con il comando `repository-ssl enable`:

`--internal-only`

### Ambienti cluster

Se esegui `repository-ssl enable` su un nodo in un cluster, il file di certificato richiesto viene copiato nello stesso percorso in ogni nodo.

Per maggiori informazioni sul download della certificazione pubblica per le connessioni dirette, consulta [Configurare SSL Postgres per consentire le connessioni dirette da client](https://help.tableau.com/current/server-linux/it-it/ssl_config_direct_cx.htm).