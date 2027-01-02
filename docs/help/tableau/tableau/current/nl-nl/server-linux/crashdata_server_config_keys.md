---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c1c1181839a692c03ddee6fc04e5f24746b33db89e85b8d1f1b5a09f40f37380
title: Servercrashberichten configureren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/crashdata_server_config_keys.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/crashdata_server_config_keys.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 63b2e6d2ef901ad54552980a571038c90a5dd6a0c7f66441aca1c6301a7f90db
description: Enable and configure the Server Crash Reporter, including proxy settings.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Servercrashberichten configureren

Rapportage over servercrashes is standaard uitgeschakeld. In dit onderwerp wordt beschreven hoe u servercrashrapportage inschakelt en configureert. Crashrapporten worden versleuteld en naar Tableau verzonden. Zie [Servercrashberichten](https://help.tableau.com/current/server-linux/nl-nl/crashdata_server.htm) voor meer informatie.

Als uw organisatie een proxyserver gebruikt om verbinding te maken met internet, moet u de servercrashberichten configureren om de proxy te gebruiken. Zelfs als Tableau Server al is geconfigureerd om een proxy te gebruiken, moet u de servercrashberichten ook afzonderlijk configureren. Om de proxy voor servercrashberichten te configureren, moet u de TSM CLI-procedure gebruiken zoals beschreven in dit onderwerp.

**Belangrijk:** Schakel crashrapportage niet in als de data onderworpen zijn aan privacyregelgeving.

1. Open TSM in een browser:
    
    https://<tsm-computer-name>:8850. Zie [Aanmelden bij webgebruikersinterface van Tableau Services Manager](https://help.tableau.com/current/server-linux/nl-nl/sign_in_tsm.htm) voor meer informatie.
2. Klik op het tabblad Onderhoud.
3. Selecteer de optie Crashrapportage inschakelen onder Overige onderhoudstaken in Servercrashberichten:
    
    ![Een servercrashreporter met de optie om crashrapportage in te schakelen.](/tableau/current/nl-nl/server-linux/nl-nl/Img/tsm-ui-crash-reporter.png)
4. Geef het geplande tijdstip op waarop de crashrapporten naar Tableau moeten worden geüpload.
5. Als u klaar bent, klikt u op Lopende wijzigingen en vervolgens op Wijzigingen toepassen en opnieuw starten.

Gebruik de onderstaande configuratiebestandsjabloon om een json-bestand te maken. Nadat u de opties met de juiste waarden hebt ingevuld, geeft u het json-bestand door en past u de instellingen toe met de volgende opdrachten:

`tsm settings import -f path-to-file.json`

`tsm pending-changes apply`

Als voor de in behandeling zijnde wijzigingen de server opnieuw moet worden opgestart, geeft de opdracht `pending-changes apply` een prompt weer om u te laten weten dat de server opnieuw wordt gestart. Deze prompt verschijnt ook als de server is gestopt, maar in dat geval vindt er geen herstart plaats. U kunt de prompt onderdrukken met de optie `--ignore-prompt`, maar dit verandert niets aan het herstartgedrag. Als opnieuw opstarten niet nodig is voor de wijzigingen, worden de wijzigingen zonder waarschuwing van een prompt toegepast. Zie [tsm pending-changes apply](https://help.tableau.com/current/server-linux/nl-nl/cli_pending-changes.htm#pending-changes-apply) voor meer informatie.

Omdat het configuratiebestand de klasse configKey gebruikt, worden de waarden die u doorgeeft niet gevalideerd door TSM, zoals wanneer u de klasse configEntities gebruikt. U kunt individuele opties verifiëren en instellen met behulp van de [tsm configuration](https://help.tableau.com/current/server-linux/nl-nl/cli_configuration_tsm.htm)\-opdrachten.

### Instellingen voor crashberichten

De instellingen voor crashberichten in de onderstaande sjabloon specificeren een reeks opties voor het configureren van Tableau Server om crashrapporten naar Tableau te verzenden.

### Configuratiesjabloon

Gebruik deze sjabloon om de gateway-instellingen te configureren.

Zie [Voorbeeld van configuratiebestand](https://help.tableau.com/current/server-linux/nl-nl/config_file_example.htm) voor meer uitleg over configuratiebestanden, entiteiten en sleutels.

 {
	"configKeys": {
	 "servercrashupload.enabled": "true",
	 "servercrashupload.scheduled\_time": "1:00:00 UTC",
	 "servercrashupload.proxy\_server\_host": " ,
	 "servercrashupload.proxy\_server\_port": " ,
	 "servercrashupload.proxy\_server\_username": " ,
	 "servercrashupload.proxy\_server\_password": " ,
	 "servercrashupload.preserve\_upload\_packages": "false",
	 "servercrashupload.delete\_completed\_dumps": "false"
	 }
 }

### Referentie configuratiebestand

Deze tabel bevat sleutels die u kunt instellen om crashrapportage te configureren.

servercrashupload.enabled

Standaard: `false`.

Instellen op `true` om crashrapportage in te schakelen.

servercrashupload.scheduled\_time

Standaard: `1:00:00 UTC`

Specificeert de geplande tijd waarop crash-uploads beginnen. Voer het tijdstip in 24-uursnotatie in.

servercrashupload.proxyserver\_host

Als uw organisatie een proxyserver gebruikt om te communiceren met internet, geeft u de hostnaam op.

servercrashupload.proxyserver\_port

Als uw organisatie een proxyserver gebruikt om te communiceren met internet, geeft u het poortnummer op.

servercrashupload.proxy\_server\_username

Als uw proxyserver verificatie vereist, geeft u met deze sleutel de gebruikersnaam op.

servercrashupload.proxy\_server\_password

Als uw proxyserver verificatie vereist, geeft u met deze sleutel het wachtwoord op.

servercrashupload.preserve\_upload\_packages

Standaard: `false`.

Om alle pakketten op te slaan die zijn gemaakt voor crashrapportage, stelt u deze sleutel in op `true`.

Standaard worden pakketten opgeslagen in `/var/opt/tableau/tableau_server/data/tabsvc/clustercontroller/tabcrashreporter`.

servercrashupload.delete\_completed\_dumps

Standaard: `false`.

Om alle dumps te verwijderen nadat ze zijn verzonden, stelt u deze sleutel in op `true`.