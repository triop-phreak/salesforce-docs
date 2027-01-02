---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: de5aab2abfda6dde252e5c6600317e49c2ac00030dfc8ebfda08465515113ddd
title: Skapa ett stapeldiagram
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/buildexamples_bar.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/buildexamples_bar.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9bc674f809213acc483fc004c43a5bb4e7921c4f484119cc7ab1185b8558dbee
description: Build a bar chart to compare data across categories using dimensions and measures on shelves.
---
[Hoppa till huvudinnehåll](#main-content)

# Skapa ett stapeldiagram

Använd stapeldiagram för att jämföra data mellan kategorier. Du skapar ett stapeldiagram genom att placera en dimension på hyllan Rader och ett mätvärde på hyllan Kolumner eller vice versa.

Ett stapeldiagram använder markeringstypen Stapel. Tableau väljer denna markeringstyp när datavyn matchar en av de två fältarrangemang som visas längre fram. Du kan lägga till ytterligare fält i dessa hyllor. Mer information om markeringstypen Stapel finns i [Stapelmarkering](https://help.tableau.com/current/public/desktop/sv-se/viewparts_marks_marktypes.htm#BarMark).

<table align="center" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><b>Skapar vertikala staplar</b></td><td><b>Skapar horisontella staplar</b></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/dataview_examples_bar1a.png" alt="Mätvärdet Kategori på hyllan Kolumner och mätvärdet Summa av vinst på hyllan Rader."></td><td><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/dataview_examples_bar1b.png" alt="Mätvärdet Summa av vinst på hyllan Kolumner och mätvärdet Kategori på hyllan Rader."></td></tr></tbody></table>

Följ de här stegen för att skapa ett stapeldiagram som visar den totala försäljningen under en fyraårsperiod:

**Obs!** I slutet av proceduren finns ett extra steg du kan utföra för att visa totalsummor längst upp i staplarna.

1. Anslut till Urval – Superstore\-datakällan (om det behövs kan du ladda ner den från [Tableau Public-sidan med exempeldata](https://public.tableau.com/app/learn/sample-data)).
2. Dra dimensionen Orderdatum till Kolumner och dra mätvärdet Försäljning till Rader.

Observera att data aggregeras efter år och kolumnrubriker visas. Mätvärdet Försäljning aggregeras som en summa och en axel skapas samtidigt som kolumnrubrikerna flyttas längst ned i vyn. Tableau använder Rad som markeringstyp eftersom du har lagt till datumdimensionen.

![Ett linjediagram som visar den uppåtgående trenden i försäljningen.](/tableau/current/sv-se/public/desktop/sv-se/Img/bar_1.png)

5. På kortet **Markeringar**, välj Stapel från listrutan.

![Menyalternativet för stapeldiagram på kortet Markeringar.](/tableau/current/sv-se/public/desktop/sv-se/Img/bar_2.png)

Vyn ändras till ett stapeldiagram.

![Ett stapeldiagram som visar den årliga försäljningen från 2011 till 2014.](/tableau/current/sv-se/public/desktop/sv-se/Img/bar_3.png)

Markeringarna (som i detta fall är staplar) är vertikala eftersom axeln är vertikal. Längden på varje markering representerar försäljningssumman för det året. De faktiska siffrorna du ser här kanske inte matchar de siffror du ser – exempeldata ändras ibland.

![Ett verktygstips som visar år och total försäljning för den valda stapeln.](/tableau/current/sv-se/public/desktop/sv-se/Img/bar_4.png)

11. Dra dimensionen Sändningstyp till Färg på kortet **Markeringar**.

Vyn visar hur olika leveranssätt har bidragit till den totala försäljningen över tid. Förhållandena har ett enhetligt utseende för varje år.

![Ett staplat stapeldiagram som visar försäljning efter sändningstyp och år.](/tableau/current/sv-se/public/desktop/sv-se/Img/bar_21.png)

14. Dra dimensionen Region till Rader och släpp den till vänster om Försäljningför att producera flera axlar för försäljning per region.

![Ett staplat stapeldiagram som visar försäljning efter region och år.](/tableau/current/sv-se/public/desktop/sv-se/Img/bar_22.png)

16. Om du bara vill visa data i den västra regionen kan du filtrera bort de andra regionerna. För att göra detta drar du dimensionen Region igen, denna gång från rutan Data till hyllan Filter.

![Rutan Data, hyllan Sidor, hyllan Filter och kortet Markeringar.](/tableau/current/sv-se/public/desktop/sv-se/Img/bar_23.png)

18. I dialogrutan Filter \[Region\] avmarkerar du kryssrutorna Centrala, Östra och Södra och klickar sedan på OK.

![Ett staplat stapeldiagram som visar försäljning efter sändningstyp och år för den västra regionen.](/tableau/current/sv-se/public/desktop/sv-se/Img/bar_25.png)

Den här vyn ger dig en inblick i dina data, till exempel hur leveranssättet har förändrats i väst under fyraårsperioden.

## Ett steg längre: Lägg till summor i staplade fält

Ibland är det lika enkelt att lägga till summor längst upp på staplarna i ett diagram som att klicka på ikonen Visa etiketter i verktygsfältet. Men när staplarna är uppdelade efter färg eller storlek, skulle varje enskilt segment etiketteras, snarare än stapelns summa. Med några få steg kan du lägga till en etikett för totalsumma längst upp i varje stapel även om staplarna är uppdelade. I nästa procedur kommer du tekniskt sett att lägga till en referenslinje. Men genom att konfigurera ”raden” på ett visst sätt får du de etiketter du vill ha.

1. Från rutan Analys drar du en Referenslinje i vyn och släpper den på Cell.
    
    ![Rutan Analys som visar alternativet för att lägga till en anpassad referenslinje.](/tableau/current/sv-se/public/desktop/sv-se/Img/bar_26.png)
2. I dialogrutan anger du aggregeringen för SUM(Försäljning) som Summa, anger Etikett som Värde och anger Linje under Formatering som Ingen:
    
    ![Dialogruta för att redigera referenslinje, band eller ruta för ett diagram.](/tableau/current/sv-se/public/desktop/sv-se/Img/bar_27.png)
    
    Klicka sedan på OK för att stänga dialogrutan Redigera referenslinje, band eller ruta.

Vyn har nu valutasummor längst upp i varje stapel.

![Ett staplat stapeldiagram som visar försäljningen i den västra regionen efter år.](/tableau/current/sv-se/public/desktop/sv-se/Img/bar_28.png)

Du kan behöva justera vyn för att det ska se rätt ut. Om staplarna är för smala trunkeras siffrorna. För att åtgärda detta trycker du på Ctrl + Höger på tangentbordet för att göra staplarna bredare. Om du vill centrera totalsummorna över staplarna – som standard är de vänsterjusterade – gör du följande:

6. Högerklicka på någon av summorna i stapeldiagrammet och välj Format.
7. I fönstret Format, i området Etikett för refererenslinje öppnar du kontrollen Justering och väljer alternativet Centrera för horisontell justering:
    
    ![Dialogruta för att formatera en referenslinje och ange anpassad justering för referenslinjens etiketter.](/tableau/current/sv-se/public/desktop/sv-se/Img/bar_29.png)

## Andra resurser

[Skapa ett grupperat stapeldiagram](http://kb.tableau.com/articles/howto/creation-of-a-grouped-bar-chart?lang=sv-se): En kunskapsbasartikel med inbäddade videofilmer som beskriver hur du skapar grupperade stapeldiagram, som även kallas sida vid sida-stapeldiagram.