---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7b5e422a394dba30fc8e63a8661b1fc8c9f3cb2b6f6f8442397582846b39b7a4
title: "Steg 7: Skapa en berättelse att presentera"
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/guides/get-started-tutorial/get-started-tutorial-story.md
canonical_url: https://help.tableau.com/current/guides/get-started-tutorial/sv-se/get-started-tutorial-story.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 18f2badc18bec6575e7adacf908b2590e52f011726a9e8eee670dfb1c973d081
description: "Tutorial step 7: build a story to present your data discovery process."
---
[Hoppa till huvudinnehåll](#main-content)

# Steg 7: Skapa en berättelse att presentera

Du vill dela dina resultat med det större teamet. Tillsammans kan ditt team omvärdera säljmaskiner i North Carolina.

Istället för att gissa vilka viktiga insikter ditt team är intresserade av och inkludera dem i en presentation bestämmer du dig för att skapa en berättelse i Tableau. Detta gör att du kan vägleda tittarna genom din dataidentifieringsprocess och du kan utforska data interaktivt för att svara på eventuella frågor som uppstår under presentationen.

## Skapa din första berättelse

Berättelser i Tableau är nästan som bildspel. Varje berättelsepunkt kan betraktas som en fristående bild i en presentation. Till skillnad från instrumentpaneler kan enskilda berättelsepunkter visa samma visualisering eller instrumentpanel fast med egna, oberoende tillstånd. Är du inte säker på vad det innebär? Följ anvisningarna nedan så blir det snart tydligt för dig.

Du börjar med en översikt för presentationen.

1. Klicka på knappen **Ny berättelse**.
![Ikon för ny berättelse](/tableau/current/sv-se/guides/get-started-tutorial/sv-se/Img/gs_Story1.png)

En tom arbetsyta visas med texten: ”Dra ett ark hit”. Här skapar du din första berättelse.

Tomma berättelser ser ut som tomma instrumentpaneler. Och liksom en instrumentpanel kan du dra över arbetsblad för att presentera dem. I en berättelse kan du också dra in instrumentpaneler i presentationen.

5. I rutan **Berättelse** till vänster drar du arbetsbladet **Försäljning i söder** till vyn.
6. Lägg till en bildtext, t.ex. ”Försäljning och vinst per år”, genom att redigera texten i den grå rutan ovanför arbetsbladet.
    
    ![Arket Försäljning i söder visas i en berättelse](/tableau/current/sv-se/guides/get-started-tutorial/sv-se/Img/gs_Story2.png)

Denna berättelsepunkt är ett bra sätt för att låta tittarna bekanta sig med dina data.

Men du vill berätta en historia om att sälja maskiner i North Carolina, så vi fokuserar på den informationen.

## Framhäv maskinförsäljning

För att få in maskiner i bilden kan du utnyttja filtret Underkategori som ingår i ditt stapeldiagrammet Försäljning i söder.

1. Du kan duplicera den första berättelsepunkten genom att klicka på **Duplicera** i rutan **Berättelse** under Ny berättelsepunkt.
    
    Fortsätt arbeta där du slutade, men tänk på att din första berättelse kommer att vara exakt som du lämnade den. I den här nya berättelsepunkten kan du ändra filter och andra interaktiva egenskaper utan att den första berättelsepunkten eller den underliggande visualiseringen ändras.
2. Eftersom du vet att du berättar en historia om maskiner rensar du markeringen för **(Alla)** i underkategorifiltret och väljer sedan **Maskiner**.
    
    Nu kan dina tittare snabbt identifiera försäljningen och vinsten av maskiner per år.
3. Lägg till en bildtext för att understryka vad dina tittare ser, till exempel ”Maskinförsäljning och vinst per år”.
    
    ![En berättelse som inkluderar försäljningsbladet i söder och filtreras för maskiner](/tableau/current/sv-se/guides/get-started-tutorial/sv-se/Img/gs_Story4.png)
    
    Du har lyckats flytta fokus till maskiner, men du ser att något är konstigt. I denna vy kan du inte peka ut vilken delstat som bidrar till förlusten.
    
    Du kommer att hantera detta i din nästa berättelse genom att introducera din karta.
    
    Läs mer: Vad är det för miniverktygsfält som visas bredvid berättelsens rubrik?
    
    När du dragit din första berättelsepunkt till arbetsytan och för muspekaren över navigeringsområdet visas verktygsfältet för berättelsen ![Ikoner som visas när du för muspekaren över bildtexter](/tableau/current/sv-se/guides/get-started-tutorial/sv-se/Img/gs_story_toolbar.png) brevid berättelsepunktens bildtext. Använd den för att återställa ändringar, tillämpa uppdateringar på en berättelsepunkt, ta bort en berättelsepunkt eller skapa en ny berättelsepunkt av den aktuella anpassade. Alla alternativ är tillgängliga när du har utfört en ändring i berättelsen. Annars är endast alternativet Ta bort tillgängligt.

Granska ditt arbete! Titta på ”Skapa din första berättelsepunkt” och ”Framhäv försäljning av maskiner” i praktiken.

_Klicka på bilden för att spela upp igen_  

**Obs!** Det är inte säkert att alla detaljer i gif-bilden stämmer exakt överens med det som visas på din skärm.

## Kom till saken

Faktum är att maskiner i North Carolina förlorar pengar för ditt företag. Du upptäckte detta i instrumentpanelen som du skapade. Om du tittar på den totala försäljningen och vinst per år visar det inte bara denna punkt, men regional vinst kan.

1. Välj **Tom** i fönstret **Berättelse** om du vill lägga till en ny tom berättelsepunkt. Dra sedan instrumentpanelen **Regional försäljning och vinst** till arbetsytan.
    
    Detta ger tittarna ett nytt perspektiv på dina data: Negativ vinst fångar blicken.

![En berättelse som använder instrumentpanelen för Regional försäljning och vinst](/tableau/current/sv-se/guides/get-started-tutorial/sv-se/Img/gs_Story6.png)

3. Lägg till en bildtext, t.ex. ”Dåligt presterande objekt i söder”.

Starta med en duplicerad berättelsepunkt för att begränsa dina resultat till endast North Carolina.

1. Välj **Duplicera** för att skapa en annan berättelsepunkt med instrumentpanelen för Regional vinst.
2. Välj **North Carolina** på kartan och notera att stapeldiagrammet uppdateras automatiskt.
3. Välj Alla på filterkortet År för orderdatum.
4. Lägg till en bildtext, till exempel ”Vinst i North Carolina, 2022–2025”.

Nu kan du vägleda tittarna genom vinstförändringar per år i North Carolina. För att göra detta skapar du fyra berättelsepunkter:

1. Välj **Duplicera** för att börja med din kontrollpanel för regional vinst med fokus på North Carolina.
2. Klicka på höger pilknapp så att **2022** visas i filtret År för orderdatum.
3. Lägg till en bildtext, till exempel ”Vinst i North Carolina, 2022” och klicka sedan på **Duplicera**.
4. Upprepa steg 2 och 3 för åren 2023, 2024 och 2025.

Nu får läsarna en uppfattning om vilka produkter som introducerades på marknaden för North Carolina och när och hur dåligt de presterade.

Granska ditt arbete! Titta på ”Kom till saken” i praktiken.

_Klicka på bilden för att spela upp igen_  

**Obs!** Det är inte säkert att alla detaljer i gif-bilden stämmer exakt överens med det som visas på din skärm.

## Avslutande detaljerna

Du vill beskriva dina resultat i den här berättelsepunkten, som fokuserar på data från 2025. Vi lägger till fler detaljer än bara en bildtext.

1. I den vänstra rutan väljer du **Dra för att lägga till text** och drar den till vyn.
2. Ange en beskrivning för din instrumentpanel som berör de dåliga resultaten för maskiner i North Carolina, till exempel ”Nylansering av maskiner på marknaden i North Carolina 2025 resulterade i stora ekonomiska förluster”.
    
    För en mer dramatisk effekt kan du föra muspekaren över Maskiner på försäljningen i stapeldiagrammet Söder när du presenterar för att visa ett användbart verktygstips: förlusten av nästan 4 000 USD.
    
    ![Instrumentpanelen för regional försäljning och vinst med texten ”Introduktion av maskiner på marknaden för North Carolina i 2021 resulterade i att vi förlorade en stor summa pengar”.](/tableau/current/sv-se/guides/get-started-tutorial/sv-se/Img/gs_Story9.png)

Och nu i den sista bilden går du in på detaljerna.

4. Klicka på **Tom** i fönstret **Berättelse**.
5. Dra **Stapeldiagram med negativ vinst** till vyn från fönstret **Berättelse**.
6. I filterkortet **År för orderdatum** begränsar du vyn till endast **2025**.
    
    Du kan nu enkelt se att förlusten av maskinvinster endast kommer från Burlington, North Carolina.
7. Högerklicka på **Burlington-**markeringen (fältet) och välj **Kommentera** > **Markering**.
8. I dialogrutan Redigera kommentar som visas tar du bort utfyllnadstexten och skriver: ”Maskiner i Burlington förlorade nästan 4 000 USD under 2025”.
9. Klicka på **OK**.
10. I vyn klickar du på kommentaren och drar den för att justera var den ska visas.
11. Ge berättelsen en bildtext: ”Var förlorar vi maskinvinster i North Carolina?”
12. Dubbelklicka på fliken **Berättelse 1** och byt namn på din berättelse till ”Förbättra vinsten i söder”.
13. Granska din berättelse genom att välja **Fönster** > **Presentationsläge**.

Läs mer: Anpassa till storlek.

Vad gör de där rullningslisterna på höger sida eller längst ned på instrumentpanelens berättelse när du är i presentationsläge?

![En berättelse som har horisontella och vertikala rullningslister](/tableau/current/sv-se/guides/get-started-tutorial/sv-se/Img/gs_Story7.png)

Din instrumentpanel verkar inte passa presentationen så bra. Det är irriterande. Tryck på **Esc**\-tangenten för att stänga presentationen och välj sedan arket **Regional försäljning och vinst** längst ned i din arbetsbok.

I den vänstra rutan under **Instrumentpanel** ändrar du valet i listrutan **Storlek** till **Justera för Förbättra vinsten i söder**. Detta kommer att storleksanpassa instrumentpanelen automatiskt för optimal visning av berättelse.

![Menyn i Instrumentpanelen används för att ändra storleken på instrumentpanelen](/tableau/current/sv-se/guides/get-started-tutorial/sv-se/Img/gs_Story10.png)

Välj **Justera för att förbättra vinsten i söder** och gå sedan tillbaka till presentationsläget. Instrumentpanelen passar bra.

Granska ditt arbete! Titta på ”Avslutande detaljer” i praktiken.

_Klicka på bilden för att spela upp igen_  

**Obs!** Det är inte säkert att alla detaljer i gif-bilden stämmer exakt överens med det som visas på din skärm.

## Efter att du presenterat

Din presentation gick mycket bra. Teamet är övertygat om att det går att öka vinsten i Burlington, North Carolina. Och de är nyfikna på varför maskinerna gjorde ett så dåligt resultat från början. Din chef är överlycklig. Du har inte bara identifierat ett sätt att hantera negativ vinst, du har även fått teamet att ställa frågor om sina data.

För att de ska komma ihåg lektionerna ber din chef dig att skicka ett dokument till ditt team med dina resultat via e-post. Det är bra att du vet hur du delar dina visualiseringar med Tableau Server och Tableau Public.

Fortsätt att [Steg 8: Dela dina resultat](https://help.tableau.com/current/guides/get-started-tutorial/sv-se/get-started-tutorial-share.htm).