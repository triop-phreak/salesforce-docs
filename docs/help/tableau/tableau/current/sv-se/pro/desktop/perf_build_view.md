---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1f48b9fc8510e0f54da9e1bf683f1bdc60c7d5e5441736c2da0b08e53e9f15e1
title: Designa för prestanda när du skapar en vy
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/perf_build_view.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/perf_build_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0cc149eff188c971648c16885c7fe16f5429c78dfa696cff2c88db2bc1c46d7d
description: Design for performance while building a view in Tableau.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Designa för prestanda när du skapar en vy

Du är ansluten till dina data och du har skapat din datakälla. Nästa steg är att börja skapa en vy i Tableau. Det finns ett par saker att tänka på när du skapar en arbetsbok för att få den att prestera snabbare medan du skapar den, såväl som efter den har skapats.

## Använd fältet Beskriv för att lära känna dina data

Istället för att dra ut en dimension till hyllan Rader för att se data – vilket kräver att Tableau renderar data som en korstabell, en av de långsammaste typerna av visualisering – kan du använda alternativet Beskriv fält. Högerklicka på fältet i rutan Data för att visa en beskrivning av datatypen såsom den rapporteras av datakällan, samt ett exempel på dimensionsmedlemmens värden.

## Håll arbetsböcker till en rimlig storlek

Ju färre arbetsblad och datakällor i en arbetsbok, desto snabbare fungerar den. Om du har ett stort ämne att utforska och är frestad att lägga allt i en enda gigantisk arbetsbok bör du tänka om. Lägg märke till om arbetsboken blir långsam med tillägget av en ny vy och ytterligare frågor. Om prestandan börjar lida när du expanderar omfattningen av arbetsboken bör du tänka på att dela upp den i separata filer.

## Stäng av automatiska uppdateringar

När du placerar ett fält på en hylla genererar Tableau vyn genom att automatiskt fråga efter data. Om du skapar en kompakt datavy kan frågorna vara tidskrävande och avsevärt försämra systemets prestanda. I det här fallet kan du stänga av frågor i Tableau medan du bygger vyn. Du kan sedan aktivera frågor igen när du är redo att se resultatet. Se [Stäng av Automatiska uppdateringar för att öka prestandan](https://help.tableau.com/current/pro/desktop/sv-se/queries_autoupdates.htm) för mer information.

## Håll utkik efter varningar

Tableau visar en dialogruta med prestandavarningar när du försöker placera en stor dimension (med många medlemmar) på en hylla. Dialogrutan presenterar fyra val, såsom visas nedan. Om du väljer att lägga till alla medlemmar kan du uppleva en kraftig försämring av prestanda.

![Ett varningsmeddelande om att antalet medlemmar som läggs till på en hylla överstiger det rekommenderade maximala antalet, med alternativet Filtrera och lägg sedan till markerat.](/tableau/current/sv-se/pro/desktop/sv-se/Img/wwd_warning.png)

Du kan även se en varning när du försöker skapa för många rutor i en tabell. I det här fallet varnar Tableau dig för att den begärda tabellen ”innehåller fler än det rekommenderade maximala antalet rutor”. Det är bäst att inte visa fler än det rekommenderade antalet rutor. Detta gäller även på grund av att du inte får en användbar vy.