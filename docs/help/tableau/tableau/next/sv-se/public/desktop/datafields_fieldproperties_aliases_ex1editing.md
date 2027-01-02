---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fa1425ac27234339d71f8f705b0965566949df64ec3735e85546a82b49ad758e
title: Skapa alias för att byta namn på medlemmar i vyn
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/public/desktop/datafields_fieldproperties_aliases_ex1editing.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/sv-se/datafields_fieldproperties_aliases_ex1editing.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f5a86d525c9470a4419f988c1d4dcce6c07ff304e7877db6e827e91b26969ab6
description: Create aliases to rename dimension members so they display differently in the view.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Skapa alias för att byta namn på medlemmar i vyn

Du kan skapa alias (alternativa namn) för medlemmar i en dimension så att deras etiketter visas på olika sätt i vyn.

Du kan bara skapa alias för medlemmar i en diskret dimension. Det går inte att skapa dem för kontinuerliga dimensioner, datum eller mätvärden.

## Skapa ett alias

1. Högerklicka på en dimension i rutan Data och välj Alias.
    
    ![En listrutemeny som visar alternativ för att lägga till i blad, duplicera, byta namn, dölja, skapa alias, konvertera till mätvärde, ändra datatyp och tilldela en geografisk roll.](/tableau/next/sv-se/public/desktop/sv-se/Img/datasource_edit_alias.png)
    
    **Tips**: Om alternativet **Alias** inte visas i dialogrutan ska du verifiera att du inte är ansluten till en publicerad datakälla och att fältet som du försöker skapa ett alias för är en diskret dimension.
2. Välj en medlem och ange ett nytt namn under **Värde (alias)** i dialogrutan Redigera alias.
    
    ![Fönstret Redigera alias med kolumnen Värde (alias) markerad och alias angivet för tre värden.](/tableau/next/sv-se/public/desktop/sv-se/Img/datasaource_edit_alias3.png)
    
    **Tips**: Om du vill återställa medlemsnamnen till deras ursprungliga namn, så klicka på Rensa alias.
3. Så här sparar du ändringarna:
    
    - Klicka på **OK** i Tableau Desktop.
    - Klicka på ikonen **X** i det övre högra hörnet i dialogrutan i Tableau Server eller Tableau Cloud.

När du lägger till fältet i vyn visas aliasnamnen som etiketter i vyn. Exempel:

![Ett stapeldiagram över försäljning efter segment.](/tableau/next/sv-se/public/desktop/sv-se/Img/datasource_edit_alias2.png)

## När alternativet Alias inte är tillgängligt

### Det går inte att återskapa alias för mätvärden

Tableau tillåter inte att alias återskapas för mätvärden eftersom det kräver att även själva datavärdena måste ändras. Om du har ett fält i dina data som innehåller värden som _0_ och _1_ som i själva verket är kodning för information som _nej_ och _ja_, så tolkar Tableau det som ett kontinuerligt värde. Du kan konvertera det till en diskret dimension och sedan återskapa alias för värdena. Mer information om diskret respektive kontinuerligt och dimensioner respektive mätvärden finns i:

- [Dimensioner och mätvärden, blått och grönt](https://help.tableau.com/v0.0/public/desktop/sv-se/datafields_typesandroles.htm)
- [Konvertera ett mätvärde till en dimension](https://help.tableau.com/v0.0/public/desktop/sv-se/datafields_typesandroles_convertdimtomeas.htm)
- [Konvertera diskreta fält till kontinuerliga och tvärtom](https://help.tableau.com/v0.0/public/desktop/sv-se/datafields_typesandroles_convertdisctocont.htm)

### Publicerade datakällor

Det kan även hända att alternativet Alias saknas för en diskret dimension eftersom du är ansluten till en publicerad datakälla. Du kan inte skapa eller redigera alias när du använder en publicerad datakälla. Du kan bara ändra alias för fält som du skapar i din arbetsbok. Du kan redigera alias för fältet Mätvärdesnamn på den publicerade datakällan, såvida de inte har ställts in innan publiceringen. Om du inte publicerat datakällan kan du duplicera fältet (högerklicka > **Duplicera**) och redigera det duplicerade fältets alias utan begränsningar.