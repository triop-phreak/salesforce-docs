---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fc98d743553ecd1549459dd0db313a3e4865eff94758dd8b4306e03573f323b3
title: Primaire aliassen bewerken
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/multipleconnections_edit_primary_aliases.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/multipleconnections_edit_primary_aliases.htm
source_site: help.tableau.com
content_type: documentation
content_hash: baedaf7353cc5b983d3f59b9f0760b4535cfa92ab5ecb62b70fcbdd5c8f26d09
description: Alias field values using data blending to rename dimension values.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Aliassen uitvoeren voor veldwaarden met behulp van datacombinatie

Datacombinatie is een methode voor het combineren van data. Bij datacombinatie worden de data in de primaire databron aangevuld met de data in de secundaire databron.

Een alias is de alternatieve naam die u aan een waarde in een dimensieveld kunt toewijzen. U kunt aliassen gebruiken om de namen van specifieke waarden binnen een dimensie te wijzigen. Dit kan handig zijn als u relevantere of beschrijvende dimensiewaarden in uw weergave wilt weergeven dan wat de oorspronkelijke data bieden.

U kunt datacombinatie gebruiken als methode om waarden in een databron opnieuw van een alias te voorzien door veldwaarden uit een andere databron te gebruiken. Om dit te doen, moet er een veld in de secundaire databron aanwezig zijn dat aliassen bevat voor een veld in de primaire databron.

Stel dat u een primaire databron hebt met informatie over fruit, inclusief fruitnamen en codewaarden waaraan het fruit is gekoppeld. Een secundaire databron bevat een veld met meer beschrijvende codewaarden.

<table><colgroup></colgroup><tbody><tr><td><b>Primaire databron</b><table class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><b>Fruit</b></td><td><b>Fruit-ID</b></td></tr><tr><td>Apple</td><td>A</td></tr><tr><td>Banana</td><td>B</td></tr></tbody></table></td><td><b>Secundaire databron</b><table class="table--plain"><colgroup><col></colgroup><tbody><tr><td><b>Alternatieve ID</b></td></tr><tr><td>APP</td></tr><tr><td>BAN</td></tr></tbody></table></td></tr></tbody></table>

Wanneer u een nieuwe alias toewijst aan een veld in uw primaire databron, kunt u een weergave maken waarin de oorspronkelijke codewaarden worden vervangen door de meer beschrijvende codewaarden.

**Opmerking:** nadat u de secundaire databron hebt gebruikt om aliassen voor de primaire databron op te geven, hebt u de secundaire databron niet meer nodig en kunt u deze sluiten.

### Om een alias toe te wijzen aan veldwaarden

1. Stel de primaire en secundaire databronnen in en breng een relatie tussen de databronnen tot stand. Zie [Uw data combineren](https://help.tableau.com/current/public/desktop/nl-nl/multiple_connections.htm#step4relationships) voor meer informatie. De in dit voorbeeld gebruikte databronnen zijn Fruit Stand en Alternate ID.
    
    ![Het deelvenster Data met de waarde Fruit Stand geselecteerd.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/blending_editprimaryalias_ex_main.png)
2. Selecteer de primaire databron in het deelvenster Data en sleep vervolgens het veld waarvoor u een alias wilt maken naar de weergave.
    
    In dit voorbeeld is Fruit Stand de primaire databron.
3. Selecteer de secundaire databron in het deelvenster Data en sleep het veld met de aliasinformatie naar de weergave.
    
    In dit voorbeeld is Alternative ID de secundaire databron. **Opmerking:** het veld dat u gebruikt om de veldwaarden in de primaire databron van een alias te voorzien, kan niet het veld voor koppelen zijn dat u gebruikt om de primaire en secundaire databronnen te koppelen.
    
    In dit voorbeeld bevat het veld Alternative ID in de secundaire databron de aliasinformatie die nodig is voor het veld Fruit Stand in de primaire databron.
    
    ![Een tabel met fruit-ID's en hun alternatieve ID's.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/blending_editprimaryalias_ex_primarysecondary.png)
4. Klik met de rechtermuisknop (control + klik op een Mac) op het veld in de secundaire databron en selecteer Primaire aliassen bewerken.
    
    Waarden in de primaire databron moeten overeenkomstige aliaswaarden hebben in de secundaire databron. Een asterisk onder Heeft alias bevestigt dat de databronnen overeenkomstige aliaswaarden hebben.
    
    ![Een dialoogvenster voor het bewerken van aliassen van een Fruit-ID.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/blending_editprimaryalias_ex_dialog.png)

**Opmerking:** als er geen asterisken worden getoond onder Heeft alias, dan bevat de secundaire databron de overeenkomstige aliassen die overeenkomen met de veldwaarden in de primaire databron niet, of bevat de primaire databron meer dan één veldwaarde met dezelfde alias in de secundaire databron. In dergelijke gevallen is het niet mogelijk om een alias toe te wijzen aan veldwaarden in de primaire databron met data uit de secundaire databron.

6. Klik op OK. De aliaswaarden in de secundaire databron vervangen de veldwaarden in de primaire databron. In dit voorbeeld vervangen de meer beschrijvende codewaarden uit het veld Alternative ID de waarden in het veld Fruit ID.
    
    ![Een dashboard met Fruit-ID en alternatieve ID-rijen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/blending_editprimaryalias_ex_aliased.png)
7. (Optioneel) Selecteer de secundaire databron uit het menu Data en selecteer Sluiten.