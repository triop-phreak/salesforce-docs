---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b828805e9b66d68c7230184893501ac4a6656c4a78d9cfae97cf32780539a472
title: kerberosSettings-entiteit
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/entity_kerberos.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/entity_kerberos.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f7bb99bac505e4dd47f940dd639d9a3009ed584bc61b3d58ff298207b04145c3
description: Reference for the kerberosSettings entity to configure Kerberos authentication via JSON.
---
[Doorgaan naar hoofdinhoud](#main-content)

# kerberosSettings-entiteit

Voordat u Kerberos-verificatie configureert, moet u [Kerberos-vereisten](https://help.tableau.com/current/server-linux/nl-nl/kerberos_requ.htm) controleren.

Gebruik de onderstaande configuratiebestandsjabloon om een json-bestand te maken. Nadat u de opties met de juiste waarden hebt ingevuld, geeft u het json-bestand door en past u de instellingen toe met de volgende opdrachten:

`tsm settings import -f /path/to/file.json`

`tsm pending-changes apply`

Als voor de in behandeling zijnde wijzigingen de server opnieuw moet worden opgestart, geeft de opdracht `pending-changes apply` een prompt weer om u te laten weten dat de server opnieuw wordt gestart. Deze prompt verschijnt ook als de server is gestopt, maar in dat geval vindt er geen herstart plaats. U kunt de prompt onderdrukken met de optie `--ignore-prompt`, maar dit verandert niets aan het herstartgedrag. Als opnieuw opstarten niet nodig is voor de wijzigingen, worden de wijzigingen zonder waarschuwing van een prompt toegepast. Zie [tsm pending-changes apply](https://help.tableau.com/current/server-linux/nl-nl/cli_pending-changes.htm#pending-changes-apply) voor meer informatie.

## Configuratiesjabloon

Gebruik deze sjabloon om Kerberos-instellingen te configureren.

**Belangrijk:** Alle entiteitsopties zijn hoofdlettergevoelig.

Zie [Voorbeeld van configuratiebestand](https://help.tableau.com/current/server-linux/nl-nl/config_file_example.htm) voor meer uitleg over configuratiebestanden, entiteiten en sleutels.

Nadat u klaar bent met de eerste configuratie van Kerberos-verificatie, gebruikt u de subcategorie [tsm authentication kerberos <commands>](https://help.tableau.com/current/server-linux/nl-nl/cli_authentication_tsm.htm#TSMKerb) om extra waarden in te stellen.

{
  "configEntities": {
	"kerberosSettings": {
		"\_type": "kerberosSettingsType",
		"enabled": "true",
		"keytabFile": "/path/to/keytab\_file"
        }
     }			
 }

## Referentie configuratiebestand

De volgende lijst bevat alle opties die kunnen worden opgenomen in de entiteitsset `"kerberosSettings"`.

Optie

Waarde

enabled

Opties: `true` or `false`.

Maakt Kerberos-verificatie mogelijk.

keytabFile

Vereist.

Pad naar geldig Kerberos keytab-bestand.

dBClasses

Door komma's gescheiden lijst met databaseklassen voor globale referenties. Mogelijk vereist voor verbinding met Cloudera-databronnen.