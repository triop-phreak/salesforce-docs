---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f612d2d26dbe2c08d3fa6ec07eac5fe25d5679a15447cd11ef8b6cb31fb5d717
title: Werkmappen en bladen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/environ_workbooksandsheets.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/environ_workbooksandsheets.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3f25e015c94c9bd0f3b47efa0e278f7023b0b5629153a0a9e1681cfd4e4be58f
description: Understand the Tableau workbook and sheet structure of worksheets, dashboards, and stories.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Werkmappen en bladen

Tableau gebruikt een structuur met werkmappen en bladbestanden, ongeveer hetzelfde als Microsoft Excel. Een werkmap bevat bladen. Een blad kan een werkblad, een dashboard of een verhaal zijn.

- Een **werkblad** bevat één enkele weergave met containers, kaarten, legenda's en de deelvensters Data en Analyse in de zijbalk. Zie [De Tableau-werkruimte](https://help.tableau.com/current/public/desktop/nl-nl/environment_workspace.htm) voor meer informatie over de werkblad-werkruimte.
- Een **dashboard** is een verzameling weergaven van meerdere werkbladen. De deelvensters Dashboard en Lay-out zijn beschikbaar in de zijbalk. Zie [Dashboards](https://help.tableau.com/current/public/desktop/nl-nl/dashboards.htm) voor meer details over het maken van dashboards.
- Een **verhaal** bevat een reeks werkbladen of dashboards die samenwerken om informatie over te brengen. De deelvensters Verhaal en Lay-out zijn beschikbaar in de zijbalk. Zie [Verhalen](https://help.tableau.com/current/public/desktop/nl-nl/stories.htm) voor meer details over het maken van verhalen.

Zie [Bladen beheren in dashboards en verhalen](https://help.tableau.com/current/public/desktop/nl-nl/environ_workbooksandsheets_sheets_hideshow.htm) en [Een werkblad voor Knopinfo-visualisatie verbergen of tonen](https://help.tableau.com/current/public/desktop/nl-nl/viz_in_tooltip.htm#Hide) voor details over het verbergen of tonen van bladen in een werkmap of knopinfo-visualisatie. Zie [Navigeren door bladen en bladen ordenen](https://help.tableau.com/current/public/desktop/nl-nl/environ_workbooksandsheets_sheets_organize.htm) voor details over het ordenen van bladen. Zie [Werkmappen maken of openen](https://help.tableau.com/current/public/desktop/nl-nl/environ_workbooksandsheets_workbooks.htm) voor details over het maken en openen van werkmappen.

## Over bladen

Elke werkmap kan verschillende typen bladen bevatten: weergaven (ook wel werkbladen genoemd), dashboards en verhalen.

- In een werkblad maakt u weergaven van uw data door velden naar containers te slepen en neer te zetten.
- Een dashboard is een combinatie van verschillende weergaven die u kunt ordenen voor presentaties of om te monitoren.
- Een verhaal is een reeks weergaven of dashboards die samenwerken om informatie over te brengen.

De bladen worden onderaan de werkmap weergegeven als tabbladen. In deze sectie leert u hoe u bladen kunt maken, openen, dupliceren, verbergen en verwijderen. U leert ook hoe u bladen in een werkmap organiseert.

Binnen een werkmap kunt u nieuwe bladen maken, een volledig werkblad wissen, bladen dupliceren, een werkblad verbergen of tonen en een blad verwijderen. Tableau biedt verschillende manieren om de bladen in uw werkmap te bekijken en te ordenen.

## Nieuwe werkbladen, dashboards of verhalen maken

Er zijn verschillende manieren om nieuwe bladen in een werkmap, dashboard of verhaal te maken. U kunt in een werkmap net zoveel bladen maken als u wilt.

**Om een nieuw werkblad, dashboard of verhaal te maken,** klik op de knop Nieuw werkblad, Nieuw dashboard of Nieuw verhaal onderaan de werkmap.

![De knop Nieuw werkblad.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/environ_workbookandsheets_sheets_newsheet.png)

De knop **Nieuw werkblad**.

**Om de naam van een nieuw werkblad, dashboard of verhaal te wijzigen**, klik met de rechtermuisknop (Ctrl+Klik op een Mac) op het tabblad en selecteer vervolgens de opdracht Naam wijzigen.

### Meer manieren om nieuwe werkbladen te maken

Maak een nieuw werkblad door een van de volgende handelingen uit te voeren:

- Selecteer Werkblad > Nieuw werkblad.
- Klik met de rechtermuisknop op een geopend tabblad in de werkmap en selecteer Nieuw werkblad in het menu.
- Klik in de werkbalk met de vervolgkeuzepijl op de knop Nieuw werkblad ![Het pictogram Nieuw werkblad.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/newsheet.png) en selecteer vervolgens Nieuw werkblad.
- Druk op Ctrl+M op uw toetsenbord (Command+M op een Mac).

### Meer manieren om nieuwe dashboards te maken

Maak een nieuw dashboard door een van de volgende handelingen uit te voeren:

- Selecteer Dashboard \> Nieuw dashboard.
- Klik op de knop Nieuw dashboard onderaan de werkmap.
    
    ![De knop Nieuw dashboard.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/environ_workbookandsheets_sheets_newdashboard.png)
- Klik met de rechtermuisknop op een geopend tabblad in de werkmap en selecteer Nieuw dashboard in het menu.
- Klik in de werkbalk met de vervolgkeuzepijl op de knop Nieuw werkblad ![Het pictogram Nieuw werkblad.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/newsheet.png) en selecteer vervolgens Nieuw dashboard.

### Meer manieren om nieuwe verhalen te maken

Maak een nieuw verhaal door een van de volgende handelingen uit te voeren:

- Selecteer Verhaal > Nieuw verhaal.
- Klik op de knop Nieuw verhaal onderaan de werkmap.
    
    ![De knop Nieuw verhaal.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/environ_workbookandsheets_sheets_newstory.png)
- Klik met de rechtermuisknop op een geopend tabblad in de werkmap en selecteer Nieuw verhaal in het menu.
- Klik in de werkbalk met de vervolgkeuzepijl op de knop Nieuw werkblad ![Het pictogram Nieuw werkblad.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/newsheet.png) knop en selecteer vervolgens Nieuw verhaal.

## Bladen ongedaan maken, opnieuw uitvoeren of wissen

Elke Tableau-werkmap bevat een geschiedenis van de stappen die u hebt uitgevoerd op de werkbladen, dashboards en verhalen in die werkmap voor de huidige werksessie.

**Om terug te gaan in de geschiedenis**, klik op Ongedaan maken ![Een pijl die naar links wijst.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/undo.png) op de werkbalk of druk op Ctrl+Z op uw toetsenbord (Command+Z op een Mac).

**Om vooruit te gaan in de geschiedenis**, klik op Opnieuw uitvoeren ![Het pictogram Opnieuw.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/redo.png) op de werkbalk of druk op Ctrl+Y op uw toetsenbord (Command+Y op een Mac).

**Om alle velden, opmaak, grootte, asbereiken, filters, sorteringen en contextfilters in het blad te verwijderen**, klik op Blad wissen ![Het pictogram Wissen dat een kleine afbeelding van een staafdiagram toont met een x in de hoek.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/clear.png) op de werkbalk.

**Om specifieke aspecten van de weergave te wissen,** gebruik het vervolgkeuzemenu Blad wissen.

Opmerking: Wanneer u de wisopdrachten op de werkbalk gebruikt, wordt de geschiedenis niet gewist. Als u besluit dat u het blad niet wilde wissen, klikt u op de knop Ongedaan maken.

## Een blad dupliceren

Als u een bestaand blad wilt gebruiken als uitgangspunt voor verdere verkenning, kunt u dat blad dupliceren. Het gedupliceerde blad bevat dezelfde velden en instellingen als startpunt voor een nieuwe analyse.

Dupliceren maakt een nieuwe versie van een werkblad, dashboard of verhaal die u kunt wijzigen zonder dat dit gevolgen heeft voor het oorspronkelijke blad.

Om het actieve blad te dupliceren, klikt u met de rechtermuisknop op het tabblad van het blad (Control+Klik op Mac) en selecteert u Dupliceren.

**Opmerking**: Wanneer u een dashboard dupliceert, wordt er een nieuwe versie van het dashboard gemaakt. Deze verwijst echter nog steeds naar de oorspronkelijke werkbladen die zijn gebruikt om het dashboard te maken.

### Als kruistabel dupliceren

Een kruistabel (soms ook wel draaitabel genoemd) is een tabel waarin data in rijen en kolommen met tekst worden samengevat. Dit is een handige manier om de getallen weer te geven die bij de dataweergave horen.

Om een nieuw kruistabelblad te maken op basis van de data in het huidige blad, klikt u met de rechtermuisknop op het tabblad van het blad (Control+Klik op Mac) en selecteert u Als kruistabel dupliceren. Of selecteer Werkblad > Als kruistabel dupliceren.

Met deze opdracht voegt u een nieuw werkblad of nieuwe werkbladen in uw werkmap in en wordt het blad ingevuld met een kruistabelweergave van de data uit het oorspronkelijke werkblad. Dashboards en verhalen kunnen niet als kruistabellen worden gedupliceerd.

## Bladnamen wijzigen

Om de naam van een actief blad te wijzigen, klikt u met de rechtermuisknop (Control+Klik op Mac) op het blad in het tabblad Blad onderaan de werkmap en klikt u vervolgens op Bladnaam wijzigen.

Of dubbelklik op de naam van het blad in het tabblad van een blad, typ een nieuwe naam en klik vervolgens op Enter.

## De onderliggende data in een blad zien

Om de getallen achter de markeringen in uw weergave te zien

Wijs met de muis een markering aan of klik op een markering om de bijbehorende data in een knopinfo weer te geven. Klik met de knopinfo geopend op de opdracht Data weergeven bovenaan de knopinfo om de onderliggende data weer te geven.

Klik met de rechtermuisknop op de weergave (zonder dat er markeringen zijn geselecteerd) en klik vervolgens op Data weergeven.

U kunt de data kopiëren en plakken in Excel of een andere toepassing. Om de onderliggende data te exporteren, klikt u op Alles exporteren.

## Bladen verwijderen

Wanneer u een blad verwijdert, wordt het uit de werkmap verwijderd. Een werkmap moet altijd ten minste één werkblad bevatten.

Om het actieve blad te verwijderen, klikt u met de rechtermuisknop (Control+Klik op Mac) op het blad in het tabblad Blad onderaan de werkmap en klikt u vervolgens op Verwijderen.

Werkbladen die in een dashboard of verhaal worden gebruikt, kunnen niet worden verwijderd, maar ze kunnen wel worden verborgen.

Een werkblad dat als knopinfo-visualisatie wordt gebruikt, kan worden verborgen of verwijderd.

## Andere artikelen in deze sectie