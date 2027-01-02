---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ae17ffabf5453c78477301860fb7d739bf762724665c26283007b61374bf3c48
title: Felsök kopplingar
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/joins_troubleshoot.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/joins_troubleshoot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1beed00728a8cca6d914581462de5abf170c33372c7cb01605eb55425ab30ce8
description: Troubleshoot join issues like over-counting, duplicated data, and broken joins.
---
[Hoppa till huvudinnehåll](#main-content)

# Felsök kopplingar

**Obs!** Om din anslutning felräknar data kan det vara ett tecken på att du bör använda en relation istället.Mer information om relationer finns i [Relatera data](https://help.tableau.com/current/pro/desktop/sv-se/relate_tables.htm).Mer information om hur Tableau hanterar att kombinera data från olika detaljnivåer (till exempel många-till-många relationer) finns i [Kardinalitet och referensintegritet](https://help.tableau.com/current/pro/desktop/sv-se/cardinality_and_ri.htm).

## Överräkning av värden eller duplicerade data

När du ansluter till och sammanfogar flera tabeller ställer du in en _denormaliserad_ version av data.I vissa fall behandlar Tableau flera tabeller som en tabell.När flera tabeller behandlas som en tabell, efter att tabellerna har sammanfogats, frågas _alla_ tabeller.Detta kan leda till att värdena överräknas.

Anta att du till exempel har två tabeller. Den första tabellen innehåller information om medarbetaren, till exempel anställnings-ID och lön.Den andra tabellen innehåller information om organisationen, till exempel avdelningsnamn.

<table><colgroup></colgroup><tbody><tr><td><p><b>Tabell 1</b></p><table class="table--plain"><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Anställnings-ID</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Namn</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Lön</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">20106</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Karlsson, Michaela</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">63&nbsp;000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">20107</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Wahlgren, Henrik</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">61&nbsp;000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">20108</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Svensson, Johan</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">65&nbsp;000</td></tr></tbody></table></td><td><p><b>Tabell 2</b></p><table class="table--plain"><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Avdelning</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Anställningsdatum</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Anställnings-ID</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Organisation</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Utveckling</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2016-06-16</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">20289</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Strategi</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Support</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2015-07-28</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">20107</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Verksamheter</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Support</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2016-08-05</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">20299</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Verksamheter</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Försäljning</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">2016-08-25</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">20107</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Verksamheter</td></tr></tbody></table></td></tr></tbody></table>

Om du sammanfogar dessa tabeller på **Anställnings-ID** räknas en medarbetares lön mer än en gång eftersom medarbetaren är kopplad till flera avdelningar.

<table class="table--plain"><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Anställnings-ID</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Namn</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Lön</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Avdelning</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Anställningsdatum</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Organisation</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">20107</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Wahlgren, Henrik</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">61&nbsp;000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Support</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2015-07-28</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Verksamheter</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">20107</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Wahlgren, Henrik</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">61&nbsp;000</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Försäljning</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">2016-08-25</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Verksamheter</td></tr></tbody></table>

Detta är ett exempel på en-till-många-kardinalitet (ett anställnings-ID i tabell 1 har flera resultat i tabell 2).Mer information om kardinalitet mellan tabeller finns i [Optimera relationssökningar med prestandaalternativ](https://help.tableau.com/current/pro/desktop/sv-se/datasource_relationships_perfoptions.htm).

Gör något av följande för att lösa problemet:

- **Relatera data:** Istället för att skapa en anslutning som kan duplicera dina data kan du använda relationer.Mer information finns i [Relatera data](https://help.tableau.com/current/pro/desktop/sv-se/relate_tables.htm).
    
    **Ändra aggregeringen:** Beroende på din analys kan du använda aggregeringen MIN eller **AVG** för att ta bort överräkning.
    
    Om du till exempel ändrar aggregeringen av **Lön** från SUM till MIN eller från SUM till AVG.
- **Skapa ett beräknat fält som tar bort de duplicerade värdena:** Du kan skapa en beräkning som delar summan av fältet som dupliceras med antalet förekomster av fältet som orsakar dupliceringen.
    
    Lönevärdena dubbleras till exempel med antalet instanser av Anställnings-ID för Wahlgren, Henrik.I det här fallet ersätter du Lön i vyn med ett beräknat fält som använder följande formel: `SUM ([Salary])/ COUNT ([Employee ID])`.
    
    Du kan även använda ett LOD-uttryck (detaljnivå) för att ta bort duplicerade data.Mer information finns i [Ta bort duplicerade data med LOD-beräkningar](http://kb.tableau.com/articles/howto/removing-duplicate-data-with-lod-calculations?lang=sv-se) i Tableau-kunskapsbasen.
- **Använd anpassad SQL:** Tableau stöder användning av anpassad SQL för att ansluta till flera tabeller i en datakälla.Du kan föraggregera tabellerna innan du ansluter dem med en GROUP BY-sats.Det här alternativet kräver vissa kunskaper om att skriva SQL-frågor och hjälp från en databasexpert, om detta är möjligt.Mer information om hur du ansluter till en anpassad SQL-fråga från Tableau finns i [Ansluta till en anpassad SQL-fråga](https://help.tableau.com/current/pro/desktop/sv-se/customsql.htm).

## Brutna tabellkopplingar och korsdatabaskopplingar

Innan du kopplar tabeller (från samma datakälla eller med hjälp av en korsdatabaskoppling) ska du kontrollera att datatyperna för kopplingsnycklarna matchar.Om datatyperna för kopplingsnycklarna inte matchar, bryts kopplingen, vilket indikeras av ett rött utropstecken och feltexten ”skrivfel mellan kopplingsfälten”.För att åtgärda en bruten koppling använder du ett av följande förslag:

- Du kan ändra formatet på ett fält (inklusive dess datatyp) i dialogrutan för att få nycklarna att matcha genom att skapa en beräknad koppling.En kopplingsberäkning stöder en delmängd beräkningar som gör att du kan ändra formatet för kopplingsnyckeln i en eller flera tabeller som du vill kombinera.Om du vill skapa en kopplingsberäkning klickar du på kopplingsikonen mellan tabellerna som har en bruten koppling, klickar på fältet vars format måste ändras och väljer sedan Skapa kopplingsberäkning.Mer information finns i [Felsök kopplingar](#joinoncalcs).
- För text- eller Excel-baserade data ändrar du datatypen för ett av text- eller Excel-fälten i kopplingsnyckeln med datatypmenyn i datarutnätet.
- **Endast Tableau Desktop**: För de flesta anslutningar kan du använda alternativet Konvertera till anpassad SQL för att ändra datatypen för ett av fälten i kopplingsnyckeln med hjälp av en funktion som CAST().Alternativet Konvertera till anpassad SQL är endast tillgängligt när datakällan bara har en anslutning.Ta i sådana fall bort den andra anslutningen och välj sedan Data > Konvertera till anpassad SQL.