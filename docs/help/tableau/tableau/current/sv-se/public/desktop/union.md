---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 74757cb94708f69b719521ac46611273df90da73daed33f91dfeb41632480543
title: Förena dina data
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/union.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/union.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 96f5baafbf2ce6f63747194a6550cca9f62eee399efd333f54775853d9dd0d1d
description: Union tables to append rows from one table to another in Tableau.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Förena dina data

Du kan förena dina data för att kombinera två eller flera tabeller genom att lägga till värden (rader) från en tabell till en annan.För att förena dina data i Tableau-datakällan måste tabellerna komma från samma anslutning.

## Kopplingar som stöds

Om datakällan har stöd för förening visas alternativet Ny förening i den vänstra rutan på sidan Datakälla efter att du har anslutit till dina data.Kopplingar som stöds kan variera mellan Tableau Desktop, Tableau Server och Tableau Cloud.

![Rutan Anslutningar med ikonen för ny förening markerad.](/tableau/current/sv-se/public/desktop/sv-se/Img/union_new_union.png)

För bästa resultat måste tabellerna som du kombinerar med en förening använda samma struktur. Detta innebär att varje tabell måste ha samma antal fält samt relaterade fält måste ha matchande fältnamn och datatyper.

Som exempel har du följande information om kundinköp lagrad i tre tabeller, separerade per månad.Tabellnamnen är ”maj 2016”, ”juni 2016” och ”juli 2016”.

<table><tbody><tr><td><p><b>Maj 2016</b></p><table class="table--plain"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Dag</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Kund</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Köp</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Typ</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ffdab9;">4</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ffdab9;">Fil</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ffdab9;">5</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #ffdab9;">Kredit</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ffdab9;">10</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ffdab9;">Chris</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ffdab9;">6</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #ffdab9;">Kredit</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #ffdab9;">28</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #ffdab9;">Juan</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #ffdab9;">1</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="background-color: #ffdab9;">Kredit</td></tr></tbody></table></td><td><p><b>Juni 2016</b></p><table class="table--plain"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Dag</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Kund</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Köp</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Typ</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #b0e0e6;">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #b0e0e6;">Lisa</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #b0e0e6;">3</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b0e0e6;">Kredit</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #b0e0e6;">28</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #b0e0e6;">Isaac</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #b0e0e6;">4</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b0e0e6;">Kontanter</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #b0e0e6;">28</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #b0e0e6;">Sam</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #b0e0e6;">2</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="background-color: #b0e0e6;">Kredit</td></tr></tbody></table></td><td><p><b>Juli 2016</b></p><table class="table--plain"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Dag</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Kund</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Köp</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Typ</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #dcdcdc;">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #dcdcdc;">Mario</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #dcdcdc;">2</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #dcdcdc;">Kredit</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #dcdcdc;">15</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #dcdcdc;">Wei</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #dcdcdc;">1</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #dcdcdc;">Kontanter</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #dcdcdc;">21</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #dcdcdc;">Jim</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #dcdcdc;">7</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="background-color: #dcdcdc;">Kontanter</td></tr></tbody></table></td></tr></tbody></table>

En förening av dessa tabeller skapar följande enstaka tabell som innehåller alla rader från alla tabeller.

**Förena**

| Dag | Kund | Köp | Typ |
| --- | --- | --- | --- |
| 4 | Fil | 5 | Kredit |
| 10 | Chris | 6 | Kredit |
| 28 | Juan | 1 | Kredit |
| 1 | Lisa | 3 | Kredit |
| 28 | Isaac | 4 | Kontanter |
| 28 | Sam | 2 | Kredit |
| 2 | Mario | 2 | Kredit |
| 15 | Wei | 1 | Kontanter |
| 21 | Jim | 7 | Kontanter |

## Förena tabeller manuellt

Använd den här metoden för att manuellt förena enskilda tabeller.Den här metoden låter dig dra enskilda tabeller från den vänstra rutan på sidan Datakälla till dialogrutan Förening.

### Så förenar du tabeller manuellt

1. Dubbelklicka på Ny förening, På sidan Datakälla, för att konfigurera föreningen.
    
    ![Under en lista med blad är ikonen för ny förening (en tabell med ett kugghjul) markerad.](/tableau/current/sv-se/public/desktop/sv-se/Img/union_union_new.png)
