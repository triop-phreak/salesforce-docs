---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 26ca5778b31fad4f6cb5c3385fd336f747bae04da89088f214bf2edd02f6293f
title: Veld- en filterwaarden gebruiken in actienamen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/actions_fieldvalues_names.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/actions_fieldvalues_names.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e146876448902054b7f47c62e951f3267fdef302eb385bef707f87d2b3cd8e42
description: Insert field, parameter, and filter values as variables in Tableau action names for context-aware menus.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Veld- en filterwaarden gebruiken in actienamen

U kunt veld-, parameter- en filterwaarden niet alleen gebruiken in URL's, maar u kunt deze informatie ook gebruiken als variabelen in de actienamen. De naam van de actie wordt weergegeven in het contextmenu wanneer een actie wordt geopend via het menu. Het gebruik van veld- en filtervariabelen in de naam is handig om een specifieke actie voor de geselecteerde markering te maken. In een weergave waarin vastgoedinformatie wordt weergegeven, kunt u een URL-actie 'Satellietafbeelding van <Adres> weergeven' noemen. Wanneer u met de rechtermuisknop op een specifieke markering klikt (Control-klik op Mac), wordt de tag <Adres> vervangen door de locatiewaarde die aan die markering is gekoppeld.

1. Begin in het dialoogvenster Actie toevoegen de naam voor de actie te typen.
2. Plaats de cursor op de positie waar u de veld- of filterwaarde wilt invoegen.
3. Klik op de pijl rechts van het tekstvak en selecteer het veld of filter dat u als variabele wilt toevoegen. De veld- of filternaam wordt toegevoegd tussen vierkante haken.
    
    ![Een menu met verschillende opties voor een URL-actie, waarbij 'Verzendmodus' is gehighlight.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/parameter4.png)
    
    Hier ziet u een voltooid voorbeeld van een actie die wordt uitgevoerd vanuit een knopinfomenu:
    
    ![Knopinfo met een gehighlighte hyperlink](/tableau/current/nl-nl/public/desktop/nl-nl/Img/action_name.png)