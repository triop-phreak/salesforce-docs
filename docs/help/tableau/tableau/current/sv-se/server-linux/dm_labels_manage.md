---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0d2bc312dd19cda2f518c64d83411c19d5e8ca6d30660a799d740a14adadc132
title: Hantera dataetiketter
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/dm_labels_manage.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/dm_labels_manage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a9d266679b90838d9e9ad33a059b3c3b4f26dda86bd6a89a678d4de92a3a1952
description: Use the label manager to create and edit data label names and categories.
products:
  - Tableau Cloud
  - Tableau Server
  - Tableau Data Management
---
[Hoppa till huvudinnehåll](#main-content)

# Hantera dataetiketter

Från och med Tableau Cloud från oktober 2023 och Tableau Server 2023.3 kan administratörer som har en Data Management\-licens använda etiketthanteraren för att skapa eller redigera etikettnamn och etikettkategorier. Anpassningarna påverkar hur etiketter visas överallt i Tableau när de används.

Obs! Du kan även använda REST API:s labelValues- och labelCategories-metoder för att skapa och redigera etiketter och etikettkategorier. (Tableau Cloud-administratörer har kunnat skapa och ändra etikettnamn och -beskrivningar med labelValues-metoderna sedan Tableau Cloud från juni 2023.) Mer mer information finns i Metadatametoder i [REST API-referensen](https://help.tableau.com/v0.0/api/rest_api/sv-se/REST/rest_api_ref_metadata.htm).

## Etiketthanteraren

Om du vill använda etiketthanteraren måste du logga in som administratör och välja Dataetiketter i den vänstra navigeringsrutan.

![Använd menyalternativet Dataetiketter för att komma till sidan Dataetiketter.](/tableau/current/sv-se/server-linux/sv-se/Img/dm_label_manager_data_labels_menu_item.png)

Om du är inloggad som administratör och öppnar dialogrutan Dataetiketter för att etikettera en resurs, visas länken Hantera etiketter i det nedre vänstra hörnet. Länken Hantera etiketter leder till sidan Dataetiketter. (I Tableau Server 2023.3 och tidigare visas länken Hantera etiketter i stället i listrutorna för etikettval i dialogrutorna för individuell certifiering, datakvalitetsvarning, känslighetsetikett och anpassad etikett.)

![Använda länken Hantera etiketter för att gå till sidan Dataetiketter](/tableau/current/sv-se/server-linux/sv-se/Img/dm_label_manager_alt_entry_point_248.png)

Etiketthanteraren visar en rad för varje etikett, sorterade efter etikettkategori. Varje rad innehåller etikettkategorin, etikettens namn (här känt som värdet), menyn Åtgärder (...) för att utföra åtgärder för etiketten, etikettens synlighet och etikettbeskrivningen.

![Sidan Dataetiketter och listan över etiketter](/tableau/current/sv-se/server-linux/sv-se/Img/dm_label_manager_label_list_246.png)

Använd etiketthanteraren för att göra följande:

- **Redigera inbyggda etiketter**
    - Exempel: Du ändrar namnet på den inbyggda kvalitetsvarningen ”Under underhåll” till ”Underhållsläge”.
    - Exempel: Du ändrar synligheten för etiketter för övervakning av extraktuppdatering från standardsynlighet till hög synlighet så att de visas i vyer.
- **Skapa nya etiketter för befintliga inbyggda kategorier**
    - Exempel: Du lägger till en ny känslighetsetikett som heter ”Konfidentiellt”.
- **Återställa en inbyggd etikett till dess standardinställningar avseende namn, beskrivning och synlighet**
    - Exempel: Du har tidigare ändrat namnet på kvalitetsvarningen ”Inaktuella data” till ”Föråldrad” och vill nu återställa till standardnamnet.
- **Skapa anpassade kategorier**
    - Exempel: Du skapar en ny etikettkategori som heter ”Avdelning” med avsikten att lägga till etiketter för olika affärsenheter.
- **Skapa nya etiketter i anpassade kategorier**
    - Exempel: Du skapar de nya etiketterna ”Försäljning”, ”Service” och ”Drift” för din nyskapade kategori ”Avdelning”.

## Dataetiketters egenskaper

En etikett har ett namn, en kategori och en beskrivning. Etiketter med en kvalitetsvarnings- eller känslighetskategori har även en synlighetsnivå.

### Namn

Etikettnamnet är det gemensamma namnet för etiketten som visas när den förekommer på olika ställen. Här har etikettnamnet ”Inaktuell” till exempel valts på fliken Kvalitetsvarning i dialogrutan Dataetiketter .

![Etikettnamn i dialogrutan Datakvalitetsvarning](/tableau/current/sv-se/server-linux/sv-se/Img/dm_label_value_name.png)

Här visas etikettnamnet ”Varning” överst på tabellsidan ”Batters” och igen i etikettinformationen.

![Etikettnamn högst upp på tabellsidan](/tableau/current/sv-se/server-linux/sv-se/Img/dm_label_value_name_on_sticker.png)

### Kategori

Etikettkategorin påverkar var och hur etiketten visas, bland annat om den visas för resurser som är nedströms från där den är kopplad och vilka delar som är anpassningsbara. Till exempel visas kvalitetsvarnings- och känslighetsetiketter för resurser nedströms, medan andra etiketter med andra kategorier inte gör det. Ett annat exempel: Du kan ändra beskrivningen av en certifieringsetikett, men inte dess namn.

De inbyggda kategorierna är Certifiering, Kvalitetsvarning och Känslighet.

För anpassade kategorier visas kategorinamnet bland annat på de lodräta kategoriflikarna i dialogrutan Dataetiketter. Här visas till exempel kategorinamnet ”Avdelning” på de lodräta kategoriflikarna, överst på etikettnamnslistan och andra platser.

![Val av kategori i dialogrutan Fler dataetiketter](/tableau/current/sv-se/server-linux/sv-se/Img/dm_label_category_in_data_labels_dialog_248.png)

### Beskrivning

Etikettbeskrivningen visas på flera ställen, bland annat i dialogrutan Dataetiketter, och gör det lättare för användaren att förstå vad etiketten används till. Till exempel lyder etikettbeskrivningen för den här kvalitetsvarningen ”Den här resursen underhålls inte längre och bör inte användas”.

![Etikettbeskrivning i dialogrutan Datakvalitetsvarning](/tableau/current/sv-se/server-linux/sv-se/Img/dm_label_value_description.png)

### Synlighet

En etiketts synlighet avgör dess utseende. Etiketter med hög synlighet visas på fler ställen och kan uppfattas som mer brådskande för användaren. Du kan endast ställa in synlighetsnivån för kvalitetsvarnings- eller känslighetsetiketter. Om en etikett tillhör kategorin Kvalitetsvarning kan användare med behörighet dessutom åsidosätta standardsynligheten för varje resurs som de kopplar en kvalitetsvarningsetikett till. Mer information finns i avsnitten [Ställa in en datakvalitetsvarning](https://help.tableau.com/current/server-linux/sv-se/dm_dqw.htm#high_visibility) och [Känslighetsetiketter](https://help.tableau.com/current/server-linux/sv-se/dm_labels_sensitivity.htm#visibility).

## Skapa en dataetikett

Så här skapar du en etikett:

1. Välj Ny etikett på sidan Dataetiketter.
2. Välj en kategori i listrutan Etikett.
3. Ange etikettnamnet i fältet Etikettvärde.
4. Ange etikettbeskrivningen i fältet Etikettbeskrivning. Det går att formatera texten med fetstil, understrykning och kursiv stil samt lägga till en länk eller en bild. Om du vill visa textformateringstips håller du muspekaren över informationsikonen (i) ovanför knappen Spara.
5. Ställ in synlighetsnivån om etiketten tillhör kategorin Kvalitetsvarning eller Känslighet. Mer information finns i [Synlighet](#Visibility).
6. Välj Spara.

![Dialogrutan Ny etikett](/tableau/current/sv-se/server-linux/sv-se/Img/dm_label_manager_new_label_248.png)

### Begränsningar vid skapande av etiketter

- Du kan inte skapa en etikett i kategorin Certifiering. Certifieringskategorin tillåter endast den inbyggda etiketten.
- Du kan inte skapa nya övervakningsvarningar. Däremot kan varningarna om extraktuppdateringsfel och flödeskörningsfel redigeras på begränsade sätt, vilket beskrivs i avsnittet ”Redigera en etikett”.
- Den maximala längden för ett etikettnamn är 128 tecken i Tableau Cloud och Tableau Server 2024.2 och senare. Den maximala längden för ett etikettnamn är 24 tecken i Tableau Server 2023.3 och tidigare.
- Den maximala längden för en etikettbeskrivning är 500 tecken.

## Redigera en dataetikett

Så här redigerar du en befintlig etikett:

1. På sidan Dataetiketter väljer du menyn Åtgärder (...) på den aktuella etikettens rad. Alternativt kan du markera raden med hjälp av kryssrutan till vänster och klicka på listrutan Åtgärder högst upp i etikettlistan.
2. Välj Redigera.
3. (Valfritt) Ändra etikettnamnet med hjälp av fältet Etikettvärde.
4. (Valfritt) Ändra etikettbeskrivningen med hjälp av fältet Etikettbeskrivning.
5. (Valfritt) Ställ in synlighetsnivån om etiketten tillhör kategorin Kvalitetsvarning eller Känslighet. Mer information finns i [Synlighet](#Visibility).
6. Välj Spara.

### Begränsningar vid redigering av etiketter

- Du kan inte ändra en befintlig etiketts kategori.
- Den maximala längden för ett etikettnamn är 128 tecken i Tableau Cloud och Tableau Server 2024.2 och senare. Den maximala längden för ett etikettnamn är 24 tecken i Tableau Server 2023.3 och tidigare.
- Den maximala längden för en etikettbeskrivning är 500 tecken.

De olika etikettkategorierna tillåter olika grader av etikettredigering. I följande tabell listas de redigerbara egenskaperna för etiketter i de givna kategorierna:

<table class="table--plain"><colgroup><col><col><col><col><col></colgroup><tbody><tr><td><p><strong>Etikettkategori</strong></p></td><td><p><strong>Etikettens kategori kan redigeras</strong></p></td><td><p><strong>Etikettens namn kan redigeras</strong></p></td><td><p><strong>Etikettens beskrivning kan redigeras</strong></p></td><td><p><strong>Etikettens synlighet kan redigeras</strong></p></td></tr><tr><td><p>Certifiering</p></td><td><p>Nej</p></td><td><p>Nej</p></td><td><p>Ja</p></td><td><p>Ej tillämpligt</p></td></tr><tr><td><p>Kvalitetsvarning</p></td><td><p>Nej</p></td><td><p>Ja<sup>1</sup></p></td><td><p>Ja</p></td><td><p>Ja<sup>2</sup></p></td></tr><tr><td><p>Känslighet</p></td><td><p>Nej</p></td><td><p>Ja</p></td><td><p>Ja</p></td><td><p>Ja</p></td></tr><tr><td><p>Anpassad</p></td><td><p>Nej</p></td><td><p>Ja</p></td><td><p>Ja</p></td><td><p>Ej tillämpligt</p></td></tr></tbody></table>

1 _Du kan inte redigera etikettnamnet (etikettvärdet) för varningarna för övervakning av extraktuppdatering eller flödeskörning._  
2 _Synlighetsnivån som du ställer in för kvalitetsvarningar blir standardsynligheten. Användare med behörighet kan åsidosätta standardsynligheten när de kopplar en kvalitetsvarning till en resurs. Mer information finns i_ [Synlighet](#Visibility)_._

## Ta bort en dataetikett

Så här tar du bort en befintlig etikett:

1. På sidan Dataetiketter väljer du menyn Åtgärder (...) på den aktuella etikettens rad. Alternativt kan du markera raden med hjälp av kryssrutan till vänster och klicka på listrutan Åtgärder högst upp i etikettlistan.
2. Välj Ta bort.

### Begränsningar vid borttagning av etiketter

- Du kan inte ta bort en inbyggd etikett. Inbyggda etiketter är standardetiketter i Tableau Server.

## Återställa en inbyggd dataetikett till dess standardinställningar

Om en administratör har redigerat en inbyggd etikett vid ett tidigare tillfälle finns alternativet Återställ till standardetikett i menyn Åtgärder för den etiketten. Om du återställer en etikett till dess standardvärden återställs etikettens namn (värde), beskrivning och synlighet till dess inbyggda standardvärden.

![Återställa en inbyggd etikett till dess standardinställningar](/tableau/current/sv-se/server-linux/sv-se/Img/dm_label_manager_revert_built-in_label_246.png)

## Skapa en dataetikettkategori

Så här skapar du en etikettkategori:

1. Välj Ny etikett på sidan Dataetiketter.
2. I dialogrutan Ny etikett väljer du Ny kategori.
3. Ange kategorinamnet i fältet Kategorinamn.
4. Ange kategoribeskrivningen i fältet Kategoribeskrivning. Det går att formatera texten med fetstil, understrykning och kursiv stil samt lägga till en länk eller en bild. Om du vill visa textformateringstips håller du muspekaren över informationsikonen (i) ovanför knappen Spara.
5. Välj Spara.

![Dialogrutan Lägg till ny kategori](/tableau/current/sv-se/server-linux/sv-se/Img/dm_label_manager_new_category_248.png)

### Begränsningar vid skapande av etikettkategorier

- Den maximala längden för ett kategorinamn är 128 tecken i Tableau Cloud och Tableau Server 2024.2 och senare. Den maximala längden för ett kategorinamn är 24 tecken i Tableau Server 2023.3 och tidigare.
- Den maximala längden för en kategoribeskrivning är 500 tecken.

## Redigera en dataetikettkategori

Så här redigerar du en etikettkategori:

1. Välj etikettkategorin på sidan Dataetiketter och välj därefter pennikonen. Alternativt kan du öppna dialogrutan Ny etikett eller Redigera etikett, välja kategorin i listrutan Etikettkategori och därefter välja pennikonen bredvid Kategoribeskrivning.
2. (Valfritt) Ändra kategorinamnet med hjälp av fältet Kategorinamn.
3. (Valfritt) Ändra kategoribeskrivningen med hjälp av fältet Kategoribeskrivning.
4. Välj Spara.

### Begränsningar vid redigering av etikettkategorier

- Du kan inte redigera en inbyggd kategori.
- Den maximala längden för ett kategorinamn är 128 tecken i Tableau Cloud och Tableau Server 2024.2 och senare. Den maximala längden för ett kategorinamn är 24 tecken i Tableau Server 2023.3 och tidigare.
- Den maximala längden för en kategoribeskrivning är 500 tecken.

## Ta bort en dataetikettkategori

För närvarande finns det inget sätt att ta bort en etikettkategori via det vanliga Tableau Server\-gränssnittet. Mer information om att ta bort en kategori med REST API finns i [Metod för att ta bort en etikettkategori](https://help.tableau.com/current/api/rest_api/sv-se/REST/rest_api_ref_metadata.htm#delete_label_category) i REST API-referensen.

## Scenarier för anpassning

### Scenario: Anpassa en inbyggd dataetikett

Anta att du vill att datakvalitetsvarningen som kallas "Varning" ska vara mer specifik. Som administratör ändrar du etikettnamnet från standardvärdet (”Varning”) till något som du tror är mer användbart för din organisation, till exempel ”Ej godkänt”. Etikettnamnet ”Ej godkänt” visas därefter i etikettdialogrutorna när användare väljer etiketter.

Alternativt kan du ändra etikettbeskrivningen så att användarna lär sig mer om varningen i etikettdialogrutan. Till exempel: ”Den här resursen uppfyller inte de kvalitetsstandarder som marknadsföringsavdelningen kräver.”.

### Scenario: Skapa en anpassad dataetikett

Anta att du vill att användarna ska ha mer detaljerad kontroll över klassificeringen av resursernas känslighet. Du skapar två känslighetsetiketter med namnen ”Offentlig” och ”Personligt identifierbar information”. De anpassade etikettnamnen ”Offentlig” och ”Personligt identifierbar information” visas därefter i etikettdialogrutornas listrutor och beskrivningar tillsammans med den inbyggda känslighetsetiketten.

### Scenario: Skapa en ny dataetikettkategori och tillhörande dataetiketter

Anta att du behöver ett sätt att identifiera de affärsenheter som är ansvariga för resurser. Du skapar en etikettkategori med namnet ”Avdelning”. Därefter skapar du tre etiketter – ”Försäljning”, ”Service” och ”Drift” – med ”Avdelning” som kategori. Kategorin ”Avdelning” och de tre tillhörande etiketterna visas därefter i dialogrutan Fler dataetiketter så att användare kan koppla dem till resurser.