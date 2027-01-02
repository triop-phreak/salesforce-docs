---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f1d8415ee8d74ac98ffb27eebf94450f45c3a4d7cd8b91fbe060370bbd8a3fb4
title: "Upgrade del server: raccogliere i dettagli della configurazione"
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/server-upgrade-prepare-gather-config.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/server-upgrade-prepare-gather-config.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c0c1668ba0cf71c48f32f6afdb95850e683328ca60a3fb9ee0b0c2fc55cdfc29
description: Gather configuration details before a Tableau Server upgrade.
---
[Passa al contenuto principale](#main-content)

# Upgrade del server: raccogliere i dettagli della configurazione

Se esegui un upgrade sul posto (non aggiorni l’hardware come parte dell’upgrade), quasi tutti i dati di configurazione vengono mantenuti. In senso stretto, in questo caso non è necessario raccogliere tutte le informazioni sulla configurazione. Tuttavia, è consigliabile raccogliere le informazioni come descritto in questo argomento. Nel caso peggiore, se l’upgrade dovesse avere esito negativo, avrai una registrazione di tutte le informazioni di configurazione, qualora fosse necessario eseguire il ripristino. In ogni caso, puoi utilizzare i dettagli sulla configurazione raccolti per verificare l’upgrade dopo averlo completato.

## Acquisire screenshot

Un modo relativamente rapido per registrare gli elementi di base della configurazione consiste nell’acquisire screenshot delle pagine dell’interfaccia Web di TSM e dell’area di amministrazione di Tableau Server.

Fai clic su tutte le pagine visibili e acquisisci screenshot:

- [Accedere all’interfaccia utente Web di Tableau Services Manager](https://help.tableau.com/current/server-linux/it-it/sign_in_tsm.htm)
- [Accedere all’area di amministrazione di Tableau Server](https://help.tableau.com/current/server-linux/it-it/sign_in_server_admin.htm)

## Registrare i conteggi degli oggetti

Nell’area di amministrazione di Tableau Server, conteggia e registra i seguenti elementi in ogni sito:

- Progetti, cartelle di lavoro, viste e origini dati
- Utenti e gruppi

## Registrare la configurazione del firewall

Se hai configurato un firewall locale per Tableau Server su Linux, è consigliabile copiare la configurazione a scopo di registrazione.

Nella documentazione del programma di installazione è descritto come utilizzare [Firewalld](http://www.firewalld.org/) per configurare il firewall nelle distribuzioni singole e multi-nodo di Tableau Server in esecuzione sulle distribuzioni RHEL/CentOS. Vedi [Configurare il firewall locale](https://help.tableau.com/current/server-linux/it-it/config_firewall_linux.htm).

Esegui questo comando per recuperare la configurazione del firewall:

sudo firewall-cmd --list-all

## Verificare la scadenza del certificato del controller TSM

Verifica che il certificato per il controller TSM sia ancora valido.

Per verificare la data di scadenza del certificato SSL del controller TSM:

1. Apri una sessione del terminale.
2. Digita i seguenti comandi per visualizzare le date di validità del certificato:
    
    openssl s\_client -connect <tsm\_servername>:8850
    
    echo | openssl s\_client -connect <tsm\_servername>:8850 2>/dev/null | openssl x509 -noout -dates
3. Se il certificato è scaduto, [apri un caso](https://www.tableau.com/it-it/support/case) con il nostro team di assistenza, che ti fornirà il supporto necessario.

## Raccogliere le risorse esistenti

Molti dei file di supporto (certificati, metadati IdP, logo e così via) caricati su Tableau Server non sono accessibili con TSM dopo il caricamento. In particolare, i file caricati e gestiti dal Servizio file client vengono rinominati e offuscati prima di essere distribuiti nella distribuzione. Questo processo esegue inoltre la parametrizzazione degli attributi dei file richiesti dai servizi di Tableau. Di conseguenza, i file seguenti non vengono mappati a un singolo percorso di file nel file system. Se hai caricato uno dei file seguenti, assicurati di averne salvato delle copie dal computer che esegue Tableau Server:

- File di certificato SAML
- File di chiave SAML
- File di metadati IdP SAML
- OpenID.static.file
- Kerberos.keytab file
- File keytab Kerberos LDAP
- File di configurazione Kerberos LDAP
- File di certificato di SSL reciproca
- File di revoca di certificato di SSL reciproca
- File di personalizzazione logo intestazione
- File di personalizzazione logo accesso
- File di personalizzazione logo compatto

## Raccogliere informazioni sulla configurazione personalizzata

Alcune informazioni di configurazione non sono visualizzate nelle pagine Web di TSM o Tableau Server. Questa sezione include i dettagli di configurazione che potrebbe essere necessario raccogliere a seconda di come è stata personalizzata la distribuzione Tableau.

### SMTP protetto

Se hai configurato TLS per Tableau Server, sarà necessario registrare le configurazioni relative a TLS, che non sono incluse nella configurazione Server e-mail dell’interfaccia utente Web di TSM.

Per raccogliere le configurazioni relative a TLS, è necessario eseguire `tsm configuration get` con i seguenti valori delle chiavi:

- `svcmonitor.notification.smtp.ssl_enabled`
- `svcmonitor.notification.smtp.ssl_required`
- `svcmonitor.notification.smtp.ssl_check_server_identity`
- `svcmonitor.notification.smtp.ssl_trust_all_hosts`
- `svcmonitor.notification.smtp.ssl_ciphers`
- `svcmonitor.notification.smtp.ssl_versions`

Ad esempio, per recuperare l’elenco delle crittografie configurate per TLS SMTP, esegui questo comando:

tsm configuration get -k svcmonitor.notification.smtp.ssl\_ciphers

Ulteriori informazioni su ciascuna delle chiavi sopra riportate sono disponibili nella sezione relativa all’interfaccia della riga di comando di TSM in [Configurare l’impostazione SMTP](https://help.tableau.com/current/server-linux/it-it/config_smtp.htm).

### Estensioni di analisi

Se hai configurato estensioni di analisi (precedentemente denominate "servizi esterni"), sarà necessario registrare le informazioni di configurazione. L’upgrade a Tableau Server 2020.2 o versione successiva rimuoverà tutta la configurazione per questa funzionalità.

Per recuperare la configurazione delle estensioni di analisi dalle versioni di Tableau Server da 2019.1 a 2020.1, esegui questo comando:

tsm security vizql-extsvc-ssl list

Per recuperare la password archiviata per la connessione alle estensioni di analisi (se presente), esegui questo comando tsm:

tsm configuration get -k vizqlserver.rserve.password

Devi inoltre disporre di una copia del certificato per le estensioni di analisi, se hai configurato SSL.

### Repository esterno

Questo vale solo se utilizzi la configurazione del repository esterno con Tableau Server. Se non sai se sia applicabile nel tuo caso, consulta [Repository esterno di Tableau Server](https://help.tableau.com/current/server-linux/it-it/server_external_repo.htm).

Se utilizzi un repository esterno, potrebbe dover eseguire delle fasi aggiuntive durante l’aggiornamento.

- **Nessun cambio di versione:** se non c’è nessun cambio di versione in PostgreSQL, non sono necessarie azioni speciali.
- **Modifica della versione secondaria:** in caso di modifica della versione secondaria in PostgreSQL, devi aggiornare il repository esterno prima di aggiornare Tableau Server. Nella maggior parte dei casi esistono metodi sul posto per farlo. Il metodo che utilizzi dipende dalla posizione del tuo repository e va oltre lo scopo di questa documentazione.
- **Modifica della versione principale:** in caso di modifica della versione principale di PostgreSQL, devi seguire le fasi descritte in [Eseguire l’upgrade di Tableau Server con repository esterno per una nuova versione principale di PostgreSQL](https://help.tableau.com/current/server-linux/it-it/server_external_repo_upgrade_postgres.htm).
    
    Le fasi includono:
    
    1. Creazione di una nuova istanza del database PostgreSQL. Per maggiori informazioni, consulta:
        - [Creare un’istanza database PostgreSQL su AWS Relational Database Service (RDS)](https://help.tableau.com/current/server-linux/it-it/server_external_repo_configure_RDS.htm)
        - [Creare un’istanza PostgreSQL del database di Azure in Azure](https://help.tableau.com/current/server-linux/it-it/server_external_repo_configure_Azure.htm)
        - [Creare un’istanza PostgreSQL su Google Cloud](https://help.tableau.com/current/server-linux/it-it/server_external_repo_configure_gcp.htm)
        - [Creare un database PostgreSQL come installazione autonoma](https://help.tableau.com/current/server-linux/it-it/server_external_repo_configure_standalone.htm)
    2. Crea un file di configurazione e scarica il file del certificato SSl per la nuova istanza creata nella fase 1.
    
    Durante l’upgrade, sarà necessario puntare Tableau Server alla nuova istanza utilizzando il file di configurazione. Il processo di upgrade eseguirà la migrazione dei contenuti dal repository esterno corrente alla nuova istanza. Per maggiori dettagli, consulta [Eseguire l’upgrade di Tableau Server con repository esterno per una nuova versione principale di PostgreSQL](https://help.tableau.com/current/server-linux/it-it/server_external_repo_upgrade_postgres.htm).

### Archivio file esterno

Non sono richieste fasi, azioni o configurazioni speciali durante l’aggiornamento di Tableau Server configurato con Archivio file esterno. Puoi aggiornare Tableau Server utilizzando la normale procedura.

### Personalizzazione delle porte

Se hai modificato l’intervallo delle porte dinamiche o hai configurato manualmente le porte per Tableau Server, registra le modifiche apportate.

Esegui questo comando:

tsm topology list-ports

Per maggiori informazioni, consulta [Porte di Tableau Services Manager](https://help.tableau.com/current/server-linux/it-it/ports.htm).

Passa a [Upgrade del server: verificare lo stato delle licenze](https://help.tableau.com/current/server-linux/it-it/server-upgrade-prepare-verify-licensing.htm)