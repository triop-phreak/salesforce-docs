---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c3cad7b3b22ead6e6b6c51261c527f7c19f0bcb4bb51bf3e0c16468413051eea
title: File di configurazione principale
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/rmt-config-configFile.md
canonical_url: https://help.tableau.com/current/server/it-it/rmt-config-configFile.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bd2f5544c6c81dc7915076665ca937acc4cb3d3a171f206cbebd1c684b08ec1c
description: Configure RMT Server options using the configuration file.
products:
  - Tableau Advanced Management
---
[Passa al contenuto principale](#main-content)

# File di configurazione del server RMT

Questo argomento descrive le opzioni di configurazione disponibili con il file di configurazione. Per configurare tramite l’interfaccia Web, consulta [Configurazione del server Resource Monitoring Tool](https://help.tableau.com/current/server/it-it/rmt-config-configGui.htm).

Nel tentativo di allinearci con i nostri valori aziendali di uguaglianza, abbiamo modificato la terminologia non inclusiva, quando possibile. Poiché la modifica dei termini in determinati punti può causare problemi per il funzionamento del prodotto, verrà mantenuta la terminologia esistente. Potrai quindi continuare a vedere i termini nei comandi e nelle opzioni dell’interfaccia a riga di comando, nelle cartelle di installazione, nei file di configurazione e in altri casi. Per maggiori informazioni, consulta [Informazioni sulla Guida di Tableau](https://help.tableau.com/current/tableau/it-it/about-tableau-help.htm).

Il file di configurazione si trova in `%PROGRAMFILES%\Tableau\Tableau Resource Monitoring Tool\master\config\config.json`. Questo percorso può variare a seconda dell’installazione.

**Nota:** i valori di configurazione vengono salvati nel file di configurazione. È possibile apportare modifiche direttamente a questo file, ma è consigliabile sfruttare le opzioni di configurazione disponibili nell’interfaccia utente e tramite l’utilità della riga di comando `rmtadmin`. Le modifiche al file di configurazione richiederanno l’applicazione di un riavvio.

Sarà necessario riavviare il server RMT dopo aver apportato modifiche al file di configurazione.

## Conservazione dei dati

Per impostazione predefinita, Resource Monitoring Tool archivia due settimane di dati dettagliati e dieci anni di dati di reporting aggregati.

È configurabile. Ecco un esempio di frammento che definisce le impostazioni di conservazione dei dati:

```
{  
  "db":  {  
    "cleanup":  {  
      "afterDays":  14,  
      "aggregate":  {  
        "afterDays":  3650  
      }  
    }  
  }  
}
```

### Configurazione SMTP

Un frammento `config.json` di esempio che definisce le informazioni SMTP:

```
{  
  "smtp":  {  
    "server":  "localhost",  
    "port":  25,  
    "username":  "my-username",  
    "password":  "my-password",  
    "requireSSL":  true  
  }  
}
```

L’elenco completo dei valori di configurazione disponibile nella sezione di configurazione `smtp`:

| Chiave | Tipo di dati | Obbligatorio? | Descrizione |
| --- | --- | --- | --- |
| `server` | Stringa | Facoltativo | Il server SMTP da utilizzare. Valore predefinito: `localhost` |
| `port` | Numero | Facoltativo | Il numero di porta del server SMTP. Valore predefinito: `25` |
| `username` | Stringa | Facoltativo | Il nome utente da utilizzare se l’autenticazione è richiesta dal server. |
| `password` | Stringa | Facoltativo | La password da utilizzare se l’autenticazione è richiesta dal server. |
| `requireSSL` | Booleano | Facoltativo | `true` se il tuo server SMTP richiede SSL, altrimenti `false`. Valore predefinito: `false` |

## Configurazione notifiche

Un frammento di esempio `config.json` che definisce le informazioni di notifica:

```
{  
  "notifications":  {  
    "email":  {  
      "from":  "sender@domain.com",  
      "to":  "recipient1@domain.com,recipient2@domain.com"  
    }  
  }  
}
```

Le informazioni globali di notifica (come mostrato sopra) possono essere sovrascritte per ambiente nella sezione `environments`:

```
{  
  "environments":  {  
    "Environment1":  {  
      "notifications":  {  
        "email":  {  
          "from":  "sender@domain.com",  
          "to":  "recipient1@domain.com,recipient2@domain.com"  
        }  
      }  
    }  
  }  
}
```

L’elenco completo dei valori di configurazione disponibile nella sezione di configurazione `notifications.email`:

| Chiave | Tipo di dati | Obbligatorio? | Descrizione |
| --- | --- | --- | --- |
| `from` | Stringa | Obbligatorio | L’indirizzo e-mail del mittente. |
| `to` | Stringa | Obbligatorio | L’indirizzo o gli indirizzi e-mail del destinatario. Indirizzi multipli devono essere separati da virgole o punti e virgola. |
| `minimumIncidentSeverity` | Stringa | Facoltativo | La gravità minima dell’incidente a cui saranno inviate le e-mail. Valore predefinito: `critical`. Vedi anche [Tableau Resource Monitoring Tool - Eventi imprevisti](https://help.tableau.com/current/server/it-it/rmt-incidents-index-incidents.htm). |

## Configurazione istogramma

I confini utilizzati per generare istogrammi nell’interfaccia Web sono configurabili, utilizzando un array di valori che rappresentano ogni confine.

L’elenco completo degli istogrammi configurabili nella sezione `monitoring.histograms`:

| Chiave | Tipo di dati | Obbligatorio? | Descrizione |
| --- | --- | --- | --- |
| `viewLoadDuration` | Array di numeri | Facoltativo | I confini dell’istogramma per visualizzare i carichi. I valori sono espressi in millisecondi. Valore predefinito: `[1000, 3000, 6000, 10000]` |
| `externalDataRequestDuration` | Array di numeri | Facoltativo | I confini dell’istogramma per le richieste di dati esterni. I valori sono espressi in millisecondi. Valore predefinito: `[1000, 3000, 6000, 10000]` |
| `backgroundTaskDuration` | Array di numeri | Facoltativo | I confini dell’istogramma per le attività di sfondo. I valori sono espressi in millisecondi. Valore predefinito: `[60000, 300000, 600000, 1800000]` |

Come esempio, per utilizzare i seguenti bucket istogramma per tutto ciò che riguarda l’istogramma a livello globale:

- ≤ 1 secondo
- \> 1 secondo e ≤ 10 secondi
- \> 10 secondi e ≤ 30 secondi
- \> 30 secondi

La configurazione dovrebbe essere visualizzata come segue:

```
{  
  "monitoring":  {  
    "histograms":  {  
      "viewLoadDuration":  [1000,  10000,  30000],  
      "externalDataRequestDuration":  [1000,  10000,  30000],  
      "backgroundTaskDuration":    [1000,  10000,  30000]  
    }  
  }  
}
```

I confini dell’istogramma possono essere impostati anche per ambiente. Ad esempio, per un ambiente il cui identificatore è "ambiente di gestione temporanea", utilizzare i seguenti bucket dell’istogramma della vista:

- ≤ 2.5 secondi
- \> 2,5 secondi e ≤ 5 secondi
- \> 5 secondi e ≤ 30 secondi
- \> 30 secondi e ≤ 1 minuto
- \> 1 minuto e ≤ 10 minuti
- \> 10 minuti

La configurazione dovrebbe essere visualizzata come segue:

```
{  
  "environments":  {  
    "staging-environment":  {  
      "monitoring":  {  
        "histograms":  {  
          "viewLoadDuration":  [2500,  5000,  30000,  60000,  600000]  
        }  
      }  
    }  
  }  
}
```

L'"ambiente di gestione temporanea" rientrerebbe nella configurazione globale dell’istogramma per le attività di sfondo.

## Versione TLS minima

Per impostazione predefinita, RMT utilizzerà una versione sicura di TLS per crittografare il traffico. La versione minima predefinita è 1.2, ma se hai requisiti di sicurezza specifici che impongono la disabilitazione delle versioni precedenti di TLS, puoi modificare la sezione `server.minimumTlsVersion` nel file di configurazione in modo da impostare una versione minima di TLS, come mostrato nel frammento di esempio seguente, dove la versione minima è impostata su 1.3. L'elenco dei valori validi per `minimumTlsVersion` sono definiti in [Protocolli SSL da .Net Core](https://learn.microsoft.com/en-us/dotnet/api/system.security.authentication.sslprotocols?view=net-8.0 "Enumerazione SslProtocols").

```
"server":  {  
  "url":  "https://rmtserver:443",  
  "https":  {
    "enforce":  true,
    "certificate":  {  
      "mode":  Default,  
      "local":  {  
        "name":  null,
        "password":  null      
       },
      "store":  {
        "certificateThumbprint":  ""}  
     }, 
     "minimumTlsVersion":  "Tls13"
   },
```

### Configurazione eventi imprevisti

Vedi [Eventi imprevisti](https://help.tableau.com/current/server/it-it/rmt-incidents-index-incidents.htm) per informazioni sulle opzioni disponibili e su come configurarle.

### Registrazione del server RMT

Consulta [File di log Tableau Resource Monitoring Tool](https://help.tableau.com/current/server/it-it/rmt-admin-logs.htm).

## Agente

Il file di configurazione del servizio dell’agente si trova in `%PROGRAMFILES%\Tableau\Tableau Resource Monitoring Tool\agent\config\config.json`. Questo percorso può variare a seconda dell’installazione.

Sarà necessario riavviare il servizio agente dopo aver apportato modifiche al file di configurazione.

### Rilevamento Tableau Server

In quasi tutte le situazioni gli agenti rilevano automaticamente l’installazione di Tableau Server e non è necessaria alcuna configurazione al di là del [processo di configurazione standard degli agenti](https://help.tableau.com/current/server/it-it/rmt-admin-installation.htm#agent-setup). Se lo si desidera, è comunque possibile configurare manualmente le informazioni di Tableau Server attraverso il file `config.json`.

Un frammento di esempio `config.json` che definisce le informazioni di Tableau Server necessarie per eseguire l’agente:

```
{  
  "agent":  {  
    "tableauServer":  {  
      "override":  true,  
      "productVersion":  2021.4,  
      "applicationDirectory":  "C:\\Tableau\\Tableau Server\\2021.4"  
    }  
  }  
}
```

Per il formato JSON, le barre rovesciate devono essere sostituite come mostrato sopra.

L’elenco completo dei valori di configurazione disponibile nella sezione di configurazione `agent.tableauServer`:

| Chiave | Tipo di dati | Obbligatorio? | Descrizione |
| --- | --- | --- | --- |
| `applicationDirectory` | Stringa | Obbligatorio | La directory radice dell’applicazione Tableau Server. |
| `dataDirectory` | Stringa | Facoltativo | La directory per ottenere i file di dati di Tableau Server. |
| `override` | Booleano | Facoltativo | `true` per far sì che i valori di configurazione abbiano la precedenza sui valori rilevati automaticamente. `false` per far sì che i valori di configurazione agiscano come un fallback nei valori rilevati automaticamente. |
| `productVersion` | Numero | Obbligatorio | Il numero della versione di Tableau Server. |

### Registrazione agente

Consulta [File di log Tableau Resource Monitoring Tool](https://help.tableau.com/current/server/it-it/rmt-admin-logs.htm).

## Comune

Valori di configurazione comuni sono disponibili sia nelle applicazioni del server RMT che dell’agente. Per informazioni sull’individuazione del file di configurazione, consulta le sezioni dedicate alle applicazioni specifiche.

Dovrai riavviare il servizio applicazioni dopo aver apportato modifiche al file di configurazione.

## Messaggi crittografati

Per abilitare la messaggistica crittografata, il server RabbitMQ deve prima essere configurato per consentire il TLS. Per maggiori dettagli, consulta la guida per amministratori [Raccolta di dati crittografati](https://help.tableau.com/current/server/it-it/rmt-admin-encrypted-data-collection.htm).

Durante la configurazione del server RMT o degli agenti per la messaggistica crittografata:

- Il flag `enabled` e il `certificateHostName` devono essere configurati per abilitare la crittografia.
- La variabile `certificateHostName` DEVE corrispondere al nome canonico (CN=) nel certificato del server. In caso contrario, la connessione non verrà stabilita.
- L’impostazione `port` nella sezione `mq` dovrà probabilmente essere modificata in base alla porta TLS configurata da RabbitMQ.

```
{  
  "mq":  {  
    "port":  5671,  
    "tls":  {  
      "enabled":  true,  
      "certificateHostName":  "foo"  
    }  
  }  
}
```

L’elenco completo dei valori di configurazione disponibile nella sezione di configurazione `mq.tls`:

| Chiave | Tipo di dati | Obbligatorio? | Descrizione |
| --- | --- | --- | --- |
| `enabled` | Booleano | Facoltativo | `true` abilita la crittografia TLS per le connessioni di messaggistica. `false` utilizza connessioni non crittografate per la messaggistica. Valore predefinito: `false` |
| `certificateHostName` | Stringa | Facoltativo | `certificateHostName` DEVE corrispondere al nome canonico (CN=) del certificato del server, altrimenti la connessione avrà esito negativo. Valore predefinito: `""` |

## Chi può farlo

Amministratore di Resource Monitoring Tool o un utente di Resource Monitoring Tool con ruolo **Gestione server/ambiente.**