---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c043e7a0d34a4771651f668a769df15b4b2ecbf50e17b61e2270023aca410352
title: Amazon Redshift IAM OAuth instellen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/config_oauth_redshift_iam.md
canonical_url: https://help.tableau.com/current/online/nl-nl/config_oauth_redshift_iam.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c1984322b54458b628423c2c21094241e92bdc656bbf38d56349fa5b73b0bd94
description: Set up Amazon Redshift IAM OAuth identity federation from an external IdP for Tableau.
products:
  - Tableau Cloud
  - Tableau Desktop
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Amazon Redshift IAM OAuth instellen

Deze instructies hebben betrekking op de oudere AWS IAM-service.Zie [Amazon Redshift IAM Identity Center OAuth instellen](https://help.tableau.com/current/online/nl-nl/config_oauth_redshift_iam_idc.htm) voor IAM IDC-integratie.

Afhankelijk van de identiteitsprovider zijn er verschillende stappen nodig om de integratie te configureren.Dit is een algemeen overzicht.Tableau kan geen gedetailleerde instructies geven voor het configureren van AWS of de IDP, maar de algemene methode wordt hieronder beschreven.

**Opmerking**: Vernieuwingstokens voor eenmalig gebruik (soms ook wel rolling vernieuwingstokens of rotatie van vernieuwingstokens genoemd) worden niet ondersteund voor OAuth-verbindingen met Tableau Cloud via Tableau Bridge. Ondersteuning voor deze tokens staat gepland voor een toekomstige release.

## Stap 1: Configureer de IDP

1. Maak OAuth-clients in de IDP voor Tableau Desktop en Tableau Server of Tableau Cloud.De Desktop-client moet `PKCE` inschakelen en `http://localhost`\-omleidingen gebruiken.
2. Voeg aangepaste claims toe die voor autorisatie van rollen worden gebruikt.Met name als u het originele IAM gebruikt, wilt u mogelijk claims toevoegen voor `DbUser` en `DbGroups`.Deze kunnen later in uw IAM-beleid worden gebruikt.
3. Maak de Tableau OAuth-configuratiebestanden.Bekijk de documentatie op [GitHub](https://tableau.github.io/connector-plugin-sdk/docs/oauth "OAuth-documentatie op GitHub") en de voorbeelden [hier](https://github.com/tableau/connector-plugin-sdk/tree/master/samples/components/oauth "OAuth-voorbeelden op GitHub.").Voorbeelden voor andere IDP's zijn van harte welkom.
    
    1. Zorg ervoor dat u het voorvoegsel '`custom_`' gebruikt voor OAuth Config-ID's van Tableau.
        
        **Opmerking:** OAuth-configuratie-ID's mogen maximaal 36 tekens lang zijn.Langere ID's genereren niet altijd een fout, maar werken niet.
    2. Als uw IDP de dynamische poort voor localhost ondersteunt, schakelt u `OAUTH_CAP_FIXED_PORT_IN_CALLBACK_URL` uit.Als uw IDP dit niet ondersteunt, voeg dan verschillende localhost callback-URL's toe aan de toelatingslijst in het configuratiebestand en in de IDP.
4. Installeer de nieuwe Tableau OAuth-configuratiebestanden in de map `OAuthConfigs` die is gekoppeld aan elke toepassing op desktophosts (Tableau Desktop, Tableau Prep Builder, Tableau Bridge) en op elke Tableau Server- en Tableau Cloud-site die OAuth gaat gebruiken.

## IDP op AWS configureren

1.Maak het IDP-model in AWS.Bekijk de Amazon-documenten [Web Identity Federation](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers_oidc.html "AWS-documentatie over federatief gebruik van identiteiten voor webtoepassingen") en [Create OIDC Identity Provider](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers_create_oidc.html "AWS-documentatie over het maken van een OIDC-identiteitsprovider").

2.Maak specifiek voor de IDP bestemde rollen en beleid.Zie [Create Role for OIDC](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_create_for-idp_oidc.html "AWS-documentatie voor het maken van rollen voor OIDC") in de AWS-documenten.

## Rollen configureren voor Redshift-gebruikers

Koppel het beleid dat nodig is voor Redshift.U kunt aangepaste claims uit het token gebruiken om rollen te autoriseren.U kunt verschillende voorbeelden met SAML in [de AWS-documentatie](https://docs.aws.amazon.com/redshift/latest/mgmt/options-for-providing-iam-credentials.html "AWS-documentatie voor het verstrekken van IAM-referenties") vinden.Deze kunnen eenvoudig worden aangepast aan OAuth.In het geval van OAuth zijn de claims gewoon '`DbUser`', '`DbGroups`', enzovoort.

Hier volgt een voorbeeld van het beleid uit de AWS-documentatie:

{  
"Version": "2012-10-17",  
"Statement": \[  
{  
"Effect": "Allow",  
"Action": "redshift:GetClusterCredentials",  
"Resource": \[  
"arn:aws:redshift:us-west-1:123456789012:dbname:cluster-identifier/dev",  
"arn:aws:redshift:us-west-1:123456789012:dbuser:cluster-identifier/${redshift:DbUser}",  
"arn:aws:redshift:us-west-1:123456789012:cluster:cluster-identifier"  
\],  
"Condition": {  
"StringEquals": {  
"aws:userid": "AROAJ2UCCR6DPCEXAMPLE:${redshift:DbUser}@example.com"  
}  
}  
},  
{  
"Effect": "Allow"  
"Action": "redshift:CreateClusterUser",  
"Resource": "arn:aws:redshift:us-west-1:12345:dbuser:cluster-identifier/${redshift:DbUser}"  
},  
{  
"Effect": "Allow",  
"Action": "redshift:JoinGroup",  
"Resource": "arn:aws:redshift:us-west-1:12345:dbgroup:cluster-identifier/my\_dbgroup"  
},  
{  
"Effect": "Allow",  
"Action": \[  
"redshift:DescribeClusters",  
"iam:ListRoles"  
\],  
"Resource": "\*"  
}  
\]  
}

## Verbinding maken met Redshift

De gebruiker moet de ARN (Amazon-resourcenaam) voor de rol opgeven om de Oauth-configuratie die eerder is geïnstalleerd op te vragen en te selecteren.

![](/tableau/current/nl-nl/online/nl-nl/Img/redshift_oauth__iam_connect.png)

Wanneer de gebruiker correct is geconfigureerd, wordt deze doorgestuurd naar de IDP om tokens voor Tableau te verifiëren en autoriseren.Tableau ontvangt OpenId en vernieuwt tokens.AWS kan het token en de handtekening van de IDP valideren, de claims uit het token halen, de toewijzing van claims aan de IAM-rol opzoeken en Tableau toestaan of blokkeren om de rol namens de gebruiker op zich te nemen.(met andere woorden, [AssumeRoleWithWebIdentity](https://docs.aws.amazon.com/STS/latest/APIReference/API_AssumeRoleWithWebIdentity.html "AWS-documentatie voor AssumeRoleWithWebIdentity")).

## Tokens

Standaard geeft Redshift OAuth IAM het ID-token door aan het stuurprogramma.Voor on-premise klanten, waaronder klanten die Tableau Bridge gebruiken, kunt u in plaats daarvan een TDC-bestand gebruiken om het toegangstoken door te geven.

<connection-customization class='redshift' enabled='true' version='10.0'>
	<vendor name='redshift' />
	<driver name='redshift' />
	<customizations>
		<customization name='CAP\_OAUTH\_FEDERATE\_ACCESS\_TOKEN' value='yes'/>
	</customizations>
</connection-customization>
		

Zie [Een verbinding aanpassen en afstemmen](https://help.tableau.com/current/pro/desktop/nl-nl/connect_customize.htm) en [Een .tdc-bestand gebruiken met Tableau Server](https://help.salesforce.com/s/articleView?id=001458291&type=1) voor meer informatie over het configureren en installeren van .tdc-bestanden.

## Informatie over groepsfederatie

Wanneer u OAuth-verificatie met een IAM-rol gebruikt, kunt u selecteren of u groepsfederatie wilt gebruiken.Dit verandert de manier waarop de connector communiceert met de verificatie-API voor interactie met Redshift.

- Als het vakje Groepsfederatie (beschikbaar in versie 2025.1 en later) is aangevinkt tijdens het verbinden, gebruikt het Redshift-stuurprogramma de [`getClusterCredentialsWithIAM`](https://docs.aws.amazon.com/redshift/latest/APIReference/API_GetClusterCredentialsWithIAM.html) API voor het verkrijgen van referenties in ingerichte clusters.
- Als het vakje Groepsfederatie niet is aangevinkt, wordt in plaats daarvan de [`getClusterCredentials`](https://docs.aws.amazon.com/redshift/latest/APIReference/API_GetClusterCredentials.html) API gebruikt.

Deze twee API's retourneren IAM-tokens met enigszins verschillende eigenschappen.Volg de hierboven vermelde link naar de AWS API-documentatie voor meer informatie, en [ODBC-stuurprogrammaopties](https://docs.aws.amazon.com/redshift/latest/mgmt/odbc20-configuration-options.html "Informatie over het configureren van ODBC 2.0 met AWS") (in het Engels).

#### Opmerkingen bij het gebruik

- Voor Tableau Desktop en Tableau Prep Builder vóór versie 2024.3 kan dit worden ingesteld in het veld voor geavanceerde stuurprogrammaconfiguratie met behulp van 'group\_federation=1'.Het kan ook worden geconfigureerd met gebruik van een TDC-bestand om aangepaste verbindingseigenschappen te definiëren.Zie [Een verbinding aanpassen en afstemmen](https://help.tableau.com/current/pro/desktop/nl-nl/connect_customize.htm) voor meer informatie over het gebruik van een TDC-bestand.
- Sinds versie 2024.3 staat er een veld group\_federation in het verbindingsdialoogvenster voor on-premise (Tableau Desktop, Tableau Prep Builder en Tableau Server).Dit is vanaf 2025.1 beschikbaar in Tableau Cloud. (Beschikbaar in februari 2025.)
- Als u Groepsfederatie wilt gebruiken met Tableau Server, moet group\_federation worden toegevoegd aan de ODBC extras-toelatingslijst.Zie [De verbindingstekenreeks aanpassen voor systeemeigen connectors](https://help.tableau.com/current/pro/desktop/nl-nl/connect_string_custom.htm) voor meer informatie.

## Okta

Als u Okta gebruikt, is het beter om een 'aangepaste autorisatieserver' te gebruiken in plaats van de 'org-autorisatieserver'.De aangepaste autorisatieservers zijn flexibeler.Er is een aangepaste autorisatieserver die standaard wordt gemaakt en die de naam 'standaard’ heeft.De autorisatie-URL ziet er ongeveer als volgt uit:

https://${yourOktaDomain}/oauth2/{authServerName}/v1/authorize

![](/tableau/current/nl-nl/online/nl-nl/Img/redshift_oauth_iam_okta_800x332.png)

## Stuurprogramma bijwerken

Als u wilt dat Redshift OAuth gebruikmaakt van de originele IAM-service, hebt u de volgende opties:

- Redshift ODBC v1-stuurprogramma vanaf versie 1.59, dat kan worden gedownload van [https://docs.aws.amazon.com/redshift/latest/mgmt/configure-odbc-connection.html](https://docs.aws.amazon.com/redshift/latest/mgmt/configure-odbc-connection.html "Download het Redshift ODBC V1-stuurprogramma van Amazon").
- Redshift ODBC v2-stuurprogramma vanaf versie 2.0.1.0, dat kan worden gedownload van [https://github.com/aws/amazon-redshift-odbc-driver/tags](https://github.com/aws/amazon-redshift-odbc-driver/tags "Download het Redshift ODBC V2-stuurprogramma van Amazon").Er is geen v2-stuurprogramma voor OSX.

## Problemen oplossen

De beste manier om een diagnose van fouten te stellen is door Tableau buiten beeld te laten.U kunt in plaats daarvan testen met behulp van de stuurprogrammamanager of een vergelijkbare tool.Dit is alleen bedoeld om problemen op te lossen. DSN en de connector 'Andere ODBC' zijn niet bedoeld voor normaal gebruik van deze functie.Voor een geldige test moeten de parameters overeenkomen met de onderstaande parameters, met uitzondering van de clusterinformatie, de database, het token en de naamruimte.

**Opmerking:** geef DbUser of DbGroups niet op in de verbindingsreeks van de DSN tijdens het testen, omdat Tableau hier geen toegang toe heeft en ze daarom niet in de verbindingsreeks kan opnemen.U kunt deze elementen opnemen in de tokenclaims.

Als u bij de eerste keer dat er verbinding wordt gemaakt een foutmelding ziet over een ongeldig/verlopen token afkomstig van het stuurprogramma (de foutmelding bevat een SQLState-foutcode, zoals \[28000\] of \[08001\]), dan heeft Tableau de OAuth-flow voltooid, maar is er een fout opgetreden met het stuurprogramma.Dit betekent dat er een verkeerde configuratie is aan de kant van AWS of IDP.Er kunnen ook fouten met de machtigingen of autorisatie worden geretourneerd door het stuurprogramma, waar Tableau ook geen invloed op heeft.

Voordat u begint met testen, dient u een toegangstoken (de standaard voor IAM IDC) of vernieuwingstoken (indien aangepast) te verkrijgen om naar het stuurprogramma te verzenden.

Hier volgt een voorbeeld met Okta.Bijna alle IDP's hebben een (soortgelijke) manier om dit op te lossen.Als u deze stroom wilt gebruiken, moet u het wachtwoordtoekenningstype voor de resource-eigenaar hebben ingeschakeld.Vervang de IDP-URL, het clientgeheim, de client-ID, de gebruikersnaam en het wachtwoord.

curl -X POST "https://OKTA\_URL/v1/token" \\  
\-H 'accept: application/json' \\  
\-H "Authorization: Basic $(echo -n 'CLIENTID:CLIENTSECRET' | base64)" \\  
\-H "Content-Type: application/x-www-form-urlencoded" \\  
\-d "grant\_type=password&username=USER&password=PASSWORD&scope=openid"

Wanneer u het token eenmaal hebt, kunt u met DSN een test uitvoeren.In Windows kunt u de ODBC-stuurprogrammamanager gebruiken.Op Mac kunt u de gebruikersinterface van de iODBC-stuurprogrammamanager gebruiken.In Linux kunt u de isql-opdrachtregeltool gebruiken die bij Tableau Server wordt geleverd in de map customer-bin.

De plug-ins die gebruikmaken van een vast AWS-profiel werken niet, tenzij u hetzelfde profiel wilt gebruiken voor alle gebruikers voor die verbinding.De andere OAuth-plug-ins vereisen directe toegang tot de systeembrowser, wat niet werkt aan de serverkant.

Hieronder ziet u een voorbeeld van het gebruik van de ODBC-stuurprogrammamanager in Windows.

![](/tableau/current/nl-nl/online/nl-nl/Img/redshift_oauth_iam_troubleshoot.jpg)