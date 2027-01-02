---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c5a048489e64b59a2eba41c0bc988f42e610d63b655802f601dc5d3050cd33a8
title: Skapa geografiska lager för kartor
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/maps_marks_layers.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/maps_marks_layers.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 186f79944e5430d5367f394cd10160097b5b432ab1f8e0910bb3ba66f931ba52
description: Create geographic marks layers to overlay multiple layers of data on a map.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Skapa geografiska lager för kartor

När du behöver lägga till flera lager med geografiska data på en karta kan du använda markeringslager på kortet Markeringar. Markeringslager fungerar som genomskinliga överlägg. Varje lager fungerar oberoende och kan ha sin egen markeringstyp, bildtext och färg.

Obs!

- Markeringslager kan endast användas med geografiska data.
- Fält kan delas mellan markeringslager men alla filter som tillämpas på ett fält tillämpas även på alla markeringslager

## Skapa en vy med markeringslager

När du skapar en karta blir alternativ för att skapa markeringslager tillgängliga allt eftersom du lägger till fler geografiska fält i vyn.

### Lägg till ett markeringslager

1. Skapa din första karta i vyn. Tänk på detta som grundlagret.
2. Dra ett geografiskt fält till vyn. Lägg märke till att kontrollen Lägg till ett markeringslager blir tillgänglig i det övre vänstra hörnet av vyn.
3. Släpp det geografiska fältet på kontrollen Lägg till ett markeringslager. Ett nytt markeringslager läggs till på kortet Markeringar och lagret visas i vyn.
    
    ![Lägg till ett markeringslager på en karta.](/tableau/current/sv-se/pro/desktop/sv-se/Img/maps_marks_layers_3.gif)

### Exempel: Arbeta med markeringslager

