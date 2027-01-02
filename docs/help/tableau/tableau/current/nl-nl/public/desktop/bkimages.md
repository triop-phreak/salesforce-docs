---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 25b92097edb8343cbb26da51251981e72942bf08bbec5a2e2be7d1f5bd78e2d3
title: Achtergrondafbeeldingen gebruiken in uw weergaven
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/bkimages.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/bkimages.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2340dd8993652fc4a61503bcced75dc143b76ade4c920883e561b504d918710e
description: Add background images beneath your data to give marks in a view spatial context.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Achtergrondafbeeldingen gebruiken in uw weergaven

Achtergrondafbeeldingen zijn afbeeldingen die u onder uw data weergeeft om meer context aan de markeringen in de weergave toe te voegen. Een veelvoorkomend gebruik van achtergrondafbeeldingen is het toevoegen van aangepaste kaartafbeeldingen die overeenkomen met een coördinatensysteem in uw data.

U kunt bijvoorbeeld data hebben die overeenkomen met meerdere verdiepingen in een gebouw. U kunt achtergrondafbeeldingen gebruiken om die data over de daadwerkelijke plattegrond van het gebouw heen te leggen, zodat u meer context krijgt. Andere voorbeelden van het gebruik van achtergrondafbeeldingen zijn onder meer het tonen van een model van de zeebodem, afbeeldingen van webpagina's voor het analyseren van weblogs en zelfs niveaus van videogames om spelersstatistieken te visualiseren.

Terwijl u met Tableau dynamische kaarten van de online en offline provider kunt laden, kunt u met achtergrondafbeeldingen uw eigen aangepaste afbeeldingen gebruiken, of het nu speciale kaarten zijn of een andere afbeelding die overeenkomt met uw data.

## Achtergrondafbeeldingen toevoegen aan uw werkmap

Wanneer u een achtergrondafbeelding toevoegt aan de weergave, moet u een coördinatensysteem opgeven door zowel de X- als de Y-as toe te wijzen aan de waarden van velden in uw database. Als u een kaart toevoegt, moeten de X- en Y-assen de lengte- en breedtegraad weergeven in de vorm van een decimaal. U kunt de assen echter toewijzen aan relevante velden op basis van uw eigen coördinatensysteem.

**Een achtergrondafbeelding toevoegen:**

1. Selecteer Kaart > Achtergrondafbeeldingen en selecteer vervolgens een databron.
![Het vervolgkeuzemenu Kaart met de optie Achtergrondafbeeldingen geselecteerd.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/adding1.png)3. Klik in het dialoogvenster Achtergrondafbeeldingen op Afbeelding toevoegen.
![Het dialoogvenster Achtergrondafbeeldingen met velden voor Naam, Geldige en Vereiste velden, samen met knoppen voor Afbeelding toevoegen, Bewerken, Verwijderen, OK, Annuleren en Toepassen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/adding2.png)5. In het dialoogvenster Achtergrondafbeelding toevoegen, doet u het volgende:
    
    - Typ een naam voor de afbeelding in het tekstvak Naam.
    - Klik op Bladeren om naar de afbeelding te navigeren die u aan de achtergrond wilt toevoegen en deze te selecteren. U kunt ook een URL intypen om te linken naar een afbeelding die online wordt gehost.
    - Selecteer het veld dat u wilt toewijzen aan de x-as van de afbeelding en geef de linker- en rechterwaarden op. Wanneer u een kaart toevoegt, moeten de lengtegraadwaarden worden toegewezen aan de x-as met behulp van decimale waarden (in plaats van graden/minuten/seconden of N/Z/O/W).
    - Selecteer het veld dat u wilt toewijzen aan de y-as van de afbeelding en geef de bovenste en onderste waarden op. Wanneer u een kaart toevoegt, moeten de breedtegraadwaarden worden toegewezen aan de y-as met behulp van decimale waarden (in plaats van graden/minuten/seconden of N/Z/O/W).
    - U kunt de intensiteit van de afbeelding aanpassen met behulp van de schuifregelaar. Hoe verder de schuifregelaar naar rechts beweegt, hoe vager de afbeelding achter uw data zal verschijnen.
    ![Voeg een achtergrondafbeelding toe aan een kaartdialoogvenster.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/adding3.png)
