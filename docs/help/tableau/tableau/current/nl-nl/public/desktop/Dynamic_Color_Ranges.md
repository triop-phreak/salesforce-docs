---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 433f6e424db00f625f517958a4b1cc51dda314f18b383c79f3dca7fa2d8b7ff7
title: Dynamische kleurbereiken
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/Dynamic_Color_Ranges.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/Dynamic_Color_Ranges.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 13a5d3566e7498bb7ba9f5d182ea40ba44e3301c5303e78048d382872d8aa280
description: Met dynamische kleurbereiken kunt u kleurbereiken koppelen aan de waarde van een parameter, zodat u datatrends effectiever kunt visualiseren
products:
  - Tableau Desktop
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Dynamische kleurbereiken

Met dynamische kleurbereiken kunt u kleurbereiken koppelen aan de waarde van een parameter, zodat u datatrends effectiever kunt visualiseren. Met parameteracties kunt u kleurbereiken dynamisch bijwerken op basis van selecties of markeringen waar de muis boven is geplaatst. Bovendien kunt u het begin-, midden- en eindpunt van het kleurbereik koppelen aan een parameter. Dit biedt niet alleen mogelijkheden voor aanpassing, maar helpt ook bij het negeren van sterk afwijkende data die een vertekend beeld kunnen geven van het kleurenpalet. U kunt ook bereikwaarden in verschillende visualisaties synchroniseren op een dashboard, zodat u sneller inzichten krijgt.

## Ondersteunde typen velden en kleurenpaletten gebruiken

U kunt een dynamisch kleurbereik gebruiken met doorlopende velden, meestal meetwaarden. Deze kunnen worden toegepast op kwantitatieve kleurenpaletten in Tableau, zoals sequentiële en uiteenlopende kleurenpaletten.

### Sequentiële kleurenpaletten

Meestal wordt bij een sequentieel palet één enkele kleur weergegeven, waarvan de intensiteit varieert. U moet minimaal de twee eindkleuren in het sequentiële kleurenbereik opgeven.  
  
![Een optie in het sequentiële oranje kleurenpalet.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/dcr_sequential.png)

### Uiteenlopende kleurenpaletten

Een uiteenlopend kleurenpalet is vergelijkbaar met twee sequentiële paletten die een kleur in het midden delen, maar verschillende uitersten hebben. Dit type palet toont twee waardebereiken, waarbij de kleurintensiteit (hoe donker of hoe licht) de omvang van het nummer aangeeft en de werkelijke kleur (oranje of blauw) aangeeft uit welk bereik het nummer komt. Uiteenlopende paletten worden meestal gebruikt om het verschil tussen positieve en negatieve nummers weer te geven.  
  
![Een optie voor een uiteenlopend rood en blauw kleurenpalet in Tableau.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/dcr_divergeng.png)

## Een dynamisch kleurbereik configureren op basis van een geselecteerde markering

Vanaf Tableau 25.3 kunt u het kleurbereik automatisch bijwerken op basis van geselecteerde markeringen. Hierdoor zijn er geen aparte workflows voor parameters en parameteracties meer nodig.

Het begin-, midden- of eindpunt van een kleurbereik configureren:

1. Selecteer Kleur op de kaart Markeringen en kies vervolgens Kleuren bewerken…
2. Selecteer in het vervolgkeuzemenu de optie Bijwerken na interactie voor het gewenste punt in het bereik (Begin, Midden of Einde).
3. Keer terug naar uw visualisatie en klik op een markering om de overeenkomstige waarde voor het gekozen punt in het bereik in te stellen.

Herhaal dit proces voor alle andere punten in het bereik die u dynamisch wilt bijwerken.  
  
![Dialoogvenster Kleuren bewerken met de optie om het begin, het midden en het einde in te stellen voor Bijwerken na interactie.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/dynamic_color_selection.png)

## Een dynamisch kleurbereik configureren met een bestaande parameter

U kunt ook een dynamisch kleurbereik configureren voor elk kwantitatief, doorlopend veld dat in een bestaande parameter wordt gebruikt.

1. Nadat uw parameter is ingesteld, selecteert u Kleuren op de kaart Markeringen.
2. Selecteer Kleuren bewerken…
3. Vouw in het dialoogvenster Kleuren bewerken de vervolgkeuzelijst naast het begin- en eindpunt uit. U kunt Automatisch of Aangepast kiezen, of u kunt een parameter gebruiken om het kleurbereik zo in te stellen dat het dynamisch wordt bijgewerkt met parameteracties.  
      
    ![Configureer een dynamisch kleurbereik met het dialoogvenster Kleur bewerken.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/dcr_edit_colors.png)

## Een dynamisch kleurbereik verbinden met een parameteractie

U kunt elke gewenste waarde in een parameterbesturingselement typen om een efficiënter kleurcontrast te bereiken. Voor een meer interactieve oplossing kunt u de parameter zo configureren dat het kleurbereikpunt aan een parameteractie wordt gekoppeld.

1. [Maak dan een parameteractie](https://help.tableau.com/current/pro/desktop/nl-nl/actions_parameters.htm#Maken) met de volgende eigenschappen:
2. Stel het Bronblad in op het werkblad of een werkblad op een dashboard.
3. Stel de Doelparameter in op de parameter die u aan het dynamische kleurbereik wilt koppelen.
4. Stel het Bronveld in op een doorlopende meetwaarde die wordt gebruikt om kleur te coderen.
5. Stel de Aggregatie in:
    
    - Gebruik Minimum of Eerste kwartiel voor het begin van het kleurbereik.
    - Gebruik Maximaal of Derde kwartiel voor het einde van het kleurbereik.
6. Zorg ervoor dat Na wissen van sectie is ingesteld op Huidige waarde behouden. Zo weet u zeker dat uw kleurenpaletwijzigingen tussen interacties behouden blijven.  
      
    ![Voeg een dialoogvenster Parameteractie toe met een dynamisch kleurbereik dat is ingesteld op een doorlopend veld.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/dcr_parameteraction.png)

Met deze parameteractie wordt uw kleurbereik dynamisch bijgewerkt terwijl u met markeringen op de visualisatie werkt.

## Beperkingen en speciale gevallen

Dynamische kleurbereiken worden niet bijgewerkt binnen [Verhalen](https://help.tableau.com/current/pro/desktop/nl-nl/stories.htm).

Als u de parameter verwijdert die voor het dynamische kleurbereik wordt gebruikt, wordt de bereikwaarde ingesteld op de meest recente parameterwaarde. De volgende keer dat u de kleur bewerkt, ontvangt u een bericht waarin u wordt gevraagd een nieuwe parameter voor het dynamische kleurbereik te kiezen.