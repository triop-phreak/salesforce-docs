---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1ad36e44a5d3427d34f7621d01de627eba1690e36ecb79a6359dc8e6e717db4d
title: Weergaven afdrukken vanuit Tableau Desktop
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/printing.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/printing.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f4f50ec02234401029b6efaf57dd17978ca3b6699387a356524f9b80da0ed10b
description: Set up the page to print or create PDFs from Tableau Desktop.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Weergaven afdrukken vanuit Tableau Desktop

Voordat u gaat afdrukken, geeft u in het dialoogvenster Pagina-instelling aan hoe de afgedrukte pagina eruit moet zien.Vervolgens drukt u de pagina af op een printer of in PDF-formaat.

## De pagina instellen

U kunt verschillende opties voor de pagina-instelling toepassen op elk werkblad in een werkmap. U kunt bijvoorbeeld werkbladen afdrukken met zichtbare of verborgen titels, met een unieke paginastand en meer.

Selecteer om te beginnen Bestand > Pagina-instelling.

### Algemene instellingen (beschikbaar voor individuele bladen, niet voor dashboards)

- Tonen - Toon of verberg de titel, weergave, bijschrift, kleurlegenda, vormlegenda, groottelegenda en kaartlegenda.
- Kopteksten en pagina-einden - Bepaal het uiterlijk van deze tabelelementen.
    
    - Kopteksten en legenda's herhalen op elke pagina - Hiermee worden rij- en kolomkoppen van een tabel bovenaan elke afgedrukte pagina toegevoegd wanneer een weergave over meerdere pagina's wordt verdeeld.
    - Pagina-einden instellen op basis van begrenzing deelvenster - Voorkomt pagina-einden in het midden van een tabelcel.
- Container Pagina's - Als de weergave de container Pagina's gebruikt, geeft u aan of u de huidige pagina of alle pagina's wilt afdrukken.

### Lay-outinstellingen

- **Lay-out van legenda** - Als u een of meerdere legenda's opneemt, selecteert u hoe u de legenda's op de afgedrukte pagina wilt weergeven.
- **Marges** - Geef de boven-, onder-, linker- en rechtermarges op door waarden in de tekstvakken te typen.
- **Centreren** - Selecteer optioneel of u de weergave horizontaal of verticaal op de pagina wilt centreren, of beide.

### Instellingen voor afdruk schalen

Deze instellingen zijn alleen van toepassing op afgedrukte documenten, niet op geëxporteerde afbeeldingen of PDF's.De instellingen voor de paginastand worden echter als standaard gebruikt wanneer u de werkmap publiceert naar Tableau Cloud of Tableau Server.

- **Afdruk schalen** - Pas de weergave aan zodat deze op één pagina past of over meerdere pagina's wordt afgedrukt.U kunt kiezen uit de volgende opties:
    
    - Automatisch - De weergave wordt automatisch geschaald op basis van het papierformaat.
    - Schalen naar - Schaalt de weergave naar het opgegeven percentage van de oorspronkelijke grootte.
    - Passend maken voor - Hiermee wordt de weergave aangepast zodat deze binnen het opgegeven gebied past.Selecteer het aantal pagina's dat horizontaal en verticaal moet worden afgedrukt.Als u bijvoorbeeld een heel brede weergave hebt die niet heel hoog is, kunt u drie pagina's in de breedte en één pagina in de lengte opgeven.
- **Paginastand** - Geef aan hoe u de weergave op de afgedrukte pagina wilt weergeven.U kunt kiezen uit de volgende opties:
    
    - Printerinstelling gebruiken - Gebruik de paginastand die al door de printer is opgegeven.
    - Staand - Geeft de weergave verticaal weer op de afgedrukte pagina.
    - Liggend - Geeft de weergave horizontaal weer op de afgedrukte pagina.
    
    Het onderstaande diagram toont het verschil tussen de staande en liggende paginastand.
    
    ![Een afbeelding die het verschil tussen de staande en liggende paginastand weergeeft.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/portrait_vs_landscape.gif)

## Een weergave afdrukken

