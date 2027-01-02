---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 19dab3b676c27ef099b24090133edf4f36d450a57d2e1e8806b2e2d6afa23838
title: Weergaven en werkmappen downloaden
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/export.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/export.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 24a8134f1e219698775d43162e18c504e08bfa881d42afbdb33a83e148e47cfa
description: Download views and workbooks as an image, PDF, CSV, PowerPoint, and other formats on Tableau Cloud or Tableau Server.
products:
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Weergaven en werkmappen downloaden

**Opmerking:** zie [Koppeling naar een PNG-, PDF- of CSV-bestand van een weergave](https://help.tableau.com/current/pro/desktop/nl-nl/link_view.htm) als u naar weergaven in andere formaten wilt koppelen in plaats van ze te downloaden.Of zie [Weergaven exporteren](https://help.tableau.com/current/pro/desktop/nl-nl/save_export_image.htm) en [Data exporteren](https://help.tableau.com/current/pro/desktop/nl-nl/save_export_data.htm) als u Tableau Desktop gebruikt.

1. Klik bovenaan een weergave in Tableau Cloud of Tableau Server op Downloaden.Of klik op de downloadknop ![Downloadpictogram, weergegeven door een rechthoek met een naar beneden wijzende pijl.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/download_icon.png) waar deze ook op de pagina verschijnt.
    
    ![Downloadpictogram, met de optie om een formaat te kiezen om te downloaden.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/export1_92.png)
2. Selecteer een downloadformaat:
    
    **Opmerking:** welke downloadformaten voor u beschikbaar zijn, is afhankelijk van de machtigingen die zijn verleend door Tableau-inhoudseigenaren en sitebeheerders.
    
    ![Contextmenu van Downloaden met de optie om de gemarkeerde PowerPoint te downloaden.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/export_pp_online2.png)
    
    - **Afbeelding**: downloadt een afbeelding van de weergave in .png-formaat.Alle filters, parameters en selecties die op dat moment in Tableau zijn toegepast, worden in de gedownloade afbeelding weergegeven.Zie [Weergaven exporteren met uitbreidingen en Pulse-objecten](#Exportin) voor weergaven die uitbreidingen of Pulse-objecten bevatten.
    - **Data**: opent een nieuw tabblad in het browservenster en geeft de data van de weergave in samenvatting en detail weer.Vervolgens kunt u de data downloaden als een bestand met door komma's gescheiden waarden (.csv).
        
        Wanneer u vanaf een dashboard downloadt, klikt u eerst op het specifieke blad met de gewenste data.
    - **Kruistabel**: opent een dialoogvenster om downloadopties te selecteren.Als u een dashboard bekijkt, selecteert u een blad uit het dashboard om te downloaden.Selecteer onder Opmaak selecteren de optie .csv of Microsoft Excel (.xlsx).
        
        Voor dashboards worden alle bladen weergegeven, inclusief verborgen bladen.
        
        Alle filters, parameters of selecties die op dat moment in Tableau zijn toegepast, worden in de gedownloade kruistabel weergegeven.
    - **PDF**: opent een dialoogvenster om downloadopties te selecteren.Selecteer onder **Opnemen** het onderdeel van de werkmap dat u wilt downloaden.Selecteer deze weergave, specifieke bladen uit een werkmap of dashboard of alles.Selecteer Schalen om het uiterlijk van de afbeelding in de PDF te bepalen.Selecteer het papierformaat en de afdrukstand.
        
        Als u een dashboard downloadt in PDF-formaat, worden webpaginaobjecten niet opgenomen.
    - **PowerPoint**: downloadt geselecteerde bladen als afbeeldingen op afzonderlijke dia's in een PowerPoint-presentatie.Voor weergaven zonder tabbladen kunt u alleen de inhoud selecteren die op dat moment zichtbaar is.Verborgen bladen die zichtbaar zijn in een dashboard, kunnen echter worden geselecteerd als u Specifieke bladen uit deze werkmap selecteert.Als u een verhaalblad selecteert, worden alle verhaalpunten geëxporteerd als afzonderlijke dia's.
        
        Alle filters, parameters of selecties die op dat moment in Tableau zijn toegepast, worden in de geëxporteerde presentatie weergegeven.Het gegenereerde PowerPoint-bestand bevat een titeldia met de naam van uw werkmap en de datum waarop het bestand is gegenereerd.De titel is een hyperlink waarmee u de werkmap opent in Tableau Cloud of Tableau Server.
    - **Tableau-werkmap**: downloadt een werkmap die u kunt openen met Tableau Desktop.(Als alternatief kunt u Server > Werkmap openen selecteren in Tableau Desktop.)
        
        U kunt ervoor kiezen om de werkmap te downloaden naar verschillende versies van Tableau of de werkmap in de huidige versie te behouden.Als de werkmap bijvoorbeeld in Tableau Desktop2022.2 moet worden geopend, selecteert u Tableau 2022.2.Zie [Werkmappen compatibel maken met oudere versies](https://help.tableau.com/current/pro/desktop/nl-nl/publish_version_compatibility.htm) voor informatie over versiecompatibiliteit.
        
        Bij het downloaden van werkmappen en weergaven wordt de inhoud van het .twb- of .twbx-bestand opgeslagen als tekst zonder opmaak.Alle data, inclusief filterwaarden die semantische aanwijzingen over de data kunnen geven, zijn leesbaar voor iedereen die het bestand opent.

## Weergaven exporteren met uitbreidingen en Pulse-objecten

Vanaf Tableau versie 2026.1 biedt de exportfunctie voor afbeeldingen in Tableau Cloud ook ondersteuning voor visualisatie-uitbreidingen, dashboarduitbreidingen en Pulse-dashboardobjecten voor het downloaden van afbeeldingen, abonnementen en REST API-exportbewerkingen.PDF- en PowerPoint-exportbestanden ondersteunen deze objecten niet en worden mogelijk leeg weergegeven.

### Wat wordt geëxporteerd

- **Tableau Cloud:** alleen door Tableau vertrouwde uitbreidingen en Pulse-objecten worden opgenomen in de export.Uitbreidingen met netwerkfunctionaliteit worden niet weergegeven.
- **Tableau Server:** exportbewerkingen omvatten inhoud die toegankelijk is via de service Momentopname van webinhoud volgens het netwerkbeleid van uw organisatie, waaronder uitbreidingen met netwerkfunctionaliteit, webpaginaobjecten en webafbeeldingsobjecten.Pulse-objecten worden niet ondersteund.
- Tableau Desktop: de exportfunctie voor afbeeldingen ondersteunt dashboarduitbreidingen, maar geen visualisatie-uitbreidingen.

### Weergavestatus en ontwerpen

- Exportbestanden weerspiegelen de gepubliceerde status of een opgeslagen aangepaste weergave.Handmatige selecties of tijdelijke highlights blijven niet behouden.
- In webauthoring moet u de werkmap opslaan voordat deze objecten in een download verschijnen.

### Verbeterde export van afbeeldingen voor Tableau Server

Vanaf Tableau versie 2026.3.1 bevat Tableau Server in zowel Windows als Linux de service Momentopname van webinhoud voor het exporteren van afbeeldingen van weergaven met door het web gerenderde inhoud.

- **Hoe het werkt:** wanneer een weergave door het web gerenderde inhoud bevat die niet met de verouderde exportfunctie kan worden vastgelegd, laadt de service de weergave met een serverclient en genereert deze een snapshotafbeelding (PNG).
- **Netwerkgrenzen:** in Tableau Server houdt de service zich aan het netwerkbeleid en de firewallinstellingen van uw organisatie.
- **TSM-besturingselementen:** standaard wordt één instantie uitgevoerd.U kunt over meerdere knooppunten schalen of de service uitschakelen als u alleen verouderde exportfuncties wilt gebruiken.

**Opmerking:** het downloaden van extreem grote hoeveelheden data kan de prestaties van de server beïnvloeden en wordt daardoor mogelijk niet voltooid.Controleer de uitvoer bij het uitvoeren van bulkexportjobs of het genereren van exports vanuit complexe weergaven.