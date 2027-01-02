---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cbb913217068a7fd41cec306649d4bcd33362d2f5e3957c9419ce144114ea3b1
title: Aangepaste lettertypen gebruiken
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/formatting_create_custom_fonts.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/formatting_create_custom_fonts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 42ab23b6c35a00cbbf1f55d93b5557e01283d2198343ff008ed20ae60d89c461
description: Use and publish custom fonts in Tableau visualizations and published workbooks.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Aangepaste lettertypen gebruiken

Tableau biedt een verscheidenheid aan lettertypen die u in uw visualisaties kunt gebruiken, inclusief de lettertypen in het standaardlettertype: Tableau. Het kan echter zijn dat u een ander lettertype wilt gebruiken dan het meegeleverde lettertype. U kunt bijvoorbeeld een lettertype gebruiken dat uniek is voor het merk van uw bedrijf.

Om een aangepast lettertype in Tableau te gebruiken, moet u het eerst installeren op de computers waarop Tableau wordt gebruikt. Dit geldt voor Tableau Desktop en, als u naar Tableau Server publiceert, alle computers waarop Tableau Server wordt gebruikt.

> [!IMPORTANT]
> 
> **Belangrijk**: als een lettertype dat is opgegeven in Tableau Desktop niet ook op alle knooppunten van Tableau Server is geïnstalleerd, vervangt Tableau Server het met een standaardlettertype.

