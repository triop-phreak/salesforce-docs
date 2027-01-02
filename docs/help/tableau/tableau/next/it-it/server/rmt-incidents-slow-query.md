---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 71b659f8eb2a4d42172efad58cc2b685b4ffc4b581ddf40ab6ffacb19b41c5bb
title: Query rallentate
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/server/rmt-incidents-slow-query.md
canonical_url: https://help.tableau.com/v0.0/server/it-it/rmt-incidents-slow-query.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d110e44b60ac977fd34005ed21ee4bb7c1a620fbdc09e33429b021b1d7adcb93
description: Understand and configure slow query incidents in the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Passa al contenuto principale](#main-content)

# Eventi imprevisti sulle query rallentate

Gli eventi imprevisti _query rallentate_ vengono attivati quando una qualsiasi query sui dati richiede troppo tempo per essere completata. Per impostazione predefinita, un evento imprevisto di tipo query rallentata attiva un avviso se per l’esecuzione di una query sui dati vengono impiegati almeno 30 secondi.

Puoi configurare le soglie utilizzando l’interfaccia Web del server RMT o aggiornando il file di configurazione `config.json`.

Per impostare le soglie per gli eventi imprevisti relativi alle query rallentate, dal menu **Admin** seleziona **Configuration**, quindi passa alla scheda **Incidents**.

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>Chiave</th><th>Obbligatorio?</th><th>Descrizione</th></tr></thead><tbody><tr><td><b>Severity</b></td><td>Obbligatorio</td><td><p>Vedi <a href="https://help.tableau.com/v0.0/server/it-it/rmt-incidents-index-incidents.htm#incident-severity-levels">Livello di gravità dell’evento imprevisto</a>.</p></td></tr><tr><td><b>Duration</b></td><td>Obbligatorio</td><td>La durata minima per considerare una query rallentata. I valori sono espressi in secondi.</td></tr></tbody></table>

Un frammento `config.json` di esempio che definisce un evento imprevisto di tipo query rallentata:

```
{  
 "monitoring":  {  
    "incidents":  {  
      "triggers":  [  
        {  
          "counter":  "DataQueryDuration",  
          "severity":  "critical",  
          "threshold":  45000  
        }  
      ]  
    }  
  }  
}
```

L’evento imprevisto query rallentata si attiva se per l’esecuzione di una query sui dati vengono impiegati almeno 45 secondi.

Gli eventi imprevisti possono essere configurati in base all’ambiente. Ad esempio, la configurazione per attivare un avviso in un ambiente il cui identificatore è "staging-environment" quando per l’esecuzione di una query sui dati vengono impiegati più di 30 secondi ha un aspetto simile al seguente:

```
{  
  "environments":  {  
    "staging-environment":  {  
     "monitoring":  {  
       "incidents":  {  
          "triggers":  [  
            {  
              "counter":  "DataQueryDuration",  
              "severity":  "warning",  
              "threshold":  30000  
            }  
          ]  
        }  
      }  
    }  
  }  
}
```

| Chiave | Tipo di dati | Obbligatorio? | Descrizione |
| --- | --- | --- | --- |
| `counter` | Stringa | Obbligatorio | Gli eventi imprevisti di tipo query rallentata utilizzano l’identificatore `DataQueryDuration`. |
| `severity` | Stringa | Facoltativo | Vedi [Livello di gravità dell’evento imprevisto](https://help.tableau.com/v0.0/server/it-it/rmt-incidents-index-incidents.htm#incident-severity-levels). Valore predefinito: `Warning` |
| `threshold` | Numero | Obbligatorio | La durata minima per considerare una query rallentata. I valori sono espressi in millisecondi. |

## Chi può farlo

Amministratore di Resource Monitoring Tool o un utente di Resource Monitoring Tool con ruolo **Gestione server/ambiente.**