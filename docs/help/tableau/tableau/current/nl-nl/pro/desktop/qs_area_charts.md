---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9d590c853a921d513ac9f31fcd5d1167fffd53a800ede0304fc8a0b1027d0ee3
title: "Snelle start: Vlakdiagrammen"
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/qs_area_charts.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/qs_area_charts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f00b266ad1082bb99dfce1d221843e3289abde2a807033bd21709e5d10b29689
description: "Quick start: create an area chart to show accumulated totals over time."
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Een vlakdiagram maken

Een vlakdiagram is een lijndiagram waarbij het gebied tussen de lijn en de as wordt gearceerd met een kleur. Deze diagrammen worden doorgaans gebruikt om verzamelde totalen in de loop van de tijd weer te geven en vormen de conventionele manier om gestapelde lijnen weer te geven.

De basisbouwstenen voor een vlakdiagram zijn als volgt:

- **Markeringstype**: Gebied
- **Container Kolommen**: Dimensie
- **Container Rijen**: Meetwaarde
- **Kleur**: Dimensie

U kunt een vlakdiagram maken met discrete of continue dimensies.

- _Continue_ dimensies visualiseren data met een lineaire, continue as. Deze diagrammen zijn handig om trends en proportionele veranderingen weer te geven, vooral wanneer de datapunten niet gelijkmatig verdeeld zijn.
- _Discrete_ dimensies visualiseren gegevens met discrete, categorische kopteksten. Deze diagrammen zijn handig voor het weergeven van incrementele data, zoals boekperioden.

Zie [Dimensies en meetwaarden, blauw en groen](https://help.tableau.com/current/pro/desktop/nl-nl/datafields_typesandroles.htm) voor meer informatie over discrete en continue datatypen.

Volg deze stappen om een vlakdiagram te maken:

1. Maak verbinding met de databron **Voorbeeld - Superstore** (indien nodig kunt u deze downloaden van de [Tableau Public-pagina met steekproefdata](https://public.tableau.com/app/learn/sample-data)).
2. Navigeer naar een nieuw werkblad.
3. Sleep **Besteldatum** vanuit het deelvenster Data naar de container Kolommen.
4. Klik in de container Kolommen met de rechtermuisknop op JAAR (Besteldatum) en selecteer Maand.
    
    ![Menu Filter met de optie Maand geselecteerd en aangegeven met een highlight.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/area_charts1.2.png)
5. Sleep Hoeveelheid vanuit het deelvenster **Data** naar de container Rijen.
6. Sleep Verzendmethode van het deelvenster **Data** naar Kleur op de kaart Markeringen.
7. Klik op de kaart Markeringen op de vervolgkeuzelijst Markeringstype en Gebied.
    
    ![De typen vlakdiagrammen in het menu Markeringen, waarbij het type Gebied is geselecteerd.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/area_charts2.png)

De visualisatie wordt als volgt bijgewerkt:

![Een gestapeld vlakdiagram geeft het aantal orders in de loop van de tijd weer, gesegmenteerd op verzendmethode.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/area_charts1.png)

U kunt opmaak toevoegen aan een vlakdiagram. U kunt bijvoorbeeld de kleurlegenda bewerken en markeringslabels en randen inschakelen. Zie [Opmaken op werkbladniveau](https://help.tableau.com/current/pro/desktop/nl-nl/formatting_worksheet.htm) voor meer informatie.

U kunt ook highlightacties gebruiken bij vlakdiagrammen. Als u bijvoorbeeld een kleur in de legenda selecteert of de Highlighter inschakelt, krijgt het hele gebied een highlight in plaats van alleen de lijn. Zie [Highlightacties](https://help.tableau.com/current/pro/desktop/nl-nl/actions_highlight.htm) voor meer informatie.