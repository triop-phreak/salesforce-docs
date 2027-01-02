---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: da4a955adbd6260484e137beaf3c0952c2aa55170c651758d8f303a82d55c3d4
title: Använda anpassade teckensnitt
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/formatting_create_custom_fonts.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/formatting_create_custom_fonts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 794a2239a2b43da8b3d932907d806b314675d76fc761f9c31c5f61d4bec0121f
description: Use and publish custom fonts in Tableau visualizations and published workbooks.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Använda anpassade teckensnitt

Med Tableau får du tillgång till en rad teckensnitt som du kan använda i visualiseringar, inklusive teckensnitten i standardtypsnittet – Tableau. Men ibland kanske du vill använda ett annat teckensnitt än de som är tillgängliga som standard. Du kanske till exempel vill använda ett teckensnitt som är unikt för ditt företags varumärke.

Innan du kan använda ett anpassat teckensnitt i Tableau måste du installera det på de datorer där Tableau körs. Det gäller även Tableau Desktop och, om du publicerar till Tableau Server, alla datorer som kör Tableau Server.

> [!IMPORTANT]
> 
> **Viktigt**: Ett teckensnitt som du anger i Tableau Desktop måste även vara installerat på alla Tableau Server-noder. Annars används ett standardteckensnitt.

För att vara säker på att Tableau Server kan återge teckensnittet korrekt kontrollerar du att det finns med i listan över teckensnitt som installeras med de flesta webbläsarna. Dessa vanliga teckensnitt kallas för ”webbsäkra” teckensnitt. Du kan läsa mer [här](https://www.cssfontstack.com/).

**Obs!** Om du laddar ner en arbetsbok från Tableau Server laddas inte anpassade teckensnitt ner med arbetsboken.

Mer information om hur du installerar teckensnitt finns på följande länkar:

- [How to install or remove a font in Windows](https://support.microsoft.com/en-us/kb/314960) (Microsofts kunskapsbas)
- [Mac Basics: Font Book](https://support.apple.com/en-us/HT201749) (Apples support)

När du har installerat teckensnittet visas det i formateringsrutan i Tableau Desktop, där du kan använda det för att ändra teckensnitt på arbetsboks- eller arbetsbladsnivå. Mer information finns i [Formatera på arbetsboksnivå](https://help.tableau.com/current/public/desktop/sv-se/formatting_workbook.htm), [Formatera på arbetsbladsnivå](https://help.tableau.com/current/public/desktop/sv-se/formatting_worksheet.htm) och [Formatera text och nummer](https://help.tableau.com/current/public/desktop/sv-se/formatting_specific.htm).

## Publicera anpassade teckensnitt

För att publicera en arbetsbok med ett anpassat teckensnitt måste du veta hur konstruktören och den publicerade arbetsboken interagerar.

<table style="width: 100%;"><colgroup><col style="width: 50%;"><col></colgroup><tbody><tr><td><p><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/Font_Flow_2.png" alt="Ett diagram som visar anslutningarna mellan en server, skrivbord, koppling och Tableau."></p></td><td><h4>Arbetsflöde för att publicera ett anpassat teckensnitt</h4><ol style="list-style-type: upper-alpha;"><li value="1"><p>Arbetsboken skapas i <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>.</p><p><span class="uicontrol">eller</span></p></li><li value="2"><p>Arbetsboken skapas med Webbredigering.</p></li></ol><p><span class="uicontrol">varefter</span></p><ol style="list-style-type: upper-alpha;" start="3"><li value="3"><p>Arbetsboken publiceras till Tableau Server.</p><p><span class="uicontrol">eller</span></p></li><li value="4"><p>Arbetsboken publiceras till Tableau Cloud.</p></li></ol></td></tr></tbody></table>

<table class="table--plain"><tbody><tr><td><h4>Om följande stämmer</h4></td><td><h4>Så gäller följande</h4></td></tr><tr><td><p><span class="uicontrol">A</span> – Arbetsboken skapas i <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>.</p></td><td><p>Du kan använda valfritt teckensnitt som är installerat på datorn i arbetsboken.</p></td></tr><tr><td><p><span class="uicontrol">B</span> – Arbetsboken skapas med Webbredigering.</p></td><td><p>Endast teckensnitt som är installerade i Tableau Server eller Tableau Cloud fungerar när du formaterar text.</p></td></tr><tr><td><p><span class="uicontrol">C</span> – Arbetsboken publiceras till Tableau Server.</p></td><td><p>Eventuella anpassade teckensnitt måste vara installerade på alla servernoder.</p><p>Om ett teckensnitt inte är installerat i Tableau Server ersätts det med ett annat i samband med publiceringen.</p></td></tr><tr><td><p><span class="uicontrol">D</span> – Arbetsboken publiceras till Tableau Cloud.</p></td><td><p>Endast teckensnitt som stöds av Tableau Cloud visas.</p><p>Teckensnitt som inte stöds i arbetsboken ersätts med ett annat i samband med publiceringen. En lista med teckensnitt som stöds finns i <a href="https://help.salesforce.com/s/articleView?id=001472975&amp;type=1" target="_blank">Tableaus kunskapsbas: Teckensnitt visas inte som förväntat</a> (på engelska).</p></td></tr></tbody></table>

### Felsöka anpassade teckensnitt i publicerade arbetsböcker

När en arbetsbok har publicerats måste de anpassade teckensnitten vara installerade på användarens dator för att de ska visas. Därför är det bästa praxis att begränsa teckensnitten till antingen Tableaus teckensnitt eller till webbsäkra teckensnitt.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Shaded-NoBorder.css');" class="TableStyle-Shaded-NoBorder" cellspacing="0"><colgroup><col class="Column-Column1"><col class="Column-Column1"></colgroup><thead><tr class="Head-Header1"><th class="HeadE-Column1-Header1"><h3 is="heading-item" :level="3" id="problem">Problem</h3></th><th class="HeadD-Column1-Header1"><h3 is="heading-item" :level="3" id="möjlig-lösning">Möjlig lösning</h3></th></tr></thead><tbody><tr class="Body-Body1"><td class="BodyE-Column1-Body1"><p>Vissa teckensnitt visas som de ska, men inte andra.</p></td><td class="BodyD-Column1-Body1">Om en vy innehåller många markeringar återges de på serversidan där de visas som en statisk bild. Detta kan gör att vissa teckensnitt i vyn ser annorlunda ut än resten av vyn. Du kan lösa problemet genom att minska antalet markeringar per vy.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2"><p>Teckensnittens avstånd kan se olika ut i olika webbläsare.</p></td><td class="BodyD-Column1-Body2">Om det anpassade teckensnittet är installerat på användarens dator så återges teckensnittet korrekt. Men eftersom olika webbläsare återger teckensnitt på lite olika sätt är det helt normalt att teckensnitten ser lite olika ut i olika webbläsare.</td></tr><tr class="Body-Body1"><td class="BodyB-Column1-Body1"><p>Användaren ser ett annat teckensnitt.</p></td><td class="BodyA-Column1-Body1">Om ett anpassat teckensnitt som används i arbetsboken inte är installerat på användarens dator, så använder webbläsaren ett annat teckensnitt i stället.</td></tr></tbody></table>