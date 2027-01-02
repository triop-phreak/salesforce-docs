---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 58e9f6e98055091041c38b815babb879814ae3547b6ca0fb24f424216312571d
title: Visuele best practices
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/visual_best_practices.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/visual_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 27a405f030d0eabaf8e3729437c3bb751787be96c71e6e8c5ce50784bcbab355
description: Apply visual best practices for fonts, colors, and layout in Tableau.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Visuele best practices

De lettertypen, kleuren, arcering, uitlijning, randen en rasterlijnen in uw visualisatie zijn belangrijke onderdelen van zowel uw analyse als het verhaal dat u vertelt. Tableau-producten zijn zo ontworpen dat u prachtige visualisaties kunt maken die standaard gebruikmaken van visuele best practices. Hierdoor hoeft u niet na te denken over zaken als lettertypen en kleuren, tenzij u dat wilt.

Als u toch aanpassingen wilt aanbrengen, kunt u het uiterlijk van bijna alles wat u op een werkblad ziet zelf bepalen. Dit artikel beschrijft visuele best practices en tips om in gedachten te houden tijdens het aanpassen, van de ideale workflow tot hoe u het meeste uit knopinfo haalt.

## Formaat van groot naar klein

Wanneer u het uiterlijk en de beleving van uw werk verandert, kunt u het beste een workflow van groot naar klein gebruiken. Begin met het opmaken van lettertypen en titels op werkmapniveau en ga vervolgens verder met werkbladniveau. Bewaar het opmaken van de afzonderlijke onderdelen van een weergave voor het laatst. Een werkmap is de grootst mogelijke container voor opmaakwijzigingen. U bespaart tijd als u eerst wijzigingen op werkmapniveau aanbrengt.

![Pad van navigatiewerkbalk naar het menu Werkmap opmaken.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/format_workbook1.png)

