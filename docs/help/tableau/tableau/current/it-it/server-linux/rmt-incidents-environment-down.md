---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 282ca4d47df7477ff78fa849f5a3abac746557de2e21e9a2946c3b4539d87a16
title: Ambiente non accessibile
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/rmt-incidents-environment-down.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/rmt-incidents-environment-down.htm
source_site: help.tableau.com
content_type: documentation
content_hash: df8214631f0992b84401a2311f0b66cd91741e97c65f3d9a0fc0497493bdcc58
description: Understand Environment Down incidents in the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Passa al contenuto principale](#main-content)

# Eventi imprevisti Ambiente non accessibile

Gli eventi imprevisti di _Ambiente non accessibile_ saranno registrati come critici al rilevamento dello stato offline di Tableau Server. Di seguito sono riportati alcuni casi di utilizzo in cui Tableau Server viene considerato offline da Tableau Resource Monitoring Tool:

- Resource Monitoring Tool non riesce a ottenere una risposta da Tableau Server. Resource Monitoring Tool eseguirà tre tentativi prima di registrare l’evento imprevisto.
- Se Resource Monitoring Tool rileva che un processo è inattivo in tutti i nodi, verrà registrato un evento imprevisto Ambiente non accessibile.

Resource Monitoring Tool interroga la pagina `http://{TableauServerUrl}/admin/systeminfo.xml` di Tableau Server ogni 30 secondi (per impostazione predefinita) per verificare lo stato. Se l’intervallo di polling di 30 secondi non è sufficiente, aumenta l’intervallo a 60 secondi. Se lo stato è offline o non viene ricevuta alcuna risposta entro il valore impostato per tre intervalli di polling consecutivi, viene creato un evento imprevisto critico.

**Nota:** l’intervallo di polling non può essere impostato utilizzando il comando rmtadmin set. Questa impostazione può essere modificata solo modificando il file config.json.

Un frammento `config.json` di esempio è riportato di seguito:

```
{  
  "background":  {  
   "run":true,
   "loglevel":"Information",
    "pollRates":  {  
      "processStatus":  30000  
      }  
    }  
}
```

| Chiave | Tipo di dati | Obbligatorio? | Descrizione |
| --- | --- | --- | --- |
| `processStatus` | Numero | Facoltativo | La quantità di tempo, espressa in millisecondi, da attendere per il polling dello stato di Tableau Server. |

## Chi può farlo

Amministratore di Resource Monitoring Tool o un utente di Resource Monitoring Tool con ruolo **Gestione server/ambiente.**