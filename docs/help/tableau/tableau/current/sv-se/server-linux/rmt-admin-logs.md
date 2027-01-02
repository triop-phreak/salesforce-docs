---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1e55a4bfe400da3436ff71d9c648c8dc3d230a2531f05bbc2e7daf6080bfc497
title: Loggfiler för Tableau Resource Monitoring Tool
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/rmt-admin-logs.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/rmt-admin-logs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a784d57c1d7f17b7f97a80987306984645aa13fe8f64075cc4b6a1c0d1a97a0d
description: Understand and collect Resource Monitoring Tool log files for support.
products:
  - Tableau Advanced Management
---
[Hoppa till huvudinnehåll](#main-content)

# Loggfiler för Tableau Resource Monitoring Tool

## Loggfiler

Tableau Resource Monitoring Tool inkluderar många komponenter. Varje komponent har sin egen uppsättning loggfiler.

Som standard behålls 31 loggfiler med en maximal filstorlek på 1 GB vardera i varje uppsättning. Överflödiga loggfiler utöver det raderas automatiskt.

**Obs!** I ett försök att verkställa våra företagsvärderingar om jämlikhet har vi ändrat icke-inkluderande terminologi där det är möjligt. Vi behåller den befintliga terminologin eftersom ändrade villkor på vissa platser kan orsaka en brytande förändring. Därför kan du fortsätta att se villkoren i CLI-kommandon och -alternativ, installationsmappar, konfigurationsfiler och andra instanser. Mer information finns i [Om Tableau-hjälpen](https://help.tableau.com/current/tableau/sv-se/about-tableau-help.htm).

### Komponenter

<table class="simple-table"><colgroup><col style="width: 31%;"><col style="width: 41%;"><col style="width: 26%;"></colgroup><thead><tr class="header"><th><p>Komponent</p><p>Mer information om tjänster som installeras med RMT finns i <a href="https://help.tableau.com/current/server-linux/sv-se/rmt-services.htm" class="xref">Resource Monitoring Tool-tjänster (RMT)</a>.</p></th><th><p>Loggfilsökväg</p><p><code style="font-weight: normal;">/var/opt/tableau/tabrmt/master/logs</code></p></th><th>Beskrivning</th></tr></thead><tbody><tr class="odd"><td>Bakgrundsprocessor</td><td><code>background\YYYYMMDD-pts.log</code></td><td>Loggar genererade av den allmänna bakgrundsprocessorn.</td></tr><tr class="even"><td>Chef</td><td><code>director\YYYYMMDD-pts.log</code></td><td>Loggar genererade av den allmänna bakgrundsprocessorn.</td></tr><tr class="odd"><td>Värd</td><td><code>host\YYYYMMDD.log</code></td><td>Loggar genererade av värden.</td></tr><tr class="even"><td>Webbserver</td><td><code>web\YYYYMMDD-pts.log</code></td><td>Loggar genererade av webbservern.</td></tr><tr class="even"><td>RabbitMQ (Message Broker)</td><td><code>rabbitmq/*.log</code></td><td>Loggar genererade av RabbitMQ</td></tr><tr class="even"><td>PostgreSQL (lokalt datalager)</td><td><code>pgsql/*.log and *.csv</code></td><td>Loggar genererade av den lokala PostgreSQL-databasen.</td></tr></tbody></table>

### Säkerhetsloggar

Säkerhetsloggning lades till i version 2025.3.4. De här loggarna och mapparna kommer inte att visas om du kör en RMT-version som är äldre än så.

Mer information om säkerhetsloggar finns i [Säkerhetsloggfiler i Tableau Resource Monitoring Tool](https://help.tableau.com/current/server-linux/sv-se/rmt-admin-logs-security.htm).

Vid avancerad felsökning kan utförlig loggning också aktiveras för fler interna aktiviteter. Dessa aktivitetsloggar lagras i den tillhörande komponentens loggkatalog.

| Aktivitet | Loggfilsökväg | Beskrivning |
| --- | --- | --- |
| Databas | `logs\*\YYYYMMDD-ef.log` | Loggar över interna databasfrågor. Som standard skrivs endast fel till denna logg. Aktivera genom att ändra `db.logLevel` till `Debug` eller en högre nivå. |
| Meddelandekö | `logs\*\YYYYMMDD-mq.log` | Loggar över intern meddelandekökommunikation. Denna logg genereras inte som standard. Aktivera genom att ändra `mq.logLevel` till `Debug` eller en högre nivå. |

## Loggnivåkonfiguration

Resource Monitoring Tool loggnivåer kan justeras på följande sätt:

- Resource Monitoring Tool webbgränssnitt: Gå till Konfiguration på Admin-menyn och välj fliken Avancerat. Du kan ställa in loggnivåerna och även ange om du vill inkludera databasfrågor och meddelandekökommunikation.
    
    Loggningsnivåer som du kan ställa in med webbgränssnittet:
    
    | Nivå |
    | --- |
    | Standard: Inkluderar information, varning, fel och kritiska nivåer |
    | Utförlig: Inkluderar information, varning, fel, kritisk (allt i standard) och felsökningsnivåer |
- Inställningar i `config.json` -filerna. Loggnivåer konfigureras oberoende för varje komponent. Standardsökvägarna för konfigurationsfilerna finns nedan. Detta kan variera beroende på din installationsmapp.
    
    <table class="simple-table"><colgroup><col style="width: 38%;"><col style="width: 61%;"></colgroup><thead><tr class="header"><th>Installera</th><th>Standardplats</th></tr></thead><tbody><tr class="odd"><td><span class="mc-variable Variables.PT_server_long variable">Tableau Resource Monitoring Tool</span></td><td><li><code>/var/opt/tableau/tabrmt/master/config.json</code></li></td></tr><tr class="even"><td><span class="mc-variable Variables.PT_server_long variable">Tableau Resource Monitoring Tool</span> Agent</td><td><p><code>/var/opt/tableau/tabrmt/agent/config.json</code></p></td></tr></tbody></table>
    
    Loggningsnivåer som kan konfigureras med hjälp av konfigurationsfilen:
    
    | Nivå |
    | --- |
    | Spår |
    | Felsök |
    | Information |
    | Varning |
    | Fel |
    | Kritisk |
    | Inget |
    
    Nedan följer ett utdrag som visar några standardinställningar för loggnivå:
    
    ```
    {  
      "db":  {  
        "logLevel":  "Error"  
      },  
      "mq":  {  
        "logLevel":  "Warning"  
      },  
      "server":  {  
        "background":  {  
          "logLevel":  "Information"  
        },  
        "director":  {  
          "logLevel":  "Information"  
        },  
        "web":  {  
          "logLevel":  "Information"  
        }  
      }  
    }
    ```

### Skicka loggfiler till Tableaus kundsupport

Om du samarbetar med Tableau-supporten och de ber dig skicka loggfilerna komprimerar du dem innan du skickar dem.

1. Anslut till RMT Server och varje server som har Resource Monitoring Tool\-agenten installerad.
2. Öppna en kommandotolk och skapa ett ZIP-arkiv av loggfilerna genom att köra `rmtadmin ziplogs <output file path>`.
    
    Mer information om hur du skickar loggfiler till Tableau finns i [Tableau Knowledge Base](https://kb.tableau.com/articles/howto/alternative-method-for-sending-large-files?lang=sv-se).

**Obs!** Installationsloggfiler finns på `/var/tmp/`.

## Vem kan göra detta?

Resource Monitoring ToolAdministratör eller Resource Monitoring Tool\-användare med rollen **Server/Miljöhantering**.

## Andra artiklar i det här avsnittet