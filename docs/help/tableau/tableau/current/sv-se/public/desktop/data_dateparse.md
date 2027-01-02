---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a786f7e71588dfba819391168b9db0aab8c6bcde08a8c841e294f06858b993f7
title: Konvertera ett fält till ett datumfält
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/data_dateparse.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/data_dateparse.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9f78d62bde2c0dce7e245af8fe9b0eedb60e95044f8c3ea2c6cb24d59e5efdfd
description: Convert a text or numeric field to a date using data type changes and the DATEPARSE function.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Konvertera ett fält till ett datumfält

Varje databas lagrar datumfält på något olika sätt. Tableau gör sitt bästa för att tolka datumfälten, men ibland importeras ett fält till Tableau som en textsträng eller ett numeriskt fält. Om detta sker kan du vidta några åtgärder för att lösa problemet.

> [!TIP]
> 
> **Tips**: Informationen nedan handlar om hur du kan ändra datatypen för ett fält till ett datum. Information om hur du formaterar ett befintligt datumfält och styr hur det ska visas i en visualisering finns i [Anpassade datumformat](https://help.tableau.com/current/pro/desktop/sv-se/dates_custom_date_formats.htm).

## Verifiera datumfält

Ett datumfält kan visas som en sträng och visas med en Abc-ikon för att ange datatypen ![Text- eller strängvärden.](/tableau/current/sv-se/public/desktop/sv-se/Img/symbol_text_row.png).

När datum tolkas som strängar förlorar du alla funktioner och bekvämligheten med att arbeta med datumfält, t.ex. gå nedåt, använda datumberäkningar och växla mellan kontinuerliga och diskreta åtgärder.

Om datumen inte tolkas på rätt sätt vidtar du följande åtgärder:

1. [Ändra fältets datatyp](#type)
2. [Skapa en beräkning med funktionen DATEPARSE](#dateparse)
3. [Skapa en beräkning med funktionen DATE](#date)

## Ändra fältets datatyp

Det första steget för att lösa ett problem med tolkning av datumfält är att se till att datatypen är inställd på Datum eller Datum och tid.

1. I rutan Datakälla eller Data klickar du på datumfältets datatypikon och ändrar datatypen till Datum eller Datum och tid
    
    ![En listrutemeny som visar datatyperna för ett fält, med datum och tid markerat.](/tableau/current/sv-se/public/desktop/sv-se/Img/dateparse_type.png)
2. Kontrollera data i vyn eller rutan Datakälla. Om du ser många null-värden returnerar du datatypen till Sträng och fortsätt för att [Skapa en beräkning med funktionen DATEPARSE](#dateparse) för att korrigera problemet.
    
    ![Null-värden som visas på skärmen Datakälla.](/tableau/current/sv-se/public/desktop/sv-se/Img/dateparse_example_3.png "Null-värden finns tillgängliga.")

## Skapa en beräkning med funktionen DATEPARSE

Datum lagras i ett nästan oändligt antal format. Vissa datumfält har år före månader, andra separerar delar av datumet med punkter och andra använder en kombination av olika format. När Tableau inte kan tolka ett datumfält kan det bero på att det aktuella formatet inte kan översättas.

Med funktionen DATEPARSE kan du tydligt definiera vilka delar av fältet som är vilka delar av ett datum. I huvudsak skapar du en karta som Tableau kan använda för att översätta strängen till ett datumfält. Denna karta kallas formatet.

**Obs!** Den här funktionen är tillgänglig via följande kopplingar: kopplingar för textfiler och Excel (ej äldre), Amazon EMR Hadoop Hive, Cloudera Hadoop, Google Kalkylark, Hortonworks Hadoop Hive, MapR Hadoop Hive, MySQL, Oracle, PostgreSQL och extrakt i Tableau. Vissa format kanske inte är tillgängliga för alla kopplingar.  
  
DATEPARSE stöds inte på Hive-varianter. Endast Denodo, Drill och Snowflake stöds.

### Skapa beräkningen DATEPARSE

1. Kontrollera det aktuella formatet på datumfältet. Notera var månader, år, timmar och dagar visas i ditt fält. Du behöver denna information till funktionen DATEPARSE.
    
    <table style="width: 100%;"><colgroup><col><col></colgroup><tbody><tr><td><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/dateparse_example4.png" alt="En dataanalysformel med delar av formeln märkta som A, B, C och D."></td><td><p><span class="uicontrol">A</span>. Dag i månaden</p><p><span class="uicontrol">B</span>. Månad</p><p><span class="uicontrol">C</span>. År</p><p><span class="uicontrol">D</span>. Timme, minut, sekund, millisekund, period</p></td></tr></tbody></table>
2. Högerklicka på datumfältet i rutan Dimensioner och välj Skapa \> Beräknat fält.
3. Skriv funktionen DATEPARSE i dialogrutan. Funktionen DATEPARSE består av två delar: formatet och strängen. Strängen är ett fält som du vill konvertera, och måste ha typen strängdata ![Text- eller strängvärden.](/tableau/current/sv-se/public/desktop/sv-se/Img/symbol_text_row.png).
    
    <table class="table--plain" style="width: 100%;"><colgroup><col style="width: 569px;"><col></colgroup><tbody><tr><td><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/dateparse_example_5.png" alt="En dataanalysformel med delar av formeln märkta som A och B."></td><td><p><span class="uicontrol">A</span>. Format</p><p><span class="uicontrol">B</span>. Sträng</p></td></tr></tbody></table>
    
    Formatet är guiden som Tableau kommer att använda för att tolka strängen som ett datum. Varje del av en datum- eller tidssträng har en matchande symbol som visas i tabellen nedan. Formatet måste exakt duplicera sättet som datumet visas på. Om till exempel en enda årskod (”Y”) används när strängen har en tvåsiffrig årskod (”26”) kan beräkningen returnera null-värden.
    
    Obs! Undantaget från formatet som exakt duplicerar den visade strängen är att långa delar av datum (”September”) kan formateras med fyra symboler (”September” = ”MMMM”).
    
    Formatet måste innehålla alla mellanslag, bindestreck och andra icke-alfanumeriska symboler för att strängen ska tolkas korrekt.
    
    ### Symboler för datumfält
    
    <table class="table-plain"><colgroup><col class="Column-Column1"><col class="Column-Column1"><col class="Column-Column1"></colgroup><tbody><tr class="Body-Body1"><th class="BodyE-Column1-Body1" style="font-weight: bold;">Datumdel</th><th class="BodyE-Column1-Body1" style="font-weight: bold;">Symbol</th><th class="BodyE-Column1-Body1" style="font-weight: bold;">Exempelutdata</th></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">År</td><td class="BodyE-Column1-Body2"><p>yy</p><p>y, yyyy</p><p>Y</p></td><td class="BodyE-Column1-Body2"><p>26</p><p>2026</p><p>2026 (används för kalendrar baserade på vecka under året)</p></td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Kvartal på året</td><td class="BodyE-Column1-Body1"><p>Q</p><p>QQ</p><p>QQQ</p><p>QQQQ</p></td><td class="BodyE-Column1-Body1"><p>2</p><p>02</p><p>Q2</p><p>2:a kvartalet</p></td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Månad</td><td class="BodyE-Column1-Body1"><p>M</p><p>MM</p><p>MMM</p><p>MMMM</p></td><td class="BodyE-Column1-Body1"><p>9</p><p>09</p><p>sep</p><p>September</p></td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Vecka under året</td><td class="BodyE-Column1-Body2">w, ww</td><td class="BodyE-Column1-Body2">47</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Veckodag</td><td class="BodyE-Column1-Body2"><p>E, EE, EEE</p><p>EEEE</p><p>EEEEE</p></td><td class="BodyE-Column1-Body2"><p>Mån</p><p>Måndag</p><p>M</p></td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Dag i månaden</td><td class="BodyE-Column1-Body1"><p>d</p><p>dd</p></td><td class="BodyE-Column1-Body1"><p>1, 15</p><p>01, 15</p></td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Dag under året (1-365)</td><td class="BodyE-Column1-Body2">D</td><td class="BodyE-Column1-Body2">23, 143</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2"><p>Timme (1-12)</p></td><td class="BodyE-Column1-Body2"><p>h</p><p>hh</p></td><td class="BodyE-Column1-Body2"><p>8</p><p>08</p></td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Timme (0-23)</td><td class="BodyE-Column1-Body2"><p>H</p><p>hh</p></td><td class="BodyE-Column1-Body2"><p>8</p><p>08</p></td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Minut</td><td class="BodyE-Column1-Body1"><p>m</p><p>mm</p></td><td class="BodyE-Column1-Body1"><p>8</p><p>08</p></td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Sekund om en minut</td><td class="BodyE-Column1-Body2"><p>s</p><p>ss</p></td><td class="BodyE-Column1-Body2"><p>5</p><p>05</p></td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Bråkdel av en sekund</td><td class="BodyE-Column1-Body1"><p>S</p><p>SS</p><p>SSS</p><p>SSSS</p></td><td class="BodyE-Column1-Body1"><p>2</p><p>23</p><p>235</p><p>2350</p></td></tr><tr class="Body-Body2"><td class="BodyB-Column1-Body2">Millisekunder i dag</td><td class="BodyB-Column1-Body2">A</td><td class="BodyB-Column1-Body2">34532</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Period (am/pm-markör)</td><td class="BodyE-Column1-Body1">a, aa, aaa</td><td class="BodyE-Column1-Body1">AM, am, PM</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Tidszon</td><td class="BodyE-Column1-Body2"><p>z, zz, zzz</p><p>zzzz</p><p>Z, ZZ, ZZZ</p><p>ZZZZ</p></td><td class="BodyE-Column1-Body2"><p>PDT</p><p>Pacific Daylight Time (sommartid för PST)</p><p>-0800</p><p>PST-08:00</p></td></tr></tbody></table>
    
    För en mer fullständig lista över datumsymboler, se sidan [Översikt över formatering av datum och tider över de internationella komponenterna](https://unicode-org.github.io/icu/userguide/format_parse/datetime/) (på engelska) för Unicode.
    
    **Obs!** Vissa datumformat stöds inte av alla databaser och filtyper.
4. Kontrollera ditt format mot strängen som visas i Tableau. Om symbolerna och formateringen är korrekta väljer du OK för att skapa det nya beräknade fältet. Det beräknade fältet fungerar som ett datumfält i vyn.
    
    ![Ett diagram över DATEPARSE-funktionen.](/tableau/current/sv-se/public/desktop/sv-se/Img/dateparse_example_6.png "Jämför format med sträng.")

### Hyper-extrakt

För extraktdatakällor i .hyper-format definieras symbolerna av Unicode Consortium. Mer information finns i [Formatera syntax i funktionen DATEPARSE för extraktdatakällor](https://help.tableau.com/current/public/desktop/sv-se/dates_custom_date_formats.htm#dateparse) för att se en delmängd av fälttyper och symboler som kan användas med funktionen DATEPARSE i .hyper-extrakt.

### Lokala överväganden

Funktionen DATEPARSE använder den språkversion som anges av datorinställningarna för att tolka och visar sedan de strängar du vill konvertera. Mer specifikt kommer språkversionen att påverka om ett visst format känns igen. Detta innebär att om ett format inte stöds av språkversion kan du se ett null-värde eller inget värde som returneras. Anta till exempel att du har följande sträng i dina data:

`12Sep2026:9:8:8.6546`

Värdena som returneras från funktionen DATEPARSE för den här strängen skiljer sig beroende på språkversion. På engelska får du ett visst värde, men på japanska får du inget värde. I det här fallet returneras inget värde eftersom den japanska språkversionen inte känner igen ”Sep”.

**Datum/tidsvärde**

| Engelsk språkversion | Japansk språkversion |
| --- | --- |
| #9/12/2026 9:08:09 AM# | \- |

Precis som med alla datum kommer den standardinställda Tableau att visa datum-/tidvärde i standardformatet för din språkversion efter att du har använt funktionen DATEPARSE för att konvertera en sträng till typen datum/tid. Om lokaliseringen ändras kan resultatet av funktionen DATEPARSE visa ditt nya datum-/tidvärde i ett annat format.

## Skapa en beräkning med funktionen DATE

Om funktionen DATEPARSE inte är tillgänglig för de data som du arbetar med, eller om fältet du försöker konvertera är av typen nummerdata kan du istället använda funktionen DATE.

Funktionen DATE konverterar ett tal, en sträng eller ett datumuttryck till en datumtyp. När du skapar en beräkning som använder funktionen DATE skapar Tableau ett nytt fält i datakällan Tableau som gör att du kan interagera med datumdata som ett datum. För att Tableau ska kunna skapa datumvärden från ett tal, en sträng eller ett datumuttryck med hjälp av funktionen DATE måste den kunna tolka strängens komponenter i datumdelar. När datumets komponenter har identifierats använder Tableau datorns språkversion för att bestämma standardformatet på datumet.

Anta till exempel att tabellen du arbetar med innehåller en kolumn med datumdata som kallas ”Ursprungligt datum”. Kolumnen ”Ursprungligt datum” är en strängtyp.

- **Ursprungligt datum**: 03Jan2026, 05Jan2026, 07Mar2026, 19Mar2026, 30Apr2026

I det här fallet kan du skapa ett beräknat fält som kallas ”Nytt datum” som använder ett uttryck i funktionen DATE för att omvandla strängvärdena i fältet ”Ursprungligt datum” till datumvärden.

`DATE (LEFT([Original Date], 2) + "/" + MID([Original Date],3,3) + "/" + RIGHT([Original Date],4))`

I det här exemplet består datumuttrycket av funktionen LEFT för att isolera dagkomponenten, funktionen MID för att isolera månadskomponenten och funktionen RIGHT för att isolera årskomponenten.

Beräkningen ”Nytt datum” ger följande kolumn:

- **Nytt datum**: 1/3/2026, 1/5/2026, 3/7/2026, 3/19/2026, 4/30/2026

I det här exemplet baseras de nya datumvärdena på engelsk språkversion och standardformatering.

## Se även

[Anpassade datumformat](https://help.tableau.com/current/public/desktop/sv-se/dates_custom_date_formats.htm)

[Formatera datum med ISO-8601 för veckor och år](https://help.tableau.com/current/public/desktop/sv-se/dates_custom_date_formats_week.htm)

[Datumfunktioner](https://help.tableau.com/current/public/desktop/sv-se/functions_functions_date.htm)

[Alla funktioner (efter kategori): Datum](https://help.tableau.com/current/public/desktop/sv-se/functions_all_categories.htm#Date)

[STR()-funktionen ignorerar standarddatum och nummerformatering (](http://kb.tableau.com/articles/Issue/str-function-ignores-date-and-number-formatting?lang=sv-se) Tableaus kunskapsbas)