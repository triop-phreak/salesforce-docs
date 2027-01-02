---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5d3cc272e6cb2335417418b527a71028e1a47739b05cf90281d1077da0be415d
title: Configurazione di certificati personalizzati interni per Tableau Server
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/internal-certs-server.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/internal-certs-server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 729b61c0c3e01b29521d576782fa7f3202ff9f726801da871dd9c023fd43d7b2
description: Configure forward proxies, reverse proxies, and load balancers for Tableau Server.
---
[Passa al contenuto principale](#main-content)

# Configurazione di certificati personalizzati interni per Tableau Server

**Versione:** aggiunto nella versione 2026.3.0.

Per impostazione predefinita, Tableau Server utilizza certificati autofirmati per crittografare le comunicazioni tra componenti e servizi interni.A partire dalla versione 2026.3.0, gli amministratori del server hanno la possibilità di sostituire quei certificati generati da TSM con certificati personalizzati rilasciati dalla propria PKI o autorità di certificazione (CA) aziendale.Questo argomento illustra come configurare Tableau Server per l’utilizzo di certificati personalizzati per le comunicazioni interne tra servizi anziché dei certificati autofirmati predefiniti.Alcuni certificati sono specifici del servizio, mentre altri sono per componenti che utilizzano più servizi.Per semplicità, qui utilizziamo il termine “servizi” per includere entrambi i casi.

**Nota:** i certificati personalizzati e i comandi TSM per configurare Tableau Server descritti in questo articolo sono specifici per le comunicazione interne tra servizi di Tableau Server.Questi certificati sono distinti da quelli di SSL esterno (gateway), che si interfaccia con i browser e altri client esterni.Per informazioni sulla configurazione di SSL esterno, consulta [Configurare SSL per il traffico HTTP esterno da e verso Tableau Server](https://help.tableau.com/current/server-linux/it-it/ssl_config.htm).Ti consigliamo di utilizzare un certificato separato per SSL esterno (gateway).

## Perché utilizzare certificati personalizzati?

Non tutte le installazioni di Tableau Server richiedono certificati personalizzati, ma per le aziende che devono rispettare i requisiti di conformità dei settori regolamentati (ad esempio FIPS), la possibilità di utilizzare certificati personalizzati al posto di quelli autofirmati diventa di fondamentale importanza.Questi potrebbero anche essere necessari per risolvere i problemi rilevati dalle scansioni di sicurezza che segnalano i certificati interni autofirmati.Spetta ai team IT e della sicurezza comunicarti se devi utilizzare certificati personalizzati.

## Servizi che supportano i certificati personalizzati

I seguenti servizi interni supportano i certificati personalizzati.Utilizza il nome del servizio con l’opzione `--name` di `tsm security internal-cert set` e `tsm security internal-cert reset`.Per visualizzare i nomi dei servizi disponibili, esegui `tsm security internal-cert list` senza l’opzione `--name`.

- TLS semplice (certificato server e chiave, con una catena facoltativa):
    
    `apiGateway`, `gatewayInternal`, `hyper`, `jmx`, `thrift`, `tsigLogs`, `relationshipService`, `recommendationsService`, `vizportalMetadataApi` e `backgrounderMetadataApi`
- TLS reciproca (mTLS), che richiede un certificato client e una chiave oltre al certificato server:
    
    `activemqMTLS`, `coordinationService`
    
    **Nota:** il servizio di coordinamento può anche essere configurato con il proprio comando se scegli di utilizzare un certificato separato a tale scopo.Per maggiori informazioni, consulta [(Facoltativo) Configurazione di un certificato personalizzato separato per il servizio di coordinamento](#internal-cert-zk) più avanti.

Inoltre, `tsm security internal-cert set-all` orchestra i seguenti sottosistemi preesistenti:

- SSL del repository (PostgreSQL), SSL del controller TSM e OpenSearch (server di indicizzazione e ricerca).
    
    Quando utilizzi `set-all`, il certificato server viene mappato ai certificati del nodo e del servizio, il certificato client viene mappato al client ActiveMQ e all’amministratore di OpenSearch e la catena viene mappata alla CA di OpenSearch.

## Requisiti dei certificati

I certificati e le chiavi che fornisci a questi comandi devono soddisfare i seguenti requisiti:

- I certificati devono essere in formato X.509 con codifica PEM.Le chiavi private devono essere in formato PKCS#1 o PKCS#8.
- Gli algoritmi di chiave RSA ed ECC (EC/ECDSA) sono supportati.Le chiavi DSA vengono rifiutate.
- Le chiavi crittografate sono supportate.Per specificare la passphrase, utilizza le opzioni `--passphrase` e `--client-passphrase`.
- Non è obbligatorio fornire un file della catena, ma la maggior parte delle distribuzioni ne richiede uno.Per una CA privata o interna, la CA radice deve essere inclusa nella catena.La CA radice può essere omessa solo se il certificato è stato emesso da una CA pubblica nota già considerata attendibile dalla JVM.La CA radice deve inoltre essere installata nel sistema operativo e nel truststore Java su tutti i nodi.
- Verifica del nome host: il certificato del controller TSM deve includere il nome di dominio completo (FQDN) del nodo controller come nome comune (CN) o come Subject Alternative Name (SAN) DNS, ad esempio `DNS:<value returned by the Linux hostname command>`.Questo requisito da solo è sufficiente per la convalida.Altri certificati interni non convalidano i nomi host al momento.Per garantire la validità del certificato nel caso in cui il controller TSM venga spostato su un nodo diverso, rilascia il certificato con SAN che coprono ogni nodo del cluster che potrebbero eseguire il controller oppure utilizza una SAN con carattere jolly per il dominio condiviso, ad esempio `DNS:*.corp.example.com`.
- Extended Key Usage (EKU): non impostare EKU solo su `serverAuth` o `clientAuth`.Puoi lasciare EKU non impostato o impostarlo su entrambi i valori, ma non su uno singolarmente.

## Configurare Tableau Server con certificati personalizzati per le comunicazioni interne

Con la funzionalità dei certificati personalizzati di Tableau Server viene introdotta una serie di nuovi comandi dell’interfaccia della riga di comando di TSM.Questi comandi consentono agli amministratori di designare i certificati che Tableau Server deve utilizzare per la comunicazione tra i servizi interni.I nuovi comandi includono una serie di sottocomandi in `tsm security internal-cert` e una serie analoga di sottocomandi in `tsm security coordination-service-internal-cert` specifici per il servizio di coordinamento.

### Configurazione di certificati personalizzati per singoli servizi

Un amministratore del server può impostare un certificato personalizzato per singoli servizi.

Per configurare certificati personalizzati in base al singolo servizio:

- Utilizza `[tsm security internal-cert list](https://help.tableau.com/current/server-linux/it-it/cli_security_tsm.htm#internal-cert-list)` per visualizzare i certificati interni configurati.
- Utilizza `[tsm security internal-cert reset](https://help.tableau.com/current/server-linux/it-it/cli_security_tsm.htm#internal-cert-reset)` per ripristinare il certificato autofirmato predefinito di un certificato interno per un servizio specificato.
- Utilizza `[tsm security internal-cert set](https://help.tableau.com/current/server-linux/it-it/cli_security_tsm.htm#internal-cert-set)` per configurare un certificato interno per un servizio specificato.
- Utilizza `[tsm security coordination-service-internal-cert set](https://help.tableau.com/current/server-linux/it-it/cli_security_tsm.htm#coordination-service-internal-cert-set)` per configurare un certificato interno per il servizio di coordinamento.

### Configurazione in blocco di certificati personalizzati

Un amministratore del server può anche impostare in blocco certificati personalizzati per tutti i servizi applicabili.

Per configurare in blocco i certificati personalizzati (tutti i servizi applicabili):

- Utilizza `[tsm security internal-cert list](https://help.tableau.com/current/server-linux/it-it/cli_security_tsm.htm#internal-cert-list)` per visualizzare i certificati interni configurati.
- Utilizza `[tsm security internal-cert reset-all](https://help.tableau.com/current/server-linux/it-it/cli_security_tsm.htm#internal-cert-reset-all)` per ripristinare il certificato autofirmato predefinito dei certificati interni per tutti i servizi applicabili.
- Utilizza `[tsm security internal-cert set-all](https://help.tableau.com/current/server-linux/it-it/cli_security_tsm.htm#internal-cert-set-all)` per configurare un certificato interno per tutti i servizi applicabili.

Nota: per escludere servizi specifici durante l’utilizzo dei comandi `set-all` o `reset-all`, utilizza l’opzione `--exclude <service>`.

### (Facoltativo) Configurazione di un certificato personalizzato separato per il servizio di coordinamento

Il certificato del servizio di coordinamento (ZooKeeper) può essere configurato separatamente utilizzando il comando `tsm security coordination-service-internal-cert` e presenta requisiti e limitazioni specifici.Potresti scegliere di configurare il servizio di coordinamento separatamente per motivi di sicurezza o per limitare l’impatto nel caso in cui si verifichino problemi e tu debba reimpostare un certificato.

- Utilizza `[tsm security coordination-service-internal-cert list](https://help.tableau.com/current/server-linux/it-it/cli_security_tsm.htm#coordination-service-internal-cert-list)` per visualizzare il certificato interno configurato per il servizio di coordinamento.
- Utilizza `[tsm security coordination-service-internal-cert reset](https://help.tableau.com/current/server-linux/it-it/cli_security_tsm.htm#coordination-service-internal-cert-reset)` per ripristinare il certificato autofirmato predefinito di un certificato interno per il servizio di coordinamento.
- Utilizza `[tsm security coordination-service-internal-cert set](https://help.tableau.com/current/server-linux/it-it/cli_security_tsm.htm#coordination-service-internal-cert-set)` per configurare un certificato personalizzato per il servizio di coordinamento.

In caso di problemi con il certificato del servizio di coordinamento, devi adottare misure specifiche per evitare una reinstallazione completa con il backup di Tableau Server.Per maggiori informazioni, consulta [Recupero di un certificato personalizzato del servizio di coordinamento](https://help.tableau.com/current/server-linux/it-it/internal-certs-recovery-zk.htm).

## Argomenti correlati

## Altri articoli in questa sezione