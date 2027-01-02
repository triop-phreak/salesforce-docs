---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f3ad15a324d8dc904a13deadf222a5d293a943e1eb3bb540ecad240025a2714b
title: Weergaven uit Tableau Desktop exporteren naar een andere toepassing
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/save_export_image.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/save_export_image.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8d2e0ded164a9bcb454115b1512dee8f7461035c88a23d1f65440e48525a6763
description: Export views from Tableau Desktop as images, PowerPoint, or PDF.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Weergaven uit Tableau Desktop exporteren naar een andere toepassing

Er zijn verschillende manieren om weergaven en werkmappen uit Tableau Desktop te halen en in een presentatie, rapport of webpagina te plaatsen.

**Opmerking:** Als u Tableau Cloud of Tableau Server gebruikt, raadpleeg dan [Weergaven en werkmappen downloaden](https://help.tableau.com/current/pro/desktop/nl-nl/export.htm) en [Koppeling naar een PNG-, PDF- of CSV-bestand van een weergave](https://help.tableau.com/current/pro/desktop/nl-nl/link_view.htm).

## Een weergave kopiëren als afbeelding

U kunt een afzonderlijke weergave snel als afbeelding kopiëren en in een andere toepassing plakken, bijvoorbeeld Microsoft Word of Excel. Als u Tableau Desktop op macOS gebruikt, wordt een TIFF-afbeelding (Tagged Image File Format) naar het klembord gekopieerd. Voor Windows wordt een BMP (bitmap)-afbeelding gekopieerd.

1. Selecteer Werkblad > Kopiëren > Afbeelding.
2. Selecteer in het dialoogvenster Afbeelding kopiëren de elementen die u in de afbeelding wilt opnemen. Als de weergave een legenda bevat, selecteert u onder Afbeeldingsopties de lay-out van de legenda.
3. Klik op Kopiëren.
4. Open de doeltoepassing en plak de afbeelding die op het klembord staat.

## Een weergave als afbeeldingsbestand exporteren

Als u een afbeeldingsbestand wilt maken dat u kunt hergebruiken, exporteert u de weergave in plaats van deze te kopiëren. U kunt kiezen uit de bestandsindelingen BMP, JPEG, PNG en SVG op macOS of Windows. Houd er echter rekening mee dat SVG Tableau-lettertypen (Tableau Regular, Tableau Semibold, enz.) vervangt door een vergelijkbaar lettertype.

1. Selecteer Werkblad \> Exporteren\> Afbeelding.
2. Selecteer in het dialoogvenster Afbeelding exporteren de elementen die u in de afbeelding wilt opnemen. Als de weergave een legenda bevat, selecteert u onder Afbeeldingsopties de lay-out van de legenda.
3. Klik op Opslaan.
4. Geef in het dialoogvenster Afbeelding opslaan een bestandslocatie, naam en indeling op. Klik vervolgens op Opslaan.

## Exporteren als PowerPoint-presentatie

Wanneer u een werkmap exporteert naar Microsoft PowerPoint-indeling, worden geselecteerde bladen statische PNG-afbeeldingen op afzonderlijke dia's. Als u een verhaalblad exporteert, worden alle verhaalpunten als afzonderlijke dia's geëxporteerd. Alle filters die op dat moment in Tableau zijn toegepast, worden in de geëxporteerde presentatie weergegeven.

**Tip:** Om een dashboard voor PowerPoint te optimaliseren, kiest u op het tabblad Dashboard de optie **Formaat** > Vast formaat > **PowerPoint (1600 x 900)**.

Een werkmap exporteren naar PowerPoint:

1. Selecteer **Bestand** > **Exporteren als PowerPoint**.
2. Selecteer de bladen die u in de presentatie wilt opnemen. (Verborgen bladen kunnen ook worden toegevoegd.)
    
    Het geëxporteerde PowerPoint-bestand heeft de bestandsnaam van uw werkmap. Op de titeldia staan ​​de naam van de werkmap en de datum waarop het bestand is gegenereerd.

**Tip**: Kies **Bestand** > **Pagina-instelling** om titels, weergaven, legenda's en bijschriften voor een afzonderlijk werkblad weer te geven of te verbergen. (Deze opties in het gedeelte Weergeven zijn niet beschikbaar voor dashboards.)

## Exporteren naar PDF

Als u een vectorbestand wilt maken waarin de Tableau-lettertypen zijn ingesloten, drukt u het af als PDF. Nadat u de lay-out van de pagina-elementen hebt aangepast via het dialoogvenster Bestand > Pagina-instelling, selecteert u Bestand > Afdrukken naar PDF. Zie [Weergaven afdrukken vanuit Tableau Desktop](https://help.tableau.com/current/pro/desktop/nl-nl/printing.htm) voor gedetailleerde instructies.