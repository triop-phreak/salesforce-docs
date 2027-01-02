---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 851446ade16b9b573f0fa508f55570376eb6d037b31a268680755c8b507180f1
title: "Snelle start: Combinatiegrafieken"
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/qs_combo_charts.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/qs_combo_charts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e40cdd69b5791a472a99329f441a9f8780cf09c497fe9cf51c922d825e85271a
description: "Quick start: build a combination chart using multiple mark types."
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Een combinatiediagram maken

Combinatiediagrammen zijn weergaven waarin meerdere markeringstypen in dezelfde visualisatie worden gebruikt. U kunt bijvoorbeeld de winstsom weergeven als staven met een lijn door de staven die de verkoopsom aangeeft. U kunt ook combinatiediagrammen gebruiken om meerdere detailniveaus in dezelfde weergave weer te geven. U kunt bijvoorbeeld een lijndiagram maken met afzonderlijke lijnen die de gemiddelde verkoopcijfers over een bepaalde periode voor elk klantsegment weergeven. Vervolgens kunt u een andere lijn maken die het gecombineerde gemiddelde over alle klantsegmenten weergeeft.

Volg de onderstaande stappen om een combinatiediagram te maken:

1. Maak verbinding met de databron Voorbeeld - Superstore (indien nodig kunt u deze downloaden van de Tableau Public-pagina met steekproefdata).
2. Navigeer naar een nieuw werkblad.
3. Sleep **Besteldatum** vanuit het deelvenster Data naar de container Kolommen.
4. Klik in de container Kolommen met de rechtermuisknop op JAAR (Besteldatum) en selecteer Maand.
    
    ![Menu Filter met de optie Maand geselecteerd en aangegeven met een highlight.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/area_charts1.2.png)
5. Sleep Verkoop vanuit het deelvenster **Data** naar de container Rijen.
6. Sleep vanuit het deelvenster **Data** Winst naar de container Rijen en plaats het aan de rechterkant van SOM(Verkoop).
7. Klik in de container Rijen met de rechtermuisknop op SOM(Winst) en selecteer Dubbele as.
    
    ![Een lijndiagram met het contextmenu uitgevouwen en de optie Dubbele as geselecteerd.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/combo_chart3.png)
    
    De weergave wordt bijgewerkt. Namen van meetwaarden worden toegevoegd aan Kleur op de kaart Markeringen om de lijnen van elkaar te onderscheiden.
    
    ![Een visualisatie van een lijndiagram dat de winst en de verkoop per maand weergeeft, waarbij de winst blauw en de verkoop oranje wordt weergegeven.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/combo_chart2.png)
    
    **Opmerking**: Sommige markeringen kunnen achter andere verborgen zijn. Om de markeringen naar voren of naar achteren te verplaatsen, klikt u met de rechtermuisknop op een van de assen in de visualisatie en selecteert u Markeringen naar achteren verplaatsen of Markeringen naar voren verplaatsen.
8. Klik op de kaart Markeringen voor SOM(Winst) op de vervolgkeuzelijst Markeringstype en selecteer Staaf.
    
    ![Kaart Markeringen met de markering Som van de winst geselecteerd en een uitgevouwen vervolgkeuzemenu met de optie Staafdiagram geselecteerd.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/combo_chart4.png)
9. Klik in de visualisatie met de rechtermuisknop op de as Winst en selecteer As synchroniseren.
    
    ![Een staafdiagram met het contextmenu uitgevouwen en de optie As synchroniseren geselecteerd.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/combo_chart5.png)
    
    De weergave wordt bijgewerkt en ziet er als volgt uit:
    
    ![Een visualisatie die de winst en de verkoop per maand weergeeft, waarbij de winst als blauwe staven wordt weergegeven en de verkoop als een oranje lijn.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/combo_chart6.png)