Följande genomgång använder exempelarbetsboken [Marks Layers Example](https://help.tableau.com/samples/en-us/map_layers/Marks_Layers_Example.twbx).

1. Öppna arbetsboken Marks Layers Example. Den använder en anslutning till en geografisk datakälla.
2. Dra fältet Neighborhood Geometry till vyn. Detta skapar en karta i vyn.
3. Dra fältet Neighborhood Names till Färg på kortet Markeringar.
4. Dra fältet Building Geometry till vyn. Lagret Add a Marks visas i det övre vänstra hörnet av vyn.
    
    ![Lägg till ett markeringslager på en karta.](/tableau/current/sv-se/pro/desktop/sv-se/Img/maps_marks_layers_3.gif)
    
    Observera att kortet Markeringar nu innehåller två lager etiketterade med Boston\_Buildings.Building Geometry och Boston\_Neighborhoods.Neighborhood Geometry.
    
    ![Ett andra markeringslager på kortet Markeringar.](/tableau/current/sv-se/pro/desktop/sv-se/Img/maps_marks_layers_5_250x361.png)
5. Lägg till ytterligare ett lager med data i vyn. Dra Community Centers Geometry till vyn. Obs! Som en genväg kan du högerklicka på ett geografiskt fält och klicka på Lägg till i nytt lager i listrutemenyn.
    
    ![En meny som visar alternativ för att lägga till ett lager eller ett blad, byta namn på ett lager, dölja ett lager och skapa ett lager.](/tableau/current/sv-se/pro/desktop/sv-se/Img/maps_marks_layers_4_250x291.png)
6. Klicka på det nya lagret i exempelarbetsboken för att öppna dess markeringsalternativ och drar sedan fältet Community Centers Name till Färg.
7. Klicka på listrutemenyn för markeringstypen och välj sedan Form för att ändra markeringstypen. Klicka på fältet Form på kortet Markeringar, för detta lager, och välj sedan det större ”X”.
    
    ![En dubbelaxlad karta över Bostons stadsdelar.](/tableau/current/sv-se/pro/desktop/sv-se/Img/maps_marks_layers_6_600x422.png)

Varje lagers markeringstyp, färg och format kan konfigureras oberoende av varandra. Du kan ändra utseendet på ett lager genom att klicka på det för att expandera kortet Markeringar. Drar sedan ett geografiskt fält till en av kortet Markeringars egenskaper såsom Färg.

## Val av kontrollmarkering i lager

När du har lagt till lager i vyn kanske du vill styra hur användaren interagerar med dem. Med ett lager är det enkelt att välja en enskild markering för att få extra information, såsom en bildtext eller textetikett. Men med flera lager kanske det inte är den bästa användarupplevelsen att låta publiken välja alla markeringar på alla lager. Du kan kontrollera hur användare interagerar med lager i inställningarna för markeringar i lager.

Det finns två sätt att kontrollera hur användare väljer lager i vyn.

### Inaktivera val av markeringar

Klicka på listrutepilen för ett lager i kortet Markeringar och välj sedan Inaktivera val. Detta förhindrar användare från att välja markeringar från det lagret i vyn.

![Bilder som visar alternativet ”Inaktivera val” i listrutemenyn.](/tableau/current/sv-se/pro/desktop/sv-se/Img/maps_marks_layers_7_250x394.png)

### Dölj ett lager

Så döljer du alla markeringar på ett lager

1. Klicka på ikonen Synlighet för kontrollager, på kortet Markeringar, till vänster om lagrets namn.
    
    Ikonen blir synlig när du väljer lagret på kortet Markeringar och förblir synlig när lagrets synlighet inaktiveras.
2. Klicka på ikonen igen för att visa ett lager.

![Animation som visar hur man döljer ett lager.](/tableau/current/sv-se/pro/desktop/sv-se/Img/maps_marks_layers_8.gif)

## Ändra lagerinställningar

När du har skapat en karta med flera lager kan du ändra ordningen på lager, byta namn på lager, ta bort lager eller dölja lager.

### Ändra ordningen på lager

Tableau återger lagren baserat på deras ordning i kortet Markeringar. Markeringar i lager överst i listan visas ovanpå markeringar i lager som är längre ner i listan. Så ändrar du ordningen på lager

1\. Klicka på ett lagernamn i kortet Markeringar och drar det till den orange indikatorpilen visas. Orange indikerar var lagret kan flyttas till.

2\. Släpp lagret på den nya lagerplaceringen. Obs! Släpp lagret i en annan del av vyn (där den orange indikatorpilen inte visas) för att avbryta flytten medan du drar lagret.

![En animation som visar hur ordningen på lager ändras i markeringsmenyn.](/tableau/current/sv-se/pro/desktop/sv-se/Img/maps_marks_layers_9.gif)

### Byta namn på lager

När ett nytt lager skapas tilldelar Tableau ett namn automatiskt baserat på tabell- och fältnamnet. Med stora datakällor kan det bli svårt att hantera många olika lager. Du kan göra det enklare genom att byta namn på och ge varje lager ett specifikt namn. Så byter du namn på ett lager

1\. Klicka på ett lager på kortet Markeringar och sedan på listrutepilen till höger om lagrets namn.

2\. Välj Byt namn, ange nya namnet och tryck sedan på Retur.

![En bild som visar alternativet ”Byt namn” på listrutemenyn.](/tableau/current/sv-se/pro/desktop/sv-se/Img/maps_marks_layers_10_250x392.png)

### Ta bort lager

Om ett lager inte längre är användbart kan du ta bort det.

Så tar du bort ett lager:

1. Klicka på ett lager på kortet Markeringar.
2. Klicka på listrutepilen till höger om lagrets namn och välj sedan Ta bort.

![En bild som visar alternativet ”Ta bort” på listrutemenyn.](/tableau/current/sv-se/pro/desktop/sv-se/Img/maps_marks_layers_11_250x392.png)

### Lägg till i zoomomfång

När du lägger till ett nytt lager på en karta inkluderar Tableau, som standard, alla markeringar i vyn. Om det finns stor skillnad mellan skalan på markeringar – till exempel ett lager som visar alla gatubelysningar i en stadsdel och de andra lagren visar hela landets elnät – kan den önskade informationen gå förlorad.

Detta kan lösas genom att inaktivera den här funktionen per lager. Välj listrutepilen på lagrets namn och avmarkera sedan Lägg till i zoomomfång.

![En animation som visar hur vyn ändrar fokus på element när Lägg till i zoomomfång är avmarkerat.](/tableau/current/sv-se/pro/desktop/sv-se/Img/maps_marks_layers_12.gif)

## Låt användare anpassa vyer med Lagerkontroll

Med tillkomsten av geografiska lager for kartor har du möjligheten att skapa kompakta och informationsrika vyer. Dessa vyer kan dock bli svåra att navigera när antalet lager och markeringar ökar.

Lagerkontrollen är en panel som expanderar i vyn när den markeras. Den visar alla geografiska datalager och erbjuder snabb åtkomst till varje markerings lager.

![Vy över kartwidgeten](/tableau/current/sv-se/pro/desktop/sv-se/Img/Marks_Layers_Widget_01.png)

Att använda lagerkontrollen låter dig dölja eller inaktivera interaktioner per lager samt spara valet som en anpassad vy, om du arbetar med en publicerad arbetsbok.

### Aktivera lagerkontrollen

Som utvecklare kan du aktivera lagerkontrollen innan arbetsboken publiceras.

- Välj Kartor > Kartalternativ > Markera eller avmarkera ”Lagerkontroll”

Som standard är Lagerkontroll markerat. Detta innebär att när en arbetsbok publiceras kan användare komma åt panelen och dölja eller visa markeringslager.

![Menyn Kartalternativ med kryssrutor för att visa kartsökning, lagerkontroll, verktygsfält för vy samt panorera och zooma. Kryssrutan för att visa kartans skala är avmarkerad.](/tableau/current/sv-se/pro/desktop/sv-se/Img/Marks_Layers_Widget_02.png)

### Använda lagerkontrollen

Om Lagerkontroll är aktiverat visas ikonen Lagerkontroll i kartkontrollerna på den övre vänstra sidan av vyn. Att klicka på ikonen expanderar en panel där du kan se alla markeringslager i vyn.

![Lagerkontroll för markeringar.](/tableau/current/sv-se/pro/desktop/sv-se/Img/Marks_Layers_Widget_03.gif)

Lagerkontrollen kan dras runt i fritt vyn men positionen återställs varje gång vyn laddas om.

Varje lager i panelen har ett par ikoner bredvid sig: Interaktionsikonen och aktivera/inaktivera Synlighet. Alla ändringar som görs med kontrollen återspeglas i markeringslagren. Att dölja ett lager med kontrollen fungerar på exakt samma sätt som att dölja ett lager på kortet Markeringslager.

Att välja interaktionsikonen inaktiverar möjligheten av att välja eller interagera med markeringar på det lagret. Detta kan vara mycket användbart för att förhindra att bakgrundselement väljs när du gör till exempel en lassomarkering.

![Lagerkontroll för markeringar.](/tableau/current/sv-se/pro/desktop/sv-se/Img/Marks_Layers_Widget_04_500x360.gif)

Att inaktivera Synlighet döljer alla markeringar på ett lager. Att aktivera det visar dock alla markeringar i lagret. Observera att markeringar som är dolda även tas bort från alla val.

![Lagerkontroll för markeringar.](/tableau/current/sv-se/pro/desktop/sv-se/Img/Marks_Layers_Widget_05_500x357.gif)

### Anpassade vyer med lagerkontrollen

När du publicerar en vy med lagerkontrollen aktiverad bibehålls inga ändringar som en användare gör i lagren med lagerkontrollen. Användaren kan däremot [Använda anpassade vyer](https://help.tableau.com/current/pro/desktop/sv-se/customview.htm) för att behålla sina ändringar.