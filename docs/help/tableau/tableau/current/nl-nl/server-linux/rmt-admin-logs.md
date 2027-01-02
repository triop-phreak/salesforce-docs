---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: afaed027e58073fe4142c75da0ffcb3eda8a8537dfa025c73af203230e314b65
title: Logboekbestanden van Resource Monitoring Tool van Tableau
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/rmt-admin-logs.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/rmt-admin-logs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a78d1afd6ffb3ac01bf738a7e36405392e981e6fa331e8c211f69daf20ecc2f1
description: Understand and collect Resource Monitoring Tool log files for support.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Logboekbestanden van Resource Monitoring Tool van Tableau

## Logboekbestanden

Resource Monitoring Tool van Tableau bevat veel componenten. Elk component onderhoudt een eigen groep logbestanden.

Er worden standaard in elke groep 31 logbestanden met een maximale bestandsgrootte van 1 GB bewaard. Overtollige logbestanden worden automatisch verwijderd.

**Opmerking:** In een poging om aan te sluiten bij onze bedrijfswaarden met betrekking tot gelijkwaardigheid, hebben we niet-inclusieve terminologie waar mogelijk aangepast. Omdat het wijzigen van termen op bepaalde plaatsen een ingrijpende verandering kan veroorzaken, handhaven we daar de bestaande terminologie. Het kan dus zijn dat de termen dus nog steeds voorkomen in CLI-opdrachten en -opties, installatiemappen, configuratiebestanden en andere items. Zie [Over Tableau Help](https://help.tableau.com/current/tableau/nl-nl/about-tableau-help.htm) voor meer informatie.

### Componenten

<table class="simple-table"><colgroup><col style="width: 31%;"><col style="width: 41%;"><col style="width: 26%;"></colgroup><thead><tr class="header"><th><p>Component</p><p>Zie <a href="https://help.tableau.com/current/server-linux/nl-nl/rmt-services.htm" class="xref">Resource Monitoring Tool-services (RMT-services)</a> voor aanvullende informatie over services die met RMT zijn geïnstalleerd.</p></th><th><p>Locatie van logboekbestand</p><p><code style="font-weight: normal;">/var/opt/tableau/tabrmt/master/logs</code></p></th><th>Beschrijving</th></tr></thead><tbody><tr class="odd"><td>Backgrounder</td><td><code>background\YYYYMMDD-pts.log</code></td><td>Logboeken die zijn gegenereerd door de algemene achtergrondprocessor.</td></tr><tr class="even"><td>Directeur</td><td><code>director\YYYYMMDD-pts.log</code></td><td>Logboeken die zijn gegenereerd door de hoofdachtergrondprocessor.</td></tr><tr class="odd"><td>Host</td><td><code>host\YYYYMMDD.log</code></td><td>Logboeken die zijn gegenereerd door de host.</td></tr><tr class="even"><td>Webserver</td><td><code>web\YYYYMMDD-pts.log</code></td><td>Logboeken die zijn gegenereerd door de webserver.</td></tr><tr class="even"><td>RabbitMQ (berichtenbroker)</td><td><code>rabbitmq/*.log</code></td><td>Logboeken die zijn gegenereerd door RabbitMQ</td></tr><tr class="even"><td>PostgreSQL (lokale dataopslag)</td><td><code>pgsql/*.log and *.csv</code></td><td>Logboeken die zijn gegenereerd door de lokale PostgreSQL-database.</td></tr></tbody></table>

### Beveiligingslogboeken

In RMT-versie 2025.3.4 zijn beveiligingslogboeken toegevoegd. U kunt deze logbestanden of mappen niet zien als u een oudere RMT-versie gebruikt.

Zie [Resource Monitoring Tool van Tableau Beveiligingslogboeken](https://help.tableau.com/current/server-linux/nl-nl/rmt-admin-logs-security.htm) voor meer informatie over beveiligingslogboeken.

Voor geavanceerde probleemoplossing kunt u ook uitgebreide logboekregistratie inschakelen voor meer interne activiteiten. Deze activiteitenlogboeken worden opgeslagen in de logboekmap van het bijbehorende component.

| Activiteit | Locatie van logboekbestand | Beschrijving |
| --- | --- | --- |
| Database | `logs\*\YYYYMMDD-ef.log` | Logboeken van interne databasequery's. Standaard worden alleen fouten naar dit logboek geschreven. Schakel dit in door `db.logLevel` te wijzigen in `Debug` of hoger. |
| Berichtenwachtrij | `logs\*\YYYYMMDD-mq.log` | Logboeken van communicatie voor interne berichtenwachtrijen. Standaard wordt dit logboek niet gegenereerd. Schakel dit in door `mq.logLevel` te wijzigen in `Debug` of hoger. |

## Configuratie van logboekniveau

Resource Monitoring Tool\-logboekniveaus kunnen op de volgende manieren worden aangepast:

- Resource Monitoring Tool\-webinterface: navigeer vanuit het menu Beheer naar Configuratie en selecteer het tabblad Geavanceerd. U kunt de logboekniveaus instellen en ook opgeven of u databasequery's en berichtenwachtrijcommunicatie wilt opnemen.
    
    Logboekregistratieniveaus die u via de webinterface kunt instellen:
    
    | Niveau |
    | --- |
    | Standaard: bevat de niveaus Informatie, Waarschuwing, Fout en Kritiek |
    | Uitgebreid: bevat de niveaus Informatie, Waarschuwing, Fout, Kritiek (alles in de standaardinstelling) en Foutopsporing |
- Instellingen in de `config.json`\-bestanden. Logboekniveaus worden voor elk component onafhankelijk geconfigureerd. Hieronder vindt u de standaardconfiguratiebestandspaden. Dit kan variëren, afhankelijk van uw installatiemap.
    
    <table class="simple-table"><colgroup><col style="width: 38%;"><col style="width: 61%;"></colgroup><thead><tr class="header"><th>Installeren</th><th>Standaardlocatie</th></tr></thead><tbody><tr class="odd"><td><span class="mc-variable Variables.PT_server_long variable">Resource Monitoring Tool van Tableau</span></td><td><li><code>/var/opt/tableau/tabrmt/master/config.json</code></li></td></tr><tr class="even"><td><span class="mc-variable Variables.PT_server_long variable">Resource Monitoring Tool van Tableau</span>-agent</td><td><p><code>/var/opt/tableau/tabrmt/agent/config.json</code></p></td></tr></tbody></table>
    
    Logboekregistratieniveaus die kunnen worden geconfigureerd met behulp van het configuratiebestand:
    
    | Niveau |
    | --- |
    | Tracering |
    | Foutopsporing |
    | Informatie |
    | Waarschuwing |
    | Fout |
    | Kritiek |
    | Geen |
    
    Hieronder ziet u een fragment met enkele instellingen voor standaardlogboekniveaus:
    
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

### Logboekbestanden verzenden naar de klantenservice van Tableau

Als de Tableau-ondersteuning u vraagt om logboekbestanden op te sturen, comprimeer de bestanden dan voordat u ze verzendt.

1. Maak verbinding met de RMT-server en elke server waarop de Resource Monitoring Tool\-agent is geïnstalleerd.
2. Open een opdrachtprompt en voer het volgende uit: `rmtadmin ziplogs <output file path>` om een ZIP-archief van de logboekbestanden te maken.
    
    Zie de [Tableau-knowledgebase](https://kb.tableau.com/articles/howto/alternative-method-for-sending-large-files?lang=nl-nl) voor meer informatie over het verzenden van logboekbestanden naar Tableau.

**Opmerking:** Installatielogbestanden bevinden zich op `/var/tmp/`.

## Wie kan dit doen?

Resource Monitoring Tool\-beheerder of een Resource Monitoring Tool\-gebruiker met de rol **Server-/omgevingsbeheer**.

## Andere artikelen in deze sectie