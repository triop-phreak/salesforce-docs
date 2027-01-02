---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6d40f560dfe7abfd7ae74c653c415b5b29a8ffc00126e835421ece262ff887f9
title: Hantera data
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/to_publish.md
canonical_url: https://help.tableau.com/current/online/sv-se/to_publish.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a0df46a93277db7033e2531c4ba510ecd4d3f26555f3ebcdf9cb849943dbea6c
description: Plan and manage publishing content to your Tableau Cloud site.
---
[Hoppa till huvudinnehåll](#main-content)

# Hantera data

När du har konfigurerat din Tableau Cloud-webbplats med din logotyp och autentiseringsalternativ kan du börja organisera _innehållsramverket_ för hur du och dina användare vill dela Tableau-data. För att fylla din Tableau Cloud\-webbplats med innehåll (data, rapporter och så vidare) _publicerar_ du eller datapersonalen i din organisation det innehållet. Beroende på typ av licens kan användare ansluta till och publicera innehåll från Tableau Desktop eller från Tableau Cloud-webbredigeringsmiljön.

Typer av innehåll som du kan publicera inkluderar fristående datakällor som användare kan dela mellan flera arbetsböcker och arbetsböcker som innehåller _inbäddade_ dataanslutningar med visualiseringar baserade på dessa data. Var och en av dessa typer har för- och nackdelar, vilka förklaras i [Publiceringsresurser](#publishing-resources-user-help-links) nedan.

## Bestäm din organisations publiceringsbehov

Som platsadministratör: Innan du öppnar webbplatsen för publicering, utvärdera hur stora förberedelser du tycker är lämpliga för din nivå av Tableau Cloud\-användning:

- Om du inte har stränga krav på dataåtkomst - till exempel har du bara några få användare som alla delar samma data - kan du dyka ner i [Publiceringsresurser](#publishing-resources-user-help-links), börja med publiceringsstegen och justera dina publicerings- och innehållshanteringsrutiner efter hand.
- Om folk använder Tableau inom olika specifika delar av din organisation, eller om du har en stor Tableau-användarpopulation, rekommenderar vi att du använder [Publiceringsresurser](#publishing-resources-user-help-links) för att skapa en testmiljö och arbeta fram åtkomst- och upptäckbarhetsskavanker. Du kan fortfarande justera rutinerna efter hand, men det är inte lika lätt att göra detta efter att du har öppnat webbplatsen för en stor grupp aktiva användare.
    
    Exempel på ytterligare faktorer som du kan behöva överväga är auktorisering (behörigheter för vem som får tillgång till vad), krav på datasäkerhet och efterlevnad, minimering av användarnas behov av att kontakta dig för hjälp om de inte kan räkna ut var de ska publicera eller hitta sina data, och så vidare. Mer information finns i [Konfigurera projekt, grupper, gruppuppsättningar och behörigheter för hanterad självbetjäning](https://help.tableau.com/current/online/sv-se/projects_data_gov.htm)

### Sammanfattning av publiceringsprocessen

I Tableau Desktop öppnar du arbetsboken eller dataanslutningen som du vill ladda upp till Tableau Cloud och går till Server-menyn för att publicera den.

Under publiceringsstegen loggar du in på Tableau Cloud, anger Tableau Cloud\-adressen (https://online.tableau.com) samt dina inloggningsuppgifter.

Publiceringsstegen kräver att du fattar beslut relaterade till hur du och andra inom din organisation kommer åt din datakälla eller arbetsbok. I vissa fall kan detta innebära några lager av komplexitet, och det hjälper dig att förstå hur dessa lager passar ihop. Använd ämnena i följande listor för att avgöra vilken nivå av komplexitet du behöver, samt för att hjälpa till att fastställa lämpliga publiceringsriktlinjer.

### Publiceringsresurser

Dessa resurser är en del av Tableau-användarhjälpen och öppnas i ett nytt webbläsarfönster.

- **Publiceringskoncept**
    
    [Förbereda publicering av en arbetsbok](https://help.tableau.com/current/pro/desktop/sv-se/publish_workbooks_prepare.htm)
    
    [Publicera datakällor och arbetsböcker](https://help.tableau.com/current/pro/desktop/sv-se/publish_overview.htm)
    
    [Bästa praxis för att publicera datakällor](https://help.tableau.com/current/pro/desktop/sv-se/publish_datasources_about.htm)
- **Grundläggande publiceringssteg för informellt samarbete**
    
    [Enkla steg för att dela en arbetsbok](https://help.tableau.com/current/pro/desktop/sv-se/publish_workbooks_share.htm)
- Omfattande planering och publicering av datakällor för att uppfylla efterlevnads- och säkerhetsstandarder, skapa en ”sanningskälla” och använda bästa praxis
    
    [Planera datakällan](https://help.tableau.com/current/pro/desktop/sv-se/datasource_plan.htm "Öppnar avsnittet på en ny webbläsarflik")
    
    [Publicera en datakälla](https://help.tableau.com/current/pro/desktop/sv-se/publish_datasources.htm)
    
    [Publicera en arbetsbok](https://help.tableau.com/current/pro/desktop/sv-se/publish_workbooks_howto.htm)

## Tableau Cloud-lagringsgräns

En plats har en lagringsgräns på 1 TB för arbetsböcker och extrakt. Lagringsgränsen kan inte konfigureras. För företag som kräver mer lagringsutrymme kan en Tableau+- eller Tableau Enterprise-licens vara ett bra alternativ. Mer information finns i [Förstå licensmodeller](https://help.tableau.com/current/online/sv-se/license_product_keys.htm).

För ytterligare tekniska specifikationer för Tableau Cloud, se [Tekniska specifikationer](https://www.tableau.com/sv-se/products/techspecs#online) på Tableaus webbplats.

## Support för Tableau Cloud-dataanslutning

Du kan publicera datakällor och arbetsböcker med direkt (live) eller extraktanslutningar till din underliggande databas. Du kan också publicera datakällor med flera anslutningar som använder någon av eller båda typer av anslutningar. De databasanslutningar som definieras i arbetsboken eller datakällan avgör hur du kan publicera och hålla data fräscha på Tableau Cloud.

Om du är bekant med anslutningstyper och vill ha en mer specifik lista över datatyper och deras anslutningar som stöds, se [Hålla data uppdaterade](https://help.tableau.com/current/online/sv-se/to_keep_data_fresh.htm). I annat fall, läs vidare.

### Kopplingstyper som stöder direkta (live) anslutningar till Tableau Cloud

När du använder direktanslutningar återspeglar alltid publicerade arbetsböcker och datakällor vad som är aktuellt i den underliggande databasen.

Tableau Cloud stöder direkta anslutningar till:

- Google BigQuery, Amazon Redshift-data eller SQL-baserade data som lagras på en molnplattform, till exempel Amazon RDS, Microsoft SQL Azure eller liknande tjänst.
    
    För direkta anslutningar till molndata behöver du vanligtvis lägga till Tableau Cloud i din dataleverantörs auktoriserade lista.
- Lokala relationsdata, som SQL Server eller Oracle, när du använder Tableau Bridge för att upprätthålla anslutningen.
    
    Mer information om Tableau Bridge finns i [Använda Tableau Bridge för att hålla data uppdaterade](https://help.tableau.com/current/online/sv-se/qs_refresh_local_data.htm).

Du kan bädda in databasuppgifter i direkta anslutningar så att alla användare som har tillgång till det publicerade innehållet kan se de underliggande uppgifterna. Du kan också kräva att användarna tillhandahåller sina egna inloggningsuppgifter för databasen. I så fall, även om de kan öppna det publicerade innehållet på servern, måste de logga in på den underliggande databasen för att se det.

### Anslutningstyper som stöder extraktanslutningar

För alla typer av data som Tableau kan ansluta till kan användare publicera extrakt med inbäddade databasuppgifter och ställa in återkommande uppdateringsscheman.

Du kan skapa ett extrakt i Tableau Desktop innan du påbörjar publiceringsprocessen, detta för att få bättre kontroll över anslutningsdefinitionen. Du kan göra detta om du vill publicera ett urval av data eller för att ställa in möjligheten att uppdatera stegvis. Annars skapar Tableau extraktet under publiceringen, och du kan endast göra fullständiga uppdateringar.

När Tableau har slutfört publiceringssteget guidar det dig genom stegen för att ställa in ett schema för att uppdatera dina data. Om din Tableau-datakälla eller arbetsbok ansluter till underliggande data i molnet, körs uppdateringar direkt från Tableau Cloud. Om underliggande data finns på ditt lokala nätverk använder du Tableau Bridge.

Mer information om Tableau Bridge finns i [Använda Tableau Bridge för att hålla data uppdaterade](https://help.tableau.com/current/online/sv-se/qs_refresh_local_data.htm).

## Andra artiklar i det här avsnittet