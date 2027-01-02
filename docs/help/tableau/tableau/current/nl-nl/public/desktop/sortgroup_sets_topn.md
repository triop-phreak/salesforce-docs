---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5aab55011628e326abc578963af3614a67f1f939a235f4e086a4f98f7c0943b8
title: Sets voor TOP n en Overige
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/sortgroup_sets_topn.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/sortgroup_sets_topn.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bd3f9f71eb650fc2aff2de76dee3152334071c6b848c9aded516eab0cef77b0d
description: Use sets and a parameter to create a Top N and Others view.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Sets voor TOP n en Overige

Als u grote sets data verzamelt die u wilt visualiseren, kunt u de hoeveelheid weergegeven informatie beperken tot een belangrijke subset van records. Zo kunt u effectiever met de data werken en vragen over de data beantwoorden.

In dit artikel wordt beschreven hoe u een interactieve weergave maakt waarmee u uw klanten in twee dynamische groepen verdeelt:

- De TOP n-klanten
- Alle andere klanten

De weergave bevat een besturingselement waarmee de gebruikers het aantal klanten in de groep met belangrijkste klanten kunnen wijzigen. Wanneer ze het aantal wijzigen, wordt de weergave hierop bijgewerkt.

### Sets en ondersteunde databronnen

De in dit artikel beschreven methode voor het maken van een weergave van de belangrijkste klanten maakt gebruik van de In/Uit-functionaliteit van sets.

Sets werden geïntroduceerd met Tableau Desktop versie 8.0.

Bij liveverbindingen is voor de In/Uit-functionaliteit een relationele of multidimensionale databron vereist.

Als u een op bestanden gebaseerde databron gebruikt, zoals een Microsoft Excel-werkmap of een tekstbestand, kunt u een extract maken waarmee u sets kunt maken.

### Stap 1: De parameter maken

1. Open een nieuwe werkmap in Tableau Desktop en maak verbinding met de databron Voorbeeld \- Superstore.
2. Open een nieuw werkblad.
3. Klik in het deelvenster Data op de vervolgkeuzepijl in de rechterbovenhoek en selecteer Parameter maken.
4. In het dialoogvenster Parameter maken, doet u het volgende:

- Typ in het tekstvak Naam de tekst Belangrijkste klanten 2.
- Selecteer voor Datatype de optie Geheel getal.
- Typ voor Huidige waarde het getal 5.
- Klik voor Toegestane waarden op Bereik.
- Doe het volgende onder Waardebereik:
    
    - Klik op Minimum en typ 5.
    - Klik op Maximum en typ 20.
    - Klik op Stapgrootte en typ 5.

Deze parameter wordt gebruikt in combinatie met de TOP n-set die u in de volgende stap maakt, om snel de TOP n-waarde in de weergave aan te passen.

### Stap 2: de set TOP n-klanten maken

1. Klik in het deelvenster Data met de rechtermuisknop op de dimensie **Klantnaam** en selecteer **Maken** > **Set**.
2. In het dialoogvenster Set maken dat wordt geopend, doet u het volgende:

- Type in het tekstvak **Naam** de tekst **Top n-klanten op basis van verkopen**.
- Klik op het tabblad **Belangrijkste**.
- Selecteer **Op veld**.
- Selecteer in de vervolgkeuzelijst voor het veld (Categorie) de optie **Verkoop**.
- Selecteer in de vervolgkeuzelijst voor aggregatie de optie **Som**.

- Klik op **OK** als u klaar bent.

### Stap 3: de weergave instellen

1. Sleep **Top n-klanten op basis van verkopen** vanuit het deelvenster Data onder **Sets** naar de container **Rijen**.
2. Sleep de dimensie **Klantnaam** naar de container **Rijen** en plaats deze rechts van de set.
3. Sleep de meetwaarde **Verkoop** naar de container **Kolommen**.
4. Klik op de werkbalk op de knop Aflopend sorteren ![Het pictogram Aflopend sorteren.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/sort_descend.png) om te controleren of de set werkt.
    
    ![Een horizontaal staafdiagram van de verkopen in aflopende volgorde.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/top-n-others2.1.png)
5. Klik met de rechtermuisknop in het deelvenster Data op de set **Top n-klanten op basis van verkopen** en klik vervolgens op **Berekend veld maken**.
6. Voer in het dialoogvenster Berekend veld dat wordt geopend de volgende stappen uit:

- Typ in het tekstvak **Naam** de tekst **Subset Labels**.
- Typ in het tekstvak **Formule** de volgende formule om dynamische labels te maken voor de klanten in de set:
    
    `IF [Top N Customers by Sales]   THEN "Top " + str([Top Customers 2]) + " Customers"   ELSE "Others"   END`
- Klik op **OK** als u klaar bent.

