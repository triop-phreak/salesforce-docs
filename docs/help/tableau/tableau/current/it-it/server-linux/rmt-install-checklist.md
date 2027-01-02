---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a435f89ce8435184956e5789f2d980c76f12b8bd450a901fa08e88ee487e12a8
title: Elenco di controllo preinstallazione
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/rmt-install-checklist.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/rmt-install-checklist.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fa5d296f91bf7ffb531b4374e24f14cbba7e1fa2af425e6fd5d690833f6601c9
description: Preinstallation checklist of requirements for the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Passa al contenuto principale](#main-content)

# Elenco di controllo preinstallazione - Tableau Resource Monitoring Tool

L’argomento seguente fornisce i prerequisiti per l'installazione di Tableau Resource Monitoring Tool. Descrive inoltre le autorizzazioni del sistema operativo richieste per gli account di servizio utilizzati.

## Requisiti di computer, rete e account

**Nota:** il server e l’agente Resource Monitoring Tool (RMT) non sono conformi allo standard FIPS (Federal Information Processing Standard) 140-2 e non funzioneranno correttamente in sistemi operativi in esecuzione con la modalità FIPS abilitata.  

Prima di installare Tableau Resource Monitoring Tool, verifica di possedere i seguenti requisiti.

1. Accertati di disporre dei privilegi amministrativi per tutti i computer sui quali Resource Monitoring Tool verrà eseguito. Questo include il computer sul quale è in esecuzione il server RMT e tutti i nodi di Tableau Server nell’installazione che verranno monitorati con Resource Monitoring Tool.
2. Apri la porta 5672 per dirigere il traffico TCP in entrata sul computer in cui è in esecuzione il server RMT
    
    L’applicazione agente Resource Monitoring Tool invia i dati raccolti attraverso la porta 5672, pertanto il computer in cui è installato il server RMT dovrà consentire il traffico TCP in entrata su tale porta.
3. Apri le porte seguenti:
    
    - Apri la porta 80 per dirigere il traffico TCP in entrata sul computer in cui è in esecuzione il server RMT
        
        Si tratta della porta su cui il server RMT ospiterà l’interfaccia Web. Tieni presente che durante l’installazione è possibile modificare il numero di porta nel caso sia già in uso da un servizio di terze parti. Per rendere l’interfaccia Web accessibile dall’esterno del server RMT, questa porta dovrà essere aperta.
    - Apri la porta 443 per dirigere il traffico TCP in entrata sul computer in cui è in esecuzione il server RMT Resource Monitoring Tool.
        
        Questa è la porta su cui provengono le connessioni dall’agente durante il test della connessione al server RMT.
    - Apri la porta 5672 e 5671 (connessioni TLS) per dirigere il traffico TCP in uscita su tutti i nodi degli agenti.
        
        L’applicazione agente invia i dati raccolti al server RMT attraverso questa porta.
    - Apri la porta 80 per dirigere il traffico TCP in uscita su tutti i computer agenti.
        
        Periodicamente verranno effettuate richieste da parte dell’agente all’interfaccia Web del server RMT.
    - Apri la porta 443 per dirigere il traffico TCP in uscita su tutti i computer agenti.
        
        Questa è la porta su cui l’agente testa la connessione al server RMT.
    
    Per maggiori informazioni su porte e comunicazioni, consulta [Porte di comunicazione di Tableau Resource Monitoring Tool](https://help.tableau.com/current/server-linux/it-it/rmt-ports-comms.htm).
4. Verifica che tutti i computer agente siano in grado di comunicare con il server RMT.
    
    Durante il processo di configurazione, l’interfaccia Web ospitata dal server RMT viene associata a uno specifico nome host o indirizzo IP. Risponderà solo alle richieste inviate a quello specifico nome host. Ad esempio, se il server RMT è configurato per essere ospitato su http://RMTServer/, ma gli agenti possono mettersi in comunicazione con il server RMT solo tramite http://myrmtserver.myserver.com/, le richieste non saranno evase.
5. Ottieni le credenziali di un account Amministratore di Tableau Server.
    
    Resource Monitoring Tool utilizzerà l’API Web di Tableau Server per raccogliere informazioni sul contenuto, quindi avrà bisogno delle credenziali di un utente amministratore del server di Tableau che possa accedere a tutti i siti, i progetti e così via. Si consiglia di crearne uno dedicato a Resource Monitoring Tool, ma può essere qualsiasi utente amministratore di Tableau Server.
    
    **Nota:** RMT non supporta SAML, ma può funzionare con un’installazione server che utilizza SSO SAML. A tale scopo, devi disporre di un archivio identità locale configurato per Tableau Server e impostare in locale una password per l’account amministratore che verrà utilizzato da RMT.
6. Consenti l’accesso al database del repository di Tableau Server. **Questo è un requisito obbligatorio a partire dalla versione 2022.3.**.
    
    Resource Monitoring Tool accede direttamente al database del repository per motivi di prestazioni. Affinché questo funzioni, è necessario abilitare l’accesso al repository impostando una password per l’utente database di sola lettura ("readonly"). Per i dettagli, vedi [Consentire l’accesso al repository di Tableau Server](https://help.tableau.com/current/server-linux/it-it/perf_collect_server_repo.htm#Get).
7. Se desideri utilizzare connessioni SSL tra Resource Monitoring Tool e il repository di Tableau Server, verifica che Tableau Server sia configurato per l’utilizzo di SSL per le connessioni Postgres interne. Per maggiori informazioni, consulta [Configurare SSL per le comunicazioni interne a Postgres](https://help.tableau.com/current/server-linux/it-it/ssl_config_postgres.htm).
    
    Resource Monitoring Tool consente di utilizzare il file del certificato (`server.crt`) o l’identificazione personale per le connessioni SSL. Il file del certificato per il database Postgres viene installato in:
    
    `/var/opt/tableau/tableau_server/data/tabsvc/config/pgsql_<version>/security`
    
    Se prevedi di utilizzare il file del certificato (`server.crt`), copia il file del certificato generato da Tableau Server per le connessioni SSL Postgres interne nel computer in cui prevedi di installare il server RMT. Assicurati che il sistema operativo consideri attendibile il certificato.
8. Verifica che l’API REST sia abilitata su Tableau Server (impostazione predefinita). Utilizza il comando `tsm configuration get -k api.server.enabled` per eseguire l’operazione. Se viene restituito il valore `true` , l’API REST è abilitata. Per abilitare l’API REST, utilizza il comando `tsm configuration set`. Per maggiori informazioni, consulta [api.server.enabled](https://help.tableau.com/current/server-linux/it-it/cli_configuration-set_tsm.htm#rest_api_enabled).
9. Controlla le dimensioni dei log di Tableau Server. Dopo aver installato e configurato il server agente, Resource Monitoring Tool elabora i dati cronologici rilevanti dei log di Tableau Server prima che vengano visualizzati. Se è presente una grande quantità di dati cronologici dei log, l’elaborazione delle informazioni potrebbe richiedere tempo. Ciò potrebbe comportare un ritardo nell’elaborazione degli eventi più recenti sul server.
    
    Se preferisci evitare il ritardo e non hai problemi a rinunciare ad avere informazioni cronologiche, attieniti alla procedura seguente per ripulire i file esistenti:
    
    - [Rimuovere file non necessari](https://help.tableau.com/current/server-linux/it-it/maintenance_cleanup.htm) e valuta se archiviare i log con la funzione [Snapshot dei file di registro (archiviare file di registro)](https://help.tableau.com/current/server-linux/it-it/logs_archive.htm) prima di rimuovere i file di log.
    
    **Nota:** i dati sulle prestazioni, come l’utilizzo della CPU e della memoria, non vengono raccolti utilizzando i dati di log cronologici. La raccolta avviene dopo l’installazione e la configurazione dell’agente, in modo che la pulizia dei dati cronologici non abbia effetto sui dati sulle prestazioni.
10. (facoltativo) Raccogli informazioni sulle connessioni per un server SMTP al quale il server RMT può accedere.
    
    Per ricevere le notifiche via e-mail è necessario fornire al server RMT il nome del server, il nome utente e la password (se presente), oltre al numero di porta di un server SMTP che può utilizzare per l’invio dell’e-mail e la versione di TLS. Attualmente, è richiesto TLS versione 1.2, ma è supportato anche TLS versione 1.3. Se desideri utilizzare TLS versione 1.3, assicurati di avere Open SSL 1.1.1f o versione successiva nel computer in cui verrà installato il server RMT. Per maggiori informazioni, consulta [Notifiche e-mail](https://help.tableau.com/current/server-linux/it-it/rmt-config-configGui.htm#smtp_config).[Notifiche e-mail](https://help.tableau.com/current/server-linux/it-it/rmt-config-configGui.htm#smtp_config)
11. (facoltativo) Verifica le autorizzazioni dell’account di servizio del sistema operativo per gli account non predefiniti.
    
    Potrebbe essere necessario eseguire questa operazione se la tua organizzazione ha requisiti di sicurezza specifici che impongono l’utilizzo di account di sistema o utenti già definiti.
    
    Puoi trovare i dettagli sulle autorizzazioni predefinite qui: [Autorizzazioni di installazione predefinite - Tableau Resource Monitoring Tool](https://help.tableau.com/current/server-linux/it-it/rmt-install-perms.htm)

### Chi può farlo

Per eseguire tutte le operazioni descritte in precedenza, devi essere un amministratore nel computer in cui stai installando Resource Monitoring Tool e un amministratore di Tableau Server.