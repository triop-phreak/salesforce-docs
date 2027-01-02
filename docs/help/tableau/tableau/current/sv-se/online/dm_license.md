---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cc4945c026106352e85bfee77a6e8930181c3079ae5eb505cac044edf94bef6f
title: Licens för Data Management
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/dm_license.md
canonical_url: https://help.tableau.com/current/online/sv-se/dm_license.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3cb515c0da77d4fd3bb441221fdce40380cc2ae1ec03a46eb4c82faf7f0d1ffa
description: Understand Data Management licensing, including Catalog, Prep Conductor, and virtual connections.
products:
  - Tableau Data Management
---
[Hoppa till huvudinnehåll](#main-content)

# Licens för Data Management

**Viktigt:** Från och med den 16 september 2024 är Data Management inte längre tillgängligt som ett oberoende tilläggsalternativ. Data Management-funktioner är endast tillgängliga om du har köpt Data Management tidigare eller om du köper vissa licensutgåvor: Tableau Enterprise, Tableau Cloud+, Tableau+ Bundle (tillgänglig för Tableau Cloud), Tableau Enterprise eller Tableau Server+ (tillgänglig för Tableau Server).

Data Management inkluderar Tableau Catalog, Tableau Prep Conductor, virtuella anslutningar och datapolicyer.Det ingår i följande utgåvor.

- **Tableau Server:** Enterprise, Server+
- **Tableau Cloud:** Enterprise, Cloud+, Tableau+ Bundle

Kontakta den kontoansvarige (eller gå till sidan med [Tableaus priser](https://www.tableau.com/sv-se/pricing/teams-orgs)) om du vill veta mer.

## Tableau Prep Conductor

När du köper Enterprise-, Cloud+- eller Tableau+ Bundle-licenser aktiveras Prep Conductor automatiskt på Tableau Cloud-platsen.Mer information finns i [Aktivera Tableau Prep Conductor på din Tableau Cloud-plats](https://help.tableau.com/current/online/sv-se/prep_conductor_configure_online.htm).

- Minst ett resursblock krävs för att använda Tableau Prep Conductor i Tableau Cloud.Mer information om resursblock finns i [Resursblock](https://help.tableau.com/current/online/sv-se/to_resource_blocks.htm).
- När Data Management är aktiverat och aktivt kan du schemalägga flöden i Tableau Server eller Tableau Cloud och övervaka flöden.
- Om Data Management tas bort eller avaktiveras, eller om Data Management\-licensen går ut, avaktiveras möjligheten att schemalägga flöden.
- Om din Tableau Server eller Tableau Cloud-licens fortfarande är aktiv och giltig kan du ladda ner flödena med Tableau Server REST API.Mer information finns i [Flödesmetoder](https://help.tableau.com/current/api/rest_api/sv-se/REST/rest_api_ref_flow.htm).

## Tableau Catalog

När du köper Enterprise-, Cloud+- eller Tableau+ Bundle-licenser aktiveras Catalog automatiskt.Om platsen har uppgraderats från Standard måste en platsadministratör aktivera Catalog en gång.Du hittar mer information i [Aktivera Tableau Catalog](https://help.tableau.com/current/online/sv-se/dm_catalog_enable.htm).

När Data Management är aktivt kan du använda Tableau Catalog för att upptäcka data, ordna dataresurser, utföra effektutvärderingar och spåra ursprunget för data som används i Tableau-innehåll.

Om Data Management tas bort eller inaktiveras, eller om licensen upphör att gälla, så tas Catalog-specifik information och åtkomsten till metadata-API:et bort.

## Virtuella anslutningar och datapolicyer

När du köper Enterprise-, Cloud+- eller Tableau+ Bundle-licenser aktiveras virtuella anslutningar och datapolicyer automatiskt på Tableau Cloud-platsen.

- När Data Management är aktiverat och aktivt kan du använda virtuella anslutningar för att skapa delbara resurser som skapar en central åtkomstpunkt till data.Du kan också skapa datapolicyer som gör att du kan filtrera data för användare med hjälp av centraliserad radnivåsäkerhet.
- Om Data Management tas bort eller avaktiveras, eller om licensen går ut, förblir informationen på servern men är inte tillgänglig.
- När Data Management återaktiveras återställs informationen på servern och blir tillgänglig.

## Andra artiklar i det här avsnittet