2. Dra en tabell från den vänstra rutan till dialogrutan Förening.
    
    ![En markör som drar en tabell till rutan Anslutning i dialogrutan Förening.](/tableau/current/sv-se/public/desktop/sv-se/Img/union_union_firsttable.png)
3. Välj en annan tabell från den vänstra rutan och dra den direkt under den första tabellen.
    
    ![En markör som drar en andra tabell till rutan Anslutning i dialogrutan Förening.](/tableau/current/sv-se/public/desktop/sv-se/Img/union_union_multipletables.png)
    
    **Tips:** För att samtidigt lägga till flera tabeller i en förening samtidigt kan du trycka på **Skift** eller **Ctrl** (**Skift** eller **Kommando** på en Mac) och sedan välja de tabeller du vill förena i den vänstra rutan. Dra dem sedan direkt under den första tabellen.
4. Klicka på Tillämpa eller OK för att förena.

## Förena tabeller med jokerteckensökning (Tableau Desktop)

Använd den här metoden för att ställa in sökkriterier för att automatiskt inkludera tabeller i föreningen.Använd jokertecknet – en asterisk (\*) – för att matcha en sekvens eller ett mönster med tecken i namnen på arbetsböcker och arbetsblad i Excel, Google Kalkylark, textfiler, -JSON, .pdf och databastabeller.

När du arbetar med Excel, textfildata, JSON-filer och .pdf-fildata kan du även använda den här metoden för att förena filer över olika mappar och arbetsblad över olika arbetsböcker.Sökningen omfattar den valda anslutningen.Anslutningen och tabellerna som är tillgängliga i en anslutning visas i den vänstra rutan på sidan Datakälla.

### Förena tabeller med en jokerteckensökning

1. Dubbelklicka på Ny förening, På sidan Datakälla, för att konfigurera föreningen.
    
    ![Under en lista med blad är ikonen för ny förening (en tabell med ett kugghjul) markerad.](/tableau/current/sv-se/public/desktop/sv-se/Img/union_union_new.png)
2. Klicka på Jokertecken (automatiskt) i dialogrutan Förening.
    
    ![Dialogrutan Förening med Jokertecken (automatiskt) markerat.](/tableau/current/sv-se/public/desktop/sv-se/Img/union_pattern_new.png)
3. Ange sökkriterierna som du vill att Tableau ska använda för att hitta tabeller som ska ingå i förening.
    
    ![Dialogrutan Förening med en konfiguration att inkludera blad med jokerteckenmatchningar för 2016.](/tableau/current/sv-se/public/desktop/sv-se/Img/union_pattern_pattern.png)
    
    Du kan till exempel ange **\*2016** i textrutan Inkludera för att förena tabeller i Excel-arbetsblad som slutar med ”2016” i namnen.Sökkriterier som detta kommer att resultera i föreningen av maj2016-, juni2016- och juli2016-tabeller (Excel-arbetsblad), från den valda anslutningen.I det här fallet har anslutningen namnet Försäljning. Anslutningen som skapades för Excel-arbetsboken, och som innehåller de arbetsblad du ville ha, fanns i katalogen kvartal\_3, i katalogen försäljning (t.ex. Z:\\försäljning\\kvartal\_3).
4. Klicka på Tillämpa eller OK för att förena.

### Utöka sökningen för att hitta mer Excel-, text-, JSON- och .pdf-data

De tabeller som inledande var tillgängliga för förening omfattas nu i den anslutning du har valt.Om du vill förena fler tabeller som finns utanför den aktuella katalogen (för Excel-, text-, JSON- och .pdf-filer) eller i en annan arbetsbok (för Excel-arbetsblad), ska du markera en eller båda kryssrutorna i dialogrutan Förening, för att utöka din sökning.

Du kanske till exempel vill förenaallaExcel-arbetsblad som slutar med ”2016” i namnet och befinner sig utanför den aktuella katalogen.Den inledande anslutningen görs till en Excel-arbetsbok som finns i samma katalog som i exemplet ovan, Z:\\försäljning\\kvartal\_3.

![Dialogrutan Förening som visar konfigurationsalternativ för jokerteckenmatchningar.](/tableau/current/sv-se/public/desktop/sv-se/Img/union_pattern_pattern_expand.png)

