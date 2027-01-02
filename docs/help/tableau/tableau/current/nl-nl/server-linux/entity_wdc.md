---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5156c5ae12fdc76a25a0fc87ff5668c9b7a0eac9ddc981964e01a61b66bc4bb7
title: web-data-connector-settings-entiteit
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/entity_wdc.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/entity_wdc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: db5a36ee3184c28bcc7ffd0a1cfa09058becbd0c21ae6bb2fab10dfe10cfd145
description: Reference for the web-data-connector-settings entity to manage WDC settings via JSON.
---
[Doorgaan naar hoofdinhoud](#main-content)

# web-data-connector-settings-entiteit

Deze entiteit wordt gebruikt om de instellingen van Web Data Connector (WDC) te beheren. Zie [Web Data Connectors in Tableau Server](https://help.tableau.com/current/server-linux/nl-nl/datasource_wdc.htm) en [tsm data-access](https://help.tableau.com/current/server-linux/nl-nl/cli_data-access.htm) voor meer informatie over het gebruik van WDC's in Tableau Server.

Gebruik de onderstaande configuratiebestandsjabloon om een .json-bestand te maken. Nadat u de opties met de juiste waarden hebt ingevuld, geeft u het .json-bestand door en past u de instellingen toe met de volgende opdrachten:

`tsm settings import -f /path/to/file.json`

`tsm pending-changes apply`

Als voor de in behandeling zijnde wijzigingen de server opnieuw moet worden opgestart, geeft de opdracht `pending-changes apply` een prompt weer om u te laten weten dat de server opnieuw wordt gestart. Deze prompt verschijnt ook als de server is gestopt, maar in dat geval vindt er geen herstart plaats. U kunt de prompt onderdrukken met de optie `--ignore-prompt`, maar dit verandert niets aan het herstartgedrag. Als opnieuw opstarten niet nodig is voor de wijzigingen, worden de wijzigingen zonder waarschuwing van een prompt toegepast. Zie [tsm pending-changes apply](https://help.tableau.com/current/server-linux/nl-nl/cli_pending-changes.htm#pending-changes-apply) voor meer informatie.

### Web Data Connector-instellingen

De WDC-instellingen (Web Data Connector) in de onderstaande sjabloon geven aan of WDC's zijn ingeschakeld, of het vernieuwen van WDC's is ingeschakeld en wat de primaire en secundaire acceptatielijsten zijn. In de acceptatielijsten staat welke WDC-URL's zijn goedgekeurd voor gebruik in uw Tableau Server-installatie en de domeinen of URL's waarnaar een connector verzoeken kan verzenden en waarvan de connector verzoeken kan ontvangen.

### Configuratiesjabloon

Gebruik deze sjabloon om de WDC-instellingen te configureren.

**Belangrijk:** Alle entiteitsopties zijn hoofdlettergevoelig.

Zie [Voorbeeld van configuratiebestand](https://help.tableau.com/current/server-linux/nl-nl/config_file_example.htm) voor meer uitleg over configuratiebestanden, entiteiten en sleutels.

{
  "configEntities": {
    "web-data-connector-settings": {
      "\_type": "webDataConnectorSettingsType",
      "refreshEnabled": true,
      "whitelist": {
        "https://www.example.com:443/wdc/": {
          "secondaryWhitelist": \[
          "https://www.example.com/.\*",
          "https://www.coolapi.com/.\*"
          \]
        }
      },
      "enabled": true
    }
  }
}

{
  "configEntities": {
    "web-data-connector-settings": {
      "\_type": "webDataConnectorSettingsType",
      "refreshEnabled": true,
      "whitelist": {
        "https://www.example.com:443/wdc/": {
          "secondaryWhitelist": \[
          "https://www.example.com/.\*"
          \]
        },
        "https://www.mysite.com:443/coolwdc/": {
          "secondaryWhitelist": \[
          "https://www.mysite.com/.\*",
          "https://www.coolapi.com/.\*"
          \]
        }
      },
      "enabled": true
    }
  }
}

### Referentie configuratiebestand

Deze tabel bevat alle opties die bij de ingestelde `web-data-connector-settings`\-entiteit kunnen worden opgenomen.

\_type

Vereist.

Waarde: `webDataConnectorSettingsType`

Niet wijzigen.

refreshEnabled

Ingesteld op `false` om het vernieuwen van WDC's uit te schakelen. Standaard ingesteld op `true`.

whitelist

Vereist.

Kan één of meer overeenkomende sets van acceptatielijsten en secundaire acceptatielijsten bevatten (één set per WDC). De eerste URL die wordt opgegeven is de acceptatielijst waarin u de WDC-URL en -poort opgeeft, met de volgende opmaak:

`<scheme>://<host>:<port>/<path>`

Voor veel WDC's is de `<port>`\-waarde 443, wat de standaardpoort is voor HTTPS, maar u kunt de waarde voor uw connector controleren door naar de databrondetails op Tableau Server of Tableau Cloud te kijken.

secondaryWhitelist

Vereist.

Specificeert de domeinen of URL's waarnaar een connector verzoeken kan verzenden of waarvan de connector verzoeken kan ontvangen, bijvoorbeeld externe JavaScript-bibliotheken, REST API's of lokale bestanden. Om een heel domein aan deze secundaire acceptatielijst toe te voegen, kunt u een jokertekenexpressie `.*` gebruiken aan het einde van de URL, zoals weergegeven in het volgende voorbeeld:

`https://www.example.com/.*`  

enabled

Ingesteld op `false` om het gebruik van WDC's uit te schakelen. Standaard ingesteld op `true`.