Nadat u de instellingen voor de [Pagina-instelling](#pagesetup) hebt geconfigureerd, selecteert u **Bestand** > Afdrukken.De volgende opties in het dialoogvenster Afdrukken zijn uniek voor Tableau.

### Selecties weergeven

Wanneer deze optie is geselecteerd, blijven alle selecties die u in de weergaven hebt gemaakt, behouden tijdens het afdrukken.

### Het afdrukbereik wijzigen

Wanneer u afdrukt vanuit een werkmap met meerdere werkbladen, vertegenwoordigt elk werkblad een of meer afgedrukte pagina's, afhankelijk van de pagina-instelling.

Selecteer uit de volgende opties voor het afdrukbereik:

- Gehele werkmap - Drukt alle werkbladen in de werkmap af.
- Actief blad - Hiermee wordt alleen het werkblad afgedrukt dat momenteel in de werkmap wordt weergegeven.
- Geselecteerde bladen - Drukt de geselecteerde bladen af.

U kunt meerdere werkbladen in een werkmap selecteren door de Ctrl- of Shift-toets (of de z -toets op een Mac) ingedrukt te houden terwijl u op de tabbladen van het werkblad klikt die u wilt selecteren.

## Afdrukken naar pdf

**Opmerking:** Als u Tableau Cloud of Tableau Server gebruikt, raadpleeg dan [Weergaven en werkmappen downloaden](https://help.tableau.com/current/pro/desktop/nl-nl/export.htm) en [Koppeling naar een PNG-, PDF- of CSV-bestand van een weergave](https://help.tableau.com/current/pro/desktop/nl-nl/link_view.htm).

In Tableau Desktop kunt u weergaven opslaan als PDF-bestanden in plaats van ze als papieren versie af te drukken.Adobe Acrobat hoeft niet op uw computer geïnstalleerd te zijn.

Wanneer u een afzonderlijk blad naar PDF afdrukt, worden filters in de weergave niet opgenomen.Om filters weer te geven, maakt u een dashboard met het blad en exporteert u het dashboard naar PDF.

### Afdrukken naar PDF met een Windows-computer

1. Geef de opties voor de [pagina-instelling](#pagesetup) op voor elk werkblad in uw werkmap.
2. Selecteer Bestand > Afdrukken naar PDF.
    
    ![Het dialoogvenster Afdrukken naar PDF.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/pdf3.png)
3. Selecteer in het dialoogvenster Afdrukken naar PDF het afdrukbereik:
    
    - Gehele werkmap - Publiceert alle bladen in de werkmap.
    - Actief blad - Publiceert alleen het werkblad dat momenteel in de werkmap wordt weergegeven.
    - Geselecteerde bladen - Publiceert de geselecteerde bladen.Als u meerdere werkbladen in een Tableau-werkmap wilt selecteren, houdt u de Ctrl-toets ingedrukt terwijl u de werkbladtabbladen onderaan de Tableau-werkmap selecteert.
4. Selecteer een Papierformaat.Als u Niet-gespecificeerd selecteert, wordt het papierformaat vergroot tot het benodigde formaat om de gehele weergave op één pagina te laten passen.
    
    ![Optie om af te drukken naar PDF.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/printing_pdf1.png)
5. Selecteer PDF-bestand weergeven na afdrukken als u de PDF automatisch wilt openen nadat u deze hebt gemaakt.Deze optie is alleen beschikbaar als u Adobe Acrobat Reader of Adobe Acrobat op uw computer hebt geïnstalleerd.
6. Selecteer of u Selecties weergeven wilt activeren of niet.Wanneer deze optie is geselecteerd, worden de selecties in de weergaven opgenomen in de PDF.
7. Klik op OK en geef aan waar u de PDF wilt opslaan.Klik vervolgens op Opslaan.

### Afdrukken naar PDF met een Mac-computer

1. Geef de opties voor de [pagina-instelling](#pagesetup) op voor elk werkblad in uw werkmap.
2. Selecteer Bestand > Afdrukken.
3. Klik in het dialoogvenster Afdrukken op **Details tonen** om een afdrukbereik te selecteren:
    
    - Gehele werkmap - Publiceert alle bladen in de werkmap.
    - Actief blad - Publiceert alleen het werkblad dat momenteel in de werkmap wordt weergegeven.
    - Geselecteerde bladen - Publiceert de geselecteerde bladen.Als u meerdere werkbladen in een Tableau-werkmap wilt selecteren, houdt u de Command-toets ingedrukt terwijl u de werkbladtabbladen onderaan de Tableau-werkmap selecteert.
4. Klik op **PDF** > **Opslaan als PDF**.
    
    ![PDF-vervolgkeuzemenu met de optie Opslaan als PDF omcirkeld.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/mac_print_pdf1.png)
5. Geef aan waar u de PDF wilt opslaan en klik vervolgens op Opslaan.