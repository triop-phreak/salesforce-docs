---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 886dfeb849de918a3f67fdaecc9642d4c5fe6d97c14efffa8ec7b8a2e576fdd3
title: Visa eller dölj saknade värden eller tomma rader och kolumner
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/missing_values.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/missing_values.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 80a748844a5bc8713a2e234ca3f01ee7a6be2432fd2a5302c93883e3d571298d
description: Show or hide missing values, empty rows, and empty columns in a view.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Visa eller dölj saknade värden eller tomma rader och kolumner

När du arbetar med datum och numeriska klasser visar Tableau endast de värden som representerar i dina data.Om dina data inte innehåller det fullständiga värdeintervallet visas inte de värden som saknas.

Tänk på följande datauppsättning.Den innehåller en kolumn för **Månad** och en kolumn för **Storlek**.Det finns rader för januari till maj och september till december, utan data registrerade för juni, juli eller augusti.Om du skapar ett linjediagram i Tableau visas inte de månader som saknas.Du kan välja att visa de månader som saknas för att klargöra att inga data registrerades under den perioden.

![](/tableau/current/sv-se/public/desktop/sv-se/Img/missing_values_0.png "en liten datauppsättning utan rader alls för juni, juli eller augusti")

## Visa saknade värden från ett känt intervall

Tableau kan härleda de saknade månaderna juni, juli och augusti från denna exempeldatauppsättning eftersom det finns en tydligt definierad möjlig domän, till exempel för datum eller numeriska klasser.Om data innehåller måndag, tisdag, onsdag, lördag och söndag kan Tableau fylla i de saknade värdena som torsdag och fredag.Men om datauppsättningen var en lista med färger som turkos, grön, blå och gul kan Tableau inte gissa de saknade värdena eftersom det inte finns något definitivt sätt att veta vad resten av värdena ska vara.

Om du inte ser alternativet för Visa saknade värden uppfyller data inte kravet där Tableau kan fastställa de saknade värdena.

### Växla saknade värden

Som standard visas inte rubrikvärden som saknas i ett dataintervall eller numeriska klasser.X-axeln i detta exempel går från maj till september.

![Ett linjediagram som visar försäljningsdata från januari till december.](/tableau/current/sv-se/public/desktop/sv-se/Img/missing_values1.png)

Du kan visa rubrikvärden som saknas för att indikera ofullständiga data.

- Högerklicka (kontroll-klicka på Mac) på datumet eller klassrubrikerna och välj Visa saknade värden.

![En meny med alternativet att visa saknade värden.](/tableau/current/sv-se/public/desktop/sv-se/Img/missing_values3.png)

X-axeln i det här exemplet uppdateras för att inkludera rubriker för juni, juli och augusti.

![Ett linjediagram som visar försäljningstrender under en 12-månadersperiod, med saknade värden i mitten.](/tableau/current/sv-se/public/desktop/sv-se/Img/missing_values2.png)

För att gå tillbaka till standardbeteendet kan du stänga av Visa saknade värden igen.

- Högerklicka (kontroll-klicka på Mac) på datumet eller klassrubrikerna och avmarkera Visa saknade värden.

## Null kontra saknad

Det finns en skillnad mellan saknade rubrikvärden och null-data.I exemplet med de saknade månaderna saknas juni, juli och augusti i datamängden som hela rader.Mars finns som en rad i data, men värdet för kolumnen Storlek för mars är tomt.Detta är ett null-värde.

![](/tableau/current/sv-se/public/desktop/sv-se/Img/missing_vs_null.png "en liten datauppsättning med en tom cell för februari och inga rader alls för juni, juli eller augusti")

I en visualisering finns det en null-indikator endast för null-värden, inte för luckor på grund av saknade rubrikvärden.

![](/tableau/current/sv-se/public/desktop/sv-se/Img/missing_vs_null_2.png "Ett linjediagram med luckor på grund av ett null-värde och saknade värden")

Du kan ersätta null-värden med ett beräknat fält med hjälp av funktionen ZN().ZN ersätter null-värden (men inga saknade rubrikvärden) med nollor.Storleken för mars är null, så `ZN(Size)` skulle sätta en nolla för mars.Det finns dock inga rader alls för juni, juli eller augusti. ZN skulle inte skapa rader eller lägga till nollor för dessa månader eftersom de saknas snarare än att vara null.

![](/tableau/current/sv-se/public/desktop/sv-se/Img/missing_vs_null_3.png "två stapeldiagram med information som saknas för flera månader.Den ena har ett null-värde, den andra har 0")

Se [Nummerfunktioner](https://help.tableau.com/current/public/desktop/sv-se/functions_functions_number.htm) för detaljer om ZN-funktionen, eller [Formatera nullvärden](https://help.tableau.com/current/public/desktop/sv-se/formatting_specific_numbers.htm#Format_null_values) för mer information om hur du hanterar null-värden.

**Obs!** Du kan även utföra beräkningar på värden som saknas som visas i vyn.Det gör du genom att öppna menyn Analys längst upp och sedan välja Härled egenskaper från saknade värden.Ett exempel på detta finns i [Prediktiv modellering med genererade markeringar](https://help.tableau.com/current/public/desktop/sv-se/predictions_generated_marks.htm).

## Visa och dölja tomma rader och kolumner

Endast i Tableau Desktop.

När du arbetar med fält som inte är datum eller numeriska klasser döljer Tableau som standard tomma rader och kolumner.

Föreställ dig till exempel att du tittar på studentklubbar och eleverna som är med i dessa klubbar.Om det finns en elev som inte är med i en klubb, kommer den elevens namn inte att visas i en visualisering av bara elev och klubb.Du kan visa tomma rader genom att välja Analys > Tabellayout \> Visa tomma rader.

<table class="table--plain"><colgroup><col style="width: 50%;"><col><col></colgroup><tbody><tr><td><p><b>Tomma rader är dolda (standard)</b></p><p>Jay är inte med i några klubbar, så det finns ingen rad för eleven Jay.Varje rad har en platshållare (Abc).</p></td><td><p><b>Tomma rader visas</b></p><p>Jay är inte med i några klubbar, men tomma rader visas så det finns en rad för Jay utan platshållare (Abc).</p></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/missing_values5.png" alt="Ett vågrätt stapeldiagram över tre anställdas totala antal arbetade timmar."></td><td><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/missing_values4.png" alt="Ett vågrätt stapeldiagram över fyra anställdas totala antal arbetade timmar."></td></tr></tbody></table>

På samma sätt kan du visa tomma kolumner genom att välja Analys > Tabellayout \> Visa tomma kolumner.

**Obs!** Om du arbetar med relationer mellan faktatabeller i datakällor med flera bastabeller, kan det finnas mer komplex logik som avgör när null-värden visas i tomma rader.Mer information finns i [Om datamodeller för relationer mellan faktatabeller](https://help.tableau.com/current/public/desktop/sv-se/datasource_mfr_multiple_base_tables.htm).