---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c0a349ea1b039cd576c831f1b731cc596d1fe04c592266ebcf6131746cabe6b4
title: Omorganisera arbetsytan
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/environ_workspace_reorganize.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/environ_workspace_reorganize.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0200639373687b850073838b1f73baaf9390a3e599f48de530fb519e38f0b1a0
description: Reorganize the Tableau workspace by rearranging cards and using Presentation Mode and Canvas Mode.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Omorganisera arbetsytan

Varje arbetsblad innehåller en mängd olika kort, hyllor, förklaring osv.Du kan ordna om arbetsytan genom att byta plats på kort, dölja och visa specifika delar av arbetsytan och dölja allt utom vyn med presentationsläget eller arbetsyteläget.

## Byta plats på kort

Ett arbetsblad innehåller flera olika kort som innehåller hyllor, förklaringar och andra kontroller.Du kan byta plats på alla kort för att skapa en anpassad arbetsyta.Flytta ett kort genom att peka med muspekaren på titelområdet på det kort du vill flytta.När muspekaren byts till rörelsesymbolen ![Ikonen för att flytta markören.](/tableau/current/sv-se/public/desktop/sv-se/Img/move_cursor.png) ska du klicka och drar kortet till en ny position.När du drar kortet runt arbetsbladet markeras de möjliga positionerna för det med en svart ram.

![Ett staplat stapeldiagram med färg tillämpad på segmenten.](/tableau/current/sv-se/public/desktop/sv-se/Img/rearrange3.png)

Du kan återställa arbetsbladets fönster till standardlägen genom att välja Återställ kort på verktygsfältet Visa/Dölja kort.

## Visa och dölja delar av arbetsytan

I stort sett allt på arbetsytan kan aktiveras och inaktiveras för att undvika att arbetsbladet blir belamrat med onödiga kort och hyllor osv.

- Välj Fönster och välj sedan vad du vill dölja för att visa och dölja verktygsfältet eller statusfältet.
- För att visa och dölja fönstret på vänster sida, som antingen är rutan Data (för arbetsblad), rutan Instrumentpanel (för instrumentpaneler) eller rutan Instrumentpaneler och Ark (för berättelser) kan du klicka på knappen Minimera ![Knappen Minimera.](/tableau/current/sv-se/public/desktop/sv-se/Img/environ_workspace_reorganize_dwminimize.png) i det övre högra hörnet av rutan.Rutan minimeras till det nedre vänstra hörnet av arbetsboken.Klicka på samma knapp igen för att återställa rutan.
- För att visa eller dölja ett kort ska du klicka på Visa/Dölj kort![Ikonen för att visa/dölja kort.](/tableau/current/sv-se/public/desktop/sv-se/Img/worksheet_windows.png) på verktygsfältet och sedan välja det kort du vill visa eller dölja.

Du kan återställa arbetsbladets fönster till standardlägen genom att välja Återställ kort på verktygsfältet Visa/Dölja kort.

## Presentationsläge

Ibland kanske du vill använda Tableau för att presentera dina resultat. Istället för att gömma varje kort eller visa ett i taget kan du byta till presentationsläge. Presentationsläget döljer allt i arket förutom vyn och dess tillhörande förklaringar, filterkort, parameterkontroller och kalkylbladsflikar.

- För att aktivera eller inaktivera presentationsläget, klicka på knappen Presentationsläge ![Ikonen för presentationsvisning.](/tableau/current/sv-se/public/desktop/sv-se/Img/pres_mode.png) i verktygsmenyn eller välj Fönster > Presentationsläge.

Använd presentationslägeskontrollerna i det nedre högra hörnet för att flytta mellan ark och mer. Samtliga kontroller i presentationsläget beskrivs nedan.

<table><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/filmstripicon_reader.png" alt="Ikonen för filmremsa."></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Visa filmremsa – visar bladen som miniatyrbilder längst ned på arbetsytan.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/sheettab_reader.png" alt="Ikonen för att visa flikar."></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Visa flikar – visar bladflikar längst ned på arbetsytan.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/presentation_mode2.png" alt="Trianglar för vänster och höger pil. "></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Föregående/nästa blad – går framåt eller bakåt bland bladen i en arbetsbok.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/presentation_mode3.png" alt="Ikonen för helskärm."></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Starta/avsluta helskärm – växlar mellan att expandera arbetsboken, så att den fyller hela skärmen, och visa den i ett fönster.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/pres_mode.png" alt="Ikonen för presentationsvisning."></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Avsluta presentationsläge – returnerar arbetsboken så att hela arbetsytan visas, inklusive menyer, verktygsfält och rutan Data.</td></tr></tbody></table>

## Arbetsyteläge

Från och med Tableau Desktop version 2026.3.1 finns ett arbetsyteläge som utökar den visuella arbetsytan samtidigt som de grundläggande redigeringskontrollerna fortfarande är tillgängliga.I arbetsyteläget är huvudverktygsfältet (inklusive Ångra, Gör om, Presentationsläge, Fokus, Visa mig och Tableau Agent), fliken Datakälla och statusfältet synliga.Rutan Data, hyllorna Rader och Kolumner samt korten Markeringar, Filter och Sidor är dolda.

Du växlar arbetsyteläget av och på genom att klicka på ikonen Arbetsyteläge ![](/tableau/current/sv-se/public/desktop/sv-se/Img/canvas_mode_icon_24x24.png) i verktygsfältet eller genom att gå till Fönster och välja Arbetsyteläge.

Så här skiljer sig arbetsyteläget från presentationsläget

|   | Arbetsyteläge | Presentationsläge |
| --- | --- | --- |
| Sparas eller inte | Sparas inte.Återställs till standardinställningen när du öppnar arbetsboken igen. | Sparas i .twb-filen och återställs när du öppnar arbetsboken igen |
| Huvudverktygsfält | Förblir synligt | Dolt |
| Fliken Datakälla och statusfält | Förblir tillgängliga | Dolda |