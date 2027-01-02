---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a1203c67aa725d2d979ddf07b5f258045e7a78f74e20378ab75a7000306ce8e1
title: shareProductUsageDataSettings-entiteit
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/entity_usage.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/entity_usage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2e072ed0e33db2c240b6a25119f2ecfb41d6770cb5d3e488d70232dcf1da6524
description: Reference for the shareProductUsageDataSettings entity to control product usage data sharing.
---
[Doorgaan naar hoofdinhoud](#main-content)

# shareProductUsageDataSettings-entiteit

Zie [Productgebruiksdata](https://help.tableau.com/current/server-linux/nl-nl/config_general.htm#product_data) voordat u deze entiteit configureert om de gedrags- en gebruiksdata die Tableau verzamelt beter te begrijpen. (Uw vertrouwelijke databasewaarden worden nooit opgenomen.)

Gebruik de onderstaande configuratiebestandsjabloon om een json-bestand te maken. Nadat u de opties met de juiste waarden hebt ingevuld, geeft u het json-bestand door en past u de instellingen toe met de volgende opdrachten:

`tsm settings import -f /path/to/file.json`

`tsm pending-changes apply`

Als voor de in behandeling zijnde wijzigingen de server opnieuw moet worden opgestart, geeft de opdracht `pending-changes apply` een prompt weer om u te laten weten dat de server opnieuw wordt gestart. Deze prompt verschijnt ook als de server is gestopt, maar in dat geval vindt er geen herstart plaats. U kunt de prompt onderdrukken met de optie `--ignore-prompt`, maar dit verandert niets aan het herstartgedrag. Als opnieuw opstarten niet nodig is voor de wijzigingen, worden de wijzigingen zonder waarschuwing van een prompt toegepast. Zie [tsm pending-changes apply](https://help.tableau.com/current/server-linux/nl-nl/cli_pending-changes.htm#pending-changes-apply) voor meer informatie.

## Configuratiesjabloon

Gebruik deze sjabloon om de instellingen voor productgebruiksdata te configureren.

**Belangrijk:** Alle entiteitsopties zijn hoofdlettergevoelig.

Zie [Voorbeeld van configuratiebestand](https://help.tableau.com/current/server-linux/nl-nl/config_file_example.htm) voor meer uitleg over configuratiebestanden, entiteiten en sleutels.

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