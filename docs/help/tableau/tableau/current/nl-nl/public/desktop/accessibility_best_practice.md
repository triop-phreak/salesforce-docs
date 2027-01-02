---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f025a1091441b76e980e144ee73dae9c5b6962256a5bc47e83f66320412e1c7a
title: Best practices voor het ontwerpen van toegankelijke weergaven
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/accessibility_best_practice.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/accessibility_best_practice.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 311a7c6c91a4370f27cd29c9adff654cade14c83a09e25d4e5b4e2847df956bc
description: Design guidelines for building WCAG 2.2 AA-compliant Tableau views using color, titles, captions, and layout.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Best practices voor het ontwerpen van toegankelijke weergaven

U hebt een geweldige weergave gemaakt en u wilt deze toegankelijker maken, zodat al uw gebruikers de data kunnen zien en begrijpen.

Tableau ondersteunt verschillende besturingselementen voor het maken van toegankelijke weergaven. Deze besturingselementen voldoen aan de vereisten van US Section 508 en de richtlijnen voor toegankelijkheid van webinhoud (WCAG 2.2 AA). Zorg ervoor dat inhoud die wordt gedeeld vanuit Tableau Cloud of Tableau Server de stappen volgt in [Weergaven voor toegankelijkheid maken](https://help.tableau.com/current/public/desktop/nl-nl/accessibility_create_view.htm) en ook aansluit bij deze WCAG 2.2 AA-principes:

- **Waarneembaar:** Informatie en componenten van de gebruikersinterface moeten aan gebruikers worden gepresenteerd op een manier die de gebruikers kunnen waarnemen. Overweeg om alternatieve tekst of andere manieren op te nemen om de inhoud te presenteren.
- **Bedienbaar:** De componenten van de gebruikersinterface en de navigatie moeten toegankelijk zijn voor gebruikers vanaf de verschillende apparaten of methoden die ze gebruiken om met de weergave te communiceren.
- **Begrijpelijk:** De informatie die in de weergave wordt gepresenteerd, moet begrijpelijk zijn voor uw gebruikers. Gebruik bijvoorbeeld duidelijk te onderscheiden namen en labels voor verschillende elementen die in uw weergave worden getoond.

Volg de best practices die worden beschreven in dit artikel en in [Weergaven voor toegankelijkheid maken](https://help.tableau.com/current/public/desktop/nl-nl/accessibility_create_view.htm) om weergaven te maken die toegankelijk zijn voor al uw gebruikers wanneer ze worden gepubliceerd op Tableau Server of Tableau Cloud.

## Houd het simpel

**WCAG 2.1 AA-principe:** Begrijpelijk

Mogelijk hebt u veel informatie die u via uw weergave wilt communiceren. Weergaven met veel en/of complexe data kunnen echter moeilijk te begrijpen of te navigeren zijn met een schermlezer of toetsenbord. Gebruik de volgende richtlijnen om alles te communiceren wat u wilt, zonder uw gebruikers te overweldigen met een overvolle weergave.

- Aggregeer uw data waar mogelijk, om het aantal getoonde markeringen te verminderen. Als er meer dan 1000 markeringen worden weergegeven, kan dit ertoe leiden dat de weergave wordt gerenderd door de server, en niet door de browser. Deze gerenderde weergaven worden nog niet ondersteund voor WCAG-uitlijning.
    
    Gebruikers hebben ook toegang tot de pagina Data weergeven (standaard ingeschakeld) om de onderliggende data voor de cijfers te bekijken. U kunt de data van die pagina desgewenst ook downloaden naar een toegankelijke toepassing, zodat de gebruiker ze op die manier kan bekijken.
    
    **Voorbeeld**: Dit voorbeeld toont twee verschillende staafdiagramweergaven om het verschil tussen een gedetailleerde en geaggregeerde weergave te illustreren.
    
    <table><tbody><tr><th style="text-align: left;">Niet gemakkelijk toegankelijk - Te veel markeringen</th><th style="text-align: left;">Toegankelijker - Geaggregeerde weergave</th></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/notaccessible_5000marks.png" alt="Kolomdiagram met 5000 markeringen"></td><td><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/accessibilitycompliant_aggregated.png" alt="Kolomdiagram met tekstlabels en minder markeringen"></td></tr><tr><td><ul><li><p>Zoveel details maken de weergave een stuk lastiger om te begrijpen.</p></li><li><p>De weergave toont meer dan 5000 markeringen en bevat niet genoeg tekst om aan te geven wat de verschillende markeringen vertegenwoordigen.</p></li><li><p>De weergave is lastig te lezen door gebruikers die schermlezers nodig hebben.</p></li></ul></td><td><ul><li><p>Dit voorbeeld toont dezelfde weergave, waarbij de data op een hoger niveau zijn geaggregeerd.</p></li><li><p>Belangrijke datapunten zijn nog steeds opgenomen, maar zijn nu gemakkelijker te lezen en begrijpelijker voor gebruikers.</p></li><li><p>Het aantal markeringen is teruggebracht van ruim 5000 naar ongeveer 20.</p></li><li><p>Gebruikers kunnen nog steeds de onderliggende details van de markeringen lezen door de focus op de weergave te plaatsen en vervolgens op <span class="uicontrol">Enter</span> te drukken om de pagina <span class="uicontrol">Data weergeven</span> te openen.</p></li></ul></td></tr></tbody></table>
- Overweeg eenvoudige grafische elementen, zoals staaf- of lijndiagrammen, waarmee u tekst, kleur en vormen kunt gebruiken om meer context aan de weergave toe te voegen.
- Beperk het aantal markeringen en gebruik alleen de markeringen die de belangrijkste datapunten benadrukken.

Zie [Houd het simpel](https://help.tableau.com/current/public/desktop/nl-nl/accessibility_create_view.htm#SimpleAggregated) in [Weergaven voor toegankelijkheid maken](https://help.tableau.com/current/public/desktop/nl-nl/accessibility_create_view.htm) voor voorbeelden en informatie over hoe u dit type weergave kunt maken.

## Titels en bijschriften

**WCAG 2.1 AA-principe:** Waarneembaar, begrijpelijk

Goed beschrijvende tekst in titels en bijschriften biedt context aan gebruikers die ondersteunende technologie toepassen. Hiermee kunnen ze de data in uw weergave een stuk makkelijker begrijpen. Met de volgende richtlijnen kunt u de visuele aard van Tableau aanpassen aan de behoeften van al uw gebruikers.

- Beschouw uw weergaven als een aanvulling op de tekst die u gebruikt om ze te beschrijven.
- Gebruik tekst in titels en bijschriften om uw visualisaties en wat u eigenlijk wilt laten zien, helder te beschrijven.
- Gebruik eenvoudige, gemakkelijk te begrijpen taal. Vermijd jargon, acroniemen of afkortingen.
- Gebruik geen woorden als 'afbeelding van' of 'foto van' in uw tekstbeschrijvingen, omdat schermlezers deze informatie soms bevatten.
- Vermijd hoofdletters (bijvoorbeeld in kopteksten of titels), omdat deze moeilijk leesbaar kunnen zijn.
    
    **Voorbeeld:** Dit voorbeeld toont twee verschillende staafdiagrammen. Eén diagram met heel weinig tekst en de ander met titels en bijschriften om context toe te voegen
    
    <table><tbody><tr><th style="text-align: left;">Niet gemakkelijk toegankelijk - Te weinig tekst</th><th style="text-align: left;">Toegankelijker - Beschrijvende tekst toegevoegd om context te bieden</th></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/accessibility_NoTitlesandCaptions.png" alt="Kolomdiagram met minimale tekst"></td><td><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/accessibility_MoreTitlesandCaptions.png" alt="Kolomdiagram met toegevoegde titels en bijschriften"></td></tr><tr><td><ul><li><p>Een titel van één woord is niet beschrijvend genoeg.</p></li><li><p>De markeringen onderscheiden zich door kleur en grootte. Maar zonder aanvullende tekst kan de context voor deze markeringen moeilijk te begrijpen zijn.</p></li><li><p>Er is geen bijschrift of andere verklarende tekst om deze weergave te verduidelijken.</p></li></ul></td><td><ul><li><p>Dit voorbeeld toont dezelfde weergave, maar bevat aanvullende verklarende tekst in zowel de titel als het bijschrift.</p></li><li><p>Dezelfde contrastkleurschaal en grootteverschillen worden gebruikt, maar voor extra context zijn er labels toegevoegd aan de staafmarkeringen.</p></li></ul></td></tr></tbody></table>

Zie [Meer tekst tonen en zorgen dat deze nuttig is](https://help.tableau.com/current/public/desktop/nl-nl/accessibility_create_view.htm#UseText) in [Weergaven voor toegankelijkheid maken](https://help.tableau.com/current/public/desktop/nl-nl/accessibility_create_view.htm) voor informatie en voorbeelden over het bouwen van een weergave die tekst bevat voor meer context.

## Aanvullende tekst

**WCAG 2.1 AA-principe:** Waarneembaar, begrijpelijk

Als u meer tekst gebruikt dan alleen voor titels en bijschriften, kunnen gebruikers makkelijker de context begrijpen van hetgeen u toont. Ook kunt u zo de relatie tussen uw data en de verschillende besturingselementen beschrijven (zoals legenda's en filters).

Gebruik deze richtlijnen voor het toevoegen van extra tekst:

- Gebruik tekst in koppen op legenda's of filters om het besturingselement te beschrijven en wat het doet. U kunt ook tekstzones op een dashboard gebruiken om context aan uw visualisaties toe te voegen om diepgaander te beschrijven wat u laat zien.
- Voeg alternatieve tekst (alt-tekst) toe aan visualisaties. Vanaf Tableau 23.1 wordt de alternatieve tekst voor visualisaties automatisch gegenereerd. In Tableau 23.2 en hoger kunt u de automatisch gegenereerde alternatieve tekst bewerken om zo context toe te voegen waarvan u weet dat deze belangrijk is voor uw publiek.
- Verwijs waar mogelijk naar de besturingselementen op het label. Als u bijvoorbeeld het label voor een legenda wijzigt van **Subcategorie** naar **Kleursleutel voor producttype** kan dat gebruikers helpen om de relatie tussen de besturingselementen en de data beter te begrijpen.
- Als u tekst van een link in uw weergave opneemt, gebruik dan tekst die beschrijft waar de link de gebruiker naartoe brengt. Gebruik bijvoorbeeld tekst zoals 'Statistieken over de opwarming van de aarde voor 1990-2020'. Vermijd woorden als 'Klik hier', 'Meer' of 'Meer informatie'. Deze tekstvoorbeelden zijn te algemeen en kunnen verwarrend zijn voor gebruikers.
- **Voorbeeld:** In het volgende voorbeeld worden twee bellendiagrammen weergegeven. Eén weergave gebruikt alleen de tekst die standaard wordt getoond bij het maken van een weergave, en één weergave heeft extra tekst die context toevoegt aan de hele weergave om de betekenis over te brengen.
    
    <table><tbody><tr><th style="text-align: left;">Niet gemakkelijk toegankelijk - Te weinig tekst</th><th style="text-align: left;">Toegankelijker - Meer beschrijvende tekst</th></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/accessibility_no_text1.png" alt="bellendiagram met heel weinig tekst"></td><td><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/access_helptextbulbblechart1.png" alt="bellendiagram met titel, bijschriften en meer tekst"></td></tr><tr><td><ul><li><p>Deze weergave gebruikt alleen standaardtekst voor de bladtitel en standaardlabels voor de filters en legenda.</p></li><li><p>De markeringen onderscheiden zich alleen door grootte en kleur.</p></li><li><p>Er is geen bijschrift of andere verklarende tekst in de weergave opgenomen om context te bieden.</p></li></ul></td><td><ul><li><p>Dit voorbeeld toont dezelfde weergave, maar bevat aanvullende verklarende tekst.</p></li><li><p>Er is extra tekst toegevoegd aan de titel en het bijschrift om de relatie tussen de markeringen uit te leggen en om extra context te bieden over wat de weergave laat zien.</p></li><li><p>Markeringslabels worden toegevoegd om winstcijfers weer te geven, zodat gebruikers niet alleen op de kleur hoeven te vertrouwen om deze informatie te begrijpen.</p></li></ul></td></tr></tbody></table>

Zie [Meer tekst tonen en zorgen dat deze nuttig is](https://help.tableau.com/current/public/desktop/nl-nl/accessibility_create_view.htm#UseText) En [Weergaven voor toegankelijkheid maken](https://help.tableau.com/current/public/desktop/nl-nl/accessibility_create_view.htm#Edit) in [Weergaven voor toegankelijkheid maken](https://help.tableau.com/current/public/desktop/nl-nl/accessibility_create_view.htm) voor informatie en voorbeelden over hoe u een weergave kunt maken die extra tekst voor context bevat.

## Kleur en contrast

**WCAG 2.1 AA-principe:** Waarneembaar, begrijpelijk

Door kleuren te gebruiken kunt u de markeringen in uw weergave beter van elkaar onderscheiden. Voor gebruikers met een visuele beperking biedt kleur alleen echter niet altijd genoeg onderscheid. Te veel kleuren maken het extra lastig als er veel markeringen in een weergave voorkomen. Hanteer deze richtlijnen voor het toevoegen van kleur in uw weergaven:

- Tableau biedt een kleurenblind-palet waarmee u de juiste kleuren voor uw weergave kunt selecteren. Probeer voor elk kleurenpalet dat u gebruikt voldoende contrast te bieden en wijs ook kleuren toe die van elkaar verschillen in het licht-donkerspectrum.
- Gebruik voor lijnmarkeringen aanvullende opties zoals vormen, grootte en labels om ze beter te kunnen onderscheiden.
- Gebruik [tools voor contrastanalyse](https://www.paciellogroup.com/resources/contrastanalyser/) om de beste tekstkleuren en achtergronden met voldoende contrastverhoudingen te selecteren. Zorg ervoor dat het kleurcontrast voor tekst sterk is en voldoet aan de contrastverhoudingsnormen van 4,5:1 (3:1 voor grote tekst).
    
    **Voorbeeld:** Dit voorbeeld toont twee lijndiagrammen. In één diagram wordt kleur alleen gebruikt om de lijnen te onderscheiden, terwijl het andere diagram meer geschikte kleuren en vormen gebruikt om markeringen te onderscheiden
    
    <table><colgroup><col><col></colgroup><tbody><tr><th style="text-align: left;">Niet gemakkelijk toegankelijk - Alleen kleur gebruikt om markeringen te onderscheiden</th><th style="text-align: left;">Toegankelijker - Kleur en vorm gebruikt om markeringen te onderscheiden</th></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/accessibility_badcolor.png" alt="lijndiagram dat alleen kleur gebruikt om markeringen te onderscheiden"></td><td><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/accessibility_colorshape.png" alt="lijndiagram dat zowel kleur als vormen gebruikt om markeringen te onderscheiden"></td></tr><tr><td><ul><li><p>Deze weergave gebruikt alleen kleur om de lijnen van elkaar te onderscheiden.</p></li><li><p>De markeringen in de weergave gebruiken geen kleurenpalet dat volledig toegankelijk is voor gebruikers met een visuele beperking.</p></li></ul></td><td><ul><li><p>Dit voorbeeld toont dezelfde weergave, maar gebruikt zowel kleur als vorm om de markeringen te identificeren.</p></li><li><p>Een kleurenlegenda en een vormlegenda met duidelijke titels geven aan wat de kleuren en vormen in de weergave voorstellen.</p></li></ul></td></tr></tbody></table>

Zie [Weergaven voor toegankelijkheid maken](https://help.tableau.com/current/public/desktop/nl-nl/accessibility_create_view.htm#ColorContrast) in [Weergaven voor toegankelijkheid maken](https://help.tableau.com/current/public/desktop/nl-nl/accessibility_create_view.htm) voor informatie en voorbeelden over hoe u een weergave kunt maken waarin kleur wordt gebruikt om markeringen te onderscheiden.

## Uw weergave publiceren

**WCAG 2.1 AA-principe:** Waarneembaar, bedienbaar, begrijpelijk

Om uw weergaven beschikbaar te maken voor uw gebruikers, publiceert u uw weergave naar Tableau Server of Tableau Cloud. Klik vervolgens in het werkbalkmenu op Delen. Gebruikers kunnen werken met de weergave- en werkbalkknoppen met behulp van een schermlezer of toetsenbord. Zie [Toetsenbordtoegankelijkheid voor Tableau op het web](https://help.tableau.com/current/public/desktop/nl-nl/access_keyboard_navigation.htm) voor meer informatie.

Voor informatie over het publiceren en insluiten van werkmappen zoekt u naar de insluitcode en schakelt u de werkbalk uit. Zie [Weergaven voor toegankelijkheid maken](https://help.tableau.com/current/public/desktop/nl-nl/accessibility_create_view.htm#Publish) in [Weergaven voor toegankelijkheid maken](https://help.tableau.com/current/public/desktop/nl-nl/accessibility_create_view.htm).