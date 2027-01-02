---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9b7a4ef98936deee22e898a2965350f540a0a907f55426252e4f86910f9e1a11
title: Konfigurera OAuth för Amazon Redshift IAM Identity Center
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/config_oauth_redshift_iam.md
canonical_url: https://help.tableau.com/current/online/sv-se/config_oauth_redshift_iam.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 70d2e1da7f47041c2edc22bcb4b2dacdf6d94e57ffd6982a1cce0d9c55ad3d88
description: Set up Amazon Redshift IAM OAuth identity federation from an external IdP for Tableau.
products:
  - Tableau Cloud
  - Tableau Desktop
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Konfigurera OAuth för Amazon Redshift IAM Identity Center

De här instruktionerna är för den äldre AWS IAM-tjänsten.Läs mer om IAM IDC-integrering i [Konfigurera OAuth för Amazon Redshift IAM Identity Center](https://help.tableau.com/current/online/sv-se/config_oauth_redshift_iam_idc.htm).

Beroende på identitetsprovider finns det olika steg som måste genomföras för att konfigurera integreringen.Detta är en översikt.Tableau kan inte tillhandahålla detaljerade instruktioner för hur man konfigurerar AWS eller identitetsprovidern, men det allmänna tillvägagångssättet beskrivs nedan.

**Obs!** Uppdateringstoken för engångsbruk (kallas ibland rullande eller roterande uppdateringstoken) stöds för närvarande inte för OAuth-anslutningar med Tableau Bridge till Tableau Cloud. Stöd för dessa token planeras för en framtida version.

## Steg 1: Konfigurera en IDP

1. Skapa OAuth-klienter på identitetsprovidern för Tableau Desktop och Tableau Server eller Tableau Cloud.Desktop-klienten ska aktivera `PKCE` och använda `http://localhost`\-omdirigeringar.
2. Lägg till anpassade anspråk för auktorisering till roller.Om du använder den ursprungliga IAM-tjänsten kan du vilja lägga till anspråk för `DbUser` och `DbGroups`.Dessa kan användas i dina IAM-policyer senare.
3. Skapa Tableau OAuth-konfigurationsfilerna.Läs dokumentationen hos [GitHub](https://tableau.github.io/connector-plugin-sdk/docs/oauth "OAuth-dokumentation på GitHub") och exempel [här](https://github.com/tableau/connector-plugin-sdk/tree/master/samples/components/oauth "OAuth-exempel på GitHub.").Vi tar gärna emot exempel för andra identitetsprovider.
    
    1. Se till att lägga till prefixet ”`custom_`” i konfigurations-ID:na för Tableau OAuth.
        
        **Obs!** ID:n för OAuth-konfigurationer är begränsade till 36 tecken.ID:n som är längre än så kanske inte genererar några fel, men de fungerar inte.
    2. Om identitetsprovidern har stöd för en dynamisk localhost-port inaktiverar du `OAUTH_CAP_FIXED_PORT_IN_CALLBACK_URL`.Om din identitetsprovider inte har stöd för detta ska du lägga till flera URL:er för localhost-återanrop i godkännandelistan i konfigurationsfilen och på identitetsprovidern.
4. Installera de nya OAuth-konfigurationsfilerna för Tableau i mappen `OAuthConfigs` för varje associerat program på värddatorerna (Tableau Desktop, Tableau Prep Builder, Tableau Bridge) och på alla Tableau Server- och Tableau Cloud-platser som ska använda OAuth.

## Konfigurera identitetsprovider på AWS

1.Skapa identitetsprovidermodellen på AWS.Se Amazon-dokumenten [About web identity federation](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers_oidc.html "AWS-dokumentation om Web Identity Federation") och [Creating OpenID Connect (OIDC) identity providers](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers_create_oidc.html "AWS-dokumentation om att skapa OIDC-identitetsprovider").

2.Skapa roller och policyer specifikt för identitetsprovidern.Se AWS-dokumentet [Create a role for OpenID Connect federation (console)](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_create_for-idp_oidc.html "AWS-dokumentation för att skapa roller för OIDC").

## Konfigurera roller för Redshift-användare

Bifoga de policyer som behövs för Redshift.Du kan använda anpassade anspråk från token för att auktorisera roller.Det finns flera exempel med SAML i [AWS-dokumentationen](https://docs.aws.amazon.com/redshift/latest/mgmt/options-for-providing-iam-credentials.html "AWS-dokumentation för att tillhandahålla IAM-inloggningsuppgifter").Dessa kan enkelt anpassas till OAuth.När det gäller OAuth är anspråken bara ”`DbUser`”, ”`DbGroups`” osv.

Här är ett exempel på policyn från AWS-dokumentationen:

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

## Ansluta till Redshift

Användaren måste ange vilken roll ARN ska anta och välja den OAuth-konfiguration som har installerats tidigare.

![](/tableau/current/sv-se/online/sv-se/Img/redshift_oauth__iam_connect.png)

När den har konfigurerats korrekt kommer användaren att omdirigeras till identitetsprovidern för att autentisera och auktorisera token för Tableau.Tableau kommer att få openid- och uppdateringstoken.AWS kan validera token och signaturen från identitetsprovidern, extrahera anspråken från token, slå upp mappningen av anspråk mot IAM-roll och antingen tillåta eller neka Tableau att anta rollen å användarens vägnar.(Med andra ord [AssumeRoleWithWebIdentity](https://docs.aws.amazon.com/STS/latest/APIReference/API_AssumeRoleWithWebIdentity.html "AWS-dokumentation för AssumeRoleWithWebIdentity").)

## Token

Som standard skickar Redshift OAuth IAM ID-token till föraren.För kunder på plats, inklusive de som använder Tableau Bridge, kan du använda en TDC-fil för att skicka åtkomsttoken istället.

<connection-customization class='redshift' enabled='true' version='10.0'>
	<vendor name='redshift' />
	<driver name='redshift' />
	<customizations>
		<customization name='CAP\_OAUTH\_FEDERATE\_ACCESS\_TOKEN' value='yes'/>
	</customizations>
</connection-customization>
		

Mer information om att konfigurera och installera .tdc-filer finns i [Anpassa och ställa in en anslutning](https://help.tableau.com/current/pro/desktop/sv-se/connect_customize.htm) och [Using a .tdc File with Tableau Server](https://help.salesforce.com/s/articleView?id=001458291&type=1) (på engelska).

## Om Gruppfederation

När du använder OAuth-autentisering med en IAM-roll kan du välja att använda gruppfederation eller inte.Det ändrar hur kopplingen interagerar med autentiserings-API:et för att interagera med Redshift.

- När rutan Gruppfederation (tillgänglig i version 2025.1 och senare) är markerad när du ansluter, använder Redshift-drivrutinen API:et [`getClusterCredentialsWithIAM`](https://docs.aws.amazon.com/redshift/latest/APIReference/API_GetClusterCredentialsWithIAM.html) för att hämta inloggningsuppgifterna i provisionerade kluster.
- När rutan Gruppfederation inte är markerad, används API:et [`getClusterCredentials`](https://docs.aws.amazon.com/redshift/latest/APIReference/API_GetClusterCredentials.html) istället.

Dessa två API:er returnerar IAM-token med något olika egenskaper.Mer information finns i den AWS API-dokumentation som länkas till ovan och [ODBC driver options](https://docs.aws.amazon.com/redshift/latest/mgmt/odbc20-configuration-options.html "Information om att konfigurera ODBC 2.0 med AWS") (på engelska).

#### Användningsanteckningar

- För Tableau Desktop och Tableau Prep Builder innan version 2024.3 kan detta ställas in med hjälp av ”group\_federation=1” i fältet för avancerad drivrutinskonfiguration.Detta kan även konfigureras genom att använda en TDC-fil för att definiera anpassade anslutningsegenskaper.Mer information om användningen av en TDC finns i [Anpassa och ställa in en anslutning](https://help.tableau.com/current/pro/desktop/sv-se/connect_customize.htm).
- Från och med version 2024.3 finns det ett group\_federation-fält i dialogrutan för lokala anslutningar (Tableau Desktop, Tableau Prep Builder och Tableau Server).Detta kommer att vara tillgängligt i Tableau Cloud från och med 2025.1 (tillgänglig i februari 2025).
- För att använda gruppfederation med Tableau Server måste du lägga till group\_federation i godkännandelistan för ODBC.Mer information finns i [Anpassa anslutningssträngen för inbyggda kopplingar](https://help.tableau.com/current/pro/desktop/sv-se/connect_string_custom.htm).

## Okta

Om du använder Okta är det bättre att använda en ”custom authorization server” (anpassad auktoriseringsserver) i stället för ”org authorization server” (organisationens auktoriseringsserver).De anpassade auktoriseringsservrarna är mer flexibla.En anpassad auktoriseringsserver skapas som standard och kallas ”standard”.Auktoriserings-URL:en bör se ut så här:

https://${yourOktaDomain}/oauth2/{authServerName}/v1/authorize

![](/tableau/current/sv-se/online/sv-se/Img/redshift_oauth_iam_okta_800x332.png)

## Uppdatera drivrutinen

Du kan använda något av följande för Redshift OAuth som använder den ursprungliga IAM-tjänsten:

- Redshift ODBC v1-drivrutinen från och med version 1.59, som kan laddas ner från [https://docs.aws.amazon.com/redshift/latest/mgmt/configure-odbc-connection.html](https://docs.aws.amazon.com/redshift/latest/mgmt/configure-odbc-connection.html "Ladda ner Redshift ODBC V1-drivrutinen från Amazon").
- Redshift ODBC v2-drivrutinen från och med version 2.0.1.0, som kan laddas ner från [https://github.com/aws/amazon-redshift-odbc-driver/tags](https://github.com/aws/amazon-redshift-odbc-driver/tags "Ladda ner Redshift ODBC V2-drivrutinen från Amazon").Observera att det inte finns någon v2-drivrutin för OSX.

## Felsökning

Det bästa sättet att diagnostisera fel är att plocka bort Tableau ur bilden.Du kan i stället testa med drivrutinshanteraren eller ett liknande verktyg.Detta är bara för felsökning – du bör inte använda ett DSN eller kopplingen ”Andra databaser (ODBC)” för regelbunden användning av den här funktionen.För att testet ska vara giltigt bör parametrarna vara desamma som de nedan, med undantag för klusterinformation, databas, token och namnutrymme.

**Obs!** Ange inte DbUser eller DbGroups i anslutningssträngen för DSN när du testar eftersom Tableau inte har åtkomst till dessa och inte kan inkludera dem i anslutningssträngen.Du kan inkludera värdena i tokenanspråken.

Om det visas ett felmeddelande om ogiltig/förfallen token från drivrutinen vid den första anslutningen (med en SQLState-felkod som \[28000\] eller \[08001\] i felmeddelandet), så har Tableau slutfört OAuth-flödet utan fel men misslyckats med drivrutinen.Detta betyder att det finns en felkonfiguration antingen på AWS-sidan eller hos identitetsprovidern.Det kan också finnas behörighets- eller auktoriseringsfel som returneras från drivrutinen, vilket också ligger utanför Tableaus kontroll.

Innan du börjar testa måste du först få en åtkomsttoken (standard för IAM IDC) eller en uppdateringstoken (om anpassad) att skicka till drivrutinen.

Här är ett exempel med Okta.Nästan alla identitetsprovider gör detta på ungefär samma sätt.Tänk på att du måste ha aktiverat lösenord som behörighetstyp för resursägaren för att använda det här flödet.Ersätt identitetsproviderns URL, klienthemligheten, klient-ID:t, användarnamnet och lösenordet.

curl -X POST "https://OKTA\_URL/v1/token" \\  
\-H 'accept: application/json' \\  
\-H "Authorization: Basic $(echo -n 'CLIENTID:CLIENTSECRET' | base64)" \\  
\-H "Content-Type: application/x-www-form-urlencoded" \\  
\-d "grant\_type=password&username=USER&password=PASSWORD&scope=openid"

När du väl har token kan du använda ett DSN för att testa.På Windows kan du använda ODBC-drivrutinshanteraren.På Mac kan du använda iODBC-drivrutinshanterarens gränssnitt.På Linux kan du använda kommandoradsverktyget isql som ingår i Tableau Server i mappen customer-bin.

Plugin-program som använder en fast AWS-profil fungerar inte om du inte vill använda samma profil för alla användare för den anslutningen.De andra plugin-programmen med OAuth kräver direkt åtkomst till systemwebbläsaren, vilket inte fungerar på serversidan.

Nedan visas ett exempel på hur du använder ODBC-drivrutinshanteraren i Windows.

![](/tableau/current/sv-se/online/sv-se/Img/redshift_oauth_iam_troubleshoot.jpg)