---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 24c05c9e9553b6345057895188518206a483198d7ec9edc1ebfea471c4734caf
title: Maskinvara
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/rmt-incidents-hardware.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/rmt-incidents-hardware.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 01dbc11fee70a286f4674929819d6f98c40cd0288e0608dd7e55a5e53721e3f9
description: Configure hardware incidents to monitor server CPU, memory, and disk in RMT.
products:
  - Tableau Advanced Management
---
[Hoppa till huvudinnehåll](#main-content)

# Maskinvaruhändelser

_Hardware_ Maskinvaruhändelser övervakar själva servern. De kan användas för att identifiera serverproblem som kan påverka prestandan hos Tableau Server.

Du kan ställa in tröskelvärden för följande problem:

- CPU-användning
- Tillgängligt minne
- Minnesanvändning
- Ledigt diskutrymme

Följande incidenter konfigureras som standard när du installerar ett nytt Tableau Resource Monitoring Tool:

- När tillgängligt diskutrymme understiger 10 GB i 10 minuter eller mer loggas en varningshändelse och när tillgängligt diskutrymme understiger 5 GB i 10 minuter eller mer loggas en kritisk händelse.
- När tillgängligt minne understiger 8 GB i över 10 minuter loggas en varningshändelse.
- När CPU-användningen för hela servern är 80 % eller mer i 5 minuter loggas en varningshändelse.

**Obs!** Minnesrelaterade händelser konfigureras i binära multiplar av byte.

Du kan konfigurera tröskelvärden med hjälp av webbgränssnittet för RMT Server eller genom att uppdatera konfigurationsfilen `config.json`.

Du kan ställa in tröskelvärden för maskinvaruhändelser genom att gå till menyn **Admin**, välja **Konfiguration** och gå till fliken **Incidenter**.

Ställ in följande för **CPU-användning**:

Du kan ställa in tröskelvärden för maskinvaruhändelser genom att gå till menyn **Admin**, välja **Konfiguration** och gå till fliken **Incidenter**.

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>Nyckel</th><th>Krävs?</th><th>Beskrivning</th></tr></thead><tbody><tr><td><b>Allvarsgrad</b></td><td>Obligatoriskt</td><td><p>Se <a href="https://help.tableau.com/current/server-linux/sv-se/rmt-incidents-index-incidents.htm#incident-severity-levels">Allvarsgrad för händelser</a>.</p></td></tr><tr><td><b>Process</b></td><td>Obligatoriskt</td><td>Tröskelvärdet gäller för hela Tableau Server eller för en enda process, beroende på inställningen.</td></tr><tr><td><b>Tröskelvärde för start</b></td><td>Obligatoriskt</td><td>CPU-användningen måste överstiga det värde som anges innan en händelse skapas och övervakas. Ställ in procent och varaktighet för detta tröskelvärde.</td></tr><tr><td><b>Sluttröskelvärde</b></td><td>Valfritt</td><td>CPU-användningen måste understiga det angivna värdet innan en händelse anses vara åtgärdad.</td></tr></tbody></table>

Ställ in följande för **Tillgängligt minne**:

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>Nyckel</th><th>Krävs?</th><th>Beskrivning</th></tr></thead><tbody><tr><td><b>Allvarsgrad</b></td><td>Obligatoriskt</td><td><p>Se <a href="https://help.tableau.com/current/server-linux/sv-se/rmt-incidents-index-incidents.htm#incident-severity-levels">Allvarsgrad för händelser</a>.</p></td></tr><tr><td><b>Tröskelvärde för start</b></td><td>Obligatoriskt</td><td>Det tillgängliga minnet måste understiga det värde som anges innan en händelse skapas och övervakas. Ställ in procent och varaktighet för detta tröskelvärde.</td></tr><tr><td><b>Sluttröskelvärde</b></td><td>Valfritt</td><td>Det tillgängliga minnet måste överstiga det angivna värdet innan en händelse anses vara åtgärdad.</td></tr></tbody></table>

Ställ in följande för **Minnesanvändning**:

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>Nyckel</th><th>Krävs?</th><th>Beskrivning</th></tr></thead><tbody><tr><td><b>Allvarsgrad</b></td><td>Obligatoriskt</td><td><p>Se <a href="https://help.tableau.com/current/server-linux/sv-se/rmt-incidents-index-incidents.htm#incident-severity-levels">Allvarsgrad för händelser</a>.</p></td></tr><tr><td><b>Process</b></td><td>Obligatoriskt</td><td>Tröskelvärdet gäller för hela Tableau Server eller för en enda process, beroende på inställningen.</td></tr><tr><td><b>Tröskelvärde för start</b></td><td>Obligatoriskt</td><td>Minnesanvändningen måste vara lika med det värde som anges innan en händelse skapas och övervakas. Ställ in procent och varaktighet för detta tröskelvärde.</td></tr><tr><td><b>Sluttröskelvärde</b></td><td>Valfritt</td><td>Minnesanvändningen måste understiga det angivna värdet innan en händelse anses vara åtgärdad.</td></tr></tbody></table>

Ställ in följande för **ledigt diskutrymme**:

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>Nyckel</th><th>Krävs?</th><th>Beskrivning</th></tr></thead><tbody><tr><td><b>Allvarsgrad</b></td><td>Obligatoriskt</td><td><p>Se <a href="https://help.tableau.com/current/server-linux/sv-se/rmt-incidents-index-incidents.htm#incident-severity-levels">Allvarsgrad för händelser</a>.</p></td></tr><tr><td><b>Tröskelvärde för start</b></td><td>Obligatoriskt</td><td>Det lediga diskutrymmet måste understiga det värde som anges innan en händelse skapas och övervakas. Ställ in procent och varaktighet för detta tröskelvärde.</td></tr><tr><td><b>Sluttröskelvärde</b></td><td>Valfritt</td><td>Det lediga diskutrymmet måste överstiga det angivna värdet innan en händelse anses vara åtgärdad.</td></tr></tbody></table>

Ställ in följande för **längd på diskkö**:

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>Nyckel</th><th>Krävs?</th><th>Beskrivning</th></tr></thead><tbody><tr><td><b>Allvarsgrad</b></td><td>Obligatoriskt</td><td><p>Se <a href="https://help.tableau.com/current/server-linux/sv-se/rmt-incidents-index-incidents.htm#incident-severity-levels">Allvarsgrad för händelser</a>.</p></td></tr><tr><td><b>Tröskelvärde för start</b></td><td>Obligatoriskt</td><td>Längden på diskkön måste vara lika med det värde som anges innan en händelse skapas och övervakas. Ställ in procent och varaktighet för detta tröskelvärde.</td></tr><tr><td><b>Sluttröskelvärde</b></td><td>Valfritt</td><td>Längden på diskkön måste understiga det angivna värdet innan en händelse anses vara åtgärdad.</td></tr></tbody></table>

Ett exempel på ett `config.json`\-kodavsnitt som definierar två maskinvaruhändelser:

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

- Händelsen **DiskSpaceAvailableKB** utlöser en varning när det tillgängliga diskutrymmet understiger 10 GB.
- Händelsen **ProcessorTimePercent** utlöser en varning när CPU:n har haft minst 95 % användning i över 5 minuter. Händelsen kommer att betraktas som löst när CPU:n är under 90 % användning i 5 sekunder.

Standardinställningarna kanske uppfyller dina krav och kan ändras baserat på din miljö. För att till exempel en miljö vars identifierare var ”staging-environment” ska utlösa en varning när det tillgängliga diskutrymmet understiger 2 GB ska konfigurationen se ut så här:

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

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col><col></colgroup><thead><tr><th>Nyckel</th><th>Datatyp</th><th>Krävs?</th><th>Beskrivning</th></tr></thead><tbody><tr><td><code style="font-style: normal;">counter</code></td><td>Sträng</td><td>Obligatoriskt</td><td><p>Identifieraren som maskinvaruhändelsen ska övervaka. Tillgängliga alternativ är:</p><ul><li><code>ProcessorTimePercent</code></li><li><code>DiskSpaceAvailableKB</code></li><li><code>DiskQueueTotalLength</code></li><li><code>MemoryAvailableKB</code></li><li><code>MemoryCommittedKB</code></li></ul></td></tr><tr><td><code>severity</code></td><td>Sträng</td><td>Valfritt</td><td><p>Se <a href="https://help.tableau.com/current/server-linux/sv-se/rmt-incidents-index-incidents.htm#incident-severity-levels">Allvarsgrad för händelser</a>. Standardvärde:&nbsp;<code>Warning</code></p></td></tr><tr><td><code>threshold</code></td><td>Nummer</td><td>Obligatoriskt</td><td>Det tröskelvärde som måste överskridas innan en händelse övervakas.</td></tr><tr><td><code>thresholdDuration</code></td><td>Nummer</td><td>Valfritt</td><td>Tiden i millisekunder som situationen ska övervakas innan en händelse utlöses. Om inget anges utlöses en händelse så snart <code>threshold</code> uppnås.</td></tr><tr><td><code>endThreshold</code></td><td>Nummer</td><td>Valfritt</td><td>Det tröskelvärde som måste överskridas innan en händelse anses vara åtgärdad.</td></tr><tr><td>endThresholdDuration</td><td>Nummer</td><td>Valfritt</td><td>Tiden i millisekunder som situationen ska övervakas innan händelsen slutförs. Om inget anges åtgärdas en händelse så snart <code>endThreshold</code> uppnås. Om <code>endThreshold</code> inte har definierats används <code>threshold</code>.</td></tr></tbody></table>

## Vem kan göra detta?

Resource Monitoring ToolAdministratör eller Resource Monitoring Tool\-användare med rollen **Server/Miljöhantering**.