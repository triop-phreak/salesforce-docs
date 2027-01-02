---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b5b476890d109b2437dd37f2ca5cbb2ef033613b1dbb846197a23aecb554bb23
title: Configurare le impostazioni iniziali dei nodi
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/config_general.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/config_general.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c6df93395846a4b0ace7f67d73ea67461440ae37ec49d99a1c472d262286bab3
description: Configure essential initial Tableau Server settings like identity store, run-as account, and gateway port.
---
[Passa al contenuto principale](#main-content)

# Configurare le impostazioni iniziali dei nodi

Questo argomento descrive come configurare le impostazioni server essenziali nell’ambito del processo di installazione iniziale di Tableau Server.

## Prerequisito

Prima di eseguire di nuovo le procedure su questo argomento, completa i seguenti prerequisiti come descritto in [Installare e configurare Tableau Server](https://help.tableau.com/current/server-linux/it-it/install_config_top.htm):

- [Installare e inizializzare TSM](https://help.tableau.com/current/server-linux/it-it/setup.htm)
- [Attivare e registrare Tableau Server](https://help.tableau.com/current/server-linux/it-it/activate.htm)

Potresti anche dover configurare il firewall locale per il traffico di Tableau Server. Vedi [Configurare il firewall locale](https://help.tableau.com/current/server-linux/it-it/config_firewall_linux.htm).

Dopo aver attivato e registrato Tableau Server, il programma di installazione visualizzerà la pagina di installazione.

**Nota:** se devi configurare Tableau Server per connetterti a una directory LDAP diversa da Active Directory, è necessario usare l’interfaccia della riga di comando di TSM.

![Modulo di configurazione che consente di impostare l’archivio identità, la porta gateway, i dati di utilizzo del prodotto e le cartelle di lavoro di esempio.](/tableau/current/it-it/server-linux/it-it/Img/config_setup_default_lin.png)

### Impostazioni dell’archivio identità

Devi configurare le impostazioni dell’archivio identità per il computer sul quale è in esecuzione Tableau Server. L’archivio identità gestisce gli account Tableau Server. Puoi configurare l’archivio identità per la sincronizzazione con una directory esterna, ad esempio OpenLDAP o Active Directory, oppure puoi configurare l’archivio identità per gestire e archiviare gli account in Tableau Server. Se utilizzi una soluzione di autenticazione unica (OpenID, SAML, Kerberos ecc.), esamina gli argomenti seguenti prima di configurare l’archivio identità:

- [Archivio identità](https://help.tableau.com/current/server-linux/it-it/plan_identity_store.htm)
- [Autenticazione](https://help.tableau.com/current/server-linux/it-it/security_auth.htm)

**Importante**: non puoi apportare modifiche dopo aver configurato e applicato le impostazioni per l’archivio identità.

Se selezioni Active Directory , Tableau Server popola il Dominio e i campi NetBIOS dal computer sul quale esegui il programma di installazione. In alcuni casi, il programma di installazione potrebbe non visualizzare questi attributi. Per maggiori informazioni sulle modalità di connessione di Tableau Server e la comunicazione con Active Directory, consulta [Gestione degli utenti nelle distribuzioni con archivi identità esterni](https://help.tableau.com/current/server-linux/it-it/users_manage_ad.htm).

Tableau Server richiede l’accesso in lettura ad Active Directory.

Per autenticare Tableau Server con Active Directory puoi utilizzare l’associazione semplice o GSSAPI. Se Tableau Server richiede l’accesso a domini esterni al dominio in cui stai eseguendo l’installazione, sarà necessario creare account di binding duplicati. Consulta [Duplicare gli account di binding per il trust di dominio](https://help.tableau.com/current/server-linux/it-it/runas_domain.htm#Duplicat).

È consigliabile configurare un canale crittografato per LDAP. Vedi [Configurare il canale crittografato per l’archivio identità esterno LDAP](https://help.tableau.com/current/server-linux/it-it/config_encrypt_ldap.htm).

**Associazione semplice LDAP**

![Finestra Archivio identità con un messaggio che indica che non è possibile modificare l’archivio identità dopo l’inizializzazione.](/tableau/current/it-it/server-linux/it-it/Img/tsm-ui-setup-id-store-ad-linux.png)

Se per l’autenticazione con Active Directory stai utilizzando l’associazione semplice, immetti un account e una password per il dominio.

**Associazione GSSAPI LDAP**

![Finestra Archivio identità con un messaggio che indica che non è possibile modificare l’archivio identità dopo l’inizializzazione.](/tableau/current/it-it/server-linux/it-it/Img/tsm-ui-setup-id-store-ad-linux-gssapi.png)

Per eseguire il binding con GSSAPI, puoi eseguire il binding con credenziali o con un file keytab. Se utilizzi un file keytab, è consigliabile creare un file keytab specificamente per il servizio Tableau Server. Vedi [Comprendere i requisiti per i file keytab](https://help.tableau.com/current/server-linux/it-it/kerberos_keytab.htm).

### Porta gateway

La porta predefinita per l’accesso Web a Tableau Server (via HTTP) è la porta 80. Se quando installi Tableau Server per la prima volta il programma di installazione determina che la porta 80 è in uso, viene utilizzata una porta alternativa (ad esempio 8000) che viene visualizzata nel riquadro Numero porta.

Potresti dover modificare la porta per diverse esigenze di rete. Ad esempio, la presenza di un firewall hardware o un proxy a protezione dell’host di Tableau Server potrebbe rendere sconsigliabile l’esecuzione di un sistema di back-end sulla porta 80.

![Il numero di porta gateway predefinito è 80.](/tableau/current/it-it/server-linux/it-it/Img/config_setup_gw.png)

### Dati di utilizzo del prodotto

Per impostazione predefinita, Tableau Server condivide i dati di utilizzo con Tableau che ci aiuta a capire meglio come si utilizzano i nostri prodotti, a migliorare l’esperienza complessiva e a creare funzioni altamente intelligenti che rendono Tableau ancora più potente.

Deseleziona questa opzione se non vuoi che i dati di utilizzo siano inviati a Tableau.

![Opzione per disabilitare la possibilità di inviare i dati di utilizzo a Tableau.](/tableau/current/it-it/server-linux/it-it/Img/config_setup_prod_usage.png)

È inoltre possibile modificare questa impostazione dopo l’installazione, nella scheda Manutenzione TSM nell’interfaccia utente Web di TSM o utilizzando la CLI di TSM. Per maggiori informazioni, consulta [Dati di utilizzo del server](https://help.tableau.com/current/server-linux/it-it/usage_data_server.htm).

### Installazione della cartella di lavoro di esempio

Per impostazione predefinita, durante l’inizializzazione del server Tableau Server installa cartelle di lavoro di esempio nel sito predefinito.

![Casella di configurazione con l’opzione per includere cartelle di lavoro di esempio.](/tableau/current/it-it/server-linux/it-it/Img/config_setup_samples.png)

In alternativa, puoi pubblicare esempi dopo l’installazione utilizzando il comando tabcmd [publishsamples](https://help.tableau.com/current/server-linux/it-it/tabcmd_cmd.htm#publishsamples).

### Inizializzazione dell’installazione

Dopo aver configurato le opzioni di questa pagina, fai clic su Inizializza.

Il processo di inizializzazione può richiedere alcuni minuti. Quando l’inizializzazione è completa, viene visualizzata la seguente pagina:

![Finestra di dialogo Inizializzazione completata.](/tableau/current/it-it/server-linux/it-it/Img/config_setup_initialize_complete.png)

Configura innanzitutto l’archivio identità, le impostazioni del gateway e l’installazione delle cartelle di lavoro di esempio. Applica le modifiche, verifica facoltativamente la connessione LDAP e quindi inizializza Tableau Server

### Configurare le impostazioni dell’archivio identità

Devi configurare le impostazioni dell’archivio identità per il computer sul quale è in esecuzione Tableau Server.

**Importante**: non puoi apportare modifiche dopo aver configurato e applicato le impostazioni per l’archivio identità.

Utilizza il modello json nell’[Entità identityStore](https://help.tableau.com/current/server-linux/it-it/entity_identity_store.htm) per creare un file json. Dopo aver compilato le opzioni con i valori appropriati, puoi passare il file JSON con questo comando:

`tsm settings import -f path-to-file.json`.

### Configurare le impostazioni del gateway (facoltativo)

A seconda dei requisiti di rete, potresti dover configurare le impostazioni del gateway per il computer di Tableau Server. Se ad esempio abiliti SSL o configuri l’accesso a Tableau Server con un proxy inverso, potresti dover configurare le impostazioni del gateway. Per maggiori informazioni, consulta [Entità gatewaySettings](https://help.tableau.com/current/server-linux/it-it/entity_gateway.htm).

Utilizza il modello json nell’[Entità gatewaySettings](https://help.tableau.com/current/server-linux/it-it/entity_gateway.htm) per creare un file json. Dopo aver compilato le opzioni con i valori appropriati, puoi passare il file JSON con questo comando:

`tsm settings import -f path-to-json-file.json`.

### Configurare i dati di utilizzo del prodotto (facoltativo)

Per impostazione predefinita, Tableau Server condivide i dati di utilizzo con Tableau per aiutarci a capire meglio come vengono utilizzati i nostri prodotti. Questo ci permette di migliorare l’esperienza complessiva dell’utente e di sviluppare funzionalità altamente intelligenti che rendono Tableau ancora più potente.

Tableau raccoglie solo dati comportamentali e di utilizzo, mai i valori riservati del database e i dati di utilizzo non saranno mai condivisi o venduti; il suo unico scopo è quello di migliorare l’esperienza di Tableau.

Se non desideri condividere i dati di utilizzo del prodotto, utilizza il modello json in [Entità shareProductUsageDataSettings](https://help.tableau.com/current/server-linux/it-it/entity_usage.htm) per creare un file json e specificare un valore di `false`. Poi passa il file json con questo comando:

`tsm settings import -f path-to-json-file.json`.

È inoltre possibile modificare questa impostazione dopo l’installazione, nella scheda Manutenzione TSM o utilizzando la CLI di TSM. Per maggiori informazioni, consulta [Dati di utilizzo del server](https://help.tableau.com/current/server-linux/it-it/usage_data_server.htm).

### Configurare l’installazione di una cartella di lavoro campione (facoltativo)

Per impostazione predefinita, durante l’inizializzazione del server Tableau Server installa cartelle di lavoro di esempio nel sito predefinito.

Se non desideri installare le cartelle di lavoro campione durante l’installazione, esegui il comando seguente:

`tsm configuration set -k install.component.samples -v false`

Puoi pubblicare esempi dopo l’installazione utilizzando il comando tabcmd [publishsamples](https://help.tableau.com/current/server-linux/it-it/tabcmd_cmd.htm#publishsamples).

### Applicare le modifiche di configurazione in sospeso:

Dopo aver creato e impostato la configurazione iniziale, devi applicarla. Quando applichi modifiche alla configurazione, tsm verifica le impostazioni esistenti prima di effettuarle.

Per applicare le modifiche di configurazione a Tableau Server, esegui il comando seguente:

`tsm pending-changes apply`

Se le modifiche in sospeso richiedono il riavvio del server, il comando `pending-changes apply` visualizzerà un messaggio per segnalare che verrà eseguito un riavvio. Questo messaggio viene visualizzato anche se il server è stato arrestato, ma in questo caso il riavvio non viene eseguito. Puoi eliminare la richiesta usando l’opzione `--ignore-prompt`, ma questo non modifica il comportamento del riavvio. Se le modifiche non richiedono un riavvio, vengono applicate senza visualizzare alcun messaggio. Per maggiori informazioni, consulta [tsm pending-changes apply](https://help.tableau.com/current/server-linux/it-it/cli_pending-changes.htm#pending-changes-apply).

Una volta completato questo comando, i processi TSM vengono eseguiti e Tableau Server è configurato ma non è in esecuzione.

### Verificare la configurazione LDAP (facoltativo)

Se l’archivio identità utilizza LDAP, è consigliabile verificare la connettività LDAP prima di procedere.

A tale scopo, esegui i comandi seguenti prima di inizializzare il server:

`tsm user-identity-store verify-user-mappings -v <user name>`

`tsm user-identity-store verify-group-mappings -v <group name>`

I nomi utente e di gruppo devono essere nomi validi presenti nel server LDAP a cui ti stai connettendo. Se la connessione LDAP è configurata correttamente, gli attributi utente o di gruppo verranno restituiti alla shell. Se la connessione non è impostata correttamente, verrà restituito un errore.

### Inizializzare e avviare Tableau Server

- Per inizializzare e avviare Tableau Server, utilizza l’opzione: `--start-server`
    
    `tsm initialize --start-server --request-timeout 1800`
    
    Questo consente di risparmiare tempo avviando il server dopo l’inizializzazione.
- Se devi riconfigurare Tableau Server dopo l’inizializzazione, esci dall’opzione: `--start-server`
    
    `tsm initialize --request-timeout 1800`
    
    Questo arresta il server dopo l’inizializzazione.

Avvia Tableau Server. Se non hai utilizzato l’opzione `--start-server` durante l’inizializzazione e la configurazione Tableau Serverè stata completata, utilizza questo comando per avviare il server:

`tsm start --request-timeout 900`

**Nota:** se si verificano timeout durante l’installazione o la configurazione di Tableau Server, potresti dover specificare un timeout più lungo. Per maggiori informazioni, consulta [L’installazione non riesce a causa di timeout](https://help.tableau.com/current/server-linux/it-it/troubleshoot_linux.htm#InstallTimeout).

## Fase successiva

Al termine dell’inizializzazione, crea l’account utente dell’amministratore Tableau Server. Vedi [Aggiungere un account Amministratore](https://help.tableau.com/current/server-linux/it-it/startup.htm).

## Altri articoli in questa sezione