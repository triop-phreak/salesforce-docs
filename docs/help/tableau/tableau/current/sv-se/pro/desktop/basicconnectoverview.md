---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2fbdcc3ce6e7c6227610648186394b191f18bb3cfb9ed67b12fa39d7b7ad7909
title: Ansluta till dina data
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/basicconnectoverview.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/basicconnectoverview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f8f22365f976250e5ef351950737407debee9592b3db54478c22eb02f4e1973f
description: Connect Tableau to data stored in files, databases, cubes, or cloud sources before building views.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Ansluta till dina data

Innan du kan bygga en vy och analysera data måste du först koppla Tableau Desktop till dessa data.Tableau Desktop har stöd för att ansluta till en mängd olika data, som lagras på flera olika platser.Dina data kan till exempel lagras på din dator i ett kalkylblad eller en textfil, eller i en databas med stordata, relationsdata eller kub (flerdimensionell) på en server i ditt företag.Eller så kan du ansluta till data från offentliga domäner som är tillgängliga på webben, till exempel information från U.S. Census Bureau, eller till en molndatabas, till exempel Google Analytics, Amazon Redshift eller Salesforce.Du kan titta på en visuell genomgång av den här processen i utbildningsvideon [Ansluta till data med Tableau Desktop](https://www.tableau.com/sv-se/learn/tutorials/on-demand/connecting-data-tableau-desktop?playlist=509089) (på engelska, 3 minuter).

Från och med 2019.3 är Tableau Catalog tillgänglig som en del av Data Management\-utbudet för Tableau Server och Tableau Cloud.När Tableau Catalog är aktiverat i miljön kan du, förutom att ansluta till publicerade datakällor, ansluta till databaser och tabeller från Tableau Server i rutan Anslut i Tableau Desktop.Mer information om Tableau Catalog finns i "Om Tableau Catalog" i hjälpen för [Tableau Server](https://help.tableau.com/current/server/sv-se/dm_catalog_overview.htm) eller [Tableau Cloud](https://help.tableau.com/current/online/sv-se/dm_catalog_overview.htm).Från och med version 2021.4 innehåller Data Management virtuella anslutningar, en central åtkomstpunkt för data.Mer information finns i "Om virtuella anslutningar och datapolicyer” i hjälpen för [Tableau Server](https://help.tableau.com/current/server/sv-se/dm_vconn_overview.htm) eller [Tableau Cloud](https://help.tableau.com/current/online/sv-se/dm_vconn_overview.htm).

Relaterade resurser och videor finns i [Ansluta till data med Tableau Desktop](https://www.tableau.com/sv-se/learn/tutorials/on-demand/connecting-data-tableau-desktop?playlist=509089).

## Tableau Desktop och Tableau Studio

I Tableau Studio kan du ansluta till data direkt från verktygsfältet genom att välja Anslut.Välj bland följande anslutningsalternativ på menyn Anslut:

Publicerade datakällor: Visa eller anslut till en Tableau Server- eller Tableau Cloud-plats.

Filer: Anslut till en lokal kalkylblads-, text- eller datafil.I dialogrutan Anslut till en fil kan du dra och släppa en fil i uppladdningszonen eller klicka på Bläddra för att leta upp filer på datorn.

Kopplingar: Anslut till en server, en databas eller ett molnprogram.I dialogrutan Kopplingar kan du välja bland utvalda kopplingar, bland annat Microsoft SQL Server, MySQL, Oracle och Amazon Redshift, eller använda sökfältet för att hitta en koppling i den fullständiga listan över moln- och databaskällor för företag.

Sparade datakällor: Anslut till en sparad datakälla.I dialogrutan Sparade datakällor använder du sökfältet för att filtrera sparade anslutningar eller så väljer du ett kort i listan.

När du startar Tableau Desktop visas de datakopplingar som är tillgängliga för dig i rutan **Anslut**, som är den vänstra rutan på **startsidan**.Under Sök efter data väljer du Tableau Server för att hitta data med hjälp av Tableau Server eller Tableau Cloud.Filtyper listas därefter, sedan vanliga servertyper, eller servrar som du nyligen har anslutit till.Klicka på **Mer** för att se den fullständiga listan över datakopplingar som du kan använda.

För de filer och databaser som stöds har Tableau inbyggda kopplingar som har skapats och optimerats för de datatyperna.Om fil- eller databastypen är listad under Anslut, använder du den namngivna kopplingen för att ansluta till dina data.Om fil- eller databastypen inte finns med i listan kan det hända att du kan skapa en egen anslutning med hjälp av Andra databaser (JDBC), Andra databaser (ODBC), en webbdatakoppling eller ett plugin-program för kopplingar som konstruerats med Tableaus SDK för kopplingar.Tableau ger begränsad support för anslutningar som du skapar med dessa alternativ.

Vilka datakopplingar som stöds av ditt exemplar av Tableau Desktop beror på vilken version du har köpt.Mer information finns i listan över [datakopplingar](https://help.tableau.com/current/pro/desktop/sv-se/exampleconnections_overview.htm) på Tableaus webbplats.När du har anslutit till data kan du spara anslutningarna så att de visas under avsnittet **Sparade datakällor** i rutan **Anslut**.

Du anger olika information för varje enskild dataanslutning som du vill skapa.För de flesta dataanslutningar måste du till exempel ange ett servernamn och dina inloggningsuppgifter.Med vissa dataanslutningar kan du [Köra inledande SQL](https://help.tableau.com/current/pro/desktop/sv-se/connect_basic_initialsql.htm)\-instruktioner, och SSL-aktiverade servrar kräver att du markerar kryssrutan Kräv SSL när du ansluter.I följande avsnitt anges den specifika information som du måste tillhandahålla för varje typ av data som du vill ansluta till.

**Tips:** Du kan snabbt skapa en datakälla i Tableau genom att kopiera och klistra in data med hjälp av urklippet.Mer information finns i [Skapa en datakälla eller lägg till en ny anslutning med data i urklipp](https://help.tableau.com/current/pro/desktop/sv-se/clipboard_datasource.htm).

## Webbredigering i Tableau Server och Tableau Cloud

Logga in på din Tableau-plats och välj Ny > Skapa arbetsbok på startsidan för att öppna sidan Ansluta till data.Vilka flikar som visas på sidan beror på vilken produkt du har.

På Tableau Server väljer du bland följande flikar för att ansluta till data:

- **På den här platsen**.Bläddra till eller sök efter publicerade datakällor.Om du har Data Management kan data även anslutas till med en virtuell anslutning.Om du har Data Management med Tableau Catalog aktiverat kan du även ansluta till externa resurser såsom databaser, filer och tabeller.
- **Filer**.Ladda upp Excel- eller textbaserade datakällor (.xlsx, .csv, .tsv) direkt i webbläsaren.
- **Kopplingar**.Anslut till data som finns i en molndatabas eller på en server i företaget.

Mer information om hur du ansluter till data finns i [Creators: Ansluta till data på webben](https://help.tableau.com/current/pro/desktop/sv-se/creator_connect.htm).

På Tableau Cloud väljer du bland följande flikar för att ansluta till data:

- **På den här platsen**.Bläddra till eller sök efter publicerade datakällor.Om du har Data Management kan data även anslutas till med en virtuell anslutning.Om du har Data Management med Tableau Catalog aktiverat kan du även ansluta till externa resurser såsom databaser, filer och tabeller.
- **Filer**.Ladda upp Excel- eller textbaserade datakällor (.xlsx, .csv, .tsv) direkt i webbläsaren.
- **Kopplingar**.Anslut till data som finns i en molndatabas eller på en server i företaget.
- **Mallar för instrumentpanel**.Används för att skriva och analysera data från Oracle Eloqua, Salesforce, ServiceNow ITSM och QuickBooks Online.

Mer information om hur du ansluter till data finns i [Creators: Ansluta till data på webben](https://help.tableau.com/current/pro/desktop/sv-se/creator_connect.htm).

Datakopplingarna som stöds av din Tableau-webbplats beror på din webbplats server och din licensnivå.Mer information finns i [Vad kan jag göra med en Tableau-plats?](https://help.tableau.com/current/pro/desktop/sv-se/web_author_overview.htm)

När du har anslutit till data kan du spara anslutningarna så att de visas i avsnittet **Datakällor** på din webbplats.

## Begär en ny koppling

Om Tableau inte har en intern (inbyggd) koppling för dina data kan du beställa en på Tableau Community.Använd [Idéer](https://community.tableau.com/community/ideas) på Community för att söka efter din koppling och se om den har begärts – och rösta för den om den har begärts.Lägg till den om den inte finns med i listan.Tableau granskar regelbundet idéer på Community för att avgöra vilka funktioner som bör läggas till i produkten.

## Andra artiklar i det här avsnittet