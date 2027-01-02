---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c64dc400f8489198f43a2b87a52802a61eba4da185c4c1258d65cae5191a753b
title: Een weergave kleur geven met groepen
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/public/desktop/sortgroup_groups_editing.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/nl-nl/sortgroup_groups_editing.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 89c5add6c3bb5683aaeabafaa705a0df25f4fb49d04c336b3155dfeb99160114
description: Color a view by selecting marks to create visual groups.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Een weergave kleur geven met groepen

Naast het corrigeren van datafouten en het combineren van dimensies, kunt u groepen van gerelateerde markeringen visueel identificeren door markeringen rechtstreeks te selecteren. Deze methode is vooral handig wanneer u werkt met een spreidingsdiagram of een weergave zonder kopteksten die u kunt selecteren bij het definiëren van de groep.

1. Houd de CTRL\- of Shift\-toets op het toetsenbord ingedrukt om een of meer markeringen in de weergave te selecteren. Gebruik op een Mac de Shift\-toets.
2. Voer een van de volgende handelingen uit om een groep te maken:
    
    - Voor Tableau Desktop klikt u op de werkbalk op de knop Groeperen ![Een bijlagepictogram in de vorm van een paperclip en een pictogram voor het contextmenu.](/tableau/next/nl-nl/public/desktop/nl-nl/Img/ad-hoc1.png) of klikt u met de rechtermuisknop en selecteert u Groeperen.
    - Voor Tableau Server of Tableau Cloud klikt u in de knopinfo op het pictogram Groeperen.
    
    ![Een spreidingsdiagram met twee clusters van datapunten, één linksonder en één rechtsboven. Het bijlagepictogram wordt aangegeven met een highlight.](/tableau/next/nl-nl/public/desktop/nl-nl/Img/ad-hoc14.png)

De geselecteerde markeringen worden gegroepeerd en alle andere leden worden gecombineerd in de categorie 'Overige'. Het nieuwe groepsveld wordt automatisch toegevoegd aan Kleur. Zie [Een groep Overige opnemen](https://help.tableau.com/v0.0/public/desktop/nl-nl/sortgroup_groups_creating.htm#Include) voor meer informatie over het groeperen van velden met behulp van Overige.

![Een spreidingsdiagram dat de relatie tussen winst en verkoop weergeeft, gesegmenteerd per subcategorie.](/tableau/next/nl-nl/public/desktop/nl-nl/Img/ad-hoc15.png)

**Opmerking:** als er al velden in Kleur aanwezig waren, worden ze verplaatst naar Details en vervangen door het groepsveld.

Wanneer u groepen maakt door markeringen te selecteren, is het mogelijk dat de markeringen meerdere dimensies aanduiden. U hebt bijvoorbeeld een spreidingsdiagram dat de verkoop versus winst per regio en subcategorie weergeeft. In dat geval geeft een selectie van markeringen leden van zowel de dimensie Regio als de dimensie Subcategorie aan. Wanneer de selectie meerdere dimensies bevat, kunt u in het menu Groeperen kiezen om te groeperen op Alle dimensies of op een bepaalde dimensie.

![Een spreidingsdiagram met knopinfo met daarin bijlageopties.](/tableau/next/nl-nl/public/desktop/nl-nl/Img/ad-hoc16.png)

In het bovenstaande voorbeeld duiden de vijf geselecteerde markeringen een regio en de volgende subcategoriecombinaties aan.

- West, kopieerapparaten
- West, mappen
- West, accessoires
- Oost, kopieerapparaten
- Centraal, kopieerapparaten
- Zuid, kunst
- Zuid, enveloppen
- Zuid, etiketten
- West, enveloppen
- West, etiketten

In de onderstaande weergaven worden de resultaten getoond van het groeperen van deze meetwaarden in Alle dimensies, Subcategorie en Regio.

<table class="table--plain"><tbody><tr><th>Alle dimensies</th><th>Subcategorie</th><th>Regio</th></tr><tr><td><img src="https://help.tableau.com/v0.0/public/desktop/nl-nl/Img/ad-hoc17.png" alt="Een spreidingsdiagram dat de relatie tussen winst en verkoop weergeeft, gesegmenteerd per subcategorie."></td><td><img src="https://help.tableau.com/v0.0/public/desktop/nl-nl/Img/ad-hoc18.png" alt="Een spreidingsdiagram met twee clusters van datapunten."></td><td><img src="https://help.tableau.com/v0.0/public/desktop/nl-nl/Img/ad-hoc19.png" alt="Een spreidingsdiagram is een visuele weergave van de correlatie tussen winst en verkoop, waarbij regionale verschillen worden aangeduid met een kleurcode."></td></tr><tr><td style="vertical-align: top;">De vijf markeringen worden samengevoegd en de resterende markeringen worden toegevoegd aan de categorie 'Overige'.</td><td style="vertical-align: top;">Alle markeringen die aan een van de drie subcategorieën zijn gekoppeld, worden gecombineerd en de rest wordt toegevoegd aan de categorie 'Overige'.</td><td style="vertical-align: top;">Alle markeringen die bij de vier regio's horen, worden gecombineerd en de rest wordt toegevoegd aan de categorie 'Overige'.</td></tr></tbody></table>