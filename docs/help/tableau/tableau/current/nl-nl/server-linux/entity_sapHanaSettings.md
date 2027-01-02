---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 18515721e0d1638e07e1aef659ef99506efc02f3deb3415d02ebe2672c05cf91
title: sapHanaSettings-entiteit
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/entity_sapHanaSettings.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/entity_sapHanaSettings.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fa31a5d95cbf01ec5566b75f8e1049c5109b2a7c5faf8d75ac6bb0e85f5b1969
description: Reference for the sapHanaSettings entity to configure SAP HANA SAML delegation.
---
[Doorgaan naar hoofdinhoud](#main-content)

# sapHanaSettings-entiteit

Gebruik de sapHanaSettings-entiteit om SAML-delegatie voor SAP HANA te configureren.

Controleer [SAP HANA SSO configureren](https://help.tableau.com/current/server-linux/nl-nl/config_sap_hana_sso.htm) voordat u verdergaat.

Gebruik de onderstaande configuratiebestandsjabloon om een json-bestand te maken. Nadat u de opties met de juiste waarden hebt ingevuld, geeft u het json-bestand door en past u de instellingen toe met de volgende opdrachten:

`tsm settings import -f path-to-file.json`

`tsm pending-changes apply`

Als voor de in behandeling zijnde wijzigingen de server opnieuw moet worden opgestart, geeft de opdracht `pending-changes apply` een prompt weer om u te laten weten dat de server opnieuw wordt gestart. Deze prompt verschijnt ook als de server is gestopt, maar in dat geval vindt er geen herstart plaats. U kunt de prompt onderdrukken met de optie `--ignore-prompt`, maar dit verandert niets aan het herstartgedrag. Als opnieuw opstarten niet nodig is voor de wijzigingen, worden de wijzigingen zonder waarschuwing van een prompt toegepast. Zie [tsm pending-changes apply](https://help.tableau.com/current/server-linux/nl-nl/cli_pending-changes.htm#pending-changes-apply) voor meer informatie.

### SAP HANA SAML-instellingen

De instellingen in de onderstaande sjabloon specificeren de instellingen voor Tableau Server in een SAML-delegatiescenario met SAP HANA.

### Configuratiesjabloon

Gebruik deze sjabloon om vertrouwde verificatie-instellingen te configureren.

Alles waarnaar in configEntities wordt verwezen, moet zich op de lokale computer bevinden. Geef geen UNC-paden op.

**Belangrijk:** Alle entiteitsopties zijn hoofdlettergevoelig.

Zie [Voorbeeld van configuratiebestand](https://help.tableau.com/current/server-linux/nl-nl/config_file_example.htm) voor meer uitleg over configuratiebestanden, entiteiten en sleutels.

{
  "configEntities": {
	"sapHanaSettings": {
	"\_type": "sapHanaSettingsType",
	"enabled": "true",
	"usernameFormat": "username",
	"usernameCase": "preserve",
	"certFile": "path-to-cert\_file",
	"keyFile": "path-to-key\_file"
	 }
	}
}		

### Referentie configuratiebestand

Deze tabel bevat alle opties die bij de ingestelde `"gatewaySettings"`\-entiteit kunnen worden opgenomen.

enabled

Vereist.

Waarden: `true` of `false`

usernameFormat

Waarden: `username`, `domain_and_username` of `email`

Specificeert de opmaak van de gebruikersnaamreferentie.

usernameCase

Waarden: `lower`, `upper` of `preserve`

Geeft aan of de invoer van de gebruikersnaam hoofdlettergevoelig is.

certFile

Specificeert het bestandspad en de naam voor het certificaatbestand op de lokale computer.

Bijvoorbeeld `"/var/opt/tableau/tableau_server/data/saml/saml_cert.crt"`.

keyFile

Specificeert het bestandspad en de bestandsnaam voor de certificaatsleutel op de lokale computer.

Bijvoorbeeld `"/var/opt/tableau/tableau_server/data/saml/saml_key.der"`.