- **Inkludera:** Om du anger **\*2016** i textrutan Inkludera, och lämnar återstående sökkriterier i dialogrutan vid dess standardvärden, letar Tableau i den aktuella katalogen efter alla Excel-arbetsblad som slutar med ”2016” i namnet.
    
    I diagrammet nedan representerar det gulmarkerade objektet den aktuella platsen. Det vill säga Excel-arbetsboken som du skapade en anslutning till i ”kvartal\_3”.Den gröna rutan representerar de tabeller som hör till arbetsböcker och blad som är förenade som ett resultat av dessa sökkriterier.
    
    ![En bild på en filstruktur.Två filer är markerade.](/tableau/current/sv-se/public/desktop/sv-se/Img/union_pattern_default.png)
- **Inkludera + utöka sökningar till underkataloger:** Om du anger **\*2016** i textrutan Inkludera och markerar kryssrutan Utöka sökning till underkataloger, gör Tableau följande:
    
    - Letar, i den aktuella katalogen, efter alla Excel-arbetsblad som slutar med ”2016” i namnet.
    - Letar efter ytterligare Excel-arbetsblad som slutar med ”2016” i namnet och som finns i Excel-arbetsböcker i underkataloger till katalogen ”kvartal\_3”.
    
    I diagrammet nedan representerar det gulmarkerade objektet den aktuella platsen. Det vill säga Excel-arbetsboken som du skapade en anslutning till i katalogen ”kvartal\_3”.Den gröna rutan representerar de tabeller som hör till arbetsböcker och arbetsblad som är förenade som ett resultat av dessa sökkriterier.
    
    ![En bild på en filstruktur.Alla filer under kvartal 3 är markerade.](/tableau/current/sv-se/public/desktop/sv-se/Img/union_pattern_subfolders.png)
- **Inkludera + utöka sökningar till överordnade kataloger:** Om du anger **\*2016** i textrutan Inkludera och markerar kryssrutan Utöka sökning till överordnade kataloger, gör Tableau följande:
    
    - Letar, i den aktuella katalogen vid namn ”kvartal\_3”, efter alla Excel-arbetsblad som slutar med ”2016” i namnet.
    - Letar efter ytterligare Excel-arbetsblad som slutar med ”2016” i namnet och som finns i parallella kataloger till katalogen ”kvartal\_3”.I det här exemplet är ”kvartal\_4” den parallella katalogen.
    
    I diagrammet nedan representerar det gulmarkerade objektet den aktuella platsen. Det vill säga Excel-arbetsboken som du skapade en anslutning till i katalogen ”kvartal\_3”.De gröna rutorna representerar de tabeller som hör till arbetsboken och arbetsbladen som är förenade som ett resultat av dessa sökkriterier.
    
    ![En bild på en filstruktur.Två filer under kvartal 3 är markerade och en fil under kvartal 4 är vald.](/tableau/current/sv-se/public/desktop/sv-se/Img/union_pattern_parent.png)

- **Inkludera + utöka sökning till underkataloger + utöka sökning till överordnad katalog:** Om du anger **\*2016** i textrutan Inkludera och markerar både kryssrutorna Utöka sökning till underkataloger och Utöka sökning till överordnad katalog, gör Tableau följande:
    
    - Letar, i den aktuella katalogen vid namn ”kvartal\_3”, efter alla Excel-arbetsblad som slutar med ”2016” i namnet.
    - Letar efter ytterligare Excel-arbetsböcker som finns i underkatalogerna till den aktuella katalogen ”kvartal\_3”.
    
    - Letar efter ytterligare Excel-arbetsböcker som finns i parallella kataloger och underkataloger i katalogen ”kvartal\_3”.I det här exemplet är ”kvartal\_4” den parallella katalogen.
    
    I diagrammet nedan representerar det gulmarkerade objektet den aktuella platsen. Det vill säga Excel-arbetsboken som du skapade en anslutning till.Den gröna rutan representerar de tabeller som hör till arbetsboken och arbetsbladen som är förenade som ett resultat av dessa sökkriterier.
    
    ![En bild på en filstruktur.Alla filer under kvartal 3 och 4 är markerade.](/tableau/current/sv-se/public/desktop/sv-se/Img/union_pattern_subfolders_parent.png)

**Obs!** När du arbetar med Excel-data inkluderar jokerteckensökning namngivna intervall men exkluderar tabeller som hittats av Datatolken.

## Byt namn på, ändra eller ta bort föreningar

Utför grundläggande föreningar direkt på arbetsytan på sidan Datakälla.

Så byter du namn på ett förening

