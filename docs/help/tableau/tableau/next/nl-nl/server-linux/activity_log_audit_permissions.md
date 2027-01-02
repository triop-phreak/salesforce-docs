---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0ad0f96075bfbacfe48336b935f6794e2110e5019e040c2830ea9e688ec0961d
title: Machtigingen controleren met behulp van het activiteitenlogboek
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server-linux/activity_log_audit_permissions.md
canonical_url: https://help.tableau.com/v0.0/server-linux/nl-nl/activity_log_audit_permissions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 138c2e79d80e02adeffe65c239547647da6e52bffc2e8666d9e17f67d6226e3f
description: Audit which users changed content permissions and access controls using Activity Log events.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Machtigingen controleren met behulp van het activiteitenlogboek

Met machtigingscontrole kunnen systeembeheerders bijhouden welke gebruikers toegangbeheer tot Tableau-inhoud hebben aangepast.Er zijn twee manieren om toegangsbeheer te wijzigen: _expliciete_ wijzigingen (door het wijzigen van de machtigingsmogelijkheden voor een project of inhoudsitem) en _effectieve_ wijzigingen (door het wijzigen van gebruikerssiterollen, groepslidmaatschap, inhoud verplaatsen, enzovoort).Al deze wijzigingen worden vastgelegd, zodat beheerders kunnen certificeren dat de beveiliging en het toegangsbeheer worden gehandhaafd.

Zie [Geldende machtigingen](https://help.tableau.com/v0.0/server-linux/nl-nl/permission_effective.htm) voor meer informatie over de evaluatie van machtigingsregels.

## Logboekopmaak

Voor elke actie waarmee de toegang van gebruikers of groepen tot inhoud wordt gewijzigd, wordt een logboekvermelding gemaakt.Elke logboekvermelding is gestructureerd in JSON-indeling, waarbij specifieke sleutels verschillende stukjes informatie vertegenwoordigen.Een logboekvermelding bestaat uit twee delen:

- Metadata: deze bevatten informatie wanneer en waar een actie heeft plaatsgevonden en welke gebruiker de actie heeft uitgevoerd.
- Actie: deze bevat informatie van welk stuk inhoud machtigingen zijn gewijzigd, welke mogelijkheden zijn gewijzigd en in welke waarden de mogelijkheden zijn gewijzigd.

**Opmerking:** in het Activiteitenlogboek worden wijzigingen vastgelegd die zijn aangebracht via de gebruikersinterface van het dialoogvenster Machtigingen en de REST API.Zie [Machtigingsmethoden](https://help.tableau.com/current/api/rest_api/nl-nl/REST/rest_api_ref_permissions.htm) voor meer informatie over API-methoden.

De Activiteitenlogboek-vermeldingen zijn niet opgemaakt en de sleutels zijn in de logboeken niet in een bepaalde volgorde gesorteerd.Bij het controleren van machtigingen kunt u Activiteitenlogboek-data combineren met andere databronnen om ID's aan namen te koppelen en de gebeurtenissen gemakkelijker te interpreteren.

### Voorbeeld

Hieronder volgt een voorbeeld van een logboekvermelding die laat zien hoe een groep toestemming kreeg voor een verbinding met een databron.

{

:  

"actorUserId": 39872,  
"actorUserLuid": "4e6b42bf-9040-4e60-b326-1c56a4fb96f8",  
"authorizableType": "DATASOURCE",  
"capabilityId": 32,  
"capabilityValue": "connect",  
"contentId": 2099835,  
"contentName": "Superstore ExtractNeal3",  
"eventTime": "2023-01-31T22:44:23.650058Z",  
"granteeId": 22,  
"granteeLuid": "dae0717a-d524-436d-b469-fadeaa22a5dd",  
"granteeType": "Group",  
"granteeValue": "GROUP\_ALLOW",  
"initiatingUserId": 39872,  
"initiatingUserLuid": "4e6b42bf-9040-4e60-b326-1c56a4fb96f8",  
"isError": false,  
"eventCategory": "security",  
"eventType": "set\_permissions",  
"eventVersion": "1.0",  
"permissionType": "explicit",  
"siteLuid": "b45e272d-10c7-49d5-9037-e53ce47dbf4e"  
}

:

In de logboekvermelding wordt essentiële informatie over de gebeurtenis vastgelegd, waaronder het volgende:

- `eventType` toont een opgetreden gebeurtenis voor het instellen van machtigingen
- `permissionType` toont een expliciete wijziging in de machtigingen
- `contentId` toont de ID van de inhoud die is gewijzigd
- `authorizableType` toont het inhoudstype, in dit geval een databron
- `capabilityValue` toont de mogelijkheid die is gewijzigd
- `granteeId` toont de betreffende begunstigde
- `actorUserId` toont de ID van de gebruiker die de wijziging heeft uitgevoerd
- `eventTime` toont de datum en tijd van de wijziging

## Gebeurtenissen

Logboekvermeldingen bevatten verschillende gebeurtenistypen voor machtigingswijzigingen, zoals `content_owner_change` wanneer de inhoudseigenaar wordt gewijzigd of `set_permissions` wanneer een machtigingsregel wordt gemaakt of bijgewerkt.Verschillende acties leiden tot verschillende gebeurtenissen.Zie [Sitegebeurtenistypen in het activiteitenlogboek](https://help.tableau.com/v0.0/server-linux/nl-nl/activity_log_schema.htm) voor meer informatie over gebeurtenistypen, kenmerken en wanneer deze worden vastgelegd.