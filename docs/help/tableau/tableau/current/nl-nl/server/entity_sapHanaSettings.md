---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1bcf277a227cda31518016c850530c9b2a0db453f6c0d9920beb064c12cb148c
title: sapHanaSettings-entiteit
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/entity_sapHanaSettings.md
canonical_url: https://help.tableau.com/current/server/nl-nl/entity_sapHanaSettings.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cb8edc7f0efafccf5b68a36c88e6a11daefc0c556172ec9cf705ec7952f2e425
description: Reference for the sapHanaSettings entity to configure SAP HANA SAML delegation.
---
[Doorgaan naar hoofdinhoud](#main-content)

# sapHanaSettings-entiteit

Gebruik de sapHanaSettings-entiteit om SAML-delegatie voor SAP HANA te configureren.

Controleer [SAP HANA SSO configureren](https://help.tableau.com/current/server/nl-nl/config_sap_hana_sso.htm) voordat u verdergaat.

Gebruik de onderstaande configuratiebestandsjabloon om een json-bestand te maken. Nadat u de opties met de juiste waarden hebt ingevuld, geeft u het json-bestand door en past u de instellingen toe met de volgende opdrachten:

`tsm settings import -f path-to-file.json`

`tsm pending-changes apply`

Als voor de in behandeling zijnde wijzigingen de server opnieuw moet worden opgestart, geeft de opdracht `pending-changes apply` een prompt weer om u te laten weten dat de server opnieuw wordt gestart. Deze prompt verschijnt ook als de server is gestopt, maar in dat geval vindt er geen herstart plaats. U kunt de prompt onderdrukken met de optie `--ignore-prompt`, maar dit verandert niets aan het herstartgedrag. Als opnieuw opstarten niet nodig is voor de wijzigingen, worden de wijzigingen zonder waarschuwing van een prompt toegepast. Zie [tsm pending-changes apply](https://help.tableau.com/current/server/nl-nl/cli_pending-changes.htm#pending-changes-apply) voor meer informatie.

### SAP HANA SAML-instellingen

De instellingen in de onderstaande sjabloon specificeren de instellingen voor Tableau Server in een SAML-delegatiescenario met SAP HANA.

### Configuratiesjabloon

Gebruik deze sjabloon om vertrouwde verificatie-instellingen te configureren.

Alles waarnaar in configEntities wordt verwezen, moet zich op de lokale computer bevinden. Geef geen UNC-paden op.

**Belangrijk:** Alle entiteitsopties zijn hoofdlettergevoelig.

Zie [Voorbeeld van configuratiebestand](https://help.tableau.com/current/server/nl-nl/config_file_example.htm) voor meer uitleg over configuratiebestanden, entiteiten en sleutels.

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

Bijvoorbeeld `"c:\\Program Files\\Tableau\\Tableau Server\\SAML\\saml_cert.crt"`.

keyFile

Specificeert het bestandspad en de bestandsnaam voor de certificaatsleutel op de lokale computer.

Bijvoorbeeld `"c:\\Program Files\\Tableau\\Tableau Server\\SAML\\saml_key.der"`.