1. Dubbelklicka på den logiska tabellen som innehåller förenade fysiska tabeller.
2. Dubbelklicka på föreningstabellen på det fysiska lagrets arbetsyta.
3. Ange ett nytt namn på föreningen.
    
    ![En markör har markerat tabellnamnet, så det kan ändras.](/tableau/current/sv-se/public/desktop/sv-se/Img/union_union_rename.png)

Så lägger du till eller tar bort tabeller i föreningen

1. Dubbelklicka på den logiska tabellen som innehåller förenade fysiska tabeller.
2. Klicka på föreningens listrutemeny och välj sedan **Redigera förening**.
3. Du kan dra ytterligare tabeller som du vill förena från den vänstra rutan. Alternativt kan du hovra över en tabell till ikonen ta bort visas och sedan klicka på den för att ta bort tabellen.
    
    ![En lista över tabeller i en förening visas.Markören pekar på ikonen för borttagning bredvid maj 2016.](/tableau/current/sv-se/public/desktop/sv-se/Img/union_union_customize.png)
4. Klicka på Verkställ eller OK för att slutföra uppgiften.

Så tar du bort en förening

- Dubbelklicka på den logiska tabellen som innehåller förenade fysiska tabeller och klicka sedan på föreningens listrutemeny och välj **Ta bort**.
    
    ![Listrutemenyn bredvid Köp visar en lista med alternativ.Alternativet Ta bort är markerat.](/tableau/current/sv-se/public/desktop/sv-se/Img/union_union_remove.png)

## Matchande fältnamn eller fältordning

Tabeller i en förening kombineras med matchande fältnamn.När du arbetar med Excel, Google Kalkylark, textfiler, JSON-filer eller .pdf-fildata och det inte finns några matchande fältnamn (eller om dina tabeller inte innehåller kolumnrubriker), kan Tableau kombinera tabeller baserat på ordningen på fälten i den underliggande datan genom att skapa föreningen och sedan välja alternativet **Generera fältnamn automatiskt** i föreningens listrutemeny.

![Listrutemenyn bredvid Köp visar en lista med alternativ.Alternativet Generera fältnamn automatiskt är markerat.](/tableau/current/sv-se/public/desktop/sv-se/Img/union_union_generatefieldnames.png)

## Metadata om föreningar

När du har skapat en förening genereras ytterligare fält om den och läggs till i rutnätet.De nya fälten erbjuder information om var de ursprungliga värdena i föreningen kommer från, inklusive blad- och tabellnamn.Dessa fält är användbara när unik information som är avgörande för analysen är inbäddad i ark- eller tabellnamnet.

Tabellerna som används i exemplet ovan har till exempel unik månads- och årsinformation lagrad i tabellnamnet, istället för i själva datan.I det här fallet kan du använda fältet Tabellnamn som genereras av föreningen för att komma åt den här information och använda den i analysen.

![En tabell med en närbild av kolumnerna Blad och Tabellnamn.](/tableau/current/sv-se/public/desktop/sv-se/Img/union_metadata.png)

Om ett namngivet intervall används i en förening visas null-värden under fältet **Blad**.

**Obs!** Du kan använda fälten som genereras av en förening, såsom **Blad** eller **Tabellnamn**, som kopplingsnycklar.Du kan använda en förenad tabell i en koppling med en annan tabell eller förenad tabell.

## Slå samman fält som inte matchar i föreningen

När fältnamnen i föreningen inte matchar innehåller fält i föreningen null-värden.Du kan slå samman fälten som inte matchar till ett enda fält med hjälp av alternativet Slå samman, vilket tar bort null-värdena.När du använder alternativet Slå samman ersätts de ursprungliga fälten av ett nytt fält som visar det första icke null-värdet för varje rad i fälten som inte matchar.

Du kan även skapa din egen beräkning eller, om möjligt, modifiera de underliggande data för att kombinera fälten som inte matchar.

Anta till exempel att en fjärde tabell, ”Augusti2016”, läggs till i underliggande data.Istället för det standardiserade fältnamnet ”Kund” innehåller den en förkortad version som heter ”Ku”.

<table><tbody><tr><td><b>Augusti 2016</b><table class="table--plain"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Dag</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Anp.</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Köp</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Typ</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">7</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Maria</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Kredit</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">9</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Kathy</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Kredit</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">18</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Vijay</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">7</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Kontanter</td></tr></tbody></table></td></tr></tbody></table>

