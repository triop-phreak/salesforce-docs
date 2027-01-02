---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d83ae3c7f757a57351c1dfb6570e74c48754810567198bf9e380c0d96719cab7
title: Amazon Redshift IAM Identity Center OAuth instellen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/config_oauth_redshift_iam_idc.md
canonical_url: https://help.tableau.com/current/online/nl-nl/config_oauth_redshift_iam_idc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 783931535981bdcf59a9f5a9228af0faac0557fb638fc17bc89d9f6ac53169ae
description: Set up Amazon Redshift IAM Identity Center OAuth federation, with driver setup and troubleshooting.
products:
  - Tableau Server
  - Tableau Desktop
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Amazon Redshift IAM Identity Center OAuth instellen

Deze instructies hebben betrekking op de nieuwere AWS IAM IDC-service. Zie [Amazon Redshift IAM OAuth instellen](https://help.tableau.com/current/online/nl-nl/config_oauth_redshift_iam.htm) voor de originele IAM-integratie.

Afhankelijk van de identiteitsprovider zijn er verschillende stappen nodig om de integratie te configureren. Dit is een algemeen overzicht. Tableau kan geen gedetailleerde instructies geven voor het configureren van AWS of de IDP, maar dit is de algemene methode.

Zie [Tableau en Okta integreren met Amazon Redshift met gebruik van AWS IAM Identity Center](https://aws.amazon.com/blogs/big-data/integrate-tableau-and-okta-with-amazon-redshift-using-aws-iam-identity-center/) en [Tableau en Microsoft Entra ID integreren met Amazon Redshift met gebruik van AWS IAM Identity Center](https://aws.amazon.com/blogs/big-data/integrate-tableau-and-microsoft-entra-id-with-amazon-redshift-using-aws-iam-identity-center/) voor enkele gedetailleerde voorbeelden van het implementeren van verificatie met Redshift.

**Opmerking**: Vernieuwingstokens voor eenmalig gebruik (soms ook wel rolling vernieuwingstokens of rotatie van vernieuwingstokens genoemd) worden niet ondersteund voor OAuth-verbindingen met Tableau Cloud via Tableau Bridge. Ondersteuning voor deze tokens staat gepland voor een toekomstige release.

## Stap 1: Configureer de IDP

1. Maak OAuth-clients in de IDP voor Tableau Desktop en Tableau Server of Tableau Cloud. De Desktop-client moet `PKCE` inschakelen en `http://localhost`\-omleidingen gebruiken.
2. Voeg eventuele vereiste aangepaste claims toe die worden gebruikt voor het autoriseren van rollen.
3. Maak de Tableau OAuth-configuratiebestanden. Bekijk de documentatie op [GitHub](https://tableau.github.io/connector-plugin-sdk/docs/oauth "Documentatie op GitHub voor het maken van Tableau OAuth-configuratiebestanden.") en [voorbeelden](https://github.com/tableau/connector-plugin-sdk/tree/master/samples/components/oauth "Voorbeelden op GitHub voor het maken van Tableau OAuth-configuratiebestanden."). Voorbeelden voor andere IDP's zijn van harte welkom.
    
    1. Zorg ervoor dat u het voorvoegsel '`custom_`' gebruikt voor OAuth Config-ID's van Tableau.
        
        **Opmerking:** OAuth-configuratie-ID's mogen maximaal 36 tekens lang zijn. Langere ID's genereren niet altijd een fout, maar werken niet.
    2. Als uw IDP de dynamische poort voor localhost ondersteunt, schakelt u `OAUTH_CAP_FIXED_PORT_IN_CALLBACK_URL` uit. Als dit niet het geval is, voeg dan verschillende localhost callback-URL's toe aan de toelatingslijst in het configuratiebestand en in de IDP.
4. Installeer de nieuwe Tableau OAuth-configuratiebestanden in de map `OAuthConfigs` die is gekoppeld aan elke toepassing op desktophosts (Tableau Desktop, Tableau Prep Builder, Tableau Bridge) en op elke Tableau Server- en Tableau Cloud-site die OAuth gaat gebruiken.

## Stap 2: IDP en rollen configureren in AWS

Zie uw AWS-documentatie voor informatie hierover.

## Stap 3: verbinding maken met Redshift

1. Maak verbinding met Redshift.
2. Selecteer OAuth voor Verificatie.
3. Selecteer Identity Center voor Federatietype.
4. Geef zo nodig de Naamruimte van het Identity Center op (optioneel).

![](/tableau/current/nl-nl/online/nl-nl/Img/redshift_oauth_idc_connect.png "Dialoogvenster voor verbinding maken met Redshift")

Wanneer u de juiste configuratie hebt, wordt u doorgestuurd naar de IDP om tokens voor Tableau te verifiëren en autoriseren. Tableau ontvangt een toegangstoken en vernieuwingstokens. Het stuurt het toegangstoken naar het stuurprogramma voor verificatie.

## Tokens

Standaard geeft Redshift OAuth naar IAM IDC het toegangstoken door aan het stuurprogramma. Voor on-premise klanten, waaronder klanten die Tableau Bridge gebruiken, kunt u in plaats daarvan een TDC-bestand gebruiken om het toegangstoken door te geven.

<connection-customization class='redshift' enabled='true' version='10.0'>
	<vendor name='redshift' />
	<driver name='redshift' />
	<customizations>
		<customization name='CAP\_OAUTH\_FEDERATE\_ID\_TOKEN' value='yes'/>
	</customizations>
</connection-customization>

Zie [Een verbinding aanpassen en afstemmen](https://help.tableau.com/current/pro/desktop/nl-nl/connect_customize.htm) en [Een .tdc-bestand gebruiken met Tableau Server](https://help.salesforce.com/s/articleView?id=001458291&type=1) voor meer informatie over het configureren en installeren van .tdc-bestanden.

## Okta

Als u Okta gebruikt, kunt u beter een 'aangepaste autorisatieserver' gebruiken in plaats van de 'org-autorisatieserver'. De aangepaste autorisatieservers zijn flexibeler. Er wordt standaard een aangepaste autorisatieserver gemaakt met de naam 'standaard’. De autorisatie-URL ziet er ongeveer als volgt uit:

https://${yourOktaDomain}/oauth2/{authServerName}/v1/authorize

![](/tableau/current/nl-nl/online/nl-nl/Img/redshift_oauth_idc_okta_800x332.png)

## Het stuurprogramma bijwerken

Voor Redshift OAuth met gebruik van de IAM IDC-service moet u minimaal versie 2.x van het ODBC-stuurprogramma gebruiken. Download de nieuwste versie van het Redshift ODBC-stuurprogramma die u kunt vinden op [https://github.com/aws/amazon-redshift-odbc-driver/tags](https://github.com/aws/amazon-redshift-odbc-driver/tags "Stuurprogramma voor Redshift ODBC versie 2 downloaden"). Er is nog geen v2-stuurprogramma voor OSX.

## Problemen met Redshift IAM IDC Oauth oplossen

De beste manier om een diagnose van fouten te stellen is door Tableau buiten beeld te laten. U kunt in plaats daarvan testen met behulp van de stuurprogrammamanager of een vergelijkbare tool. Dit is alleen bedoeld om problemen op te lossen. DSN en de connector 'Andere ODBC' zijn niet bedoeld voor normaal gebruik van deze functie. Voor een geldige test moeten de parameters overeenkomen met de onderstaande parameters, met uitzondering van de clusterinformatie, de database, het token en de naamruimte.

Als u bij de eerste keer dat er verbinding wordt gemaakt een foutmelding ziet over een ongeldig/verlopen token afkomstig van het stuurprogramma (de foutmelding bevat een SQLState-foutcode, zoals \[28000\] of \[08001\]), dan heeft Tableau de OAuth-flow voltooid, maar is er een fout opgetreden met het stuurprogramma. Dit betekent dat er een verkeerde configuratie is aan de kant van AWS of IDP. Er kunnen ook fouten met de machtigingen of autorisatie worden geretourneerd door het stuurprogramma, waar Tableau ook geen invloed op heeft.

Voordat u begint met testen, dient u een toegangstoken (de standaard voor IAM IDC) of vernieuwingstoken (indien aangepast) te verkrijgen om naar het stuurprogramma te verzenden.

Hier volgt een voorbeeld met Okta. Bijna alle IDP's hebben een (soortgelijke) manier om dit op te lossen. Als u deze stroom wilt gebruiken, moet u het wachtwoordtoekenningstype voor de resource-eigenaar hebben ingeschakeld. Vervang de IDP-URL, het clientgeheim, de client-ID, de gebruikersnaam en het wachtwoord.

curl -X POST "https://OKTA\_URL/v1/token" \\  
\-H 'accept: application/json' \\  
\-H "Authorization: Basic $(echo -n 'CLIENTID:CLIENTSECRET' | base64)" \\  
\-H "Content-Type: application/x-www-form-urlencoded" \\  
\-d "grant\_type=password&username=USER&password=PASSWORD&scope=openid"

Wanneer u het token eenmaal hebt, kunt u met DSN een test uitvoeren. In Windows kunt u de ODBC-stuurprogrammamanager gebruiken. In Linux kunt u de isql-opdrachtregeltool gebruiken die bij Tableau Server wordt geleverd in de map customer-bin.

Tableau raadt u aan om geen andere plug-ins te gebruiken om te testen, omdat deze mogelijk niet werken in een serveromgeving. Deze gebruiken een vast AWS-profiel of vereisen directe toegang tot een browser.

Hieronder ziet u een voorbeeld van het gebruik van de ODBC-stuurprogrammamanager in Windows.

![](/tableau/current/nl-nl/online/nl-nl/Img/redshift_oauth_idc_troubleshoot.png)