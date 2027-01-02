---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 09501f8d1b1402c9ea30cd3352616ca5969fccc19b486cbf2f40710355c28787
title: Installera Bridge
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/to_bridge_install.md
canonical_url: https://help.tableau.com/current/online/sv-se/to_bridge_install.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b5152d8de3e8171c400eb99b0c779511dda4d6c522fac38a03a5df18851876ee
description: Install Tableau Bridge for use with Tableau Cloud.
products:
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Installera Bridge

Tableau Bridge är programvara som du kan installera och använda tillsammans med Tableau Cloud. Installera alltid den senaste versionen av Bridge så att du kan dra nytta av de senaste säkerhets- och funktionsuppdateringarna.

Tableau Bridge finns för Windows-installationer och Linux för Docker-behållare.

**Obs!** Stöd för uppdateringstoken för engångsbruk (kallas ibland engångsuppdateringstoken, rullande uppdateringstoken eller rotation av uppdateringstoken) för OAuth-anslutningar har lagts till i Tableau Cloud version 2025.2 (sommaren 2025) och i Tableau Server version 2025.3 och kan användas om datakällans identitetsprovider har stöd för det. Dessa stöds ännu inte för Tableau Bridge-anslutningar till Tableau Cloud. Om du använder den externa OAuth-konfigurationen för anslutningen finns mer information i [dokumentationen om konfiguration och användning av OAuth](https://tableau.github.io/connector-plugin-sdk/docs/oauth "OAuth-konfigurationsdokument") på GitHub (på engelska).

## Innan du installerar Bridge

Du behöver ingen produktnyckel för att använda Bridge. Användningen av Bridge regleras i slutanvändaravtalet (EULA, End User License Agreement). Alla Bridge-användare måste vara auktoriserade Tableau Cloud.

Du hittar alla tillgängliga versioner på sidan med produktnedladdningar och versionsinformation för [Tableau Bridge](https://www.tableau.com/sv-se/support/releases/bridge).

### Nätverksåtkomst

Eftersom Bridge hanterar anslutningar mellan data i ett privat nätverk och Tableau Cloud behöver programmet kunna upprätta utgående anslutningar via Internet. Efter den första utgående anslutningen är kommunikationen dubbelriktad.

#### Nödvändiga portar

Tableau Bridge använder port 443 för att göra utgående internetförfrågningar till Tableau Cloud och port 80 för validering av certifikat.

### Tableau-inloggning med flerfaktorsautentisering

Bridge har stöds för flerfaktorsautentisering (MFA). Mer information om Tableau med flerfaktorsautentisering finns i [Om flerfaktorsautentisering och Tableau Cloud](https://help.tableau.com/current/online/sv-se/security_auth.htm#mfa_requirement).

### Databasdrivrutiner

Bridge använder Tableau-kopplingar för att ansluta till olika databaser och upprätthålla dataaktualiteten. Vissa av dessa kopplingar kräver drivrutiner för att kommunicera med databasen.

Gå till [nedladdningssidan för drivrutiner](http://www.tableau.com/sv-se/support/drivers) på Tableaus webbplats för drivrutiner för kopplingar som klienten stöder. Filtrera listan för operativsystemet och följ anvisningarna som visas för datakällan.

## Andra artiklar i det här avsnittet