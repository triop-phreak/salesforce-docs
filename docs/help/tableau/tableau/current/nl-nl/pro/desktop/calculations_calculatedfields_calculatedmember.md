---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b3cda4493be336c1a9160aaa92dd8d86c295430bf852d466d2b2f7e41459ef50
title: Een berekend lid maken
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/calculations_calculatedfields_calculatedmember.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/calculations_calculatedfields_calculatedmember.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9f3cbb5e0b64e0653c8162de5ed30b65b762bd26eca6d96dee395e93162ab6e1
description: Create calculated members in multidimensional data sources using MDX formulas.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Een berekend lid maken

Als u een multidimensionale databron gebruikt, kunt u berekende leden maken met behulp van MDX-formules in plaats van Tableau-formules. Een berekend lid kan een berekende meetwaarde zijn, wat net als een berekend veld een nieuw veld in de databron is, of een berekend dimensielid, wat een nieuw lid is binnen een bestaande hiërarchie. Als een Product-dimensie bijvoorbeeld drie leden heeft (Frisdrank, Koffie en Crackers), kunt u een nieuw berekend lid met de naam Dranken definiëren, waarin de leden Frisdrank en Koffie bij elkaar worden opgeteld. Wanneer u de dimensie Producten vervolgens op de container Rijen plaatst, worden vier rijen weergegeven: Frisdrank, Koffie, Crackers en Dranken.

**Opmerking**: in Tableau worden multidimensionale databronnen alleen ondersteund in Windows.

## Berekende leden definiëren

U kunt een berekend dimensielid definiëren door Berekende leden in het menu van het deelvenster Data te selecteren. In het dialoogvenster Berekende leden dat wordt geopend, kunt u berekende leden maken, verwijderen en bewerken.

![Het vervolgkeuzemenu Dimensie met Berekende leden geselecteerd.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/calc_field10.png)

Ga als volgt te werk om een nieuw berekend lid te maken:

1. Klik op Nieuw om een nieuwe rij toe te voegen aan de lijst met berekende leden bovenaan het dialoogvenster.
    
    ![Het dialoogvenster Berekende leden met de knop Nieuw gemarkeerd.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/calc_member2.png)
2. Typ een naam voor het nieuwe berekende lid in het gebied voor het definiëren van leden.
    
    ![Het dialoogvenster Definitie van berekeningslid met de naam ingesteld op Zuid en de hiërarchie op Marktsegment.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/calc_member3.png)
3. Specificeer Bovenliggend item voor het nieuwe berekende lid. Alle leden is standaard geselecteerd. U kunt echter Geselecteerd lid kiezen om door de hiërarchie te bladeren en een specifiek bovenliggend item te selecteren.
    
    **Opmerking**: het is niet mogelijk een bovenliggend item op te geven als u bent verbonden met Oracle Essbase.
4. Geef het nieuwe lid een volgorde voor oplossen.
    
    Soms kan één cel in uw databron worden gedefinieerd door twee verschillende formules. De oplosvolgorde definieert de prioriteit die aan elke formule wordt gegeven. Formules met een lagere oplosvolgorde worden eerst opgelost. De standaardoplosvolgorde is nul.
5. Als u bent verbonden met een Microsoft Analysis Services-databron, bevat de berekeningseditor het selectievakje Uitvoeren vóór SSAS. Kies deze optie om de Tableau-berekening uit te voeren vóór eventuele Microsoft Analysis Services-berekeningen. Zie [Microsoft Analysis Services](https://help.tableau.com/current/pro/desktop/nl-nl/examples_msas.htm) voor informatie over het verbinden met Microsoft Analysis Services-databronnen.
6. Typ of plak een MDX-expressie in het grote witte tekstvak.
7. Klik op Formule controleren om te controleren of de formule geldig is.
8. Klik op OK als u klaar bent.

Het nieuwe lid wordt weergegeven in het deelvenster Data, hetzij in het gebied Meetwaarden, als u \[Meetwaarden\] als bovenliggend item hebt gekozen, hetzij in het gebied Dimensies onder het opgegeven bovenliggende lid. U kunt het nieuwe lid op dezelfde manier gebruiken als andere velden in de weergave.