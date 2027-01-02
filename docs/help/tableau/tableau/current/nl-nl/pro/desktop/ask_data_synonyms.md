---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7c35b7b9eb53f4eb331e286449f07e088510b3bbbe39d188f57fa3b6fd7fe68b
title: Synoniemen toevoegen voor Data opvragen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/ask_data_synonyms.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/ask_data_synonyms.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 966d8996b1aad4e57bc445b37658979e21ff03e3c2174290d37920629b9f31ae
description: Belangrijke wijzigingen voor Data opvragen en Statistieken
products:
  - Tableau Server
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Synoniemen toevoegen voor Data opvragen

**Belangrijke wijzigingen voor Data opvragen en Statistieken**

De functies Data opvragen en Statistieken van Tableau zijn in februari 2024 buiten gebruik gesteld in Tableau Cloud en in Tableau Server versie 2024.2. Dankzij de vooruitgang in natuurlijke taaltechnologieën ontwikkelen we een verbeterde interface waarmee u gemakkelijker vragen kunt stellen over uw data en op de hoogte blijft van veranderingen. Zie [Hoe Tableau AI en Tableau Pulse de data-ervaring opnieuw vormgeven](https://www.tableau.com/nl-nl/blog/tableau-pulse-and-tableau-gpt) voor meer informatie.

Het zou kunnen dat mensen niet dezelfde terminologie gebruiken als in uw databron, maar eigenaren van databronnen en Tableau-beheerders kunnen synoniemen toevoegen voor specifieke dataveldnamen en waarden. Synoniemen die u invoert zijn beschikbaar voor uw hele organisatie, waardoor data-analyse voor iedereen sneller en eenvoudiger wordt.

**Opmerking:** U kunt geen synoniemen gebruiken die standaard analytische termen weerspiegelen, zoals 'by' of 'max'. Op dezelfde manier kunt u geen synoniemen maken voor deze speciale typen data: sets, bins, clusters, hiërarchieën, gecombineerde velden, tabelberekeningen of breedte- en lengtegraad.

## Veld- en waardesynoniemen toevoegen voor een specifieke databron of lens

1. Ga naar [het tabblad Data opvragen voor een databron of individuele lens](https://help.tableau.com/current/pro/desktop/nl-nl/ask_data_optimize.htm#Changing).
2. Wijs met de muis een databronveld aan de linkerkant aan en klik op het pictogram Veldgegevens bewerken (het potlood).
    
    ![Een lijst met velden met het bewerkingspictogram naast één waarde.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/ask_data_synonyms.png)
3. Om synoniemen voor de veldnaam in te voeren, gebruikt u het tekstvak Synoniemen.
4. Om synoniemen voor veldwaarden in te voeren, klikt u op de pijl in de linkerbenedenhoek.
    
    ![Venster met brancheveldgegevens met 85 unieke waarden, samengevouwen en gehighlight.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/ask_data_value_synonyms_collapsed.png)
    
    Gebruik vervolgens het zoekvak om specifieke waarden te vinden en voer er aan de rechterkant synoniemen voor in.
    
    ![Venster met branchespecifieke veldgegevens met 85 unieke waarden, uitgebreid met voorbeelden van branchespecifieke waarden en hun synoniemen. Kredietverstrekkers en kredietverenigingen worden bijvoorbeeld als synoniemen voor de banksector weergegeven.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/ask_data_value_synonyms_expanded.png)
    
    **Tip:** Om Data opvragen te helpen de vragen van gebruikers beter te interpreteren, kiest u unieke en korte synoniemen voor veldwaarden.

## Synoniemen toevoegen voor meerdere databronnen

Wanneer een veld of waarde binnen uw organisatie op vergelijkbare wijze wordt gebruikt, kunt u datarollen gebruiken om dezelfde synoniemen toe te passen op meerdere databronnen. Datarollen zijn bijvoorbeeld een goede keuze als elke dochteronderneming dezelfde namen gebruikt voor bedrijfsafdelingen, of als productlijnen een consistente set subproducten hebben.

Door datarollen voor synoniemen te gebruiken, bespaart u veel tijd, omdat u deze centraal in Tableau Cloud of Tableau Server kunt beheren. Vanuit Data opvragen kunt u nieuwe datarollen publiceren en bestaande rollen toepassen die zijn gemaakt in Data opvragen of [Tableau Prep](https://help.tableau.com/current/prep/nl-nl/prep_validate_data.htm).

### Synoniemen publiceren voor een nieuwe datarol

1. Volg de stappen voor [het toevoegen van synoniemen voor veldnamen en waarden](#Add) voor een specifieke databron.
2. In het menu Datarol kiest u Datarol publiceren.
3. Voer een naam in voor de rol en klik vervolgens op Publiceren.

### Synoniemen toepassen van een bestaande datarol

**Opmerking:** Wanneer u bestaande datarollen toepast, kunt u alleen rollen selecteren waarvoor u bent gemachtigd.

1. Ga naar [het tabblad Data opvragen voor een databron of individuele lens](https://help.tableau.com/current/pro/desktop/nl-nl/ask_data_optimize.htm#Changing).
2. Wijs met de muis een dataveld aan de linkerkant aan en klik op het pictogram Veldgegevens bewerken (het potlood).
    
    ![Een lijst met velden met het bewerkingspictogram naast één waarde.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/ask_data_synonyms.png)
3. In het menu Datarol kiest u Datarol toepassen.
4. Voer zoektermen in om de lijst met rollen te verfijnen. Selecteer vervolgens een rol uit de lijst en klik op Toepassen.  
    
    Synoniemen van de rol worden grijs weergegeven, maar u kunt ze wel [bewerken op de centrale pagina voor de datarol](#Edit).
    
    ![Een venster met veldgegevens waarin synoniemen voor 'branche' worden weergegeven.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/ask_data_role_synonyms.png)
    
    Grijs weergegeven synoniemen moeten worden bewerkt op de datarolpagina. In dit voorbeeld komt 'Gebied' van een datarol, terwijl 'Verticaal' specifiek is voor de huidige databron.

### Een toegepaste datarol wijzigen of verwijderen

**Opmerking:** U kunt ingebouwde datarollen voor geografische velden zoals land, staat, provincie of stad niet wijzigen.

1. Ga naar [het tabblad Data opvragen voor een databron of individuele lens](https://help.tableau.com/current/pro/desktop/nl-nl/ask_data_optimize.htm#Changing).
2. Wijs met de muis een databronveld aan de linkerkant aan en klik op het pictogram Veldgegevens bewerken ![Potloodpictogram.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/ask_data_edit_pencil.png).
3. Klik op de naam van de momenteel toegepaste datarol en kies Een andere datarol toepassen of Datarol verwijderen.
    
    ![Een venster met datarolgegevens voor het veld Branche.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/ask_data_role_menu.png)

### Veldnaam- of waardesynoniemen bewerken voor een datarol

1. Ga naar [het tabblad Data opvragen voor een databron of individuele lens](https://help.tableau.com/current/pro/desktop/nl-nl/ask_data_optimize.htm#Changing).
2. Wijs met de muis een databronveld aan de linkerkant aan en klik op het pictogram Veldgegevens bewerken ![Potloodpictogram.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/ask_data_edit_pencil.png).
3. Klik op de naam van de momenteel toegepaste datarol en kies Datarol weergeven.
4. Op de centrale pagina voor de datarol doet u het volgende:
    - Om synoniemen voor de veldnaam te bewerken, klikt u op het gedeelte Synoniemen bovenaan. Voeg vervolgens synoniemen toe of verwijder ze in het tekstvak en klik op Opslaan.
        
        ![De synoniemen-UI met een bewerkingspictogram.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/ask_data_role_browser.png)
    - Om synoniemen voor veldwaarden te bewerken, klikt u op het potloodpictogram naast Waarden.
        
        ![Het bewerkingspictogram voor datarolwaarden.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/ask_data_role_value_pencil.png)
        
        Bewerk vervolgens de waarden in de kolom Synoniemen en klik op Opslaan. Voor velden met een lange lijst met waarden kunt u het zoekvak rechts gebruiken om de data te verfijnen.
        
        ![Een tabel waarin waarden met hun synoniemen worden weergegeven.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/ask_data_role_value_edit.png)