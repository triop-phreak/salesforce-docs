---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a246d48008c28a877d3df2e0a16e9ad74b72f2980ae8a3ccf5a23d9f8e38ba3e
title: Långsamma förfrågningar
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/rmt-incidents-slow-query.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/rmt-incidents-slow-query.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b7b6678f5f48e166e3dac7d4fc3b0b48316223b8d342d658b210520c215e991a
description: Understand and configure slow query incidents in the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Hoppa till huvudinnehåll](#main-content)

# Incidenter gällande långsamma frågor

_Incidenter gällande långsamma frågor_ inträffar när en datafråga tar för lång tid att slutföra. En Slow Query-händelse kommer som standard att generera en varning om en datafråga tar minst 30 sekunder att köra.

Du kan konfigurera tröskelvärden med hjälp av webbgränssnittet för RMT Server eller genom att uppdatera konfigurationsfilen `config.json`.

Du kan ställa in tröskelvärden för incidenter gällande långsamma frågorgenom att gå till menyn **Admin**, välja **Konfiguration** och gå till fliken **Händelser**.

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>Nyckel</th><th>Krävs?</th><th>Beskrivning</th></tr></thead><tbody><tr><td><b>Allvarsgrad</b></td><td>Obligatoriskt</td><td><p>Se <a href="https://help.tableau.com/current/server-linux/sv-se/rmt-incidents-index-incidents.htm#incident-severity-levels">Allvarsgrad för händelser</a>.</p></td></tr><tr><td><b>Varaktighet</b></td><td>Obligatoriskt</td><td>Minsta varaktighet för att en fråga ska anses vara långsam. Värden anges i sekunder.</td></tr></tbody></table>

Exempel på ett `config.json` kodavsnitt som definierar en Slow Query-händelse:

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

Denna Slow Query-händelse utlöses om en datafråga tar minst 45 sekunder att köra.

Incidenter kan konfigureras efter miljö. I ett exempel med en miljö där identifieraren konstruerat en miljö för att utlösa en varning när en datafråga tar längre tid än 30 sekunder att köra, skulle konfigurationen se ut så här:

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

| Nyckel | Datatyp | Krävs? | Beskrivning |
| --- | --- | --- | --- |
| `counter` | Sträng | Obligatoriskt | Incidenter gällande långsamma frågor använder en `DataQueryDuration` identifierare. |
| `severity` | Sträng | Valfritt | Se [Allvarsgrad för händelser](https://help.tableau.com/current/server-linux/sv-se/rmt-incidents-index-incidents.htm#incident-severity-levels). Standardvärde: `Warning` |
| `threshold` | Nummer | Obligatoriskt | Minsta varaktighet för att en fråga ska anses vara långsam. Värden anges i millisekunder. |

## Vem kan göra detta?

Resource Monitoring ToolAdministratör eller Resource Monitoring Tool användare med rollen **Server/Miljöhantering**.