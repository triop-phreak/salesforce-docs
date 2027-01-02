---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 16140c9c9d8f1ebbf3e35ac76304c674dc6386848cb86868bf0f69bd0d30a69a
title: Raccolta di dati crittografati
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/rmt-admin-encrypted-data-collection.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/rmt-admin-encrypted-data-collection.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b9db232d8dee69d6a10d754c4f831b120a994e941cc605a18b3bf1f27c14689f
description: Enable encrypted data collection between RMT components and Tableau Server.
products:
  - Tableau Advanced Management
---
[Passa al contenuto principale](#main-content)

# Raccolta di dati crittografati

Per assicurarsi che la raccolta dati da Tableau Server in Tableau Resource Monitoring Tool sia crittografata, è necessario abilitare le comunicazioni tra il server RMT e gli agenti e le connessioni del repository di Tableau Server per l’uso dei messaggi crittografati.

## Per le versioni 2022.3 e successive

- Se RabbitMQ è installato nello stesso computer del server RMT (configurazione locale), le comunicazioni tra il server RMT e gli agenti sono crittografate per impostazione predefinita in Tableau Resource Monitoring Tool. Non è richiesta alcuna configurazione per la crittografia tra RabbitMQ e il server RMT.
- Se RabbitMQ viene ospitato all’esterno del server RMT (configurazione esterna), devi seguire la stessa procedura descritta nella sezione [Per le versioni 2022.2 e precedenti](#For) di questo argomento

In entrambi i casi sopra descritti dovrai abilitare e configurare il database del repository per le [comunicazioni crittografate a Tableau Server](#Tableau).

## Configurazione SSL del repository di Tableau

1. Verifica che Tableau Server sia configurato per l’utilizzo delle connessioni SSL per le connessioni Postgres interne. Per maggiori informazioni, consulta [Configurare SSL per le comunicazioni interne a Postgres](https://help.tableau.com/current/server-linux/it-it/ssl_config_postgres.htm). Resource Monitoring Tool consente di utilizzare il file del certificato o l’identificazione personale per le connessioni SSL. Se prevedi di utilizzare il file del certificato, copia il file del certificato generato da Tableau Server per le connessioni SSL Postgres interne nel computer in cui prevedi di installare il server RMT. Per ulteriori informazioni, consulta [Configurare SSL Postgres per consentire le connessioni dirette da client](https://help.tableau.com/current/server-linux/it-it/ssl_config_direct_cx.htm).
2. Nell’interfaccia Web del server RMT menu Admin seleziona Environments. Fai clic sull’icona di modifica dell’ambiente.
    
    Nella sezione Tableau Repository Configuration:
    
    1. Nella casella a discesa SSL Mode seleziona Prefer SSL o Require SSL per configurare le connessioni SSL al repository di Tableau. La scelta Disable indica che SSL non verrà mai utilizzato per effettuare connessioni al repository di Tableau Server.
        
        Nella modalità Prefer SSL, Resource Monitoring Tool utilizzerà SSL al primo tentativo e, in caso abbia esito negativo, tenterà successivamente una connessione non crittografata.
        
        Nella modalità Require SSL, se la connessione SSL non riesce, le connessioni al repository di Tableau Server avranno esito negativo. In questo caso, verranno utilizzate le connessioni tramite l’API REST di Tableau Server per comunicare con Tableau Server.
    2. Puoi scegliere di fornire l’identificazione personale generata da Tableau Server oppure copiare il file **server.crt** nel computer Server master di Resource Monitoring Tool. Se scegli di copiare il file del certificato, non è necessario fornire l’identificazione personale. Per ulteriori informazioni, consulta [Configurare SSL Postgres per consentire le connessioni dirette da client](https://help.tableau.com/current/server-linux/it-it/ssl_config_direct_cx.htm).

## Per le versioni 2022.2 e precedenti

La comunicazione crittografata tra l’agente (o gli agenti) e il server RMT è possibile eseguendo le seguenti operazioni:

- [Configurazione di RabbitMQ con certificati SSL/TLS.](#RabbitMQ)
- [Configurazione del server RMT e degli agenti per abilitare la messaggistica crittografata.](#Setup)
- [Configurazione di connessioni crittografate al repository di Tableau](#Tableau).

## Configurazione di RabbitMQ

Per i dettagli sulla configurazione del server RabbitMQ, fai riferimento alla documentazione di RabbitMQ per la [Configurazione TLS](https://www.rabbitmq.com/ssl.html).

## Configurazione di Tableau Resource Monitoring Tool

Dopo che RabbitMQ è stato configurato per TLS, tutte le applicazioni client, il server RMT Tableau Resource Monitoring Tool e tutti gli agenti dovranno essere configurati per abilitare la messaggistica crittografata. Esegui le operazioni seguenti nell’interfaccia Web del server RMT:

1. Nel computer in cui è installato il server RMT, vai all’indirizzo: _http://<nomehost>/setup/server_.
2. Nella sezione Coda di messaggi seleziona la casella di controllo Abilita TLS e specifica il nome host del certificato.
3. Aggiorna le informazioni sulla porta, se necessario.

Durante la configurazione del server RMT e degli agenti per la messaggistica crittografata:

- Il flag `enabled` e il `certificateHostName` devono essere configurati per abilitare la crittografia.
- La variabile `certificateHostName` deve corrispondere al nome canonico (CN=) nel certificato del server. In caso contrario, la connessione non verrà stabilita.
- Il numero `port` dovrà probabilmente essere modificato in base alla porta TLS configurata in RabbitMQ.

**Nota:** se gli agenti erano già registrati prima della configurazione di SSL, sarà necessario registrarli nuovamente. A tale scopo, scarica il nuovo file di bootstrap e ripeti la registrazione dell’agente con il nuovo file di bootstrap. Per maggiori informazioni su come ripetere la registrazione dell’agente, consulta [Ripetizione della registrazione di un agente](https://help.tableau.com/current/server-linux/it-it/rmt-tableau-server-topology-changes.htm#reregister-agent).

## Chi può farlo

Per configurare la raccolta di dati crittografati è necessario essere un amministratore sia di Tableau Server che di Resource Monitoring Tool.