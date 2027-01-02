---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 66617255fb40a00995e51dd7e7cbf3377f680ee95422849af03d10ed2b844007
title: Granska behörigheter med hjälp av aktivitetsloggen
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/activity_log_audit_permissions.md
canonical_url: https://help.tableau.com/current/online/sv-se/activity_log_audit_permissions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ec53c0bb2864cc2a799cf6f20b6a6c32e5ada42c61ae3f42a5d933309cd19556
description: Audit which users changed content permissions and access controls using Activity Log events.
products:
  - Tableau Advanced Management
---
[Hoppa till huvudinnehåll](#main-content)

# Granska behörigheter med hjälp av aktivitetsloggen

Med behörighetsgranskning kan systemadministratörer övervaka vilka användare som har ändrad behörighet för Tableau-innehåll.Det finns två sätt att ändra behörigheten: via _uttryckliga_ ändringar (genom att ändra behörigheter för ett projekt eller innehållsobjekt) och via _gällande_ ändringar (genom att ändra användarnas platsroller, gruppmedlemskap, flytta innehåll och så vidare).Alla dessa ändringar registreras, så administratörerna kan kontrollera att säkerhet och behörigheter upprätthålls.

Mer information om hur behörighetsregler utvärderas finns i [Gällande behörigheter](https://help.tableau.com/current/online/sv-se/permission_effective.htm).

## Loggformat

Varje åtgärd som ändrar användar- eller gruppåtkomst till innehåll registreras med en loggpost.En loggpost struktureras i JSON-format, med specifika nycklar som representerar olika delar av informationen.En loggpost består av två delar:

- Metadata: innehåller information om när och var åtgärden inträffade samt vilken användare som utförde åtgärden.
- Åtgärd: innehåller information om vilken del av innehållet som har fått ändrade behörigheter, vilka funktioner som ändrades och till vilka värden funktionerna ändrades.

**Obs!** Aktivitetsloggen registrerar ändringar som utförs via gränssnittet för behörighetsdialogrutan och REST API.Mer information om API-metoder finns i [Behörighetsmetoder](https://help.tableau.com/current/api/rest_api/sv-se/REST/rest_api_ref_permissions.htm).

Posterna i aktivitetsloggen är inte formaterade, och nycklarna sorteras inte i någon speciell ordning i loggarna.När du granskar behörigheterna kan du kombinera data i aktivitetsloggen med andra datakällor, till exempel [Admin Insights](https://help.tableau.com/current/online/sv-se/adminview_insights.htm), för att koppla ID:n till namn så att händelserna blir lättare att tolka.

### Exempel

Följande är ett exempel på en loggpost som visar att en grupp fick ansluta till en datakälla.

{  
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

Loggposten samlar viktig information om händelsen, bland annat:

- `eventType` visar att en händelse om att ange behörighet inträffade
- `permissionType` visar en uttrycklig ändring av behörigheter
- `contentId` visar ID:t för det innehåll som ändrades
- `authorizableType` visar innehållstypen, i det här fallet en datakälla
- `capabilityValue` visar den kapacitet som ändrades
- `granteeId` visar den som påverkades
- `actorUserId` visar ID:t för den användare som gjorde ändringen
- `eventTime` visar datum och tid för ändringen

## Händelser

Loggposter innehåller olika händelsetyper för behörighetsändringar, till exempel `content_owner_change` när innehållsägaren ändras eller `set_permissions` när en behörighetsregel skapas eller uppdateras.Olika åtgärder genererar olika händelser.Mer information om händelsetyper, attribut och tidpunkt för registreringen finns i [Referens för platshändelsetyper i aktivitetsloggen](https://help.tableau.com/current/online/sv-se/activity_log_schema.htm).