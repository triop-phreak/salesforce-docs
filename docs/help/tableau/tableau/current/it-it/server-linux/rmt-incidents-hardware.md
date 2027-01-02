---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b7115d7f8cdfd09ea11cc9edba5f193d24a452f8648abc86ae154d75ff7eee25
title: Hardware
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/rmt-incidents-hardware.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/rmt-incidents-hardware.htm
source_site: help.tableau.com
content_type: documentation
content_hash: eccffe2bfece606c0c959ea92bbb6fd1909435f27a492e5575981a32e968f50d
description: Configure hardware incidents to monitor server CPU, memory, and disk in RMT.
products:
  - Tableau Advanced Management
---
[Passa al contenuto principale](#main-content)

# Eventi imprevisti hardware

_Hardware_ Gli eventi imprevisti monitorano il server stesso. Possono essere utilizzati come supporto per identificare i problemi del server che influiscono sulle prestazioni di Tableau Server.

Puoi impostare soglie per i seguenti elementi:

- Utilizzo della CPU
- Memoria disponibile
- Utilizzo della memoria
- Spazio libero su disco

I seguenti eventi imprevisti sono configurati per impostazione predefinita nel caso di una nuova installazione di Tableau Resource Monitoring Tool:

- Quando lo spazio disponibile su disco scende al di sotto di 10 GB per 10 minuti o più, viene registrato un evento imprevisto di avviso. Quando lo spazio disponibile su disco scende al di sotto di 5 GB per 10 minuti o più, viene registrato un evento imprevisto critico.
- Quando la memoria disponibile scende al di sotto di 8 GB per oltre 10 minuti, viene registrato un evento imprevisto di avviso.
- Quando l’utilizzo della CPU per l’intero server è pari o superiore all’80% per 5 minuti, viene registrato un evento imprevisto di avviso.

**Nota:** gli eventi imprevisti relativi alla memoria sono configurati in multipli binari di byte.

Puoi configurare le soglie utilizzando l’interfaccia Web del server RMT o aggiornando il file di configurazione `config.json`.

Per impostare le soglie per gli eventi imprevisti dei componenti hardware, dal menu **Admin** seleziona **Configuration**, quindi passa alla scheda **Incidents**.

Per **CPU Usage**, imposta i valori seguenti:

Per impostare le soglie per gli eventi imprevisti dei componenti hardware, dal menu **Admin** seleziona **Configuration**, quindi passa alla scheda **Incidents**.

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>Chiave</th><th>Obbligatorio?</th><th>Descrizione</th></tr></thead><tbody><tr><td><b>Severity</b></td><td>Obbligatorio</td><td><p>Vedi <a href="https://help.tableau.com/current/server-linux/it-it/rmt-incidents-index-incidents.htm#incident-severity-levels">Livello di gravità dell’evento imprevisto</a>.</p></td></tr><tr><td><b>Process</b></td><td>Obbligatorio</td><td>La soglia si applica all’intero sistema Tableau Server o a un singolo processo, come specificato.</td></tr><tr><td><b>Start Threshold</b></td><td>Obbligatorio</td><td>L’utilizzo della CPU deve superare il valore specificato perché venga creato e monitorato un evento imprevisto. Imposta la percentuale e la durata della soglia.</td></tr><tr><td><b>End Threshold</b></td><td>Facoltativo</td><td>L’utilizzo della CPU che deve scendere al di sotto del valore specificato perché un evento imprevisto sia considerato risolto.</td></tr></tbody></table>

Per **Available Memory**, imposta i valori seguenti:

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>Chiave</th><th>Obbligatorio?</th><th>Descrizione</th></tr></thead><tbody><tr><td><b>Severity</b></td><td>Obbligatorio</td><td><p>Vedi <a href="https://help.tableau.com/current/server-linux/it-it/rmt-incidents-index-incidents.htm#incident-severity-levels">Livello di gravità dell’evento imprevisto</a>.</p></td></tr><tr><td><b>Start Threshold</b></td><td>Obbligatorio</td><td>La memoria disponibile deve scendere al di sotto del valore specificato perché venga creato e monitorato un evento imprevisto. Imposta la percentuale e la durata della soglia.</td></tr><tr><td><b>End Threshold</b></td><td>Facoltativo</td><td>La memoria disponibile deve essere superiore al valore specificato perché un evento imprevisto sia considerato risolto.</td></tr></tbody></table>

Per **Memoria Usage**, imposta i valori seguenti:

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>Chiave</th><th>Obbligatorio?</th><th>Descrizione</th></tr></thead><tbody><tr><td><b>Severity</b></td><td>Obbligatorio</td><td><p>Vedi <a href="https://help.tableau.com/current/server-linux/it-it/rmt-incidents-index-incidents.htm#incident-severity-levels">Livello di gravità dell’evento imprevisto</a>.</p></td></tr><tr><td><b>Process</b></td><td>Obbligatorio</td><td>La soglia si applica all’intero sistema Tableau Server o a un singolo processo, come specificato.</td></tr><tr><td><b>Start Threshold</b></td><td>Obbligatorio</td><td>L’utilizzo della memoria deve essere uguale al valore specificato perché venga creato e monitorato un evento imprevisto. Imposta la percentuale e la durata della soglia.</td></tr><tr><td><b>End Threshold</b></td><td>Facoltativo</td><td>L’utilizzo della memoria deve essere inferiore al valore specificato perché un evento imprevisto sia considerato risolto.</td></tr></tbody></table>

Per **Free Disk Space**, imposta i valori seguenti:

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>Chiave</th><th>Obbligatorio?</th><th>Descrizione</th></tr></thead><tbody><tr><td><b>Severity</b></td><td>Obbligatorio</td><td><p>Vedi <a href="https://help.tableau.com/current/server-linux/it-it/rmt-incidents-index-incidents.htm#incident-severity-levels">Livello di gravità dell’evento imprevisto</a>.</p></td></tr><tr><td><b>Start Threshold</b></td><td>Obbligatorio</td><td>Lo spazio libero su disco deve scendere al di sotto del valore specificato perché venga creato e monitorato un evento imprevisto. Imposta la percentuale e la durata della soglia.</td></tr><tr><td><b>End Threshold</b></td><td>Facoltativo</td><td>Lo spazio libero su disco deve essere superiore al valore specificato perché un evento imprevisto sia considerato risolto.</td></tr></tbody></table>

Per **Disk Queue Length**, imposta i valori seguenti:

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>Chiave</th><th>Obbligatorio?</th><th>Descrizione</th></tr></thead><tbody><tr><td><b>Severity</b></td><td>Obbligatorio</td><td><p>Vedi <a href="https://help.tableau.com/current/server-linux/it-it/rmt-incidents-index-incidents.htm#incident-severity-levels">Livello di gravità dell’evento imprevisto</a>.</p></td></tr><tr><td><b>Start Threshold</b></td><td>Obbligatorio</td><td>La lunghezza della coda del disco deve essere uguale al valore specificato perché venga creato e monitorato un evento imprevisto. Imposta la percentuale e la durata della soglia.</td></tr><tr><td><b>End Threshold</b></td><td>Facoltativo</td><td>La lunghezza della coda del disco deve essere inferiore al valore specificato perché un evento imprevisto sia considerato risolto.</td></tr></tbody></table>

Un frammento `config.json` di esempio che definisce due eventi imprevisti hardware:

```
{  
 "monitoring":  {  
    "incidents":  {  
      "triggers":  [  
        {  
          "counter":  "DiskSpaceAvailableKB",  
          "severity":  "warning",  
          "threshold":  1048576  
        },  
        {  
          "counter":  "ProcessorTimePercent",  
          "severity":  "warning",  
          "threshold":  0.95,  
          "thresholdDuration":  300000,  
          "endThreshold":  0.90,  
          "endThresholdDuration":  5000  
        }  
      ]  
    }  
  }  
}
```

- L’evento imprevisto **DiskSpaceAvailableKB** attiva un avviso quando lo spazio su disco disponibile scende al di sotto di 10 GB.
- L’evento imprevisto **ProcessorTimePercent** attiva un avviso quando la CPU registra almeno il 95% di utilizzo per oltre 5 minuti. L’evento imprevisto viene considerato risolto quando la CPU rimane al di sotto del 90% di utilizzo per 5 secondi.

Le impostazioni predefinite possono soddisfare o non soddisfare i requisiti e possono essere modificate in base all’ambiente in uso. Ad esempio, la configurazione per attivare un avviso in un ambiente il cui identificatore è "staging-environment" quando lo spazio su disco disponibile scende sotto i 2 GB ha un aspetto simile al seguente:

```
{  
  "environments":  {  
    "staging-environment":  {  
     "monitoring":  {  
        "incidents":  {  
          "triggers":  [  
            {  
              "counter":  "DiskSpaceAvailableKB",  
              "severity":  "warning",  
              "threshold":  2097152  
            }  
          ]  
        }  
      }  
    }  
  }  
}
```

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col><col></colgroup><thead><tr><th>Chiave</th><th>Tipo di dati</th><th>Obbligatorio?</th><th>Descrizione</th></tr></thead><tbody><tr><td><code style="font-style: normal;">counter</code></td><td>Stringa</td><td>Obbligatorio</td><td><p>L’identificatore per l’evento imprevisto hardware da monitorare. Le opzioni disponibili sono:</p><ul><li><code>ProcessorTimePercent</code></li><li><code>DiskSpaceAvailableKB</code></li><li><code>DiskQueueTotalLength</code></li><li><code>MemoryAvailableKB</code></li><li><code>MemoryCommittedKB</code></li></ul></td></tr><tr><td><code>severity</code></td><td>Stringa</td><td>Facoltativo</td><td><p>Vedi <a href="https://help.tableau.com/current/server-linux/it-it/rmt-incidents-index-incidents.htm#incident-severity-levels">Livello di gravità dell’evento imprevisto</a>. Valore predefinito: <code>Warning</code></p></td></tr><tr><td><code>threshold</code></td><td>Numero</td><td>Obbligatorio</td><td>La soglia da superare prima che un evento imprevisto venga monitorato.</td></tr><tr><td><code>thresholdDuration</code></td><td>Numero</td><td>Facoltativo</td><td>La quantità di tempo, espressa in millisecondi, per cui monitorare la situazione prima di attivare un evento imprevisto. Se non specificato, l’evento imprevisto viene attivato al raggiungimento di <code>threshold</code>.</td></tr><tr><td><code>endThreshold</code></td><td>Numero</td><td>Facoltativo</td><td>La soglia da superare prima che un evento imprevisto sia considerato risolto.</td></tr><tr><td>endThresholdDuration</td><td>Numero</td><td>Facoltativo</td><td>La quantità di tempo, espressa in millisecondi, per cui monitorare la situazione prima di completare l’evento imprevisto. Se non specificato, l’evento imprevisto viene considerato risolto al raggiungimento di <code>endThreshold</code>. Se non si definisce <code>endThreshold</code>, viene utilizzato <code>threshold</code>.</td></tr></tbody></table>

## Chi può farlo

Amministratore di Resource Monitoring Tool o un utente di Resource Monitoring Tool con ruolo **Gestione server/ambiente.**