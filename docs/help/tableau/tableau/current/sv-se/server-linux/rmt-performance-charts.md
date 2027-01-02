---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: caff5f11e6ba3a807e6986ecf7e7d3b2599626f4a3e2f719aa528061f8ac6e3f
title: Prestandatabeller i Tableau Resource Monitoring Tool
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/rmt-performance-charts.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/rmt-performance-charts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e6c968f500ccb102cd6209a9e5017e992174c2ca0d48df035fe07f17185b6ab9
description: Understand the Resource Monitoring Tool performance charts and dashboards.
products:
  - Tableau Advanced Management
---
[Hoppa till huvudinnehåll](#main-content)

# Prestandatabeller i Tableau Resource Monitoring Tool

Tableau Resource Monitoring Tool inkluderar instrumentpaneler som hjälper dig att övervaka och analysera olika prestandamätvärden som användning av maskinvaruresurser, användaraktivitet och status för Tableau Server-processer. Dessa kan vara användbara för att identifiera flaskhalsar som försämrar prestandan och Tableau Servers övergripande hälsa.

Detta ämne beskriver informationen i diagrammen på sidan **Prestanda**. Prestandasidan ger en översikt över den allmänna hälsan hos Tableau Server och innehåller följande flikar:

1. **Miljö:** En instrumentpanel med resultatmätningar som är specifika för den miljö du valt.
2. **Servrar:** Fokuserar på hårdvarans resursmätningar.
3. **Insikter:** Markerar de långsammaste vyerna och det längsta extraktet uppdateras.
4. **Status:** Processstatus för Tableau Server. Information om varje process på noderna oavsett om de är aktiva, upptagna eller nere. Detta liknar vad du kan se på sidan för Tableau Server-inställningar.

![Listrutan Prestanda i Tableau Server.](/tableau/current/sv-se/server-linux/sv-se/Img/rmt-perf-charts-tabs.png)

## Fliken Miljö

Diagrammen på fliken Miljö ger dig en helhetsbild av hälsan för Tableau Server.

- På den vänstra sidan av sidan finns resursrelaterade statistik: Prestanda, Tableau-processer och bakgrundsuppgifter.
- Diagrammen på höger sida fokuserar på användaraktivitet och påverkan: samtidiga användare, långsamma inläsningar av efterfrågade vyer och totalt antal inläsningar av efterfrågade vyer.

> [!TIP]
> 
> **Navigeringstips:**  
> Längst upp till vänster på sidan kan du välja en tidslinje som tillämpas på alla diagram på den här sidan. Du kan också välja ett tidsintervall genom att välja en del av ett specifikt diagram (intervallval).  
> \- När du gör ett intervallval i maskinvarans diagram för prestanda- och bakgrundsuppgift, fungerar tidslinjen som ett filter för alla diagram på den fliken.  
> När du gör ett intervallval i diagrammen över långsamma inläsningar av efterfrågade vyer och användaraktivitet kommer du automatiskt att skickas till sidan Aktivitet som ger mer information om det valda tidsintervallet.

### Prestandadiagram

Informationen på det här diagrammet visar dig den allmänna hälsan och användningen av maskinvaruressurserna för varje Tableau Server-nod. Hårdvaruresurserna som ingår i detta diagram är CPU, minne, diskkö och nätverk.

**Notera:** Nätverksinformation är inte tillgänglig och stöds för närvarande inte för Tableau Server som körs på Linux.

### Diagram för Tableau-processer

Använd det här diagrammet för att få mer information om en specifik nod och de processer som körs på den noden. **Från och med 2021.4** spåras nästan alla Tableau Server-processer med några få undantag som klusterkontroller och processer som konfigureras externt till Tableau Server-kluster, som extern lagringsplats, externt fillager och oberoende gateway. Detta diagram låter dig identifiera de processer som driver CPU eller minnesanvändning på en viss nod. Diagrammet uppdateras dynamiskt för att markera de tio processer som använder flest resurser på en nod för den valda tidsperioden.

**Obs**! Vissa Tableau Server-underprocesser som tabprotosrv, postgres och gateway fångas inte upp av RMT Server och kan orsaka uppenbara avvikelser mellan prestandadiagrammet och summan av alla värden från diagrammet för Tableau-processer.

### Diagram för Bakgrundsaktivitet

Diagrammet är en översikt över volymen av bakgrundsaktivitet, kategoriserade efter aktivitetstyp. Använd växlingsknappen för att se det totala antalet aktiviteter, medianlängd för dessa aktiviteter och ett histogram som visar körtiden för den valda tidsperioden. Detta kan vara ett snabbt sätt att djukdyka i för att se vilka uppgifter som tar lång tid att köra.

### Diagram för samtidiga användare

Diagrammet visar antalet användare som har skickat förfrågningar under den valda tidsperioden.

**Obs!** När du väljer en del av denna tabell går du automatiskt till den relaterade aktivitetssidan där du ser information för den angivna tidsperioden.

### Diagram över långsamma inläsningar av efterfrågade vyer

Diagrammet använder en **baslinje** som upprättas för varje vy och som sedan används för att jämföra den tid det tar att återge vyn för att avgöra om vyn tar längre tid än förväntat.

**I version 2021.4** etableras baslinjen genom att beräkna medianvärdet för de första 10 gångerna en specifik arbetsbok återges utan fel.

**I version 2021.4.1** och senare etableras baslinjen genom att beräkna den 95:e procentenheten för 50 gånger en specifik arbetsbok återges utan fel.

När baslinjen har etablerats jämförs tiden det tar för en arbetsbok att laddas med baslinjen varje gång samma arbetsbok återges i framtiden. Beroende på om tiden det tar att återge vyn hamnar inom det förväntade intervallet eller hamnar olika grader utanför det förväntade intervallet, kategoriseras dessa enligt följande:

- **Normal:** <=2x baslinje
- **Lång:** >=2x baslinje
- **Mycket lång:** >=4x baslinje
- **Misslyckades:** Gick inte att ladda eller ledde till ett fel

Denna baslinje och jämförelserna gäller endast den ursprungliga återgivningen av vyn. Detta gäller inte för efterföljande åtgärder som att välja filter. Var också medveten om att baslinjen beräknas om när du publicerar en ny version av arbetsboken.

**Obs!** När du väljer en del av denna tabell går du automatiskt till den relaterade aktivitetssidan där du ser information för den angivna tidsperioden.

En detaljerad genomgång av hur du använder det här diagrammet och undersöker prestanda för återgivning av vyer finns i [Undersöka långsamma inläsningar av efterfrågade vyer](https://help.tableau.com/current/server-linux/sv-se/rmt-slow-view-load-requests.htm).

### Diagram för total vy av laddningsförfrågningar

Det här diagrammet ger dig en övergripande känsla för hur många visningar som har gjorts under en tidsperiod. Detta diagram är användbart för att bedöma omfattningen av effekterna av en viss incident.

**Obs!** När du väljer en del av denna tabell går du automatiskt till den relaterade aktivitetssidan där du ser information för den angivna tidsperioden.

## Serverflik

Diagrammen på den här fliken ger en mer detaljerad bild av prestandadiagrammet på fliken **Miljö**.

## Insiktsflik

### Långsammaste vyer

Det här diagrammet visar de långsammaste vyerna ordnade efter genomsnittlig tid för vybelastning. Den orange prickindikatorn representerar vyns längsta belastningstid. Tidsperioden som representeras här är det fullständiga intervallet av tillgängliga data, standardvärdet är 2 veckor.

### Längsta extraktuppdateringar

Diagrammet visar de långsammaste uppgifterna för Uppdatera Extrakt ordnade efter varaktighet. Både utdrag ur datakällor och utdrag ur arbetsböcker beaktas. De kan urskiljas med ikonen bredvid deras namn. Tidsperioden som representeras här är det fullständiga intervallet av tillgängliga data, standardvärdet är 2 veckor.

## Statusflik

Den här fliken listar Tableau Server-processerna och deras status på varje nod i Tableau Server-klustret. Detta inkluderar inte Tableau Server-processer som är konfigurerade externt till Tableau Server-kluster som extern lagringsplats, extern fillagringsplats och oberoende gateway.

## Vem kan göra detta?

Alla användare av Resource Monitoring Tool kan visa diagrammen.

## Relaterade ämnen

- [Övervaka Tableau Servers prestanda med Tableau Resource Monitoring Tool](https://help.tableau.com/current/server-linux/sv-se/rmt-charts.htm)
- [Tableau Resource Monitoring Tool-aktivitetssidor](https://help.tableau.com/current/server-linux/sv-se/rmt-activity-charts.htm)
- [Innehållssidor i Tableau Resource Monitoring Tool](https://help.tableau.com/current/server-linux/sv-se/rmt-content-pages.htm)