Zie [Opmaken op werkmapniveau](https://help.tableau.com/current/public/desktop/nl-nl/formatting_workbook.htm), [Opmaken op werkbladniveau](https://help.tableau.com/current/public/desktop/nl-nl/formatting_worksheet.htm) en [Tekst en getallen opmaken](https://help.tableau.com/current/public/desktop/nl-nl/formatting_specific.htm) voor meer informatie.

## Kleuren doelgericht wijzigen

Als u de kleuren wilt wijzigen die uw visualisatie gebruikt, maakt Tableau het u gemakkelijk: klik gewoon op de kaart Kleur en vervolgens op Kleuren bewerken. U wilt bijvoorbeeld een belangrijke bevinding benadrukken. U kunt neutrale kleuren gebruiken met een enkele, heldere kleur om te accenturen waar u wilt dat uw kijkers aandacht aan besteden. Als u wilt dat de kleur bij het merk van uw bedrijf past, kunt u een aangepast kleurpalet maken. Zie [Aangepaste kleurenpaletten maken](https://help.tableau.com/current/public/desktop/nl-nl/formatting_create_custom_colors.htm) voor de stappen.

Wanneer u de kleuren wijzigt, houd dan rekening met de volgende best practices.

#### Discrete velden en categorische paletten

Discrete velden zijn velden waarvan de waarden uniek zijn. Een voorbeeld hiervan zijn klantnamen. Tableau koppelt automatisch discrete velden aan _categorische_ paletten. Deze paletten hebben kleuren die zich van elkaar onderscheiden, maar toch goed samenwerken in de visualisatie als geheel.

![Met het venster Kleuren bewerken kunt u data-items selecteren en een kleurenpalet toepassen. De kleur paars is geselecteerd.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/color4.png)

#### Kleuren voor afzonderlijke velden wijzigen

Nadat u een categorisch palet hebt geselecteerd, kunt u handmatig de kleuren wijzigen die aan specifieke velden zijn gekoppeld.

1. Dubbelklik (Control + Klik op Mac) vanuit het dialoogvenster Kleuren bewerken op een van de velden in het deelvenster Data-item selecteren.
2. Het kleurenpalet voor uw besturingssysteem wordt geopend, zodat u een nieuwe kleur voor het geselecteerde item kunt definiëren.

#### Continue velden en kwantitatieve paletten

Bij continue velden maken de waarden van het veld deel uit van een geheel (bijvoorbeeld de verkoop in de loop van de tijd). Tableau koppelt deze velden automatisch aan _kwantitatieve_ paletten, waarbij kleuren langs een continuüm of bereik lopen. Als de waarden van het veld positief zijn, is een enkel kleurbereik het beste:

![De legenda van het artikel toont het kleurenbereik van de blauwe kleur, dat varieert van lichtblauw aan de onderkant bij $ 545 tot donkerblauw aan de bovenkant bij $ 105.643.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/color5.png)

Als er zowel positieve als negatieve waarden zijn, kiest u een tweekleurenbereik:

![De optie Kleuren bewerken voor het venster Winstmeting, met een automatisch kleurenpalet geselecteerd.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/color6.png)

## Kleuren beperken

Als kleur op de juiste manier wordt gebruikt, kan dit de analyse verbeteren. Te veel kleuren kunnen leiden tot visuele overbelasting voor uw gebruikers en de analyse belemmeren. In de onderstaande weergave stellen de gestapelde balken abonnementen op mobiele telefoons voor en is de trendlijn het internetgebruik in de loop van de tijd. Op de eerste afbeelding staat Jaar op de container Kleuren. U ziet hoe moeilijk het is om de trendlijn te onderscheiden van alle andere kleuren en hoe gemakkelijk het is om de trendlijn te vinden in de tweede afbeelding, waar slechts twee kleuren te zien zijn.

![Het dashboard heeft te veel waarden voor kleuren.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/dashboard_best_practice2.gif)  
Klik op de afbeelding om de animatie opnieuw af te spelen

## Lettertypen gebruiken die de leesbaarheid online optimaliseren  

De lettertypen in het Tableau-lettertype zijn ontworpen voor gebruik bij datavisualisaties en zijn geoptimaliseerd voor leesbaarheid in kleine tekstgroottes. Tableau-visualisaties gebruiken deze standaard.

![Een menu met de verschillende lettertypen die u in het menu Lettertype kunt kiezen, waarbij de lettertypefamilie van Tableau is gemarkeerd.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/format_font_best_practices.png)

Als u een ander lettertype nodig hebt, kies dan een lettertype dat de leesbaarheid online optimaliseert, zoals het volgende:

- Arial
- Trebuchet MS
- Verdana
- Times New Roman
- Lucida sans

## Uw verhaal versterken met knopinfo  

Mensen die naar uw dashboard kijken, gebruiken intuïtief hun muis om markeringen te verkennen. Hierdoor verschijnt de knopinfo. Standaard wordt knopinfo in de meeste weergaven weergegeven. Ze vormen een geweldige manier om uw dataverhaal te versterken. U kunt uw knopinfo aanpassen door te klikken op Werkblad > Knopinfo.

Hier ziet u bijvoorbeeld een knopinfo voor een weergave van paginaweergaven voor een website:

![Knopinfo op een lijngrafiek.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/tooltip_best_practice1.jpg)

Hier is een voorbeeld van hoe de bovenstaande knopinfo herschreven en opgemaakt kan worden om te benadrukken wat belangrijk is voor de personen die naar deze weergave kijken:

![Knopinfo op een lijngrafiek.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/tooltip_best_practice2.jpg)

U kunt uw knopinfo ook herschrijven om een kort verhaal te vertellen. Hier ziet u bijvoorbeeld een knopinfo over het aantal olieplatforms in Italië.

![Knopinfo op een lijngrafiek.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/tooltip_best_practice3.jpg)

In het volgende voorbeeld is de knopinfo herschreven als een zin en zijn de belangrijkste elementen vetgedrukt om de aandacht van de kijker te trekken.

![Knopinfo op een lijngrafiek.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/tooltip_best_practice4.jpg)

## Uw assen overwegen

Standaard wordt een asbereik in Tableau automatisch aangepast op basis van de data in uw visualisatie. Filteren en andere acties kunnen het asbereik wijzigen. Als u een specifieke vergelijking tussen twee weergaven wilt maken, kan het wijzigen van het asbereik de analyse voor uw gebruikers bemoeilijken. Als dit het geval is, kunt u uw assen instellen op een specifiek, vast bereik. Zie [Voorbeelden: Verschillende asbereiken gebruiken (uniform, onafhankelijk, vast)](https://help.tableau.com/current/public/desktop/nl-nl/formatting_editaxes.htm#Examples) voor de stappen om dit te doen.

Als u met data werkt met een zeer groot bereik, is een vaste as mogelijk niet praktisch. Als dit het geval is, voeg dan rasterlijnen toe aan uw visualisatie. Rasterlijnen helpen uw gebruikers om zich te oriënteren wanneer de as automatisch wordt aangepast. Zie [Lijnen opmaken](https://help.tableau.com/current/public/desktop/nl-nl/formatting_worksheet.htm#Format_lines_) voor meer informatie.