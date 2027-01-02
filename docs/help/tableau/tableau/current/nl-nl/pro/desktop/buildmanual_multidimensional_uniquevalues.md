---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7ae9d679f552aa08c9181732ad2d41c7ca738f300c09e4e05138ae2c8ae15005
title: Unieke waarden definiëren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/buildmanual_multidimensional_uniquevalues.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/buildmanual_multidimensional_uniquevalues.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ed24c447ba3e38a4810f536337074e76cbc80c725b60663c5a234bb600fb39ce
description: Understand how Tableau distinguishes duplicate member names in cube data sources by qualification.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Unieke waarden definiëren

**Opmerking**: het volgende is alleen van toepassing op bepaalde multidimensionale (kubus)databronnen.

Wanneer u weergaven maakt in Tableau, heeft een veld soms meerdere leden met dezelfde naam. U hebt bijvoorbeeld misschien een weergave waarin de gemiddelde winst per maand over meerdere jaren wordt weergegeven. De maand februari komt meerdere keren voor (één keer per jaar).

![De maand februari komt twee keer voor op een lijndiagram, één keer voor elk jaar.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/wwd_uniquevalues1.png)

Hoewel de naam 'februari' wordt herhaald, kan elke instantie van 'februari' als vergelijkbaar of uniek worden beschouwd. Als u ze als vergelijkbaar beschouwt, worden ze in dezelfde kolom weergegeven als u het veld Jaar naar Kleur hebt verplaatst. Als u ze echter als uniek beschouwt, worden ze als twee verschillende waarden behandeld.

![Twee lijndiagrammen, één met overlappende lijnen en niet-unieke maandwaarden, en één met afzonderlijke lijnen en unieke maandwaarden.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/unique_values3.png)

Over het algemeen kunt u herhaalde namen in de datum- en tijdvelden (zoals in het vorige voorbeeld) best als vergelijkbaar beschouwen. Als er echter herhaalde namen in het veld Klantnaam voorkomen, wilt u de twee klanten niet als dezelfde persoon beschouwen.

Als u wilt opgeven hoe u Tableau laat bepalen of herhaalde waarden uniek zijn, klikt u met de rechtermuisknop (op een Mac met de Control-toets) op de dimensie in het deelvenster Data en selecteert u een van de volgende opties in het contextmenu Unieke waarden:

- Op sleutel: elk lid wordt als uniek beschouwd op basis van de sleutel die hieraan door de systeembeheerder is gegeven bij het opzetten van de database. Leden met dezelfde naam, maar met verschillende sleutels worden behandeld als unieke waarden.
- Op naam: elk lid wordt als uniek beschouwd op basis van de lidnaam. Leden met dezelfde naam (ongeacht de bijbehorende sleutels) worden behandeld alsof ze hetzelfde zijn.

Standaard worden unieke datum- en tijdwaarden bepaald op basis van de naam en worden alle andere waarden bepaald op basis van de sleutel.