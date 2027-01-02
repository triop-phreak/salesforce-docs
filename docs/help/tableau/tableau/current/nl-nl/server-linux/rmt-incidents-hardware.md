---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 701e89aa6e2db750cd67ba0171ace54d9334ef9e01696b63c9a0b9a904f5d7c0
title: Hardware
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/rmt-incidents-hardware.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/rmt-incidents-hardware.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ecfd14f3cae6d3f15707e61d513c3368f37c7bb2fb52c10992e320e859a5d2d7
description: Configure hardware incidents to monitor server CPU, memory, and disk in RMT.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Hardware-incidenten

_Hardware_ Incidenten bewaken de server zelf. Deze kunnen worden gebruikt om serverproblemen te identificeren die de prestaties van Tableau Server kunnen beïnvloeden.

U kunt drempelwaarden instellen voor de volgende kwesties:

- CPU-gebruik
- Beschikbaar geheugen
- Geheugengebruik
- Vrije schijfruimte

De volgende incidenten worden standaard geconfigureerd wanneer u een nieuwe versie installeert van Resource Monitoring Tool van Tableau:

- Wanneer de beschikbare schijfruimte gedurende 10 minuten of langer onder 10 GB zakt, wordt een waarschuwingsincident geregistreerd. Wanneer de beschikbare schijfruimte gedurende 10 minuten of langer onder 5 GB zakt, wordt een kritiek incident geregistreerd.
- Wanneer het beschikbare geheugen langer dan 10 minuten onder 8 GB zakt, wordt een waarschuwingsincident geregistreerd.
- Wanneer het CPU-gebruik voor de gehele server gedurende 5 minuten 80% of meer bedraagt, wordt een waarschuwingsincident geregistreerd.

**Opmerking:** aan het geheugen gerelateerde incidenten worden geconfigureerd in binaire veelvouden van bytes.

U kunt drempelwaarden configureren via de webinterface van RMT Server of door het configuratiebestand `config.json` bij te werken.

Om de drempelwaarden voor hardware-incidenten vast te stellen, selecteert u **Configuratie** in het menu **Beheer**, en gaat u naar het tabblad **Incidenten**.

Stel voor **CPU-gebruik** het volgende in:

Om de drempelwaarden voor hardware-incidenten vast te stellen, selecteert u **Configuratie** in het menu **Beheer**, en gaat u naar het tabblad **Incidenten**.

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>Sleutel</th><th>Vereist?</th><th>Beschrijving</th></tr></thead><tbody><tr><td><b>Ernst</b></td><td>Vereist</td><td><p>Zie <a href="https://help.tableau.com/current/server-linux/nl-nl/rmt-incidents-index-incidents.htm#incident-severity-levels">Ernstniveaus van incidenten</a>.</p></td></tr><tr><td><b>Proces</b></td><td>Vereist</td><td>De drempelwaarde geldt voor de gehele Tableau Server of voor een afzonderlijk proces, zoals aangegeven.</td></tr><tr><td><b>Drempelwaarde bij begin</b></td><td>Vereist</td><td>Het CPU-gebruik moet de opgegeven waarde overschrijden voordat een incident wordt aangemaakt en bewaakt. Stel het percentage en de duur voor deze drempelwaarde in.</td></tr><tr><td><b>Drempelwaarde bij einde</b></td><td>Optioneel</td><td>Het CPU-gebruik moet onder de opgegeven waarde vallen voordat een incident als opgelost wordt beschouwd.</td></tr></tbody></table>

Stel voor **Beschikbaar geheugen** het volgende in:

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>Sleutel</th><th>Vereist?</th><th>Beschrijving</th></tr></thead><tbody><tr><td><b>Ernst</b></td><td>Vereist</td><td><p>Zie <a href="https://help.tableau.com/current/server-linux/nl-nl/rmt-incidents-index-incidents.htm#incident-severity-levels">Ernstniveaus van incidenten</a>.</p></td></tr><tr><td><b>Drempelwaarde bij begin</b></td><td>Vereist</td><td>Het beschikbare geheugen moet onder de opgegeven waarde vallen voordat een incident wordt gecreëerd en bewaakt. Stel het percentage en de duur voor deze drempelwaarde in.</td></tr><tr><td><b>Drempelwaarde bij einde</b></td><td>Optioneel</td><td>Het beschikbare geheugen moet boven de opgegeven waarde komen voordat een incident als opgelost wordt beschouwd.</td></tr></tbody></table>

Stel voor **Geheugengebruik** het volgende in:

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>Sleutel</th><th>Vereist?</th><th>Beschrijving</th></tr></thead><tbody><tr><td><b>Ernst</b></td><td>Vereist</td><td><p>Zie <a href="https://help.tableau.com/current/server-linux/nl-nl/rmt-incidents-index-incidents.htm#incident-severity-levels">Ernstniveaus van incidenten</a>.</p></td></tr><tr><td><b>Proces</b></td><td>Vereist</td><td>De drempelwaarde geldt voor de gehele Tableau Server of voor een afzonderlijk proces, zoals aangegeven.</td></tr><tr><td><b>Drempelwaarde bij begin</b></td><td>Vereist</td><td>Het geheugengebruik moet gelijk zijn aan de opgegeven waarde voordat een incident wordt gemaakt en bewaakt. Stel het percentage en de duur voor deze drempelwaarde in.</td></tr><tr><td><b>Drempelwaarde bij einde</b></td><td>Optioneel</td><td>Het geheugengebruik moet onder de opgegeven waarde vallen voordat een incident als opgelost wordt beschouwd.</td></tr></tbody></table>

