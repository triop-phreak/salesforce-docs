---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 06e3b583bc4b133d06d335798a91ae2a430631088c43046dcd07968732665476
title: Tekst opmaken
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/formatting_fonts_beta.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/formatting_fonts_beta.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 692eb4141334125db24a20ca9dee8d2a47cb8b76dbcaf84fc2b00c55bf1281c9
description: Format text including fonts, alignment, tooltips, titles, and captions.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tekst opmaken

De juiste keuze van het lettertype kan uw visualisatie van goed naar geweldig brengen. Of u nu de tekengrootte, positie, kleur of richting wilt wijzigen, Tableau biedt een breed scala aan aanpassingsopties voor uw tekst.

Wanneer u opmaakwijzigingen op dit niveau aanbrengt, worden deze alleen toegepast op de weergave waaraan u werkt. Zie [Opmaken op werkmapniveau](https://help.tableau.com/current/public/desktop/nl-nl/formatting_workbook.htm) om te leren hoe u wijzigingen kunt aanbrengen die van toepassing zijn op elke weergave in uw werkmap.

Om toegang te krijgen tot de opmaakinstellingen op werkbladniveau, selecteert u het menu Opmaken, en kiest u het deel van de weergave dat u wilt opmaken, zoals Lettertype of Rand.

> [!TIP]
> 
> Deze inhoud is alleen van toepassing op het opmaken van tekst. Zie [Tekenreeksfuncties](https://help.tableau.com//current/pro/desktop/nl-nl/functions_functions_string.htm "een link naar Tekenreeksfuncties in de Help van Tableau") als u de tekstinhoud wilt bewerken.

## Lettertypen opmaken

Als u in Tableau Server of Tableau Cloud werkt, selecteert u Opmaken en kiest u vervolgens in het menu het element dat u wilt opmaken. U kunt ervoor kiezen om de Individuele titel, Bijschrift, Legenda's, Filters en sets, Highlighters en Parameters op te maken. U kunt ook kiezen voor Werkbladopmaak wissen in het menu Opmaken.

Als u in Tableau Desktop werkt, selecteert u Opmaken \> Lettertype. Een deelvenster Lettertypen opmaken wordt geopend. In dit deelvenster kunt u de tekst in de weergave aanpassen.

Werkblad

Wanneer u het lettertype op werkbladniveau bewerkt, worden de aangebrachte wijzigingen toegepast op alle tekstvelden in de weergave, behalve de velden Koptekst en Knopinfo.

Opmerking: Tableau behandelt het opmaken van werkbladen als een nieuwe standaard. Wijzigingen in andere velden (zoals Titel, Deelvenster of Koptekst) overschrijven de werkbladopmaak.

![Lettertypen opmaken voor werkblad.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/format_fonts_worksheet.gif)

Deelvenster

Als u hier het lettertype aanpast, heeft dit invloed op de deelvensterweergave, waarin Tableau de resultaten van uw visualisaties weergeeft.  
![Lettertypen opmaken voor deelvenster.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/format_fonts_pane-.gif)  

Koptekst

Selecteer deze optie om het lettertype voor de kopteksten in uw weergave aan te passen. Kopteksten geven de dimensies weer die in uw visualisatie worden gebruikt.

![Lettertypen opmaken voor koptekst.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/format_fonts_header.gif)

Knopinfo

Als u hier het lettertype aanpast, worden de wijzigingen toegepast op alle tekst in de knopinfo, het veld dat verschijnt wanneer iemand met de muis een markering in uw weergave aanwijst. Zie [Tekst opmaken](#Format_tooltips) als u meer controle wilt over de velden in de knopinfo.

![Lettertypen opmaken voor knopinfo.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/format_fonts_tooltip.gif)

Titel

Selecteer deze opmaakoptie om snel het uiterlijk van de titel aan te passen. Zie [Tekst opmaken](#Format_titles,_captions,_and_legend_titles) voor meer informatie.

![Lettertypen opmaken voor titels.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/format_fonts_title.gif)

Deelvenster Totaal

Als u het lettertype voor de totalen op deelvensterniveau aanpast, worden zowel de subtotalen als de eindtotalen gewijzigd. Zie [Totalen weergeven in een visualisatie](https://help.tableau.com/current/public/desktop/nl-nl/calculations_totals_grandtotal_turnon.htm) voor informatie over het instellen van totalen.

![Lettertypen opmaken voor het deelvenster Totaal.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/format_fonts_Total_pane.gif)

Koptekst Totaal

Door het lettertype voor de totalen in de koptekst aan te passen, verandert het uiterlijk van de labels Totaal en Eindtotaal in de weergave.

![Lettertypen opmaken voor de koptekst Totaal.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/format_fonts_total_header.gif)

Deelvenster Eindtotaal

Selecteer deze optie om het lettertype voor het eindtotaalresultaat in uw weergave aan te passen.

![Lettertypen opmaken voor het deelvenster met eindtotalen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/format_fonts_grandtotal_pane.gif)

Koptekst Eindtotaal

Selecteer deze optie om het lettertype voor het eindtotaallabel in uw weergave aan te passen.

![Lettertypen opmaken voor de koptekst van eindtotalen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/format_fonts_grandtotal_header.gif)

Tekst opmaken voor Rijen en Kolommen

Als u dimensies hebt in zowel de containers Rijen als Kolommen, kunt u de lettertypen onafhankelijk van elkaar opmaken via de tabbladen Rijen en Kolommen in het deelvenster Opmaken.

![Het dialoogvenster voor lettertypeopmaak met opties voor het opmaken van rij- en kolomlettertypen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/format_fonts_rows_columns.png)

De opties voor Lettertypen opmaken zijn beperkt tot de selecties Koptekst, Totaal en Eindtotaal.

## Tekstuitlijning opmaken

Tableau maakt gebruik van visuele best practices om te bepalen hoe tekst in een weergave wordt uitgelijnd, maar u kunt uw tekstuitlijning ook aanpassen. U kunt bijvoorbeeld de richting van de koptekst wijzigen, zodat deze horizontaal (standaard) is in plaats van verticaal (omhoog).

Om de tekstuitlijning op te maken, selecteert u Opmaken \> Uitlijning om het deelvenster voor tekstuitlijning te openen.

![Uitlijning van lettertype opmaken.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/formatting_alignment2.gif)  

Voor elk tekstgebied kunt u de volgende uitlijningsopties opgeven:

**Horizontaal**: bepaalt of tekst links, rechts of gecentreerd wordt uitgelijnd.

**Verticale uitlijning**: bepaalt of tekst bovenaan, in het midden of onderaan wordt uitgelijnd.

**Richting:** Roteert tekst zodat deze horizontaal (standaard), van boven naar onder (omhoog) of van onder naar boven (omlaag) loopt.

**Terugloop:** Bepaalt of lange kopteksten naar de volgende regel worden verzet worden afgekort. Dit heeft geen invloed op tekstmarkeringen in de visualisatie.

Opmerking: als de cellen niet groot genoeg zijn om meer dan één tekstregel weer te geven, heeft het inschakelen van tekstterugloop geen zichtbaar effect. Als dit gebeurt, wijst u met de muis naar een cel totdat een dubbelzijdige pijl wordt weergegeven. Vervolgens klikt u erop en sleept u de cel omlaag om deze groter te maken.

Tableau houdt zich aan regionale normen bij het bepalen wanneer regelovergangen moeten beginnen of eindigen.

## Knopinfo opmaken

Knopinfo biedt details die worden weergegeven wanneer u de cursor op een of meer markeringen in de weergave plaatst. Knopinfo biedt ook handige tools om snel een selectie te filteren of te verwijderen, markeringen met dezelfde waarde te selecteren of onderliggende data weer te geven. U kunt de knopinfo bewerken, zodat deze zowel statische als dynamische tekst bevat. U kunt ook wijzigen welke velden in de automatische knopinfo worden opgenomen.

**Knopinfo bewerken:**

1. Selecteer Werkblad > Knopinfo. Knopinfo wordt gespecificeerd voor elk werkblad en u kunt deze opmaken met behulp van de opmaaktools bovenaan het dialoogvenster Knopinfo bewerken. Gebruik het menu Invoegen bovenaan het dialoogvenster om dynamische tekst toe te voegen, zoals veldwaarden, bladeigenschappen en meer.
    
    ![Het dialoogvenster Knopinfo bewerken.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/richtext2.png)
2. Gebruik de opmaaktools bovenaan het dialoogvenster Knopinfo bewerken.
3. (Optioneel) Gebruik de vervolgkeuzelijst Invoegen bovenaan het dialoogvenster om dynamische tekst toe te voegen, zoals veldwaarden, bladeigenschappen en meer.
    
    Met de optie Alle velden in het menu Invoegen, worden alle veldnamen en waarden toegevoegd die in de weergave worden gebruikt. Als u de parameter Alle velden invoegt, wordt de knopinfo bijgewerkt wanneer u de weergave wijzigt. U kunt ook de optie Alle velden gebruiken om velden uit te sluiten.
4. (Optioneel) Selecteer de optie Opdrachtknoppen opnemen om de opties voor het filteren en weergeven van data in de knopinfo te tonen. Door bijvoorbeeld opdrachtknoppen op te nemen, worden de knoppen Alleen deze behouden, Uitsluiten en Data bekijken onderaan de knopinfo toegevoegd. Deze opdrachtknoppen zijn beschikbaar in Tableau Desktop en wanneer de weergave op internet is gepubliceerd of op een mobiel apparaat wordt bekeken.
5. (Optioneel) Selecteer het selectievakje Selectie op categorie toestaan om markeringen met dezelfde waarde in een weergave te selecteren door te klikken op een discreet veld in een knopinfo. Zie [Knopinfo](https://help.tableau.com/current/public/desktop/nl-nl/view_parts.htm#Tooltips) voor meer informatie.

## Titels van werkbladen, bijschriften en legenda's bewerken

1. Voer een van de volgende handelingen uit:
    
    - Dubbelklik op Tableau Server of Tableau Cloud op het item dat u wilt wijzigen.
    - Klik op Tableau Desktop met de rechtermuisknop (Control+Klik op Mac) op het item dat u wilt wijzigen en selecteer <item> bewerken, bijvoorbeeld, Titel bewerken.
    - Wijs met de muis de titel op een werkblad aan, klik op de vervolgkeuzepijl aan de rechterkant en selecteer Titel bewerken of Bijschrift bewerken vanuit het contextmenu.
2. Wijzig in het dialoogvenster Bewerken de tekst en maak het lettertype, de grootte, de stijl, de kleur en de uitlijning op. Gebruik het menu Invoegen om dynamische tekst toe te voegen, zoals bladeigenschappen en veldwaarden. Klik op **OK**.
    
    ![Een dialoogvenster met de naam 'Titel bewerken' met een bewerkbaar tekstveld voor de naam van een werkblad.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/title3.png)
    
    Om de titel terug te zetten naar de standaard, klikt u op Opnieuw instellen.