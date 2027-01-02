---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cd881a4e977a12f617f49bda895b1aac2701f0d7864801dcd024a1103b943d3e
title: Långsamma förfrågningar
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server-linux/rmt-incidents-slow-query.md
canonical_url: https://help.tableau.com/v0.0/server-linux/sv-se/rmt-incidents-slow-query.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 81ca490061e686084841d828037ceda81de3fce19358b306f64325221c801f2f
description: Understand and configure slow query incidents in the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Hoppa till huvudinnehåll](#main-content)

# Incidenter gällande långsamma frågor

_Incidenter gällande långsamma frågor_ inträffar när en datafråga tar för lång tid att slutföra. En Slow Query-händelse kommer som standard att generera en varning om en datafråga tar minst 30 sekunder att köra.

Du kan konfigurera tröskelvärden med hjälp av webbgränssnittet för RMT Server eller genom att uppdatera konfigurationsfilen `config.json`.

Du kan ställa in tröskelvärden för incidenter gällande långsamma frågorgenom att gå till menyn **Admin**, välja **Konfiguration** och gå till fliken **Händelser**.

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>Nyckel</th><th>Krävs?</th><th>Beskrivning</th></tr></thead><tbody><tr><td><b>Allvarsgrad</b></td><td>Obligatoriskt</td><td><p>Se <a href="https://help.tableau.com/v0.0/server-linux/sv-se/rmt-incidents-index-incidents.htm#incident-severity-levels">Allvarsgrad för händelser</a>.</p></td></tr><tr><td><b>Varaktighet</b></td><td>Obligatoriskt</td><td>Minsta varaktighet för att en fråga ska anses vara långsam. Värden anges i sekunder.</td></tr></tbody></table>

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
| `severity` | Sträng | Valfritt | Se [Allvarsgrad för händelser](https://help.tableau.com/v0.0/server-linux/sv-se/rmt-incidents-index-incidents.htm#incident-severity-levels). Standardvärde: `Warning` |
| `threshold` | Nummer | Obligatoriskt | Minsta varaktighet för att en fråga ska anses vara långsam. Värden anges i millisekunder. |

## Vem kan göra detta?

Resource Monitoring ToolAdministratör eller Resource Monitoring Tool användare med rollen **Server/Miljöhantering**.