Stel voor **Vrije schijfruimte** het volgende in:

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>Sleutel</th><th>Vereist?</th><th>Beschrijving</th></tr></thead><tbody><tr><td><b>Ernst</b></td><td>Vereist</td><td><p>Zie <a href="https://help.tableau.com/current/server-linux/nl-nl/rmt-incidents-index-incidents.htm#incident-severity-levels">Ernstniveaus van incidenten</a>.</p></td></tr><tr><td><b>Drempelwaarde bij begin</b></td><td>Vereist</td><td>De vrije schijfruimte moet onder de opgegeven waarde vallen voordat een incident wordt aangemaakt en bewaakt. Stel het percentage en de duur voor deze drempelwaarde in.</td></tr><tr><td><b>Drempelwaarde bij einde</b></td><td>Optioneel</td><td>De vrije schijfruimte moet groter zijn dan de opgegeven waarde voordat een incident als opgelost wordt beschouwd.</td></tr></tbody></table>

Stel voor **Wachtrijlengte van schijf** het volgende in:

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>Sleutel</th><th>Vereist?</th><th>Beschrijving</th></tr></thead><tbody><tr><td><b>Ernst</b></td><td>Vereist</td><td><p>Zie <a href="https://help.tableau.com/current/server-linux/nl-nl/rmt-incidents-index-incidents.htm#incident-severity-levels">Ernstniveaus van incidenten</a>.</p></td></tr><tr><td><b>Drempelwaarde bij begin</b></td><td>Vereist</td><td>De wachtrijlengte van de schijf moet gelijk zijn aan de opgegeven waarde voordat een incident wordt gemaakt en bewaakt. Stel het percentage en de duur voor deze drempelwaarde in.</td></tr><tr><td><b>Drempelwaarde bij einde</b></td><td>Optioneel</td><td>De wachtrijlengte van de schijf moet kleiner zijn dan de opgegeven waarde voordat een incident als opgelost wordt beschouwd.</td></tr></tbody></table>

Een voorbeeld van `config.json` met fragmenten van een definitie van twee hardware-incidenten:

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

- Het incident **DiskSpaceAvailableKB** zal een waarschuwing activeren zodra de beschikbare schijfruimte onder de 10 GB valt.
- Het incident **ProcessorTimePercent** zal een waarschuwing activeren zodra de CPU gedurende meer dan 5 minuten voor minimaal 95% is benut. Het incident wordt als opgelost beschouwd zodra de CPU gedurende 5 seconden onder 90% benutting valt.

De standaardinstellingen voldoen mogelijk niet aan uw vereisten en kunnen worden gewijzigd op basis van uw omgeving. Als voorbeeld zou de configuratie voor een omgeving waarvan de identificatiecode ’staging-environment’ is, er als volgt kunnen uitzien om een waarschuwing te activeren wanneer de beschikbare schijfruimte onder 2 GB valt:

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

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col><col></colgroup><thead><tr><th>Sleutel</th><th>Datatype</th><th>Vereist?</th><th>Beschrijving</th></tr></thead><tbody><tr><td><code style="font-style: normal;">counter</code></td><td>Tekenreeks</td><td>Vereist</td><td><p>De identificatie van het hardware-incident dat moet worden bewaakt. Beschikbare opties zijn:</p><ul><li><code>ProcessorTimePercent</code></li><li><code>DiskSpaceAvailableKB</code></li><li><code>DiskQueueTotalLength</code></li><li><code>MemoryAvailableKB</code></li><li><code>MemoryCommittedKB</code></li></ul></td></tr><tr><td><code>severity</code></td><td>Tekenreeks</td><td>Optioneel</td><td><p>Zie <a href="https://help.tableau.com/current/server-linux/nl-nl/rmt-incidents-index-incidents.htm#incident-severity-levels">Ernstniveaus van incidenten</a>. Standaardwaarde: <code>Warning</code></p></td></tr><tr><td><code>threshold</code></td><td>Getal</td><td>Vereist</td><td>De drempelwaarde die overschreden moet worden voordat een incident bewaakt wordt.</td></tr><tr><td><code>thresholdDuration</code></td><td>Getal</td><td>Optioneel</td><td>De hoeveelheid tijd in milliseconden om de situatie te bewaken voordat een incident wordt geactiveerd. Als niets wordt opgegeven, wordt een incident geactiveerd zodra de <code>threshold</code> wordt bereikt.</td></tr><tr><td><code>endThreshold</code></td><td>Getal</td><td>Optioneel</td><td>De drempelwaarde die moet worden overschreden voordat een incident als opgelost wordt beschouwd.</td></tr><tr><td>endThresholdDuration</td><td>Getal</td><td>Optioneel</td><td>De tijd in milliseconden die nodig is om de situatie te bewaken voordat het incident wordt opgelost. Indien niet opgegeven, is een incident opgelost zodra de <code>endThreshold</code> wordt bereikt. Als <code>endThreshold</code> niet is gedefinieerd, dan wordt <code>threshold</code> gebruikt.</td></tr></tbody></table>

## Wie kan dit doen?

Resource Monitoring Tool\-beheerder of een Resource Monitoring Tool\-gebruiker met de rol **Server-/omgevingsbeheer**.