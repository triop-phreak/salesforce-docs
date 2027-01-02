---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 74c4526be29eb314c26c355610aecc04542bde8cc8386a227d2155022acf3c3a
title: Uw data groeperen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/sortgroup_groups_creating.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/sortgroup_groups_creating.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2c00aa220921866aa36877a81da55dd0e637489d719b3aa3f456bf985a5e869f
description: Create groups to combine related members in a field.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Uw data groeperen

U kunt een groep maken om gerelateerde leden in een veld te combineren.Als u bijvoorbeeld werkt met een weergave waarin de gemiddelde testscores per hoofdvak worden weergegeven, wilt u misschien bepaalde hoofdvakken groeperen om hoofdvakcategorieën te maken.Engels en Geschiedenis kunnen worden samengevoegd in een groep met de naam Hoofdvakken Vrije kunsten, terwijl Biologie en Natuurkunde kunnen worden gegroepeerd als Hoofdvakken Natuurwetenschappen.

Groepen zijn handig voor het corrigeren van fouten in de data (bijvoorbeeld door CA, Calif. en Californië te combineren tot één datapunt) en voor het beantwoorden van 'wat als'-vragen (bijvoorbeeld: 'Wat als we de regio's Oost en West zouden combineren?').

## Een groep maken

Er zijn meerdere manieren om een groep te maken.U kunt een groep maken vanuit een veld in het deelvenster **Data** of door data in de weergave te selecteren en vervolgens op het groepspictogram te klikken.

### Een groep maken door data in de weergave te selecteren

1. Selecteer in de weergave een of meer datapunten en klik vervolgens op het groepspictogram ![Een bijlagepictogram in de vorm van een paperclip en een pictogram voor het contextmenu.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/ad-hoc1.png) in de knopinfo die wordt weergegeven.
    
    **Opmerking**: u kunt ook het groepspictogram op de werkbalk boven aan de werkruimte selecteren.
    
    Als de weergave meerdere detailniveaus bevat, moet u een niveau selecteren om de leden te groeperen.U kunt ervoor kiezen om alle dimensies te groeperen of slechts één.

### Een groep maken vanuit een veld in het deelvenster Data

1. Klik met de rechtermuisknop in het deelvenster **Data** op een veld en selecteer **Maken** > **Groep**.
    
    ![Een veld in het deelvenster Data met een contextmenu waarin wordt aangegeven waar velden kunnen worden gegroepeerd of een berekend veld kan worden gemaakt.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/ad-hoc4.png)
2. Selecteer in het dialoogvenster Groep maken de verschillende leden die u wilt groeperen en klik op Groeperen.
    
    ![Een dialoogvenster voor het bewerken van groepen met drie groepen: opslag, benodigdheden en tabellen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/ad-hoc6.png)

De geselecteerde leden worden samengevoegd tot één groep.Er wordt een standaardnaam gemaakt met behulp van de gecombineerde lidnamen.

Als u de groep een andere naam wilt geven, selecteert u deze in de lijst en klikt u op Naam wijzigen.

**Tip**: u kunt naar leden zoeken met behulp van de optie **Zoeken** rechtsonder in het dialoogvenster.(Alleen Tableau Desktop)

![Een dialoogvenster voor het bewerken van groepen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/ad-hoc7.png)

## Een groep Overige opnemen

Wanneer u in Tableau groepen maakt, hebt u de mogelijkheid om alle resterende of niet-gegroepeerde leden te groeperen in een groep Overige.

De optie Overige opnemen is handig om bepaalde groepen uit te lichten of om specifieke groepen met de rest te vergelijken.Als u bijvoorbeeld een weergave hebt waarin de productcategorie Verkoop versus Winst wordt weergegeven, wilt u misschien de categorieën die goed en slecht presteren in de weergave uitlichten en alle andere categorieën samenvoegen in de groep 'Overige'.

<table><colgroup><col><col></colgroup><tbody><tr><th>Bevat Overige</th><th>Bevat geen Overige</th></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/ad-hoc24.png" alt="Met een spreidingsdiagram wordt de correlatie tussen winst en omzet in drie prestatiecategorieën geïllustreerd: hoog, laag en overig."></td><td><img src="https://help.tableau.com/current/public/desktop/nl-nl/Img/ad-hoc25.png" alt="Een spreidingsdiagram illustreert de correlatie tussen winst en omzet in acht productcategorieën."></td></tr></tbody></table>

**U kunt als volgt een groep Overige opnemen:**

1. Klik in het deelvenster **Data** met de rechtermuisknop op het groepsveld en selecteer Groep bewerken.
2. Selecteer in het dialoogvenster Groep bewerken de optie 'Overige' opnemen.
    
    ![Een dialoogvenster voor het bewerken van groepen met een lijst met drie groepen: Overige, Hoge prestaties en Lage prestaties.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/ad-hoc23.png)

## Een groep bewerken

Nadat u een gegroepeerd veld hebt gemaakt, kunt u leden aan de groepen toevoegen en hieruit verwijderen, nieuwe groepen maken, de standaardgroepsnamen wijzigen en de naam van het gegroepeerde veld veranderen.Sommige wijzigingen kunt u rechtstreeks in de weergave aanbrengen, andere via het dialoogvenster Groep bewerken.

**U kunt als volgt leden aan een bestaande groep toevoegen:**

- Klik in het deelvenster **Data** met de rechtermuisknop op het groepsveld en klik vervolgens op Groep bewerken.
    
    ![Een veld in het deelvenster Data met een contextmenu waarin wordt aangegeven waar u Groep bewerken kunt selecteren.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/ad-hoc8.png)
- Selecteer in het dialoogvenster Groep bewerken een of meer leden en sleep ze naar de gewenste groep.
- Klik op OK.

**U kunt als volgt leden uit een bestaande groep verwijderen:**

- Klik in het deelvenster **Data** met de rechtermuisknop op het groepsveld en klik vervolgens op Groep bewerken.
- Selecteer in het dialoogvenster Groep bewerken een of meer leden en klik vervolgens op Groeperen opheffen.
    
    De leden worden uit de huidige groep verwijderd.Als u een groep Overige hebt, worden de leden daaraan toegevoegd.
- Klik op **OK**.

U kunt als volgt een nieuwe groep maken in een groepsveld:

- Klik in het deelvenster **Data** met de rechtermuisknop op het groepsveld en klik vervolgens op Groep bewerken.
- Selecteer in het dialoogvenster Groep bewerken een of meer leden en klik vervolgens op Groeperen.
- Klik op OK.

**Opmerking:** als u een groep een andere naam wilt geven, selecteert u de groep in het dialoogvenster Groep bewerken en klikt u vervolgens op **Naam wijzigen**.

## Zie ook

[Een weergave kleur geven met groepen](https://help.tableau.com/current/public/desktop/nl-nl/sortgroup_groups_editing.htm)

[Fouten in data corrigeren of dimensieleden combineren door uw data te groeperen](https://help.tableau.com/current/public/desktop/nl-nl/sortgroup_groups.htm)

## Andere artikelen in deze sectie