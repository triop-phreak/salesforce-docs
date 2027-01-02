---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cd4b35b693b41fc58ef962f0383ececd0a2b168152b103a014dc2f3c8f69e226
title: Fouten in data corrigeren of dimensieleden combineren door uw data te groeperen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/sortgroup_groups.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/sortgroup_groups.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 867ff922899ec21a2c9c60929d08fbe6e051f5d5f3a6e7859d9e15abdd3e0715
description: Correct data errors or combine dimension members by grouping data.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Fouten in data corrigeren of dimensieleden combineren door uw data te groeperen

Als u groepen gebruikt om datafouten te corrigeren (bijvoorbeeld om 'CA' en 'Californië' te combineren) of om dimensieleden te combineren (bijvoorbeeld om de regio's 'Oost' en 'West' te combineren), is de eenvoudigste optie om kopteksten in de weergave te selecteren.

1. Houd de CTRL\- of Shift\-toets op het toetsenbord ingedrukt om meerdere kopteksten in de weergave te selecteren. Houd op een Mac de Command-toets ingedrukt.
2. Voer een van de volgende handelingen uit om een groep te maken:
    
    - Klik in Tableau Desktop op de werkbalk op de knop Groeperen ![Een bijlagepictogram in de vorm van een paperclip en een pictogram voor het contextmenu.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/ad-hoc1.png), klik met de rechtermuisknop en selecteer Groeperen of klik op het pictogram Groeperen in de knopinfo.
    - Klik in Tableau Server of Tableau Cloud op het pictogram Groep in de tooltip.
    
    ![Een staafdiagram met twee rijen en drie kolommen. De eerste kolom is gelabeld Subcategorie en bevat de waarden Accessoires, Apparaten, Kunst, Binders,](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/ad-hoc2.png)

De geselecteerde leden worden gecombineerd tot één lid. In dit voorbeeld wordt nu in de weergave de SUM(Verkoop) voor alle mappen, enveloppen en nietjes als één markering weergegeven. Er wordt automatisch een standaardwaarde samengesteld met behulp van de gecombineerde lidnamen. De dimensie in de container Rijen of Kolommen wordt vervangen door het nieuwe gegroepeerde veld.

![Een staafdiagram met twee kolommen. De eerste kolom heeft het label Subcategorie en bevat de subcategorieën van producten. De tweede kolom heeft het label Verkoop en bevat de som van de verkopen voor elke subcategorie.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/ad-hoc3.png)