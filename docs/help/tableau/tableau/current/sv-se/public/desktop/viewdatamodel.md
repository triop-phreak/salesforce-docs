---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bb8ac7d577e8a1b88c40b8c5977333491ceaf47eec4c297c96b660ad796271aa
title: Visa datamodell
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/viewdatamodel.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/viewdatamodel.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3cbe1c941af726295700bbbc6f9383194fb20a9ded54d2e756fe2beeb4e1b746
description: Use View Data Model to understand the structure of your data source.
---
[Hoppa till huvudinnehåll](#main-content)

# Använda Visa datamodell för att förstå datakällan

Med Visa datamodell kan du se strukturen för en datakälla utifrån en visualisering. I stället för att växla fram och tillbaka mellan en visualisering och en datakälla för att kontrollera hur tabeller är relaterade, så kan du öppna en dialogruta när du är på en bladflik. I den här dialogrutan kan du interagera med visualiseringen när den är öppen, precis som i beräkningsredigeraren.

## Aktivera Visa datamodell

Öppna dialogrutan Visa datamodell genom att gå till menyn Arbetsblad och välja Visa datamodell.

- Du kan också använda kortkommandot Ctrl+Skift+I (Windows) eller Kommando+Skift+I (Mac).

En dialogruta öppnas och visar datamodellen för den aktiva datakällan som en visuell hjälp när du skapar visualiseringar.

![Tableaus gränssnitt med dialogrutan Visa datamodell öppen](/tableau/current/sv-se/public/desktop/sv-se/Img/viewdatamodel.png)

## Använda Visa datamodell

**Dölja oanvända tabeller**

När Dölj oanvända tabeller är aktiverat uppdateras diagrammet Visa datamodell automatiskt när fält läggs till i och tas bort från visualiseringen. Detta är särskilt praktiskt när du vill [förstå relationer på fältnivå i datakällor med flera bastabeller](https://www.google.com/url?q=https://help.tableau.com/current/pro/desktop/sv-se/datasource_mfr_multiple_base_tables.htm%23fieldlevel-relatedness-in-the-analysis&sa=D&source=docs&ust=1732549180113477&usg=AOvVaw3EpjTNuL_nmSIkkr5zC28v).

**Se vilken tabell ett fält kommer från**

Välj ett fält på en hylla för att få datamodellen att framhäva sin ursprungliga tabell. På den här bilden kommer fältet **Bus Rider (Busspassagerare)** på hyllan Färg från tabellen **Students (Studenter)**, vilket haloeffekten runt den tabellen anger.

![](/tableau/current/sv-se/public/desktop/sv-se/Img/viewdatamodel_indicatedtable.png "Haloeffekt runt den relevanta tabellen i dialogrutan Visa datamodell")

**Skrivskyddad**

Visa datamodell är skrivskyddat och du kan inte inspektera information om datamodellen (som relationssatser, inställningar för prestandaalternativ för en relation eller det underliggande fysiska lagret för en tabell). Den här informationen finns bara på fliken Datakälla.

## Arbeta med flera datakällor

Visa datamodell som visar den aktiva datakällan. Vilken datakälla som anses vara aktiv beror på om det finns ett fält i visualiseringen eller inte.

- **Om bladfliken har minst ett fält som används** visar dialogrutan alltid den datakällan, oavsett vilken datakälla som har valts i rutan Data.
    - Datamodellen kan inte visas för kubdatakällor eller arbetsblad med datakombination aktivt.
- **Om bladfliken är tom** visar dialogrutan Visa datamodell den datakälla som har valts i rutan Data. Du kan växla mellan datakällorna för att visa de olika datamodellerna i tur och ordning.
- **Om det finns kartlager** med flera datakällor avgör det kartlager som är aktivt vilken datakälla som är aktiv.

## Dölja oanvända tabeller

Med reglaget Dölj oanvända tabeller kan du växla mellan att visa hela datakällan och en mindre version som bara visar tabeller som används i visualiseringen. I detta sammanhang betyder _som används_ att något av följande är sant för tabellen:

- Den har ett fält i visualiseringen.
- Den är en genomflödestabell som används för att relatera fält som används i visualiseringen från tabeller som inte har någon direkt relation sinsemellan.

![Dialogrutan Visa datamodell med tre tabeller när endast två fält används i visualiseringen](/tableau/current/sv-se/public/desktop/sv-se/Img/viewdatamodel_passthroughtable.png)

I det här fallet består visualiseringen av två fält, ett från tabellen Lager och ett från tabellen Underkategori. Tabellen Produkter finns när Dölj oanvända tabeller är aktiverat, eftersom tabellerna Lager och Underkategori båda är relaterade till tabellen Produkter men inte direkt till varandra. Tabellen Produkter är en genomflödestabell och måste finnas i diagrammet för datamodellen.

**Obs!** Dölj oanvända tabeller är inte tillgängligt för tomma arbetsblad.