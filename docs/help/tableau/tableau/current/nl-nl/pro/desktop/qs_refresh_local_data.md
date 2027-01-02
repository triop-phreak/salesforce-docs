---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ee886e5ba5d6adb638df050ce77e3244f222a78fc7fad8db9a3fdb42bff69792
title: Bridge gebruiken om data actueel te houden
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/qs_refresh_local_data.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/qs_refresh_local_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f522d5870d3070fbead782253b4b5d634c36004d95071a98f84462b26c3cb2ac
description: Use Tableau Bridge to keep data behind a firewall fresh in Tableau Cloud.
products:
  - Tableau Desktop
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Bridge gebruiken om data actueel te houden

Voor databronnen of data van virtuele verbindingen waar Tableau Cloud niet direct bij kan, kunt u in plaats daarvan Tableau Bridge gebruiken om data actueel te houden. Gebruik Bridge bijvoorbeeld wanneer uw databron verbinding maakt met data die achter een firewall worden gehost.

**Opmerking:** Als een databron verbinding maakt met onderliggende data die worden gehost in de cloud, en toegankelijk is via het openbare internet, worden verbindingen rechtstreeks uitgevoerd vanaf Tableau Cloud.

## Wat is Bridge?

Tableau Bridge is clientsoftware die op een computer in uw netwerk wordt uitgevoerd. De klant werkt samen met Tableau Cloud om databronnen die verbinding maken met privénetwerkdata, die Tableau Cloud niet direct kan bereiken, actueel te houden. Data uit privénetwerken omvatten data op locatie en data uit privénetwerken.

## Hoe werkt het?

Tableau Bridge functioneert als een kanaal tussen privénetwerkdata, zoals Excel-bestanden en SQL Server-data, en Tableau Cloud. De klant communiceert met Tableau Cloud via een uitgaande gecodeerde verbinding om connectiviteit tussen data achter een firewall en uw Tableau Cloud mogelijk te maken.

![toont connectiviteit tussen data achter een firewall en Tableau Cloud](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/bridge_basic_overview_cloud2_sz.png)

Zie [Tableau Bridge-beveiliging](https://help.tableau.com/current/online/nl-nl/to_bridge_security.htm) voor meer informatie over hoe Bridge communiceert met Tableau Cloud.

## Wie kan het gebruiken?

Hoewel elke geautoriseerde gebruiker van Tableau Cloud ook Bridge kan gebruiken, is Bridge geoptimaliseerd voor gebruikers die de volgende functies binnen een organisatie uitvoeren: sitebeheerders en eigenaren van databronnen.

**Sitebeheerders**, of gebruikers die de rol Sitebeheerder of Sitebeheerder Creator op Tableau Cloud hebben, installeren en beheren Bridge-clients. Zie [Uw Bridge-implementatie plannen](https://help.tableau.com/current/online/nl-nl/to_bridge_scale.htm) voor meer informatie.

**Inhoudseigenaren**, of gebruikers die de rol Creator of Explorer (kan publiceren) hebben op Tableau Cloud, publiceren en beheren doorgaans hun eigen inhoud. Inhoudseigenaren gebruiken Bridge om de live- en extractverbindingen tussen Tableau Cloud en privénetwerkdata te faciliteren.

- Voor **liveverbindingen** wordt Bridge automatisch gedetecteerd als onderdeel van het publicatieproces van de databron of virtuele verbinding. Ondersteuning voor liveverbindingen wordt ingeschakeld via pooling.
    
    **Meer over databronnen:** Tijdens het publicatieproces zien gebruikers de optie om de databron te publiceren met een liveverbinding. Deze optie is beschikbaar wanneer liveverbindingen worden ondersteund voor relationele of clouddatabases die alleen toegankelijk zijn vanuit het netwerk.
    
    Nadat de gebruiker de databron heeft gepubliceerd, verzorgt een beschikbare client in de pool de livequery's. Dat is alles.
    
    Om te beginnen publiceren gebruikers een databron op Tableau Cloud en selecteren ze de optie om een liveverbinding te behouden. Of publiceer een werkmap en geef vervolgens een liveverbinding op. Zie [Een Bridge-databron publiceren met een live-verbinding](https://help.tableau.com/current/online/nl-nl/to_bridge_livequery.htm) voor meer informatie over het publiceren van databronnen.
    
    **Opmerking:** Als u een databron publiceert die verbinding maakt met een privéclouddatabase, volgt u de stappen die worden beschreven in [Cloudgebaseerde privédatabronnen publiceren](https://help.tableau.com/current/online/nl-nl/to_bridge_vpc.htm) om ervoor te zorgen dat Bridge wordt gebruikt om de taken voor het vernieuwen van data te vergemakkelijken.
- Voor **extractverbindingen** kunnen gebruikers vernieuwingsschema's instellen voor databronnen of virtuele verbindingen. Zie [Een Bridge-vernieuwingsschema instellen](https://help.tableau.com/current/online/nl-nl/to_sync_schedule.htm) voor meer informatie.
    
    **Opmerking:** Als u een databron publiceert die verbinding maakt met een privéclouddatabase, volgt u de stappen die worden beschreven in [Planningen instellen voor cloudgebaseerde privédatabronnen](https://help.tableau.com/current/online/nl-nl/to_bridge_vpc.htm) om gebruik te maken van de door Bridge gefaciliteerde vernieuwingsschema's.