Om er zeker van te zijn dat Tableau Server het lettertype correct kan weergeven, moet u ervoor zorgen dat het lettertype in de lijst met lettertypen staat die in de meeste browsers is geïnstalleerd. Deze veelgebruikte lettertypen worden webveilige lettertypen genoemd, zoals [hier](https://www.cssfontstack.com/) wordt beschreven (in het Engels).

**Opmerking:** Als u een werkmap downloadt in Tableau Server, worden aangepaste lettertypen niet met de werkmap gedownload.

Zie de onderstaande links voor meer informatie over het installeren van lettertypen:

- [Een lettertype installeren of verwijderen in Windows](https://support.microsoft.com/nl-nl/kb/314960) (Microsoft Knowledgebase)
- [Mac-basis: lettertypecatalogus](https://support.apple.com/nl-nl/HT201749) (Apple Support)

Nadat u het lettertype hebt geïnstalleerd, wordt het weergegeven in het opmaakvenster in Tableau Desktop. Daar kunt u het lettertype wijzigen op werkmap- of werkbladniveau. Zie [Opmaken op werkmapniveau](https://help.tableau.com/current/public/desktop/nl-nl/formatting_workbook.htm), [Opmaken op werkbladniveau](https://help.tableau.com/current/public/desktop/nl-nl/formatting_worksheet.htm) en [Tekst en getallen opmaken](https://help.tableau.com/current/public/desktop/nl-nl/formatting_specific.htm) voor meer informatie.

## Aangepaste lettertypen publiceren

Om een werkmap met een aangepast lettertype correct te kunnen publiceren, moet u weten hoe de auteur en de gepubliceerde werkmap communiceren.

<table style="width: 100%;"><colgroup><col style="width: 50%;"><col></colgroup><tbody><tr><td><p><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/Font_Flow_2.png" alt="Een diagram dat de verbindingen tussen een server, desktop, connector en Tableau aangeeft."></p></td><td><h4>Een aangepaste lettertypeworkflow publiceren</h4><ol style="list-style-type: upper-alpha;"><li value="1"><p>Werkmap is gemaakt in <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>.</p><p><span class="uicontrol">of</span></p></li><li value="2"><p>De werkmap wordt gemaakt met gebruik van webauthoring.</p></li></ol><p><span class="uicontrol">daarna</span></p><ol style="list-style-type: upper-alpha;" start="3"><li value="3"><p>De werkmap wordt gepubliceerd op Tableau Server.</p><p><span class="uicontrol">of</span></p></li><li value="4"><p>De werkmap wordt gepubliceerd op Tableau Cloud.</p></li></ol></td></tr></tbody></table>

<table class="table--plain"><tbody><tr><td><h4>Als</h4></td><td><h4>Dan</h4></td></tr><tr><td><p><span class="uicontrol">A</span>- De werkmap wordt gemaakt in <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>.</p></td><td><p>Kunt u elk lettertype dat op uw computer is geïnstalleerd in de werkmap gebruiken.</p></td></tr><tr><td><p><span class="uicontrol">B</span>- De werkmap wordt gemaakt met gebruik van webauthoring.</p></td><td><p>Kunnen alleen lettertypen die op Tableau Server of Tableau Cloud zijn geïnstalleerd, worden gebruikt bij het opmaken van uw tekst.</p></td></tr><tr><td><p><span class="uicontrol">C</span>- De werkmap wordt gepubliceerd op Tableau Server.</p></td><td><p>Moet elk aangepast lettertype op alle serverknooppunten worden geïnstalleerd.</p><p>Als het lettertype niet op Tableau Server is geïnstalleerd, wordt het niet geïnstalleerde lettertype bij publicatie vervangen met een ander lettertype.</p></td></tr><tr><td><p><span class="uicontrol">D</span>- De werkmap wordt gepubliceerd op Tableau Cloud.</p></td><td><p>Worden er alleen lettertypen weergegeven die door Tableau Cloud worden ondersteund.</p><p>Niet-ondersteunde lettertypen in de werkmap worden bij publicatie vervangen door een ander lettertype. Voor een lijst met ondersteunde lettertypen, zie <a href="https://help.salesforce.com/s/articleView?id=001472975&amp;type=1" target="_blank">Knowledge Base: Fonts not displaying as expected</a> (in het Engels).</p></td></tr></tbody></table>

### Problemen oplossen met aangepaste lettertypen in gepubliceerde werkmappen

Zodra de werkmap is gepubliceerd, moeten alle gebruikers de aangepaste lettertypen op hun computer hebben geïnstalleerd. Daarom is het een best practice om alleen Tableau-lettertypen of webveilige lettertypen te gebruiken.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Shaded-NoBorder.css');" class="TableStyle-Shaded-NoBorder" cellspacing="0"><colgroup><col class="Column-Column1"><col class="Column-Column1"></colgroup><thead><tr class="Head-Header1"><th class="HeadE-Column1-Header1"><h3 is="heading-item" :level="3" id="probleem">Probleem</h3></th><th class="HeadD-Column1-Header1"><h3 is="heading-item" :level="3" id="mogelijke-oplossing">Mogelijke oplossing</h3></th></tr></thead><tbody><tr class="Body-Body1"><td class="BodyE-Column1-Body1"><p>Sommige lettertypen worden in de weergave correct weergegeven, maar andere niet.</p></td><td class="BodyD-Column1-Body1">Wanneer een weergave veel markeringen heeft, zal de server de markeringen renderen en de markeringen als een statische afbeelding weergeven. Dit kan ertoe leiden dat sommige lettertypen in de weergave niet consistent zijn met de rest van de weergave. U kunt dit probleem oplossen door het aantal markeringen per weergave te verlagen.</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2"><p>De regelafstand is voor het lettertype voor iedereen anders.</p></td><td class="BodyD-Column1-Body2">Als de gebruiker het aangepaste lettertype op de computer heeft geïnstalleerd, wordt het lettertype correct weergegeven. Elke browser gebruikt echter een iets andere methode voor het renderen van lettertypen. Het is dus te verwachten dat er kleine verschillen zijn in lettertypen tussen verschillende browsers.</td></tr><tr class="Body-Body1"><td class="BodyB-Column1-Body1"><p>Er verschijnt een ander lettertype voor de gebruiker.</p></td><td class="BodyA-Column1-Body1">Als de gebruiker het aangepaste lettertype niet op de computer heeft geïnstalleerd, worden alle niet-geïnstalleerde lettertypen in de werkmap vervangen door een ander lettertype dat door de browser wordt geselecteerd.</td></tr></tbody></table>