---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 47381e84f2e7622c069079b790b6ff5a45fe80c147a61ab32a5560f0c141d683
title: Anta referensintegritet för kopplingar
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/joins_assume_refinteg.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/joins_assume_refinteg.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 54f21dc9b22d9b44ff1aeddd195c669eb575d0a1f261182fc1ad60327614a196
description: Improve join query performance by assuming referential integrity.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Anta referensintegritet för kopplingar

I vissa fall kan du förbättra kopplingars frågeprestanda genom att välja alternativet Anta referensintegritet på menyn Data. När du använder det här alternativet inkluderar Tableau endast den kopplade tabellen i frågan om det specifikt refereras till den av fält i vyn.

![Menyn Data med alternativet Anta referensintegritet markerat.](/tableau/current/sv-se/public/desktop/sv-se/Img/joins_assumerefinteg.png)

Du kan använda den här inställningen när du vet att dina data har referensintegritet (se definitionen nedan), men din databas inte framtvingar eller kan framtvinga referensintegritet. Om du har möjlighet att konfigurera referensintegritet i databasen är detta ett bättre alternativ än att använda den här inställningen eftersom det kan förbättra prestanda i såväl databasen som i Tableau. Alternativet Anta referensintegritet i Tableau kan bara påverka prestanda i Tableaus ända. Om dina data inte har referensintegritet och du aktiverar den här inställningen så finns det risk att frågeresultaten inte blir tillförlitliga.

Om du vill förstå vad referensintegritet är, så föreställ dig att du ska ansluta till säljdata uppdelade i två tabeller: Försäljning och Produktkatalog. Dessa två tabeller visas nedan:

<table><colgroup></colgroup><tbody><tr><td><p><b>Försäljning</b></p><table class="table--plain"><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Produkt-ID (sekundärnyckel)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Försäljningsbelopp</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Transaktionsdatum</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">100</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2012-10-01</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2000</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2012-10-02</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">50</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2012-09-30</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">3</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">10</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">2012-08-21</td></tr></tbody></table></td><td><p><b>Produktkatalog</b></p><table class="table--plain"><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Produkt-ID (primärnyckel)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Produktnamn</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">10 tums surfplatta</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Smartphone</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Skrivbordslampa</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">4</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Memory Stick</td></tr></tbody></table></td></tr></tbody></table>

Eftersom alla produkter som säljs måste listas i produktkatalogen har varje rad i tabellen Försäljning en matchande rad i tabellen Produktkatalog. När dessa två tabeller kopplas via produkt-ID:t får du en tabell som ser ut så här:

<table class="table--plain"><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Produkt-ID</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Produktnamn</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Produkt-ID</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Försäljningsbelopp</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Transaktionsdatum</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10 tums surfplatta</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">100</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2012-10-01</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10 tums surfplatta</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2000</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2012-10-02</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Smartphone</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">50</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">2012-09-30</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">3</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Skrivbordslampa</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">3</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">10</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">2012-08-21</td></tr></tbody></table>

Låt oss säga att du vill skapa en vy som visar försäljningsbelopp per region. Om du drar fältet Försäljningsbelopp till vyn kan en fråga som den här skapas:

SELECT SUM(\[Sales Amount\]) FROM \[Sales\] S INNER JOIN \[Product Catalog\] P ON S.ProductID = P.ProductID

Genom att välja Anta referensintegritet talar du om för Tableau att de kopplade tabellerna har referensintegritet. Du bekräftar med andra ord att tabellen Försäljning alltid har en matchande rad i tabellen Produktkatalog. Eftersom detta är sant behöver Tableau ingen information från tabellen Produktkatalog för att returnera dessa resultat. När du drar fältet Försäljningsbelopp till vyn kan Tableau förenkla frågan till:

SELECT SUM(\[Sales Amount\]) FROM \[Sales\]

Den här förenklade frågan kan ofta returnera snabbare resultat eftersom den gör kopplingsåtgärden överflödig. Det här alternativet påverkar enbart inre kopplingar och påverkar inte datakällor som bara har en tabell.