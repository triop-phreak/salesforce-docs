---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b08b82fef268ee494436c617d762b429dda6f8cd1f033df024d8921394002f47
title: Configurare le impostazioni iniziali dei nodi
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/config_general.md
canonical_url: https://help.tableau.com/current/server/it-it/config_general.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 66980cef9a60c8dda338759721e0a2f79e3443b57016595184d95226252562f7
description: Configure essential initial Tableau Server settings like identity store, run-as account, and gateway port.
---
[Passa al contenuto principale](#main-content)

# Configurare le impostazioni iniziali dei nodi

Questo argomento descrive come configurare le impostazioni server essenziali nell’ambito del processo di installazione iniziale di Tableau Server.

## Prerequisito

Prima di eseguire di nuovo le procedure su questo argomento, completa i seguenti prerequisiti come descritto in [Installare e configurare Tableau Server](https://help.tableau.com/current/server/it-it/install_config_top.htm):

- [Installare TSM](https://help.tableau.com/current/server/it-it/setup.htm)
- [Attivare e registrare Tableau Server](https://help.tableau.com/current/server/it-it/activate.htm)

Dopo aver attivato e registrato Tableau Server, il programma di installazione visualizzerà la pagina di installazione.

**Nota:** se devi configurare Tableau Server per connetterti a una directory LDAP diversa da Active Directory, è necessario usare l’interfaccia della riga di comando di TSM.

![Modulo di configurazione con impostazioni di installazione personalizzabili.](/tableau/current/it-it/server/it-it/Img/config_setup_default_win.png)

### Impostazioni dell’archivio identità

Devi configurare le impostazioni dell’archivio identità per il computer sul quale è in esecuzione Tableau Server. L’archivio identità gestisce gli account Tableau Server. Puoi configurare l’archivio identità per la sincronizzazione con una directory esterna, ad esempio OpenLDAP o Active Directory, oppure puoi configurare l’archivio identità per gestire e archiviare gli account in Tableau Server. Se utilizzi una soluzione di autenticazione unica (OpenID, SAML, Kerberos ecc.), esamina gli argomenti seguenti prima di configurare l’archivio identità:

- [Archivio identità](https://help.tableau.com/current/server/it-it/plan_identity_store.htm)
- [Autenticazione](https://help.tableau.com/current/server/it-it/security_auth.htm)

**Importante**: non puoi apportare modifiche dopo aver configurato e applicato le impostazioni per l’archivio identità.

![Finestra Archivio identità con l’opzione Active Directory selezionata e un messaggio che indica che non è possibile modificare l’archivio identità dopo l’inizializzazione.](/tableau/current/it-it/server/it-it/Img/tsm-ui-setup-id-store-ad.png)

Se selezioni Active Directory , Tableau Server popola il Dominio e i campi NetBIOS dal computer sul quale esegui il programma di installazione. In alcuni casi, il programma di installazione potrebbe non visualizzare questi attributi. Per maggiori informazioni sulle modalità di connessione di Tableau Server e la comunicazione con Active Directory, consulta [Gestione degli utenti nelle distribuzioni con archivi identità esterni](https://help.tableau.com/current/server/it-it/users_manage_ad.htm).

**Consentire le comunicazioni non crittografate con Active Directory**

L’infrastruttura Active Directory dovrebbe gestire i certificati e considerare attendibili i computer aggiunti al dominio. Pertanto, la comunicazione del canale tra Tableau Server e le risorse di Active Directory dovrebbe essere crittografata. Per impostazione predefinita, Tableau Server richiede un canale non crittografato per Active Directory. Non è consigliabile consentire comunicazioni non crittografate con Active Directory, poiché questa configurazione è vulnerabile agli attacchi man-in-the-middle. Tuttavia, in alcuni scenari di distribuzione, le organizzazioni non crittografano il canale durante la configurazione iniziale. Se è necessario consentire temporaneamente la comunicazione non crittografata con Active Directory, puoi abilitare nuovamente l’applicazione della comunicazione crittografata in un secondo momento eseguendo il comando tsm [wgserver.domain.allow\_insecure\_connection](https://help.tableau.com/current/server/it-it/cli_configuration-set_tsm.htm#wgserver6) o accedendo all’interfaccia utente di TSM e modificando l’impostazione in Identità e accesso utente > Archivio identità.

### Account servizio Esegui come

Per impostazione predefinita, Tableau Server viene eseguito sotto l’account Network Service. Per utilizzare un account che gestirà l’autenticazione NT con origini dati, specifica un nome utente e una password. Per maggiori informazioni sulla creazione e sull’utilizzo di un account utente specifico, consulta [Account servizio Esegui come](https://help.tableau.com/current/server/it-it/runas.htm) .

**Importante**: includi il nome di dominio con il nome utente, ad esempio `example\tableaurunas`.

Immetti la password creata per questo account.

![Finestra di dialogo di impostazione Account servizio Esegui come.](/tableau/current/it-it/server/it-it/Img/config_setup_runas.png)

### Porta gateway

La porta predefinita per l’accesso Web a Tableau Server (via HTTP) è la porta 80. Se quando installi Tableau Server per la prima volta il programma di installazione determina che la porta 80 è in uso, viene utilizzata una porta alternativa (ad esempio 8000) che viene visualizzata nel riquadro Numero porta.

Potresti dover modificare la porta per diverse esigenze di rete. Ad esempio, la presenza di un firewall hardware o un proxy a protezione dell’host di Tableau Server potrebbe rendere sconsigliabile l’esecuzione di un sistema di back-end sulla porta 80.

![Il numero di porta gateway predefinito è 80.](/tableau/current/it-it/server/it-it/Img/config_setup_gw.png)

### Dati di utilizzo del prodotto

Per impostazione predefinita, Tableau Server condivide i dati di utilizzo con Tableau che ci aiuta a capire meglio come si utilizzano i nostri prodotti, a migliorare l’esperienza complessiva e a creare funzioni altamente intelligenti che rendono Tableau ancora più potente.

Deseleziona questa opzione se non vuoi che i dati di utilizzo siano inviati a Tableau.

![Opzione per disabilitare la possibilità di inviare i dati di utilizzo a Tableau.](/tableau/current/it-it/server/it-it/Img/config_setup_prod_usage.png)

È inoltre possibile modificare questa impostazione dopo l’installazione, nella scheda Manutenzione TSM nell’interfaccia utente Web di TSM o utilizzando la CLI di TSM. Per maggiori informazioni, consulta [Dati di utilizzo del server](https://help.tableau.com/current/server/it-it/usage_data_server.htm).

### Installazione della cartella di lavoro di esempio

Per impostazione predefinita, durante l’inizializzazione del server Tableau Server installa cartelle di lavoro di esempio nel sito predefinito.

![Casella di configurazione con l’opzione per includere cartelle di lavoro di esempio.](/tableau/current/it-it/server/it-it/Img/config_setup_samples.png)

In alternativa, puoi pubblicare esempi dopo l’installazione utilizzando il comando tabcmd [publishsamples](https://help.tableau.com/current/server/it-it/tabcmd_cmd.htm#publishsamples).

### Inizializzazione dell’installazione

Dopo aver configurato le opzioni di questa pagina, fai clic su Inizializza.

Il processo di inizializzazione può richiedere alcuni minuti. Quando l’inizializzazione è completa, viene visualizzata la seguente pagina:

![Finestra di dialogo Inizializzazione completata.](/tableau/current/it-it/server/it-it/Img/config_setup_initialize_complete.png)

Configura innanzitutto l’archivio identità, le impostazioni del gateway e l’installazione delle cartelle di lavoro di esempio. Applica le modifiche, verifica facoltativamente la connessione LDAP e quindi inizializza Tableau Server

### Configurare le impostazioni dell’archivio identità

Devi configurare le impostazioni dell’archivio identità per il computer sul quale è in esecuzione Tableau Server.

**Importante**: non puoi apportare modifiche dopo aver configurato e applicato le impostazioni per l’archivio identità.

Utilizza il modello json nell’[Entità identityStore](https://help.tableau.com/current/server/it-it/entity_identity_store.htm) per creare un file json. Dopo aver compilato le opzioni con i valori appropriati, puoi passare il file JSON con questo comando:

`tsm settings import -f path-to-file.json`.

### Configurare le impostazioni del gateway (facoltativo)

A seconda dei requisiti di rete, potresti dover configurare le impostazioni del gateway per il computer di Tableau Server. Se ad esempio abiliti SSL o configuri l’accesso a Tableau Server con un proxy inverso, potresti dover configurare le impostazioni del gateway. Per maggiori informazioni, consulta [Entità gatewaySettings](https://help.tableau.com/current/server/it-it/entity_gateway.htm).

Utilizza il modello json nell’[Entità gatewaySettings](https://help.tableau.com/current/server/it-it/entity_gateway.htm) per creare un file json. Dopo aver compilato le opzioni con i valori appropriati, puoi passare il file JSON con questo comando:

`tsm settings import -f path-to-json-file.json`.

### Configurare i dati di utilizzo del prodotto (facoltativo)

Per impostazione predefinita, Tableau Server condivide i dati di utilizzo con Tableau per aiutarci a capire meglio come vengono utilizzati i nostri prodotti. Questo ci permette di migliorare l’esperienza complessiva dell’utente e di sviluppare funzionalità altamente intelligenti che rendono Tableau ancora più potente.

Tableau raccoglie solo dati comportamentali e di utilizzo, mai i valori riservati del database e i dati di utilizzo non saranno mai condivisi o venduti; il suo unico scopo è quello di migliorare l’esperienza di Tableau.

Se non desideri condividere i dati di utilizzo del prodotto, utilizza il modello json in [Entità shareProductUsageDataSettings](https://help.tableau.com/current/server/it-it/entity_usage.htm) per creare un file json e specificare un valore di `false`. Poi passa il file json con questo comando:

`tsm settings import -f path-to-json-file.json`.

È inoltre possibile modificare questa impostazione dopo l’installazione, nella scheda Manutenzione TSM o utilizzando la CLI di TSM. Per maggiori informazioni, consulta [Dati di utilizzo del server](https://help.tableau.com/current/server/it-it/usage_data_server.htm).

### Configurare l’installazione di una cartella di lavoro campione (facoltativo)

Per impostazione predefinita, durante l’inizializzazione del server Tableau Server installa cartelle di lavoro di esempio nel sito predefinito.

Se non desideri installare le cartelle di lavoro campione durante l’installazione, esegui il comando seguente:

`tsm configuration set -k install.component.samples -v false`

Puoi pubblicare esempi dopo l’installazione utilizzando il comando tabcmd [publishsamples](https://help.tableau.com/current/server/it-it/tabcmd_cmd.htm#publishsamples).

### Applicare le modifiche di configurazione in sospeso:

Dopo aver creato e impostato la configurazione iniziale, devi applicarla. Quando applichi modifiche alla configurazione, tsm verifica le impostazioni esistenti prima di effettuarle.

Per applicare le modifiche di configurazione a Tableau Server, esegui il comando seguente:

`tsm pending-changes apply`

Se le modifiche in sospeso richiedono il riavvio del server, il comando `pending-changes apply` visualizzerà un messaggio per segnalare che verrà eseguito un riavvio. Questo messaggio viene visualizzato anche se il server è stato arrestato, ma in questo caso il riavvio non viene eseguito. Puoi eliminare la richiesta usando l’opzione `--ignore-prompt`, ma questo non modifica il comportamento del riavvio. Se le modifiche non richiedono un riavvio, vengono applicate senza visualizzare alcun messaggio. Per maggiori informazioni, consulta [tsm pending-changes apply](https://help.tableau.com/current/server/it-it/cli_pending-changes.htm#pending-changes-apply).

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

## Fase successiva

Al termine dell’inizializzazione, crea l’account utente dell’amministratore Tableau Server. Vedi [Aggiungere un account Amministratore](https://help.tableau.com/current/server/it-it/startup.htm).

## Altri articoli in questa sezione