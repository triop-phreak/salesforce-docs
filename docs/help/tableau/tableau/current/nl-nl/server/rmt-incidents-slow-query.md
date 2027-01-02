---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 498f1d41565d956fec21b882a48147a9a8d03250ebf653e2659c0217a73bb259
title: Langzame query's
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/rmt-incidents-slow-query.md
canonical_url: https://help.tableau.com/current/server/nl-nl/rmt-incidents-slow-query.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ac154b328beebc2ade202ccfb95e400529ac681668c0e570e07245eed813ae7e
description: Understand and configure slow query incidents in the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Incidenten door trage query’s

_Incidenten door trage query’s_ ontstaan wanneer het te lang duurt om een dataquery te voltooien. Standaard activeert een incident met een langzame query een waarschuwing, als het uitvoeren van een dataquery minstens 30 seconden duurt.

U kunt drempelwaarden configureren via de webinterface van RMT Server of door het configuratiebestand `config.json` bij te werken.

Om de drempelwaarden voor incidenten door trage query’s in te stellen, selecteert u **Configuratie** in het menu **Beheer**. Ga dan naar het tabblad **Incidenten**.

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>Sleutel</th><th>Vereist?</th><th>Beschrijving</th></tr></thead><tbody><tr><td><b>Ernst</b></td><td>Vereist</td><td><p>Zie <a href="https://help.tableau.com/current/server/nl-nl/rmt-incidents-index-incidents.htm#incident-severity-levels">Ernstniveaus van incidenten</a>.</p></td></tr><tr><td><b>Duur</b></td><td>Vereist</td><td>De minimale duur voor een query om als langzaam te worden beschouwd. Waarden zijn in seconden.</td></tr></tbody></table>

Een voorbeeld van een `config.json`\-fragment dat een incidenten door trage query’s definieert:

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

Dit incidenten door trage query’s activeert een waarschuwing als het uitvoeren van een dataquery minstens 45 seconden duurt.

Incidenten kunnen per omgeving worden geconfigureerd. Als voorbeeld zou de configuratie er voor een omgeving waarvan de identificatiecode ’staging-environment’ is, als volgt uit kunnen zien om een waarschuwing te activeren wanneer het uitvoeren van een dataquery langer dan 30 seconden duurt:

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

| Sleutel | Datatype | Vereist? | Beschrijving |
| --- | --- | --- | --- |
| `counter` | Tekenreeks | Vereist | Incidenten door trage query’s gebruiken de identificatie `DataQueryDuration`. |
| `severity` | Tekenreeks | Optioneel | Zie [Ernstniveaus van incidenten](https://help.tableau.com/current/server/nl-nl/rmt-incidents-index-incidents.htm#incident-severity-levels). Standaardwaarde: `Warning` |
| `threshold` | Getal | Vereist | De minimale duur voor een query om als langzaam te worden beschouwd. De waarden zijn in milliseconden. |

## Wie kan dit doen?

Resource Monitoring Tool\-beheerder of een Resource Monitoring Tool\-gebruiker met de rol **Server-/omgevingsbeheer**.