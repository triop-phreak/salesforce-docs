---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f8d2ba1d47569e932e5210de6e2eb2c6e2323e6f3c25c56cf40694741c3c068e
title: Dataweergaven maken voor toegankelijkheid
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/accessibility_overview.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/accessibility_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ceb9ba4b4950dcd8556eaccfae75aa72cd22c16e5e3ee67b1049f90b139fac46
description: Requirements and features for building WCAG 2.2 AA and Section 508 accessible data views in Tableau.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Dataweergaven maken voor toegankelijkheid

Met Tableau kunt u dashboards maken die voldoen aan de richtlijnen voor toegankelijkheid van webinhoud (WCAG 2.2 AA). Dit is nuttig als u uw dashboards voor zoveel mogelijk mensen toegankelijk wilt maken of als uw werk moet voldoen aan de vereisten van [US Section 508](https://www.section508.gov/) of andere wet- en regelgeving met betrekking tot toegankelijkheid. Hiertoe behoort het maken van weergaven die toegankelijk zijn voor gebruikers die zijn aangewezen op schermlezers, brailletoetsenborden, navigatie uitsluitend via toetsenbord, enz.

## Bedieningselementen weergeven die toegankelijkheid ondersteunen

U kunt Tableau Desktop gebruiken om een toegankelijke weergave te maken met elementen die voldoen aan de richtlijnen voor toegankelijkheid van webinhoud (WCAG 2.2 AA). Vervolgens kunt u die weergave publiceren en insluiten op een webpagina die ook voldoet aan WCAG 2.2 AA.

Hieronder ziet u een voorbeeld van een weergave met een spreidingsdiagram en verschillende elementen die de toegankelijkheid verbeteren. Zie [Best practices voor het ontwerpen van toegankelijke weergaven](https://help.tableau.com/current/pro/desktop/nl-nl/accessibility_best_practice.htm) en [Weergaven voor toegankelijkheid maken](https://help.tableau.com/current/pro/desktop/nl-nl/accessibility_create_view.htm) voor meer informatie.

![Spreidingsdiagram met toelichting van toegankelijke elementen genummerd 1-8](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/accessibility_callout1.png)  
Titel (1), filters met enkele en meerdere waarden (2), categorische legenda's (3), bijschriften (4), tabbladen (5), alternatieve tekst voor visualisaties (6), palet Kleurenblind (7), venster Data weergeven (8).  

**Opmerking:** met het palet Kleurenblind kunt u kleuren selecteren die gebruikers met een visuele beperking kunnen herkennen. Wanneer u kleuren aan verschillende dimensiewaarden toewijst, zorg er dan voor dat ze voldoende contrast bieden en niet te dicht bij elkaar liggen in het licht-donkerspectrum.

## Extra ondersteuning voor toegankelijke weergaven

Naast de bedieningselementen die in de afbeelding worden weergegeven, ondersteunt Tableau ook de volgende functies voor het maken van toegankelijke weergaven:

- Toetsenbordnavigatie
- Programmatische context voor ondersteunende technologieën (met behulp van ARIA-rollen)
- Een tekstequivalent voor diagrammen en visualisaties
- Naleving van normen voor kleurcontrast
- Verificatie tijdens inloggen bij Tableau Server voor ingesloten weergaven
- Alternatieve tekst voor visualisaties (Tableau Cloud versie 23.2 en hoger)

**Opmerking:** als u een databron gebruikt waarvoor verificatie vereist is, kunt u de referenties voor de databron insluiten tijdens het publiceren om te voorkomen dat de verificatiepagina wordt weergegeven en om deze toegankelijker te maken. Zie [Referenties instellen voor toegang tot uw gepubliceerde data](https://help.tableau.com/current/pro/desktop/nl-nl/publishing_sharing_authentication.htm), "Het verificatietype instellen", sectie Ingesloten wachtwoord voor meer informatie over het insluiten van referenties voor de databron.

## Extra resources

De volgende externe resources kunnen u helpen bij het ontwerpen van toegankelijke weergaven.

- [Richtlijnen voor toegankelijkheid van webinhoud](https://www.w3.org/WAI/standards-guidelines/wcag/glance/) (WCAG 2.2 AA)
- [Tips en hulpmiddelen voor kleurcontrast](https://www.smashingmagazine.com/2014/10/color-contrast-tips-and-tools-for-accessibility/)
- [Analyzer van kleurcontrast](https://www.paciellogroup.com/resources/contrastanalyser/)

**Disclaimer:** hoewel we er alles aan doen om ervoor te zorgen dat deze links naar externe websites accuraat, actueel en relevant zijn, kan Tableau geen verantwoordelijkheid nemen voor de nauwkeurigheid of recentheid van pagina's die door externe providers worden onderhouden. Neem contact op met de externe site voor antwoorden op vragen over de inhoud op de site.

Raadpleeg de volgende onderwerpen in deze sectie voor informatie over en richtlijnen en voorbeelden voor het maken van toegankelijke weergaven.

## Andere artikelen in deze sectie