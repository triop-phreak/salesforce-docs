---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 146aa1109c0808d8d6d8ca01b75d4054339f802290adcf50f37fcc0be2fb96a7
title: "Stap 3: Slepen en neerzetten om een eerste blik te werpen"
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/guides/get-started-tutorial/get-started-tutorial-focus.md
canonical_url: https://help.tableau.com/current/guides/get-started-tutorial/nl-nl/get-started-tutorial-focus.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 840e782ff1d5e48e43590b801d469d6b9bd3942b51e95dab370a560d682ce808
description: "Tutorial step 3: focus your results using filters and color."
---
[Doorgaan naar hoofdinhoud](#main-content)

# Stap 3: De resultaten focussen

U hebt een weergave gemaakt van de productverkopen, uitgesplitst per categorie en subcategorie. Het begint al ergens op te lijken, maar er zijn wel veel data die u moet verwerken. U moet de interessante datapunten eenvoudig kunnen vinden en u op specifieke resultaten kunnen richten. Tableau heeft daar een aantal geweldige opties voor.

Met filters en kleuren kunt u de details die u interesseren, meer benadrukken. Nadat u de focus op uw data hebt toegespitst, kunt u andere functies van Tableau Desktop gebruiken om met die data te werken.

## Filters toevoegen aan uw weergave

U kunt filters gebruiken om waarden in uw weergave op te nemen of uit te sluiten. In dit voorbeeld besluit u om twee eenvoudige filters aan uw werkblad toe te voegen, zodat u gemakkelijker de productverkopen per subcategorie voor een specifiek jaar kunt bekijken.

1. Klik in het deelvenster **Data** met de rechtermuisknop op **Besteldatum** en selecteer **Filter tonen**.
2. Herhaal de bovenstaande stap voor het veld **Subcategorie**.
    
    De filters worden aan de rechterkant van uw weergave toegevoegd in de volgorde waarin u ze hebt geselecteerd. Filters zijn kaarttypen en kunnen op het canvas worden verplaatst door op het filter te klikken en het naar een andere locatie in de weergave te slepen. Terwijl u het filter versleept, verschijnt er een lijn die aangeeft waar u het filter kunt neerzetten.
    
    **Opmerking**: In de zelfstudie om aan de slag te gaan wordt de standaardpositie van de filterkaarten gebruikt.
    
    **Meer over filteren** in de leerbibliotheek (in het bovenste menu).

![Een staafdiagram met filters voor Subcategorie en Besteldatum](/tableau/current/nl-nl/guides/get-started-tutorial/nl-nl/Img/gs_Drag10.png)

Controleer uw werk. Bekijk 'Filters op uw weergave toepassen' in actie

_Klik op de afbeelding om de animatie opnieuw af te spelen_  

**Opmerking**: Details in deze gif komen mogelijk niet exact overeen met wat u op uw scherm ziet.

## Kleur toevoegen aan uw weergave

Door filters toe te voegen kunt u al deze data doorzoeken. Maar wauw, dat is een hoop blauw! Het is tijd om daar iets aan te doen.

Momenteel ziet u de verkooptotalen voor uw verschillende producten. U ziet dat sommige producten structureel een lage verkoop hebben en dat sommige producten wellicht in aanmerking komen om de verkoopinspanningen voor die productlijnen te verlagen. Maar hoe ziet de algehele winstgevendheid eruit voor uw verschillende producten? Sleep **Winst** naar kleur om te zien wat er gebeurt.

Sleep vanuit het deelvenster **Data** de categorie **Winst** naar **Kleur** op de kaart Markeringen.

Door winst naar kleur te slepen, ziet u nu dat u negatieve winst hebt in Tafels, Boekenkasten en zelfs Machines. Er komt nog een nieuw inzicht aan het licht.

![Een staafdiagram met Besteldatum, Categorie en Subcategorie op de container Kolommen; Som(Verkoop) op de container Rijen en Som(Winst) op Kleur op de kaart Markeringen](/tableau/current/nl-nl/guides/get-started-tutorial/nl-nl/Img/gs_Dragcolor1.png)

**Opmerking:** Tableau heeft automatisch een kleurlegenda toegevoegd en een afwijkend kleurenpalet toegewezen, omdat uw data zowel negatieve als positieve waarden bevatten.

Meer informatie: Werken met kleur

Door kleur toe te voegen verbetert u uw weergave, maar het kan ook interessante data laten opvallen. Tableau gebruikt een standaardkleurenpalet om kleuren toe te wijzen aan de producten in uw weergave, maar u bent niet beperkt tot dat kleurenpalet. U hebt verschillende keuzemogelijkheden.

Als u andere kleuren wilt gebruiken dan de getoonde kleuren, kunt u op elk moment de kleuren of het kleurenpalet wijzigen. Klik gewoon op **Kleur** op de kaart Markeringen en klik vervolgens op **Kleuren bewerken**. U kunt een ander kleurenpalet selecteren in het dialoogvenster Kleuren bewerken dat wordt geopend.

**Opmerking:** In de zelfstudie om aan de slag te gaan wordt het standaardkleurenpalet gebruikt.

Afhankelijk van de data in uw weergave wordt in het dialoogvenster Kleuren bewerken mogelijk een afwijkend kleurenpalet weergegeven in plaats van een categorisch kleurenpalet.

Afwijkende kleurenpaletten zien eruit zoals in de afbeelding hieronder. Afwijkende kleurenpaletten worden over het algemeen aan continue velden toegewezen.

![Afwijkende kleurenpaletten vermeld in het menu Kleuren bewerken](/tableau/current/nl-nl/guides/get-started-tutorial/nl-nl/Img/gs_Dragcolor2.png)

Als u een legenda gebruikt, kan het er uitzien zoals in de onderstaande afbeelding. Categorische kleurenpaletten zoals deze worden over het algemeen toegewezen aan discrete velden.

![Categorische kleurenpaletten vermeld in het menu Kleuren bewerken](/tableau/current/nl-nl/guides/get-started-tutorial/nl-nl/Img/gs_Drag12.png)

Controleer uw werk. Bekijk 'Kleur toevoegen aan uw weergave' in actie

_Klik op de afbeelding om de animatie opnieuw af te spelen_  

**Opmerking**: Details in deze gif komen mogelijk niet exact overeen met wat u op uw scherm ziet.

## Belangrijke inzichten krijgen

Zoals u hebt geleerd, kunt u uw data verkennen terwijl u weergaven maakt met Tableau Desktop. Door filters en kleuren toe te voegen, kunt u uw data beter visualiseren en problemen direct identificeren.

De volgende stap is om uw weergave interactief te gebruiken, zodat u conclusies kunt beginnen trekken.

Terwijl u uw weergave bekeek, hebt u een aantal verlieslatende producten ontdekt. Nu wilt u nagaan of deze producten jaar op jaar verlieslatend zijn geweest.

Het is tijd om uw filters te gebruiken en het eens nader te bekijken.

1. Schakel in de weergave in de filterkaart **Subcategorie** alle selectievakjes uit, behalve **Boekenkasten**, **Machines** en **Tafels**.
    
    ![Een staafdiagram met een afwijkend kleurenpalet om winst en verlies voor subcategorieën weer te geven](/tableau/current/nl-nl/guides/get-started-tutorial/nl-nl/Img/gs_FocusFilter1.png)
    
    Nu kunt u zien dat boekenkasten en machines in sommige jaren winstgevend waren. De laatste tijd zijn machines echter niet meer rendabel. U hebt al een belangrijke ontdekking gedaan, maar u wilt nog meer informatie verzamelen voordat u actiepunten aan uw baas voorstelt.
    
    Op basis van een ingeving besluit u uw weergave per regio op te splitsen:
2. Sleep vanuit het deelvenster **Data** de optie **Regio** naar de container **Rijen** en plaats deze links van Som(Verkoop).
    
    Tableau maakt een weergave met meerdere assen, uitgesplitst per regio.

Nu ziet u de verkoop en winstgevendheid per product voor elke regio. Door de regio toe te voegen aan de weergave en de subcategorie te filteren, ziet u dat machines in het Zuiden over het algemeen een hogere negatieve winst rapporteren dan in uw andere regio's. U hebt een verborgen inzicht ontdekt.

![Staafdiagrammen die de winstgevendheid van de subcategorie Machines in elke regio weergeven](/tableau/current/nl-nl/guides/get-started-tutorial/nl-nl/Img/gs_Focus_MachineSpike.png)

Deze weergave beeld vat uw werk tot nu toe het beste samen. Selecteer **Alle** in de filterkaart **Subcategorie** (als u uw filter hebt gewijzigd) om alle subcategorieën opnieuw weer te geven, geef het werkblad een naam en voeg een titel toe.

6. Dubbelklik linksonder in de werkruimte op **Blad 1** en typ **Verkoop per product/regio**.
    
    U kiest ervoor om uw analyse op het Zuiden te richten, maar u wilt de weergave die u hebt gemaakt niet verliezen. In Tableau Desktop kunt u uw werkblad dupliceren om verder te gaan waar u was gebleven.
7. Klik in uw werkmap met de rechtermuisknop op het blad **Verkoop per product/regio** en selecteer **Dupliceren**.
8. Wijzig de naam van het gedupliceerde blad naar **Verkoop in het Zuiden**.
9. Sleep in uw nieuwe werkblad vanuit het deelvenster **Data** de optie **Regio** naar de container **Filters** om het als filter in de weergave toe te voegen.
10. Schakel in het dialoogvenster Regio filteren alle selectievakjes uit behalve **Zuiden** en klik op **OK**.
11. Klik met de rechtermuisknop op het vak **Regio** van de categorie **Rijen** en schakel het selectievakje **Koptekst weergeven** uit.

Uw weergave wordt bijgewerkt en ziet eruit zoals op de onderstaande afbeelding.

![Een staafdiagram dat de winstgevendheid van de subcategorie in het Zuiden weergeeft](/tableau/current/nl-nl/guides/get-started-tutorial/nl-nl/Img/gs_FocusSouth1.png)

Nu kunt u zich richten op de verkoop en winst in het Zuiden. U ziet direct dat de verkoop van machines in 2022 en in 2025 een negatieve winst opleverde. Dit is zeker iets om te onderzoeken.

4. Sla uw werk op door **Bestand** > **Opslaan als** te selecteren. Geef uw werkmap een naam, bijvoorbeeld Regionale verkoop en winst.

Meer informatie: Hoe Tableau uw opgeslagen werkmappen ordent

Wanneer u Tableau installeert, wordt er automatisch een directory voor u aangemaakt onder **Documenten** > **Mijn documenten** > **Mijn Tableau-opslagplaats**. Mijn Tableau-opslagplaats bevat meerdere mappen voor databronnen, opgeslagen werkmappen, geocoderingsdata en meer.

**Meer over het opslaan van uw werkmap als verschillende Tableau-bestandstypen** in de leerbibliotheek (in het bovenste menu).

Controleer uw werk. Bekijk hieronder 'Belangrijke inzichten krijgen' in actie

_Klik op de afbeelding om de animatie opnieuw af te spelen_  

**Opmerking**: Details in deze gif komen mogelijk niet exact overeen met wat u op uw scherm ziet.

## Samenvatting van de stap

In deze stap hebt u filters en kleuren gebruikt om het werken met uw data wat gemakkelijker te maken. U hebt ook kennisgemaakt met een aantal leuke functies die Tableau biedt om u te helpen belangrijke vragen over uw data te beantwoorden. U hebt geleerd hoe u:

- Filters en kleuren kunt toepassen om u beter te kunnen toespitsen op de delen van uw data die u het meest interesseren.
- De tools kunt gebruiken die Tableau biedt om interactief met uw diagram te werken.
- Werkbladen kunt dupliceren en uw wijzigingen kunt opslaan om uw data op verschillende manieren te blijven onderzoeken zonder dat uw werk verloren gaat.

Nadat u uw data in Tableau Desktop hebt onderzocht, hebt u aandachtspunten geïdentificeerd. U weet dat de verkoop en winst in het Zuiden een probleem zijn, maar u hebt nog geen oplossing. U wilt ook kijken naar andere factoren die mogelijk bijdragen aan deze resultaten. Vervolgens maakt u gebruik van een andere belangrijke functie in Tableau om met geografische data te werken.

Ga verder naar [Stap 4: de data geografisch verkennen](https://help.tableau.com/current/guides/get-started-tutorial/nl-nl/get-started-tutorial-explore.htm).