8. Sleep **Subset Labels** vanuit het deelvenster Data naar de container **Rijen** en plaats deze tussen de Top n-set en de dimensie **Klantnaam**.
9. Klik in de container **Rijen** met de rechtermuisknop op de set **IN/UIT(TOP n-klanten op basis van verkopen)** en schakel de optie **Koptekst tonen** uit.

Hiermee worden de In/Uit-labels verborgen, maar blijft de sorteervolgorde behouden. Zo wordt uw TOP n-subset altijd bovenaan de weergave weergegeven.

11. Sleep vanuit het deelvenster Data de set **TOP n-klanten op basis van verkopen** naar **Kleur** op de kaart **Markeringen**.
    
    ![Een horizontaal staafdiagram dat de verkopen per klant weergeeft.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/top-n-others9.png)

### Stap 4: de TOP n-set combineren met een dynamische parameter

1. Klik in het deelvenster Data met de rechtermuisknop op **TOP n-klanten op basis van verkopen** en selecteer vervolgens **Set bewerken**.
2. In het dialoogvenster Set bewerken doet u het volgende:
    
    - Selecteer het tabblad **Belangrijkste**.
    - Klik op het vervolgkeuzemenu met waarden en selecteer de parameter **Belangrijkste klanten 2**.
    - Klik op **OK**.

![Belangrijkste N-klanten op basis van verkoop ingesteld op de dynamische parameter Belangrijkste klanten 2.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/top-n-others3.png)

Hiermee wordt de set **TOP n-klanten op basis van verkopen** gekoppeld aan de dynamische parameter **Belangrijkste klanten 2**, in plaats van aan een statische lijst van tien.

Deze parameter wordt gebruikt in combinatie met de set TOP n-klanten op basis van verkopen om de TOP n-waarde in de weergave aan te passen.

6. Klik in het deelvenster Data, onder Parameters, met de rechtermuisknop op de parameter **Belangrijkste klanten 2** en selecteer **Parameter tonen**.
    
    U kunt de TOP n-waarde regelen met het parameterbesturingselement **Belangrijkste klanten 2** dat in de weergave wordt weergegeven.
    
    ![Maak een set belangrijke klanten.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/settopn2.gif)

## Aanvullende tips om de functionaliteit van de weergave te verbeteren

Hier volgen een aantal aanvullende stappen die u kunt nemen om de viewers meer flexibiliteit te bieden bij het weergeven van de subsets van klanten.

1. Selecteer in het vervolgkeuzemenu in het deelvenster Data de optie **Parameter maken**.
2. In het dialoogvenster Parameter maken dat wordt geopend, doet u het volgende:

- Typ voor **Naam** de tekst **Uitvouwen of samenvouwen**.
- Selecteer voor **Datatype** de optie **Tekenreeks**.
- Voor **Toegestane waarden** selecteert u **Lijst**.
- Typ in de **lijst met waarden** de waarden **Uitvouwen** en **Samenvouwen**.
    
    ![Lijst met waarden voor de parameter Uitvouwen of Samenvouwen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/top-n-param-dialog.png)
- Klik op **OK** als u klaar bent.

4. Selecteer **Analyse** > **Berekend veld maken**.
5. Doe in het dialoogvenster Berekend veld maken dat wordt geopend het volgende om een berekening te maken die gebruikmaakt van de parameter die u zojuist hebt gemaakt. Met deze berekening kunnen viewers aangeven hoe de klanten in de subset Overige moeten worden weergegeven:

- Voor **Naam** typt u **Berekening klantnamen**.
- Typ in het formulevak de volgende formule en klik vervolgens op **OK**:
    
    `IF [Expand or Collapse]="Collapse" THEN   IF [Top N Customers by Sales]   THEN [Customer Name]   ELSE "Others" END   ELSE [Customer Name] END`

7. Klik in het deelvenster Data, onder Parameters, met de rechtermuisknop op de parameter **Uitvouwen of samenvouwen** en selecteer **Parameter tonen**.
8. Sleep de meetwaarde **SUM(Verkoop)** vanuit de container **Kolommen** naar **Label** op de kaart **Markeringen**.
9. Sleep **Berekening klantnamen** uit het deelvenster Data en plaats het direct bovenop het veld **Klantnaam** in de container **Rijen**, zodat deze hierdoor wordt vervangen.
    
    ![Versleep een map en zet deze in de container Rij neer.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/OMsetTopN1.gif)

Nu kunt u het parameterbesturingselement **Uitvouwen of samenvouwen** gebruiken om de lijst met namen in de set TOP n-klanten en de resterende klanten samengevoegd in één vermelding **Overige** te bekijken.

![De parameter Uitvouwen of Samenvouwen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/OMsetTopN2.gif)