En förening av dessa tabeller skapar en enda tabell som innehåller alla rader från tabellerna med flera null-värden.Du kan använda alternativet Slå samman för att kombinera de relaterade kundfälten till ett enda fält.

<table><tbody><tr><td><p><b>Förening</b> (med null-värden)</p><table class="table--plain"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Dag</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="background-color: #b4c8b3;">Kund</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Köp</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Typ</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" style="background-color: #b4c8b3;">Anp.</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Fil</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">5</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Kredit</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">null</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Chris</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">6</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Kredit</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">null</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">28</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Juan</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Kredit</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">null</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Lisa</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Kredit</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">null</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">28</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Isaac</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Kontanter</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">null</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">28</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Sam</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Kredit</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">null</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Mario</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Kredit</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">null</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">15</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Wei</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Kontanter</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">null</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">21</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Jim</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">7</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Kontanter</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">null</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">7</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #b4c8b3;">null</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Kredit</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Maria</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">9</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #b4c8b3;">null</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Kredit</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Kathy</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">18</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #b4c8b3;">null</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">7</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Kontanter</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Vijay</td></tr></tbody></table></td><td><p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p><p><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/union_arrow.png" alt="En tjock pil som pekar åt höger."></p></td><td><p><b>Förening</b> (med kolumner som har slagits samman)</p><table class="table--plain"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Dag</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Köp</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Typ</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" style="background-color: #b4c8b3;">Kund, Ku.</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">5</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Kredit</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Fil</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">6</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Kredit</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Chris</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">28</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Kredit</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Juan</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Kredit</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Lisa</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">28</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Kontanter</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Isaac</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">28</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Kredit</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Sam</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Kredit</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Mario</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">15</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Kontanter</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Wei</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">21</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">7</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Kontanter</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Jim</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">7</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Kredit</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Maria</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">9</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Kredit</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Kathy</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">18</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">7</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Kontanter</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="background-color: #b4c8b3;">Vijay</td></tr></tbody></table></td></tr></tbody></table>

Efter att du har slagit samman fält kan du använda fältet som genereras i en pivot eller delning. Alternativt kan du använda fältet som en kopplingsnyckel.Du kan också ändra datatypen för fältet som genereras från en sammanslagning.

Så slår du samman fält som inte matchar

1. Välj två eller flera kolumner i rutnätet.
2. Klicka på kolumnens listrutepil och välj sedan **Slå samman fält som inte matchar**.

Så tar du bort en sammanslagning

- Klicka på kolumnens listrutepil i det sammanslagna fältet och välj **Ta bort sammanslagning**.

## Kortfattat: arbeta med föreningar

### Tableau Desktop och webbredigering (Tableau Cloud och Tableau Server)

- Ett förenad tabell kan användas i en koppling.
- Ett förenad tabell kan användas i en koppling med en annan förenad tabell.
- Fälten som genereras av en förening, Blad och Tabellnamn, kan användas som kopplingsnyckel.
- Om ett namngivet intervall används i en förening visas null-värden under fältet Blad.
- Fältet som genereras från en sammanslagning kan användas i en pivot.
- Fältet som genereras från en sammanslagning kan användas som en kopplingsnyckel.
- Datatypen för fältet som genereras från en sammanslagning kan ändras.
- föreningstabeller från samma anslutning.Man kan alltså inte förena tabeller från olika databaser.

### Endast Tableau Desktop

- När du arbetar med Excel-data inkluderar jokerteckensökning namngivna intervall men exkluderar tabeller som hittats av Datatolken.
- Fältet som genereras från en sammanslagning kan användas i en pivot eller delning.
- För att förena en JSON-fil måste den ha tillägget .json, .txt. eller .log.Se [JSON-fil](https://help.tableau.com/current/public/desktop/sv-se/examples_json.htm) för mer information om att arbeta med JSON-data.
- När du använder jokerteckensökningar till föreningstabeller i en .pdf-fil begränsas resultatet av föreningen till sidorna som skannades i den ursprungliga .pdf-filen som du har anslutit till.Se [PDF-fil](https://help.tableau.com/current/public/desktop/sv-se/examples_pdf.htm) för mer information om att arbeta med data i .pdf-filer.
- Lagrade procedurer kan inte förenas.
- När du arbetar med databasdata kan du konvertera föreningen till en anpassad SQL.