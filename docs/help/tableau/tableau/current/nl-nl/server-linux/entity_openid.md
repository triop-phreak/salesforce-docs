---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 241857edf02d5a1a2b8230f9e2bc49bf166963c20ba8aeebbc672b6e71cc13f2
title: openIDSettings-entiteit
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/entity_openid.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/entity_openid.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2c87259f6c7cdd3c6a0f573649360d4ca1347b6a61c8a4f06a9871052227992e
description: Reference for the openIDSettings entity to configure OpenID Connect authentication via JSON.
---
[Doorgaan naar hoofdinhoud](#main-content)

# openIDSettings-entiteit

Controleer [Vereisten voor het gebruik van OpenID Connect](https://help.tableau.com/current/server-linux/nl-nl/openid_auth_requirements.htm) voordat u OpenID-verificatie configureert.

Gebruik de onderstaande configuratiebestandsjabloon om een json-bestand te maken. Nadat u de opties met de juiste waarden hebt ingevuld, geeft u het json-bestand door en past u de instellingen toe met de volgende opdrachten:

`tsm settings import -f path-to-file.json`

`tsm pending-changes apply`

Als voor de in behandeling zijnde wijzigingen de server opnieuw moet worden opgestart, geeft de opdracht `pending-changes apply` een prompt weer om u te laten weten dat de server opnieuw wordt gestart. Deze prompt verschijnt ook als de server is gestopt, maar in dat geval vindt er geen herstart plaats. U kunt de prompt onderdrukken met de optie `--ignore-prompt`, maar dit verandert niets aan het herstartgedrag. Als opnieuw opstarten niet nodig is voor de wijzigingen, worden de wijzigingen zonder waarschuwing van een prompt toegepast. Zie [tsm pending-changes apply](https://help.tableau.com/current/server-linux/nl-nl/cli_pending-changes.htm#pending-changes-apply) voor meer informatie.

## Configuratiesjabloon

Gebruik deze sjabloon om OpenID-instellingen te configureren.

**Belangrijk:** Alle entiteitsopties zijn hoofdlettergevoelig.

Zie [Voorbeeld van configuratiebestand](https://help.tableau.com/current/server-linux/nl-nl/config_file_example.htm) voor meer uitleg over configuratiebestanden, entiteiten en sleutels.

Nadat u klaar bent met de eerste configuratie van OIDC, gebruikt u de subcategorie [tsm authentication openid <commands>](https://help.tableau.com/current/server-linux/nl-nl/cli_authentication_tsm.htm#TSMOIDC) om extra waarden in te stellen.

{
	"configEntities": {
	    "openIDSettings": {
		"\_type": "openIDSettingsType",
		"enabled": true,
		"clientId": "required",
		"clientSecret": "required",
		"configURL": "required if staticFile value is not set",
		"staticFile": "required if configURL value is not set",
		"externalURL": "required"
		}
	  }
}		

## Referentie configuratiebestand

De volgende lijst bevat alle opties die kunnen worden opgenomen in de entiteitsset `"openIDSettings"`.

\_type

Vereist.

Niet wijzigen.

enabled

Vereist.

Stel in op `true`.

clientId

Vereist.

Geeft de client-ID aan van de provider die uw IdP aan uw toepassing heeft toegewezen. Bijvoorbeeld `“laakjwdlnaoiloadjkwha"`.

clientSecret

Vereist.

Geeft het clientgeheim van de provider op. Dit is een token dat door Tableau wordt gebruikt om de authenticiteit van het antwoord van de IdP te verifiëren. Deze waarde is geheim en moet veilig worden bewaard.

Bijvoorbeeld `“fwahfkjaw72123="`.

configURL

Vereist.

Specificeert de URL voor providerconfiguratie. Als u geen configuratie-URL opgeeft, verwijdert u deze optie en geeft u in plaats daarvan een pad en bestandsnaam op voor `staticFile`.

staticFile

Vereist.

Geeft het lokale pad aan naar het statische JSON-document voor OIDC-detectie. Als u geen statisch bestand opgeeft, verwijdert u deze optie en geeft u in plaats daarvan een URL op voor `configURL`.

externalURL

Vereist.

De URL van uw server. Dit is doorgaans de openbare naam van uw server, bijvoorbeeld `http://example.tableau.com`.

connectionTimeout

Optioneel.

Specificeert de time-outperiode voor de verbinding in seconden. Standaard is `10`.

readTimeout

Optioneel.

Specificeert de time-outtijd voor het lezen in seconden. Standaard is `30`.

ignoreDomain

Stel dit in op `true` als het volgende waar is:

- U gebruikt e-mailadressen als gebruikersnamen in Tableau Server
- U hebt in de IdP gebruikers met meerdere domeinnamen ingericht
- U wilt het domeinnaamgedeelte van de `email`\-claim van de IdP negeren

Voordat u verdergaat, controleert u de gebruikersnamen die worden gebruikt als u deze optie instelt op `true`. Er kunnen conflicten met gebruikersnamen voorkomen. In het geval van een conflict met gebruikersnamen is het risico op openbaarmaking van informatie groot. Zie [Vereisten voor het gebruik van OpenID Connect](https://help.tableau.com/current/server-linux/nl-nl/openid_auth_requirements.htm).

ignoreJWK

Stel dit in op `true` als uw IdP JWK-validatie niet ondersteunt. In dit geval raden we u aan de communicatie met uw IdP te verifiëren met wederzijdse TLS of een ander beveiligingsprotocol op de netwerklaag. Standaard is `false`.

customScope

Geeft een aan gebruikers gerelateerde waarde aan voor het aangepaste bereik. U kunt dit gebruiken om query's uit te voeren op de IdP. Zie [Vereisten voor het gebruik van OpenID Connect](https://help.tableau.com/current/server-linux/nl-nl/openid_auth_requirements.htm).

idClaim

Wijzig deze waarde als uw IdP de claim `sub` niet gebruikt om unieke gebruikers te identificeren in het ID-token. De IdP-claim die u opgeeft, moet één unieke tekenreeks bevatten.

usernameClaim

Wijzig deze waarde in de IdP-claim die uw organisatie gaat gebruiken om gebruikersnamen af te stemmen zoals opgeslagen in Tableau Server.

clientAuthentication

Geeft aangepaste clientverificatiemethode aan voor OpenID Connect.

Als u Tableau Server wilt configureren om de Salesforce IdP te gebruiken, stelt u deze waarde in op `client_secret_post`.

iFramedIDPEnabled

Ingesteld op `true` om het weergeven van IdP in een iFrame toe te staan. De IdP moet bescherming tegen clickjacking uitschakelen om iFrame-presentatie mogelijk te maken.