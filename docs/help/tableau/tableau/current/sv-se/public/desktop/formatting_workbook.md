---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8dd4601e110c564cab11385b99c48524c82e7a74ac42e5105c8acff6065c10c7
title: Formatera på arbetsboksnivå
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/formatting_workbook.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/formatting_workbook.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ecbd9f280ef361b9a3d1cc6b7b8cce1d544e67c5529d8869548447c77ebf1be9
description: Format fonts, titles, and lines at the workbook level for consistency across views.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Formatera på arbetsboksnivå

Du kan snabbt ändra hur teckensnitt, titlar och rader ser ut i varje vy i en arbetsbok genom att ange formatinställningar på arbetsboksnivå istället för på arbetsbladsnivå.

Du kan exempelvis använda ett specifikt teckensnitt, storlek och färg så att alla vyer följer ditt företags varumärke.Du kanske också vill ta bort rutnätslinjer från vyerna, eller göra dem mer synliga genom att öka deras pixelstorlek eller färg.

Du kan också ändra temat som används i din arbetsbok.Teman styr objekt som standardteckensnitt, färger och radtjocklek.När du skapar en ny arbetsbok, använder den automatiskt standardtemat, som använder bästa praxis för visualiseringar.

## Ändra rader i din arbetsbok  

Du kan ändra alla typer av rader för alla vyer i din arbetsbok, eller så kan du välja att bara ändra vissa typer av linjer, till exempel trendlinjer.Du kan också stänga av vissa typer av linjer, inklusive rutnätslinjer.

När du gör ändringar i arbetsbokens radinställningar visas en grå punkt bredvid inställningen i rutan Format Arbetsbok.Du kan snabbt växla tillbaka till standardinställningarna med hjälp av knappen Återställ till standard.

I Tableau är linjens opacitet kopplad till linjens färg.Om du ställer in en linjes opacitet på arbetsboksnivå, kommer alla arbetsblad i arbetsboken också att få arbetsbokens färginställning för den raden.Om du behöver ändra linjens opacitet och behålla olika färginställningar för en linjetyp, ändra opacitet på arbetsbladsnivå istället för på arbetsboksnivå.

1. Välj Arbetsbok på menyn Format.
2. Rutan Format Arbetsbok ersätter rutan Data till vänster och tillhandahåller en serie listrutor där du kan ändra alla radinställningar i en arbetsbok.
    
    ![Formateringsalternativen för linjer i dialogrutan Formatera arbetsbok.](/tableau/current/sv-se/public/desktop/sv-se/Img/workbook_lines.png)

För att bekräfta att din ändring har tillämpats på alla vyer i arbetsboken kan du använda miniatyrbilder.Högerklicka på en miniatyrbild och välj Uppdatera alla miniatyrbilder.

## Ändra teckensnitt i din arbetsbok

Du kan ändra alla teckensnitt i din arbetsbok eller så kan du ändra teckensnitt för vissa specifika områden, till exempel bara arbetsbladstitlar.

1. Välj Arbetsbok på menyn Format.
2. Rutan Format Arbetsbok ersätter rutan Data till vänster och tillhandahåller en serie listrutor där du kan ändra alla teckensnittsinställningar i en arbetsbok, samt teckensnittsinställningar för titlar på arbetsblad, berättelser och instrumentpaneler.
    
    Obs!Om du redigerar din arbetsbok online visas rutan Format Arbetsbok till höger.
    
    ![Dialogrutan Formatera arbetsbok.](/tableau/current/sv-se/public/desktop/sv-se/Img/wksht_7.png)
    
    Om du har gjort teckensnittsändringar på arbetsbladsnivå, till exempel på ett filterkort eller en arbetsbladstitel, kommer ändring av teckensnittet på arbetsboksnivå att skriva över dessa ändringar.

## Uppgradera eller ändra arbetsbokstema (endast Tableau Desktop)

Om din arbetsbok är inställd på ett annat tema än Standard, kommer det temat att behållas när du uppgraderar från en version av Tableau till en annan, men du kan enkelt ändra temat till Standard.På motsvarande sätt kan du byta arbetsbokens tema från Standard till ett annat, tidigare tema.

Om du uppgraderade från version 9.3 till version 10.x och ditt tema var inställt på Standard i version 9.3, kommer det att ställas in på Föregående i version 10.x.När du har bytt till standardtemat, kontrollera din arbetsbok för att bekräfta att objekten har rätt storlek.Du kan behöva göra några manuella justeringar.

1. På menyn Format väljer du Arbetsbokstema.
2. Välj ett tema.
    
    ![Ett alternativ att använda standardtemat för arbetsboken.](/tableau/current/sv-se/public/desktop/sv-se/Img/format_workbook3.png)
    
    Varje tema är associerad med en annan version av Tableau Desktop.
    
    <table style="width: 100%;"><colgroup><col><col></colgroup><tbody><tr><th style="text-align: left;">Det här arbetsbokstemat ...</th><th style="text-align: left;">Är associerad med dessa Tableau-versioner...</th></tr><tr><td>Smidig</td><td>Version 10.x och nyare</td></tr><tr><td>Stilren</td><td>Versioner 8.0.x – 9.3.x</td></tr><tr><td>Modern</td><td>Versioner 3.5 – 7.0.x</td></tr><tr><td>Klassiskt</td><td>Versioner 1.0 – 3.2</td></tr></tbody></table>

## Återställer en arbetsbok till dess standardinställningar

När du gör ändringar i din arbetsboks teckensnittsinställningar visas en grå punkt bredvid inställningen i rutan Format Arbetsbok.Du kan snabbt växla tillbaka till standardinställningarna med hjälp av knappen Återställ till standard.

1. Välj Arbetsbok på menyn Format.
2. Klicka på Återställ till standardvärdeni rutan Format Arbetsbok.
    
    ![Dialogrutan Formatera arbetsbok med Arbetsbladstitlar inställt på Verdana 15 punkter.](/tableau/current/sv-se/public/desktop/sv-se/Img/formatting_reset_defaults.png)

## Andra artiklar i det här avsnittet