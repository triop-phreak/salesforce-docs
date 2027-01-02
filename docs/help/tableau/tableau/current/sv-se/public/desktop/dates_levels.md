---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d42b85b1f4eacb615390877fb71521a068fc3d9bc6bb3d9b57fce9502215b84d
title: Ändra datumnivåer
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/dates_levels.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/dates_levels.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 29218e79c2c3c888eef04c43d3fa93fc46add5929c3eba3ae026e07a7dbcf8bb
description: Change the date level of a field-such as year, quarter, or month-on shelves in a view.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Ändra datumnivåer

Du ändrar datumnivå för ett fält genom att dra det till Rader eller Kolumner (eller någon annan hylla), klicka på snabbmenyn och sedan välja en nivå.

Varje nivå har en förhandsgranskning som visar effekten av inställningen.

![Välj datanivå.](/tableau/current/sv-se/public/desktop/sv-se/Img/date_level_selection.gif)

**Läs mer**: Se [Dates in Tableau make me want to tear my hair out!](https://vizpainter.com/dates-in-tableau-make-me-want-to-tear-my-hair-out/) i [VizPainter](https://vizpainter.com/)\-bloggen av Tableau-zenmästaren, Josh Milligan för mer information om relaterade koncept. För en ingående demonstration av hur datumdelar och datumvärden fungerar, se den kostnadsfria videopresentationen [Greatest of All Time Analytics: Conquering Date Calculations](https://tc19.tableau.com/learn/sessions/greatest-all-time-analytics-conquering-date-calculations) (58 minuter).

I Tableau Desktop stöds flerdimensionella datakällor (kuber) endast i Windows. För flerdimensionella datum anges de tillgängliga nivåerna i snabbmenyn enligt de nivåer som definieras i datumhierarkin.

## Inställningar för datumnivå

Inställningarna för datumnivå är sorterade i sektioner för datumdelar och datumvärden.

Datumdelar ger data aggregerad till nivån för en specifik del av ett datum. Till exempel maj månad för ett år eller den åttonde dagen i en månad.

![En listrutemeny med följande datumalternativ markerade: år, kvartal, månad, dag och mer.](/tableau/current/sv-se/public/desktop/sv-se/Img/date_level_date_part.png)

_Datumdelar_

Datumvärden ger dig det faktiska datumet, trunkerat till en specifik nivå, som till exempel maj 2015 eller 8 maj 2015.

![En listrutemeny med följande datumvärden markerade: år, kvartal, månad, veckonummer, dag och mer.](/tableau/current/sv-se/public/desktop/sv-se/Img/date_level_date_value.png)

Datumvärden (även kallade trunkerade datum eller datumtrunkeringar)

Du kan välja Exakt datum för att få den allra högsta detaljnivån, även kallas radnivå eller postnivå.

![En listrutemeny med det exakta datumalternativet markerat.](/tableau/current/sv-se/public/desktop/sv-se/Img/date_level_exact.png)

Exakt datum

När du väljer en specifik nivå utför Tableau en beräkning på datumfältet. Anta att en viss rad i datakällan har en datumpost som lyder 01/23/16. Året är 2016, kvartalet är 1 eftersom januari infaller under det första kvartalet och veckonumret är 4 eftersom den 23 januari infaller under den fjärde veckan.

Hur datumnivån beräknas beror på hur datumegenskaper konfigureras för datakällan. Mer information finns i [Datumegenskaper för en datakälla](https://help.tableau.com/current/public/desktop/sv-se/date_properties.htm).

**Obs!** Alla datumnivåer är inte alltid relevanta. Om till exempel datumformatet inte innehåller tidsinformation såsom timme, minut eller sekund, lägger dessa alternativ inte till några data i vyn.

## Använda flera datumnivåer i samma visualisering

Du kan arbeta med datum på olika detaljnivå samtidigt. Det kan göras genom att klicka på kontrollen ![En plussymbol.](/tableau/current/sv-se/public/desktop/sv-se/Img/symbol_plusminus.png) i ett datumfält i vyn. Detta kallas att öka gå nedåt i ett datum. Om du till exempel går nedåt i ett diskret datum YEAR(Order Date) lägger Tableau till ett andra fält till höger om det initiala datumet, QUARTER(Order Date), såsom på bilden nedan. Du kan fortsätta att gå nedåt tills du når den högsta möjliga detaljnivån för datumfältet.

Du kan även dra datumfält till hyllan Rader eller Kolumner flera gånger för att kapsla in dem och gå nedåt till olika detaljnivåer.

Till exempel går den här vyn nedåt från årsnivå till kvartalsnivå.

![Ett linjediagram som visar vinst och försäljning per kvartal från 2012 till 2015.](/tableau/current/sv-se/public/desktop/sv-se/Img/dates_3.png)

Att ta bort ett av datumfälten sedan välja Månad, från det återstående datumfältet, låter dig visa data per månad över alla år.

![Ett linjediagram som visar vinst och försäljning per månad.](/tableau/current/sv-se/public/desktop/sv-se/Img/dates_4.png)

Om du vill visa ännu fler detaljer väljer du Månad från den lägre, kontinuerliga delen av snabbmenyn för fältet.

![Ett fälts snabbmeny, med alternativ för att filtrera data efter månad, kvartal, år och mer.](/tableau/current/sv-se/public/desktop/sv-se/Img/dates_4point5.png)

Tableau visar då datum över de tillgängliga åren i en detaljnivå på månad efter månad.

![Ett linjediagram som visar vinst- och försäljningstrender.](/tableau/current/sv-se/public/desktop/sv-se/Img/dates_5.png)