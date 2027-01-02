---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c11f626314d8bdfb685b83e4939079790957897074c8f9a118c97ed24c0d05ee
title: Aliassen maken om de naam van leden in de weergave aan te passen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/datafields_fieldproperties_aliases_ex1editing.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/datafields_fieldproperties_aliases_ex1editing.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7041f20d567d75a9818f006c16618b3534a49014aef54b0e6991dc5ec3231283
description: Create aliases to rename dimension members so they display differently in the view.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Aliassen maken om de naam van leden in de weergave aan te passen

U kunt aliassen (alternatieve namen) maken voor leden in een dimensie, zodat hun labels er anders uitzien in de weergave.

Aliassen kunnen alleen worden gemaakt voor de leden van discrete dimensies. Ze kunnen niet worden gemaakt voor continue dimensies, datums of meetwaarden.

## Een alias maken

1. Klik in het datavenster Data met de rechtermuisknop op een dimensie en selecteer Aliassen.
    
    ![Een vervolgkeuzemenu met opties om data aan een werkblad toe te voegen, te dupliceren, te hernoemen, te verbergen, aliassen te maken, data naar een maateenheid te converteren, het datatype te wijzigen en een geografische rol toe te wijzen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/datasource_edit_alias.png)
    
    **Tip**: als de optie **Aliassen** niet in het dialoogvenster wordt weergegeven, controleer dan of u niet verbonden bent met een gepubliceerde databron en dat het veld waarvoor u een alias wilt maken een discrete dimensie is.
2. Selecteer in het dialoogvenster Aliassen bewerken onder **Waarde (alias)** een lid en voer een nieuwe naam in.
    
    ![Venster Aliassen bewerken met de kolom Waarde (Alias) gehighlight en aliassen die zijn ingevoerd voor drie waarden.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/datasaource_edit_alias3.png)
    
    **Tip**: om de ledennamen terug te zetten naar hun oorspronkelijke namen, klikt u op Aliassen wissen.
3. Om uw wijzigingen op te slaan:
    
    - Klik in Tableau Desktop op **OK**.
    - Klik in Tableau Server of Tableau Cloud op het pictogram **X** in de rechterbovenhoek van het dialoogvenster.

Wanneer u het veld aan de weergave toevoegt, worden de aliasnamen als labels in de weergave getoond. Bijvoorbeeld:

![Staafdiagram van verkoop per segment.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/datasource_edit_alias2.png)

## Wanneer de optie Alias niet beschikbaar is

### Voor meetwaarden kan niet opnieuw een alias worden gemaakt

Tableau staat geen hernieuwde aliassen toe, omdat hierbij de datawaarden zelf moeten worden gewijzigd. Als uw data een veld bevat met waarden zoals _0_ en_1_ maar feitelijk informatie codeert zoals _Nee_ en _Ja_, interpreteert Tableau dit als een continue meetwaarde. U kunt dit naar een discrete dimensie converteren en vervolgens de waarden opnieuw een alias geven. Zie voor meer informatie over discreet versus continu en dimensies versus meetwaarden:

- [Dimensies en meetwaarden, blauw en groen](https://help.tableau.com/current/public/desktop/nl-nl/datafields_typesandroles.htm)
- [Een meetwaarde omzetten in een dimensie](https://help.tableau.com/current/public/desktop/nl-nl/datafields_typesandroles_convertdimtomeas.htm)
- [Velden converteren van discreet naar continu en omgekeerd](https://help.tableau.com/current/public/desktop/nl-nl/datafields_typesandroles_convertdisctocont.htm)

### Gepubliceerde databronnen

De optie Alias kan ook ontbreken voor een discrete dimensie, omdat u verbonden bent met een gepubliceerde databron. Wanneer u een gepubliceerde databron gebruikt, kunt u geen aliassen maken of bewerken. U kunt alleen aliassen wijzigen voor velden die u in uw werkmap maakt. U kunt aliassen voor het veld Namen van meetwaarden op de gepubliceerde databron bewerken, tenzij deze vóór publicatie zijn ingesteld. Als u de databron niet hebt gepubliceerd, kunt u het veld dupliceren (klik met de rechtermuisknop > **Dupliceren**) en zonder beperkingen aliassen voor het dubbele veld bewerken.