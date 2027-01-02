---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 14183c569912d2f259511ffaf4137568cf1596a61d38d1fb435ead87fcd9051c
title: shareProductUsageDataSettings-entiteit
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/entity_usage.md
canonical_url: https://help.tableau.com/current/server/nl-nl/entity_usage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a62e6a3330b27b5030d4d7b59c861db8ba6137737a99fcbd4cbde2cb292fd680
description: Reference for the shareProductUsageDataSettings entity to control product usage data sharing.
---
[Doorgaan naar hoofdinhoud](#main-content)

# shareProductUsageDataSettings-entiteit

Zie [Productgebruiksdata](https://help.tableau.com/current/server/nl-nl/config_general.htm#product_data) voordat u deze entiteit configureert om de gedrags- en gebruiksdata die Tableau verzamelt beter te begrijpen. (Uw vertrouwelijke databasewaarden worden nooit opgenomen.)

Gebruik de onderstaande configuratiebestandsjabloon om een json-bestand te maken. Nadat u de opties met de juiste waarden hebt ingevuld, geeft u het json-bestand door en past u de instellingen toe met de volgende opdrachten:

`tsm settings import -f /path/to/file.json`

`tsm pending-changes apply`

Als voor de in behandeling zijnde wijzigingen de server opnieuw moet worden opgestart, geeft de opdracht `pending-changes apply` een prompt weer om u te laten weten dat de server opnieuw wordt gestart. Deze prompt verschijnt ook als de server is gestopt, maar in dat geval vindt er geen herstart plaats. U kunt de prompt onderdrukken met de optie `--ignore-prompt`, maar dit verandert niets aan het herstartgedrag. Als opnieuw opstarten niet nodig is voor de wijzigingen, worden de wijzigingen zonder waarschuwing van een prompt toegepast. Zie [tsm pending-changes apply](https://help.tableau.com/current/server/nl-nl/cli_pending-changes.htm#pending-changes-apply) voor meer informatie.

## Configuratiesjabloon

Gebruik deze sjabloon om de instellingen voor productgebruiksdata te configureren.

**Belangrijk:** Alle entiteitsopties zijn hoofdlettergevoelig.

Zie [Voorbeeld van configuratiebestand](https://help.tableau.com/current/server/nl-nl/config_file_example.htm) voor meer uitleg over configuratiebestanden, entiteiten en sleutels.

{
  "configEntities": {
	"shareProductUsageDataSettings": {
		"\_type": "shareProductUsageDataSettingsType",
		"enabled": "true"
        }
     }			
 }

## Referentie configuratiebestand

De volgende lijst bevat alle opties die kunnen worden opgenomen in de entiteitsset `"shareProductUsageDataSettings"`:

\_type

Vereiste waarde: `shareProductUsageDataSettingsType`

enabled

Opties: `true` or `false`

De standaardwaarde, `true`, deelt productgebruiksdata van uw server met Tableau.