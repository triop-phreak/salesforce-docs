---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d664d7758c298dae9cbd9fef910a9c7c2c33376368632290c8a4850c872ae25c
title: Ställa in instrumentpanelens storlek och layout
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/dashboards_organize_floatingandtiled.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/dashboards_organize_floatingandtiled.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3b4a54b8c6ac1ee6c1c681d15c11944a37047f5688f073b61af4dfce455f563c
description: Size and lay out a dashboard using fixed sizing and floating or tiled layout containers.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Ställa in instrumentpanelens storlek och layout

När du har skapat en instrumentpanel kan du ändra storlek på den och justera layouten så att den fungerar bättre för dina användare.

Mer information om formateringsalternativ för instrumentpanelsobjekt finns i [Formatera instrumentpanelsobjekt](https://help.tableau.com/current/pro/desktop/sv-se/Formatting_Dashboard_Objects.htm).

## Styra instrumentpanelens storlek

Det är bäst att börja med att ställa in storleken så att allt layoutarbete börjar med rätt storlek.

### Storleksalternativ för instrumentpaneler

<table><colgroup><col style="width: 20%;"><col style="width: 80%;"></colgroup><tbody><tr><td style="text-align: center;vertical-align: middle;padding-left: 5px;padding-right: 5px;padding-top: 5px;padding-bottom: 5px;"><img src="https://help.tableau.com/current/pro/desktop/sv-se/Img/dashboard_sizing_fixedsize.jpg" alt="En instrumentpanelsinställning för att fixera behållarstorleken."></td><td style="text-align: center;"><p style="text-align: left; vertical-align: middle"><strong>Fast storlek (standard)</strong>: Instrumentpanelen har samma storlek, oavsett storleken på fönstret som den visas i. Om instrumentpanelen är större än fönstret går det att rulla på den. Du kan välja en förinställd storlek eller ange en anpassad storlek.</p><p style="text-align: left;">På instrumentpaneler med fast storlek kan du ange exakt var innehållet ska visas och placeras på instrumentpanelen, vilket kan vara bra om det finns flytande objekt.</p><p style="text-align: left;">Publicerade instrumentpaneler med en fast storlek kan läsas in snabbare eftersom de oftare använder en cachelagrad version på servern. Fler prestandatips finns i <a href="https://help.tableau.com/current/pro/desktop/sv-se/performance_tips.htm" class="xref">Optimera arbetsboksprestanda</a>.</p></td></tr><tr><td style="text-align: center;vertical-align: middle;padding-left: 5px;padding-right: 5px;padding-top: 5px;padding-bottom: 5px;"><img src="https://help.tableau.com/current/pro/desktop/sv-se/Img/dashboard_sizing_range.jpg" alt="Storleksintervall för instrumentpanelsbehållare."></td><td style="vertical-align: middle"><p><strong>Intervall</strong>: Instrumentpanelen skalas mellan de minsta och största storlekar som du anger. Om fönstret som används för att visa instrumentpanelen är mindre än den minsta storleken så visas rullningslister. Om det är större än den största storleken visas en vit yta.</p><p>Använd den här inställningen om du skapar för två olika skärmstorlekar som ska ha samma innehåll och liknande former, t.ex. små och medelstora webbläsarfönster. Intervall fungerar även bra för mobila instrumentpaneler med vertikala layouter. (Bredden kan ändras efter olika bredder på mobila enheter, men höjden är fast för vertikal rullning.)</p></td></tr><tr><td style="text-align: center;vertical-align: middle;padding-left: 5px;padding-right: 5px;padding-top: 5px;padding-bottom: 5px;"><img src="https://help.tableau.com/current/pro/desktop/sv-se/Img/dashboard_sizing_automatic_115x112.jpg" style="width: 115;height: 112;" alt="En instrumentpanelsinställning för automatisk ändring av storlek för att fylla fönstret."></td><td style="vertical-align: middle"><p><strong>Automatiskt</strong>: Storleken på instrumentpanelen ändras automatiskt så att den fyller fönstret som den visas i.</p><p>Använd den här inställningen om du vill att Tableau ska ändra storleken när det behövs. Bäst resultat får du med en instrumentpanel av typen ”sida vid sida” (i stället för flytande).&nbsp;Automatisk storleksändring kan ge oförutsägbara resultat på olika skärmar. Därför bör du vara försiktig när du använder den här inställningen om du inte vet var instrumentpanelen kommer att användas.</p><p>Instrumentpaneler med varierande storlek måste återges på nytt vid varje webbläsarbegäran, vilket kan påverka prestanda.</p></td></tr></tbody></table>

**Tips:** Om du använder Tableau Desktop läser du [Skapa kontrollpanellayouter för olika enhetstyper](https://help.tableau.com/current/pro/desktop/sv-se/dashboards_dsd_create.htm) för att skapa unika layouter som är optimerade för datorer, surfplattor och telefoner. Förutom att anpassas till olika skärmstorlekar kan varje enhetslayout innehålla olika objekt.

### Ställa in instrumentpanelens storlek

- Välj instrumentpanelens mått (t.ex. Skrivbordswebbläsare) eller storleksbeteende (t.ex. Fast storlek) under Storlek i rutan Instrumentpanel.
    
    ![Alternativ för att ändra bredd och höjd på din webbläsare.](/tableau/current/sv-se/pro/desktop/sv-se/Img/dashboard_resize1.png)

## Gruppera objekt med hjälp av layoutbehållare

Med layoutbehållare kan du gruppera objekt på instrumentpanelen som hör ihop, så att du snabbt kan placera alla samtidigt. När du ändrar storlek och placering för objekt i en behållare justeras automatiskt andra objekt i behållaren. Layoutbehållare kan också användas för formatering.

### Typer av layoutbehållare

Med en vågrät layoutbehållare ändras bredden på de vyer och objekt som behållaren innehåller, och med en lodrät layoutbehållare justeras höjden.

<table><colgroup><col style="width: 50%;"><col></colgroup><tbody><tr><td><p><b>Vågrät layoutbehållare</b></p><p>De två vyerna är ordnade i en vågrät layoutbehållare. <br><img src="https://help.tableau.com/current/pro/desktop/sv-se/Img/dashboard_layout_containers_horizontal.jpg" alt="Vågräta layoutbehållare."></p></td><td><p><b>Lodrät layoutbehållare</b></p><p>De tre vyerna är staplade i en lodrät layoutbehållare. <br><img src="https://help.tableau.com/current/pro/desktop/sv-se/Img/dashboard_layout_containers_vertical.jpg" alt="Lodräta layoutbehållare."></p></td></tr></tbody></table>

### Lägga till en layoutbehållare

1. Välj Vågrät eller Lodrät under Objekt i rutan Instrumentpanel.
2. Dra behållaren till instrumentpanelen.
    
    ![Avsnittet Objekt på instrumentpanelen, med alternativen Vågrät och Lodrät markerade.](/tableau/current/sv-se/pro/desktop/sv-se/Img/layout_container1.png)
3. Lägg till vyer och objekt i layoutbehållaren.
    
    ![Objekt som dras till en layoutbehållare i en visualisering.](/tableau/current/sv-se/pro/desktop/sv-se/Img/layout_container2_494x662.png)

### Fördela layoutbehållarens objekt jämnt

1. Välj layoutbehållaren. Om du har problem med att göra valet väljer du ett enskilt objekt inuti behållaren och väljer Välj behållare på objektets snabbmeny.
2. När layoutbehållaren är markerad väljer du Distribute Evenly (Fördela lika) på behållarens snabbmeny:
    
    ![En snabbmeny för instrumentpanelsbehållare med alternativet Fördela lika markerat.](/tableau/current/sv-se/pro/desktop/sv-se/Img/dashboards_layout_container_evendistr.png)
    
    Objekt som redan finns i layoutbehållaren fördelas automatiskt jämnt mellan varandra. Detsamma gäller objekt som du lägger till.

### Ändra automatiskt storlek på blad i layoutbehållare

Om du lägger till flera blad med relaterade data i en layoutbehållare, så kan du automatiskt ändra storlek på bladen som hör ihop när markeringar väljs i ett av bladen.

I det här exemplet, när en markering väljs på kartan, uppdateras stapeldiagrammet så att vinst och försäljning visas för den markeringen. När inga markeringar har valts på kartan utökas den automatiskt så att den fyller layoutbehållaren.

<table><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td style="font-weight: bold;">Med en vald markering</td><td style="font-weight: bold;">Utan en vald markering</td></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/sv-se/Img/layout_container_qs4.png" alt="En markering på en karta är vald och ett stapeldiagram visar vinst och försäljning för den valda markeringen."></td><td><img src="https://help.tableau.com/current/pro/desktop/sv-se/Img/layout_container_qs5.png" alt="En karta utan valda markeringar fyller layoutbehållaren automatiskt."></td></tr></tbody></table>

1. Lägg till flera blad med relaterade data i en layoutbehållare.
2. Välj Använd som filter på listrutemenyn för det blad som du vill utöka.
    
    ![En snabbmeny för ett blad med alternativet Använd som filter valt.](/tableau/current/sv-se/pro/desktop/sv-se/Img/layout_container_qs3.png)
3. Välj Instrumentpanel > Åtgärder och dubbelklicka på det genererade filter som du skapat.
4. Välj de andra bladen i layoutbehållaren i avsnittet Målblad i dialogrutan Redigera filteråtgärd.
5. Välj något av följande om du vill styra hur målbladens storlek ändras när inga markeringar har valts i källbladet:
    
    - Visa alla värden återställer målbladens ursprungliga storlek, så att alla data visas.
    - Uteslut alla värden döljer målbladen under respektive rubrik, så att alla data döljs.

### Ta bort en layoutbehållare för att redigera enskilda objekt i behållaren

1. Välj behållaren antingen på instrumentpanelen eller i området Objekthierarki i rutan Layout.
2. Välj Ta bort behållare på listrutemenyn överst i behållaren.

## Visa objekt på instrumentpanelen sida vid sida eller som flytande objekt

### ”Sida vid sida”-layout jämfört med flytande layout

Alla objekt, layoutbehållare och vyer som du lägger till på en instrumentpanel visas antingen sida vid sida (standard) eller som flytande element.

<table><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td><b>”Sida vid sida”-layout</b></td><td><b>Flytande layout</b></td></tr><tr><td>Objekt som visas sida vid sida överlappar inte varandra. De är en del av ett rutnät med ett enda lager som ändrar storlek baserat på instrumentpanelens storlek.</td><td>Flytande objekt kan placeras i lager över andra objekt. I exemplet nedan flyter en karta över vyer där objekten visas sida vid sida.</td></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/sv-se/Img/dashboard_layout_tiled.jpg" alt="Layoutbehållare för ”sida vid sida”."></td><td><img src="https://help.tableau.com/current/pro/desktop/sv-se/Img/dashboard_layout_floating.jpg" alt="Flytande layoutbehållare."></td></tr><tr><td>&nbsp;</td><td>Bäst resultat får du om du anger en fast storlek och placering för flytande objekt och vyer på en instrumentpanel med fast storlek.</td></tr></tbody></table>

### Välja ”sida vid sida”-layout eller flytande layout för ett nytt objekt

1. Klicka på det layoutalternativ som du vill använda under Objekt i rutan Instrumentpanel: Flytande eller Sida vid sida.
    
    ![Menyalternativ för ”sida vid sida”-layouter och flytande layouter.](/tableau/current/sv-se/pro/desktop/sv-se/Img/dashboards_organize_switch2.png)
2. Dra vyn eller objektet till instrumentpanelen till höger.

**Tips:** Du kan också ge ett objekt en flytande layout genom att hålla ned **Skift** på tangentbordet när du drar det till instrumentpanelen.

### Ändra från ”sida vid sida”-layout till flytande layout för ett befintligt objekt

1. Välj objektet på instrumentpanelen.
2. Välj Flytande på snabbmenyn:
    
    ![En listrutemeny som visar alternativet Flytande.](/tableau/current/sv-se/pro/desktop/sv-se/Img/dashboards_organize_switch1.png)

## Ändra storlek på, placera, ändra ordning på och byta namn på enskilda objekt på en instrumentpanel

### Ställa in storlek och placering för ett objekt

Om du vill styra placeringen väljer du Fast storlek och ställer sedan in storleken och placeringen för varje enskilt objekt i fönstret Layout.

1. Välj det objekt på instrumentpanelen som du vill placera och ändra storlek på. Objektets namn visas under Valda objekt i rutan Layout.
    
    ![Dialogrutan Layout för inställning av ett valt objekts position.](/tableau/current/sv-se/pro/desktop/sv-se/Img/dashboards_organize_position.png)
    
    **Tips:** Du kan snabbt växla mellan fönstren Instrumentpanel och Layout genom att trycka på T-tangenten.
2. Definiera objektets **x**\-position och **y**\-position i antal pixlar som en förskjutning från det övre vänstra hörnet på instrumentpanelen. Om du till exempel vill placera ett objekt uppe i det vänstra hörnet på instrumentpanelen anger du x = 0 och y = 0.
    
    De värden som du anger kan vara positiva eller negativa, men måste vara heltal.
3. Om du vill ändra storlek på ett objekt klickar du på och drar det på instrumentpanelen. Du kan också använda inställningarna under Storlek.
4. Om du vill dölja titeln för ett objekt som du har valt avmarkerar du kryssrutan Visa titel. (Kryssrutan Visa instrumentpaneltitel i rutan Instrumentpanel styr hela instrumentpanelens titel.)

**Tips:** Du kan snabbt placera flytande objekt genom att trycka på piltangenterna för att flytta en pixel i taget, eller genom att trycka på Skift + piltangenterna för att flytta tio pixlar i taget. Du kan snabbt ändra storlek på objekt genom att använda Alt (Windows) eller Alternativ (macOS) tillsammans med dessa genvägar.

### Justera objekt med ett rutnät

Skapa en visuellt enhetlig design genom att ordna och justera storleken på instrumentpanelens olika objekt med hjälp av ett rutnät.

![Instrumentpanelsinställningar för att justera objekt med ett rutnät.](/tableau/current/sv-se/pro/desktop/sv-se/Img/dashboard_grid.png)

1. Välj Instrumentpanel > Visa rutnät.
2. Välj Instrumentpanel > Rutnätsalternativ om du vill ändra storlek på rutnätet.

**Tips:** Du kan snabbt aktivera och inaktivera rutnätet genom att trycka på G-tangenten.

### Ändra ordning på objekt

I området Objekthierarki i rutan Layout kan du snabbt ändra hur objekt är placerade i lager och hur de är grupperade på instrumentpanelen. Objekt överst i listan visas längst fram, och objekt längst ned visas längst bak.

#### Ändra ordning på objekt i Tableau Cloud eller Tableau Server

I Tableau Cloud och Tableau Server kan du ändra ordning både på objekt som visas sida vid sida och på flytande objekt i hierarkin. Du kan också dra objekt inom de behållare där de redan finns eller till andra behållare på valfri nivå. Det betyder att du kan kapsla in objekt med bättre flexibilitet än när du redigerar på arbetsytan, där du bara kan placera objekt i den innersta behållaren.

![Ändra ordning på både ”sida vid sida”-objekt och flytande objekt i hierarkin.](/tableau/current/sv-se/pro/desktop/sv-se/Img/dashboard_drag_hierarchy.gif)

#### Ändra ordning på flytande objekt i Tableau Desktop

I Tableau Desktop kan du dra flytande objekt på den översta nivån i hierarkin om du vill ändra hur de är placerade ovanpå varandra.

![En listrutemeny med alternativet att välja en ”sida vid sida”-layout.](/tableau/current/sv-se/pro/desktop/sv-se/Img/dashboards_organize_layout.png)

### Byta namn på objekt

Om du byter namn på objekten på instrumentpanelen kan det bli lättare att skilja dem åt.

Högerklicka på ett objekt i området Objekthierarki i rutan Layout och välj Byt namn på objekt i instrumentpanelen. På själva instrumentpanelen är det här kommandot också tillgängligt på listrutemenyn för varje objekt.

![En snabbmeny med alternativet Byt namn på objekt i instrumentpanelen.](/tableau/current/sv-se/pro/desktop/sv-se/Img/dashboard_rename_item.png)

## Integrera transparenta element i en visuell design

Med transparenta element kan du skapa en mjuk visuell design på instrumentpanelerna, där underliggande objekt och bilder syns igenom.

**Tips:** Du kan skapa en bakgrundsbild som kommer fram bakom flytande transparenta element genom att lägga till ett bildobjekt som det enda objektet som visas i ”sida vid sida”-läge. Med [instrumentpaneler med fast storlek](#Dashboard_Size_Options) kan du se till att det visuella utseendet mellan de flytande elementen och bilden är detsamma oavsett skärmstorlek.

![En instrumentpanel med en bakgrundsbild som visas genom flytande, genomskinliga element.](/tableau/current/sv-se/pro/desktop/sv-se/Img/dashboard_transparent_sheet.png)

### Göra arbetsbladens bakgrunder transparenta

1. Välj bladet på instrumentpanelen.
2. Välj Formatera > Skuggning, klicka på menyn Arbetsblad och välj Ingen som bakgrundsfärg.
    
    Om bladet är ogenomskinligt ändrar du bakgrundsfärgen till Ingen för den underliggande instrumentpanelen, det underliggande objektet eller den underliggande layoutbehållaren. Du kan snabbt justera dessa objekt på fliken Layout för instrumentpanelen.
3. Integrera smidigt det transparenta bladet med andra objekt på instrumentpanelen genom att välja Formatera > Kantlinjer och Formatera > Linjer och ta sedan bort kantlinjer och linjer eller ändra deras färg.

#### Ytterligare steg för transparenta kartor

1. Välj Formatera > Skuggning, klicka på menyn Ruta och välj Ingen för färgen.
2. Välj Karta > Kartlager och avmarkera det ogenomskinliga baslagret. För att sedan göra transparenta kartor mer utmärkande när de zoomas in kan du välja lagret Coastline (Kustlinje).
    
    Beroende på kartans format kan du även behöva experimentera med att aktivera och inaktivera andra lager.

#### Göra ett blad delvis transparent

1. Välj bladet i rutan Layout för instrumentpanelen.
2. Klicka på Bakgrund och ange färg och opacitet.

### Göra transparenta förklaringar, filter, framhävningar och parametrar flytande

Du kan koppla filter, parametrar och framhävningar visuellt till associerade data genom att göra objekten till flytande objekt, som är transparenta som standard. Text är alltid helt ogenomskinlig så att den är lätt att läsa.

![En filterruta med genomskinlig bakgrund.](/tableau/current/sv-se/pro/desktop/sv-se/Img/format_transparent_example.png)

Om ett flytande objekt fortsätter att visa en färg kontrollerar du följande inställningar på objekt- och arbetsbladnivå:

- Välj objektet, klicka på bakgrundsfärgen på fliken Layout och välj Inget.
- Klicka på menyn Formatera och välj Förklaringar, Filter, Framhävningar eller Parametrar. Välj sedan Skuggning > Inget i rutan Formatera till vänster.
    
    ![Formateringsalternativ för bakgrundsfärg.](/tableau/current/sv-se/pro/desktop/sv-se/Img/format_transparent_shading.png)

Mer information finns i [Formatera på arbetsbladsnivå](https://help.tableau.com/current/pro/desktop/sv-se/formatting_worksheet.htm).

## Andra artiklar i det här avsnittet