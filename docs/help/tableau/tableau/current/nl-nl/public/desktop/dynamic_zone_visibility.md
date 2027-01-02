---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a427a667e44090ec6624fa39fa7e0b28ba3a0b28f1efdeb22a7109ac63be02f7
title: Dynamische zonezichtbaarheid gebruiken
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/dynamic_zone_visibility.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/dynamic_zone_visibility.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1054a5f9fb319a5b5e23b7de28f95fcf2cde3fdfb0390a4b8c721f06cf7d0c31
description: Use Dynamic Zone Visibility to show or hide dashboard zones based on a field or parameter value.
products:
  - Tableau Cloud
  - Tableau Server
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Dynamische zonezichtbaarheid gebruiken

Dashboardruimte is waardevol, vooral als u geleidelijk inzichten over data wilt onthullen. Met dynamische zonezichtbaarheid kunt u zones (naast elkaar gerangschikte of zwevende dashboardelementen) verbergen of weergeven op basis van de waarde van een veld of parameter. Tijdens uw interacties verschijnen of verdwijnen er zones op uw dashboard. Het resultaat is een dynamisch dashboard dat geen afbreuk doet aan de door u gewenste lay-out.

U kunt [objecten weergeven of verbergen door op een dashboardknop te klikken](https://help.tableau.com/current/pro/desktop/nl-nl/dashboards_create.htm#Show), maar met behulp van dynamische zonezichtbaarheid kunt u objecten automatisch weergeven en verbergen. Dit is ideaal voor dashboards die door verschillende gebruikersgroepen worden gebruikt. U wilt bijvoorbeeld verschillende zones aan verschillende gebruikersgroepen laten zien wanneer zij uw dashboard bezoeken.

U kunt dynamische zonezichtbaarheid ook met [Parameteracties](https://help.tableau.com/current/pro/desktop/nl-nl/actions_parameters.htm) gebruiken. Wanneer een gebruiker bijvoorbeeld op een markering in een visualisatie klikt, verschijnt een zone die voorheen verborgen was. Dit is ideaal voor complexe dashboards, omdat u hiermee kunt bepalen wanneer diepere dataniveaus moeten worden weergegeven.

## Ondersteunde veldtypen

Velden of parameters kunnen alleen voor dynamische zonezichtbaarheid worden gebruikt als ze een van de volgende dingen zijn:

- Booleaanse waarde
- Enkelvoudige waarde
- Onafhankelijk van de visualisatie, wat betekent dat het veld een constante waarde retourneert die onafhankelijk is van de structuur van de visualisatie, zoals een LOD-berekening

## Een dynamische dashboardzone configureren

Het volgende voorbeeld heeft twee bladen die [Superstore-data](https://help.tableau.com/current/guides/get-started-tutorial/nl-nl/get-started-tutorial-connect.htm) gebruiken: het eerste blad heeft een staafdiagram met de verkoop per categorie, en het tweede blad heeft een staafdiagram met de verkoop per subcategorie. Met dynamische zonezichtbaarheid wordt het tweede blad pas zichtbaar nadat u op een markering in de zone Verkoop per categorie hebt geklikt. In dit voorbeeld wordt gebruikgemaakt van een berekend Booleaans veld, dat wordt gebruikt als bronveld voor een parameteractie. Om de berekening te kunnen gebruiken als bronveld voor de parameteractie moet de berekening worden toegevoegd aan de kaart Markeringen.

1. [Maak een parameter](https://help.tableau.com/current/pro/desktop/nl-nl/parameters_create.htm) vanuit het blad Verkoop per categorie. In dit voorbeeld moet de parameter Datatype worden ingesteld op Booleaanse waarde.
2. [Maak een berekend veld](https://help.tableau.com/current/pro/desktop/nl-nl/calculations_calculatedfields_formulas.htm) vanuit het blad Verkoop per categorie. In dit voorbeeld wordt de volgende berekening gebruikt: `True`
3. Sleep de zojuist gemaakte berekening op het werkblad Verkoop per categorie naar Details op de kaart Markeringen.
4. Maak een dashboard.
5. Sleep het werkblad dat altijd zichtbaar moet zijn naar uw dashboard. In ons voorbeeld willen we dat 'Verkoop per categorie' zichtbaar is.
6. Klik in uw dashboard op de zone Verkoop per categorie (dashboardobject). [Maak vervolgens een parameteractie](https://help.tableau.com/current/pro/desktop/nl-nl/actions_parameters.htm) via het menu Werkblad op uw dashboard. In dit voorbeeld wordt de volgende Parameter wijzigen\-actie gebruikt:  
    Het bronblad is ingesteld om het door u gemaakte dashboard en het blad Verkoop per categorie te gebruiken.  
    De Doelparameter is de parameter die u hebt gemaakt.  
    Het Bronveld is de berekening die u hebt gemaakt.  
    ![Een parameteractie geconfigureerd zoals beschreven in de tekst voorafgaand aan deze afbeelding](/tableau/current/nl-nl/public/desktop/nl-nl/Img/dynamic_zone_action.png)
7. Sleep het werkblad Verkoop per subcategorie naar uw dashboard.
8. Klik op de zone Verkoop per categorie. Klik in de rechterbovenhoek op de pijl van de vervolgkeuzelijst en selecteer Gebruiken als filter.
9. Klik op de zone Verkoop per subcategorie en klik vervolgens op het tabblad Lay-out.
10. Schakel het selectievakje Zichtbaarheid beheren met waarde in.
11. Selecteer in de vervolgkeuzelijst de parameter die u hebt gemaakt om de zonezichtbaarheid te regelen.

**Opmerking:** als de optie 'Zichtbaarheid beheren met waarde' niet het veld bevat dat u wilt gebruiken, controleer dan of het veld een ondersteund veldtype is.

![Het selectievakje 'Zichtbaarheid beheren met waarde' is ingeschakeld en de parameter met de naam 'Zone verbergen met parameter' is geselecteerd](/tableau/current/nl-nl/public/desktop/nl-nl/Img/dynamic_zone_visibility.png)

Wanneer u nu op een categorie in de zone Verkoop per categorie klikt, verschijnt de zone Verkoop per subcategorie in uw dashboard.

![Een animatie van het klikken op een markering op een dashboard waardoor met behulp van dynamische zonezichtbaarheid een andere grafiek verschijnt](/tableau/current/nl-nl/public/desktop/nl-nl/Img/dynamic_zone_demo.gif)

## Beperkingen en speciale gevallen

De functionaliteit voor dynamische zonezichtbaarheid werkt niet wanneer u het werkblad gebruikt in [verhalen](https://help.tableau.com/current/pro/desktop/nl-nl/stories.htm) (een reeks visualisaties die samenwerken om informatie over te brengen).