6. U kunt de volgende opties opgeven met behulp van het tabblad Opties.
    
    - Hoogte-breedteverhouding vergrendelen: selecteer deze optie om de oorspronkelijke dimensies van de afbeelding te behouden voor eventuele aanpassingen van de assen. Als u deze optie uitschakelt, kan de vorm van de afbeelding worden vervormd.
    - Altijd volledige afbeelding tonen: selecteer deze optie om te voorkomen dat de afbeelding wordt bijgesneden als de data slechts een deel van de afbeelding beslaan. Als u beide assen in een weergave vergrendelt, wordt deze optie mogelijk teniet gedaan.
    - Voeg voorwaarden toe voor wanneer de afbeelding moet worden weergegeven. Raadpleeg [Data uit uw weergaven filteren](https://help.tableau.com/current/public/desktop/nl-nl/filtering.htm#AddConditions) voor meer informatie over het definiëren van voorwaarden.
    ![Een dialoogvenster met de naam 'Achtergrondafbeelding toevoegen' met velden voor naam, afbeeldingsopties en 'Alleen weergeven wanneer'.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/adding4.png)
7. Klik op OK.

Wanneer u de x- en y-velden toevoegt aan de container Rijen en Kolommen in de weergave, wordt de achtergrondafbeelding achter de data weergegeven. Als de achtergrondafbeelding niet wordt weergegeven, controleer dan of u de opgesplitste meetwaarden voor de x- en y-velden gebruikt. Om alle meetwaarden op te splitsen, selecteert u Analyse > Geaggregeerde meetwaarden. Om elke meetwaarde afzonderlijk te wijzigen, klikt u met de rechtermuisknop op het veld op de container en selecteert u Dimensie. Als u tot slot de gegenereerde velden voor de breedtegraad en lengtegraad voor de x- en y-velden hebt gebruikt, moet u de ingebouwde kaarten uitschakelen voordat uw achtergrondafbeelding wordt weergegeven. Selecteer Kaart > Achtergrondkaarten > Geen om de ingebouwde kaarten uit te schakelen.

Om de markeringen in een weergave beter zichtbaar te maken wanneer ze op een achtergrondafbeelding worden geplaatst, wordt elke markering omgeven door een effen contrasterende kleur, een zogenaamde halo. U kunt markeringshalo's uitschakelen door Notatie > Markeringshalo’s tonen te selecteren.

## Een weergave met een achtergrondafbeelding opbouwen

Nadat u een achtergrondafbeelding hebt toegevoegd, moet u de weergave opbouwen op een manier die overeenkomt met de x- en y-toewijzingen die u voor de afbeelding hebt opgegeven. Dat wil zeggen dat de velden die u hebt opgegeven als x en y op de juiste containers moeten staan. Volg de onderstaande stappen om de weergave correct in te stellen:

1. Plaats het veld dat is toegewezen aan de x-as op de container Kolommen.
    
    Als u met kaarten werkt, moet het lengtegraadveld zich op de container Kolommen bevinden. In eerste instantie lijkt dit misschien vreemd, maar de velden op de container Kolommen bepalen de waarden die over de x-as worden verdeeld.
2. Plaats het veld dat is toegewezen aan de y-as op de container Rijen.
    
    Als u met kaarten werkt, moet het breedtegraadveld zich op de container Rijen bevinden. In eerste instantie lijkt dit misschien vreemd, maar de velden op de container Rijen bepalen de waarden die over de y-as worden verdeeld.

## Een achtergrondafbeelding bewerken

Nadat u een achtergrondafbeelding hebt toegevoegd, kunt u altijd teruggaan en de x- en y-veldtoewijzingen bewerken, evenals alle opties op het tabblad Opties.

Een afbeelding bewerken:

1. Selecteer Kaart > Achtergrondafbeeldingen.
2. Selecteer in het dialoogvenster Achtergrondafbeeldingen de afbeelding die u wilt bewerken en klik op Bewerken (u kunt ook gewoon dubbelklikken op de naam van de afbeelding).
![Het dialoogvenster Achtergrondafbeeldingen met een geselecteerde afbeelding en de knop Bewerken omcirkeld.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/edit1.png)4. Breng in het dialoogvenster Achtergrondafbeeldingen bewerken de wijzigingen aan in de afbeelding en klik op OK.

## Achtergrondafbeeldingen in- of uitschakelen

Hoewel u meerdere afbeeldingen aan een werkmap kunt toevoegen, wilt u wellicht slechts een subset van de afbeeldingen gebruiken voor een bepaalde set werkbladen. U wilt bijvoorbeeld in de ene weergave een kaart van de gehele Verenigde Staten van Amerika weergeven, en in andere weergaven kaarten van afzonderlijke staten.

Gebruik de selectievakjes in het dialoogvenster Achtergrondafbeeldingen om de afbeeldingen voor het huidige werkblad in en uit te schakelen. U kunt meerdere afbeeldingen tonen door meerdere afbeeldingen op één werkblad in te schakelen. U hebt bijvoorbeeld meerdere afbeeldingen die u op de achtergrond naast elkaar wilt plaatsen om een grotere achtergrondafbeelding te maken.

Een achtergrondafbeelding in- of uitschakelen:

1. Selecteer Kaart > Achtergrondafbeeldingen.
2. Schakel in het dialoogvenster Achtergrondafbeeldingen de selectievakjes in naast de afbeeldingen die u wilt inschakelen.
![Een tabel met achtergrondafbeeldingen en hun zichtbaarheid.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/enable1.png)4. Klik op OK.

## Tonen/Verbergen toevoegen aan voorwaarden voor achtergrondafbeeldingen

Wanneer u een achtergrondafbeelding toevoegt en deze inschakelt, wordt de afbeelding automatisch weergegeven op elk werkblad waarin de vereiste velden in de weergave worden gebruikt. Om te voorkomen dat een afbeelding op alle werkbladen wordt weergegeven, kunt u voorwaarden voor tonen/verbergen opgeven. Voorwaarden voor tonen/verbergen zijn voorwaardelijke instructies die u definieert om op te geven wanneer de afbeelding moet worden getoond. U hebt bijvoorbeeld een plattegrondafbeelding voor een gebouw met meerdere verdiepingen. Hoewel elke afbeelding is gekoppeld aan dezelfde coördinaten (de hoeken van het gebouw), wilt u niet de plattegrond van de eerste verdieping weergeven als u naar de informatie op de derde verdieping kijkt. In dit geval kunt u een voorwaarde opgeven om alleen de afbeelding op de eerste verdieping te tonen als het veld Verdieping gelijk is aan één.

**Voorwaarden voor tonen/verbergen opgeven:**

1. Selecteer Kaart > Achtergrondafbeeldingen en selecteer vervolgens een databron.
2. Selecteer in het dialoogvenster Achtergrondafbeeldingen de afbeelding waaraan u een voorwaarde wilt toevoegen en klik op Bewerken.
3. In het volgende dialoogvenster selecteert u het tabblad Opties.
4. Klik op de knop Toevoegen onderaan het dialoogvenster.
![Het venster Achtergrondafbeelding toevoegen met opties voor het configureren van een achtergrondafbeelding, waarbij de knop Toevoegen is gehighlight.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/bkimages_manage_conditions1.png)6. Selecteer een veld waarop u de voorwaarde wilt baseren. In het hierboven beschreven voorbeeld is het veld Verdieping.
![Het venster Veld selecteren toont de opties voor slaapkamers, verdieping en eenheidnummer en de geselecteerde verdieping.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/bkimages_manage_conditions2.png)8. Geef op wanneer u de afbeelding wilt tonen door een waarde van het veld te selecteren. Voor dit voorbeeld is er één geselecteerd.
![Het venster Waarde selecteren met de waarden 1 tot en met 4 voor de waardeopties en het getal 1 geselecteerd.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/bkimages_manage_conditions3.png)10. Klik op OK.
    
    Er wordt een instructie voor de voorwaarde toegevoegd aan de afbeelding. In het voorbeeld van de plattegrond van een gebouw is de instructie voor de voorwaarden: De afbeelding alleen tonen wanneer Verdieping gelijk is aan Eén.
11. Klik tweemaal op OK om de dialoogvensters Achtergrondafbeeldingen te sluiten en de wijzigingen toe te passen.

Wanneer u meerdere voorwaarden toevoegt, wordt de achtergrondafbeelding alleen getoond als aan alle voorwaarden is voldaan. Als een achtergrondafbeelding bijvoorbeeld twee voorwaarden heeft voor Gebouwnaam en Verdieping, wordt deze alleen getoond als het Gebouw Greenwood Estates is en de Verdieping 3 is.

## Een achtergrondafbeelding verwijderen

Als u een achtergrondafbeelding niet langer wilt gebruiken, kunt u deze uitschakelen of verwijderen, waardoor deze niet meer beschikbaar is voor alle werkbladen.

**Een afbeelding verwijderen:**

1. Selecteer Kaart > Achtergrondafbeeldingen.
2. Selecteer in het dialoogvenster Achtergrondafbeeldingen de afbeelding die u wilt verwijderen en klik op Verwijderen.
    
    ![Het venster Achtergrondafbeeldingen met de achtergrondafbeelding Plattegrond 1 geselecteerd en de knop Verwijderen gehighlight.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/bkimages_manage_remove1.png)
3. Klik op OK.

## Zie ook

- [Kaarten en geografische data-analyse in Tableau](https://help.tableau.com/current/public/desktop/nl-nl/maps.htm)

## Andere artikelen in deze sectie