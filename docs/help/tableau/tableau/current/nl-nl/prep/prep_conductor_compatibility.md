---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c3cd4263696f28f8b4b20e4a4b377287c91467e8d46da833eb5b23daf27f14e9
title: Versiecompatibiliteit met Tableau Prep
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/prep/prep_conductor_compatibility.md
canonical_url: https://help.tableau.com/current/prep/nl-nl/prep_conductor_compatibility.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 53a3eebd35f90e8d1fb636a28fbefba20198c14fbe975a619e0f9df2ff08b281
description: Understand version compatibility between Tableau Prep Builder and Tableau Server.
products:
  - Tableau Prep
---
[Doorgaan naar hoofdinhoud](#main-content)

# Versiecompatibiliteit met Tableau Prep

Als er nieuwe functies of connectors worden geïntroduceerd in een nieuwe versie van Tableau Prep Builder en u werkt in een oudere versie, kan er een compatibiliteitsprobleem optreden als u een flow probeert te openen.

**Opmerking**: vanaf versie 2020.4 kunt u rechtstreeks in Tableau Server en Tableau Cloud flows maken en bewerken. Flows die op internet worden gemaakt, zijn altijd compatibel met de serverversie die u gebruikt. Zie **Tableau Prep op het web** in de Help van [Tableau Server](https://help.tableau.com/current/server/nl-nl/prep_web_auth.htm) en [Tableau Cloud](https://help.tableau.com/current/online/nl-nl/prep_web_auth.htm) voor meer informatie over het maken van flows op het web.

Ook als u flows naar Tableau Server of Tableau Cloud publiceert om deze te plannen voor uitvoering met behulp van Tableau Prep Conductor en uw flows nieuwe functies of connectors bevatten die niet worden ondersteund in uw versie van Tableau Server of Tableau Cloud, kunt u compatibiliteitsfouten tegenkomen waardoor u de flows niet kunt plannen en uitvoeren.

## Notatie van versienummer

Vanaf Tableau Prep Builder versie 2022.3 is het nummeringssysteem van de releaseversies afgestemd op Tableau Desktop en Tableau Server. In eerdere versies hadden de versienummers voor Tableau Desktop en Tableau Prep Builder verschillende notaties. Bijvoorbeeld:

![Een diagram dat de relatie tussen Tableau Prep Builder en Tableau Desktop aangeeft, inclusief versienummers.](/tableau/current/nl-nl/prep/nl-nl/Img/desktop_prep_upgrade_version.png)

De onderhoudsreleases voor Tableau Desktop en Tableau Prep Builder volgden niet dezelfde volgorde.

|   | Voorbeeld van release-upgrade | Voorbeeld van eerste onderhoudsrelease |
| --- | --- | --- |
| Prep Builder | 2022.1.1 | 2022.1.2 |
| Desktop | 2022.1 | 2022.1.1 |

## De versie opzoeken

**Opmerking**: als u een specifieke versie van Tableau Prep Builder wilt downloaden, opent u de pagina [Downloads](http://www.tableau.com/nl-nl/support/esdalt) en selecteert u Tableau Prep Builder in de lijst aan de linkerkant van de pagina.

**Tableau Prep Builder**

Om de releaseversie voor uw product te vinden, opent u Tableau Prep Builder en voert u in het bovenste menu een van de volgende handelingen uit:

- **Windows**: klik in het bovenste menu op Help > Over Tableau Prep Builder of Over Tableau Prep, afhankelijk van uw versie.
- **Mac**: klik in het bovenste menu op Tableau Prep Builder > Over Tableau Prep Builder of Tableau Prep > Over Tableau Prep, afhankelijk van uw versie.

Het versienummer wordt linksonder in het dialoogvenster weergegeven.

![Het welkomstscherm van Tableau Prep Builder.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_version_about_builder.png)

**Tableau Server**

Tableau Prep Conductor werd uitgebracht als onderdeel van Databeheer in Tableau Server-versie 2019.1. Als u flows wilt plannen voor uitvoering op Tableau Server, moet u Tableau Server versie 2019.1 of hoger gebruiken en moet Tableau Prep Conductor zijn ingeschakeld.

Open Tableau Server in uw webbrowser om uw Tableau Server-versie te vinden. Klik in de bovenste menubalk op het informatiepictogram ![Een vraagteken in een cirkel.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_info_icon_server.png) in de rechterbovenhoek en selecteer Over Tableau Server. Er wordt een dialoogvenster geopend waarin u kunt zien welke versie van Tableau Server u gebruikt. Zie [Stap 2: flowinstellingen configureren voor uw server](https://help.tableau.com/current/server/nl-nl/prep_conductor_configure_server_site_settings.htm) in de Help van Tableau Server voor informatie over het inschakelen van Tableau Prep Conductor.

![Het vak Info over Tableau Server.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_version_Conductor.png)

**Tableau Cloud**

Tableau Prep Conductor werd uitgebracht als onderdeel van Databeheer in Tableau Cloud versie 2019.3. Als u flows wilt plannen voor uitvoering in Tableau Cloud, moet u Tableau Cloud versie 2019.3 of hoger gebruiken en moet Tableau Prep Conductor zijn ingeschakeld.

Als u de versie wilt vinden, opent u Tableau Cloud in de webbrowser. Klik in de bovenste menubalk op het informatiepictogram in de rechterbovenhoek en selecteer Over Tableau Cloud. Er wordt een dialoogvenster geopend waarin u kunt zien welke versie van Tableau Cloud u gebruikt. Zie [Tableau Prep Conductor](https://help.tableau.com/current/online/nl-nl/prep_conductor_online_intro.htm) in de Help van Tableau Cloud voor informatie over het inschakelen van Tableau Prep Conductor.

![Het vak Info over Tableau Cloud.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_version_Online.png)

## Compatibiliteit tussen verschillende versies van Tableau Prep Builder

Over het algemeen kunnen met een nieuwe versie van Tableau Prep Builder flows worden geopend die in een oudere versie zijn gemaakt. Er kunnen echter compatibiliteitsproblemen optreden wanneer u een flow probeert te openen tussen nieuwere en oudere versies van Tableau Prep Builder of zelfs bij het openen van flows in dezelfde versie van Tableau Prep Builder als u dit op verschillende computers doet.

Bijvoorbeeld:

- De flow bevat invoerconnectors of -functies die niet worden ondersteund in de versie waarin de flow wordt geopend.
- Op de machine die u gebruikt om de flow te openen, zijn niet de vereiste invoerconnectors geïnstalleerd of is er een stuurprogrammaversie voor de connector die niet compatibel is. Voor Tableau Prep Builder moeten 64-bits-stuurprogramma's worden geïnstalleerd om met flowinvoerconnectors te kunnen werken.

Als compatibiliteit een probleem is, wordt de flow mogelijk geopend maar bevat deze fouten of wordt de flow helemaal niet geopend en ontvangt u een foutbericht. In het onderstaande voorbeeld wordt de flow niet geopend en wordt er een foutmelding weergegeven met een lijst van incompatibele functies en opties voor het oplossen van het probleem.

![In een Tableau Prep Builder-flowvenster wordt een dialoogvenster weergegeven waarin wordt aangegeven dat de flow is gemaakt in een nieuwere versie en functionaliteit heeft die niet wordt ondersteund in de huidige versie.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_compatibility_message.png)

### Compatibiliteitsproblemen met Tableau Prep Builder oplossen

Probeer een van de volgende oplossingen om compatibiliteitsproblemen op te lossen:

- Voer een upgrade uit naar de nieuwste versie van Tableau Prep Builder.
    
    Klik op de updateknop onderaan het deelvenster Verkennen om de nieuwste versie van het product te downloaden en volg de instructies voor het [installeren van Tableau Prep Builder](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_download_and_install.htm) in de Tableau Desktop\- en Tableau Prep Builder-implementatiegids. Als u geen toegang hebt tot de updateknop in het deelvenster Verkennen, vindt u instructies over het downloaden van de nieuwste versie van het product in het onderwerp **Tableau Prep Builder installeren**.
- Zorg ervoor dat uw computer compatibel is met Tableau Prep Builder. Zorg er bijvoorbeeld voor dat u de 64-bits stuurprogramma's hebt geïnstalleerd voor de connectors die door de flow worden gebruikt. Zie de pagina [Downloaden stuurprogramma](https://www.tableau.com/nl-nl/support/drivers) voor het installeren van stuurprogramma's.
- Open een kopie van de flow waaruit de incompatibele functies zijn verwijderd.

## Compatibiliteit tussen verschillende versies van Tableau Prep Builder en Tableau Server

Publiceren vanuit een nieuwere versie van Tableau Prep Builder naar een oudere versie van Tableau Server kan leiden tot compatibiliteitsproblemen. Nieuwe functies die zijn toegevoegd in Tableau Prep Builder versie 2021.3.1 zijn bijvoorbeeld mogelijk niet compatibel met Tableau Server versie 2021.2, maar wel compatibel met Tableau Server versie 2021.4 en eventuele hogere grote versies van Tableau Server, zoals versie 2022.3.

In Tableau Server detecteert Tableau Prep Conductor de functies die in een flow zijn opgenomen wanneer deze is gepubliceerd. Als er functies worden gevonden die niet worden ondersteund, kan de flow nog steeds naar Tableau Server worden gepubliceerd, maar kan de flow niet worden uitgevoerd, gepland of aan een taak worden toegevoegd. Tableau Cloud wordt regelmatig automatisch bijgewerkt en is dus over het algemeen compatibel met alle versies van Tableau Prep Builder.

Als u een oudere versie van Tableau Server hebt, kunt u incompatibele flows nog steeds handmatig uitvoeren in Tableau Prep Builder of via de opdrachtregel. Zie [Flowuitvoerbestanden vernieuwen vanaf de opdrachtregel](https://help.tableau.com/current/prep/nl-nl/prep_run_commandline.htm) voor meer informatie over het gebruik van dit proces.

### Incompatibele functies detecteren

Afhankelijk van de versie van Tableau Prep Builder die u gebruikt, kunt u op verschillende manieren incompatibele functies opsporen.

#### Tableau Prep Builder (versie 2020.1.1 en hoger)

Meld u aan bij Tableau Server en Tableau Prep Builder detecteert incompatibele functies en schakelt deze voor u uit. Functies die niet compatibel zijn, worden grijs weergegeven. U krijgt ook een compatibiliteitsmelding wanneer u de flow publiceert. Als u alsnog een grijze functie wilt gebruiken en de flow handmatig of via de opdrachtregel wilt uitvoeren, kunt u de functie inschakelen via het menu.

**Opmerking**: vanaf Tableau Prep Builder versie 2020.1.4, zodra u zich aanmeldt bij de server, onthoudt Tableau Prep Builder uw servernaam en referenties wanneer u de toepassing sluit, zodat u de volgende keer wanneer u de toepassing opent, al bent aangemeld bij de server.

1. Beweeg de cursor over de uitgeschakelde functie om te zien of deze is uitgeschakeld omdat deze niet compatibel is met uw serverversie en klik vervolgens op de knop Functies gebruiken. Deze optie is beschikbaar in het deelvenster Flow en in de menu's in het deelvenster Profiel, het deelvenster Resultaten en het dataraster.
    
    **Opmerking**: functies kunnen vanwege andere redenen worden uitgeschakeld, bijvoorbeeld omdat data-updates zijn gepauzeerd of als de optie niet beschikbaar is voor een bepaalde stap of een bepaald datatype.
    
    ![Een melding over incompatibiliteit, waarin staat dat de flow in Tableau Prep niet compatibel is met een versie van Tableau Server. ](/tableau/current/nl-nl/prep/nl-nl/Img/prep_incompatible3.png)
2. De geselecteerde functie wordt toegepast en alle incompatibele functies worden ingeschakeld en zijn beschikbaar voor gebruik. Incompatibele functies worden gemarkeerd met een waarschuwing, zodat u ze eenvoudig kunt vinden en verwijderen als u de flow wilt uitvoeren aan de hand van een schema in uw versie van Tableau Server.

Als u deze functie volledig wilt uitschakelen en alle incompatibele functies wilt inschakelen, doet u het volgende:

1. Selecteer in het bovenste menu de opties Help >Instellingen en prestaties > Incompatibele functies uitschakelen.
    
    ![Het Tableau Prep-menu Instellingen en prestaties.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_incompatible4_262png.png)
2. Selecteer Incompatibele functies uitschakelen om het vinkje naast deze optie te verwijderen. Als u de functie opnieuw wilt inschakelen, selecteert u Incompatibele functies uitschakelen. Deze optie zou standaard moeten zijn ingeschakeld.

#### Tableau Prep Builder (versie 2019.3.1 en hoger)

Terwijl u de flow samenstelt, kan Tableau Prep Builder incompatibele functies detecteren wanneer u deze toevoegt en deze functies markeren met een meldingspictogram. U moet zijn aangemeld bij de server om deze meldingen te kunnen bekijken. Met dit meldingssysteem kunt u snel incompatibele functies in uw flow vaststellen. U kunt vervolgens beslissen of u de functie in uw flow wilt behouden of hieruit wilt verwijderen.

Beweeg de cursor over meldingen in het deelvenster Flow om informatie over de incompatibele functie te bekijken. U kunt ook in het meldingscentrum meer informatie bekijken. Klik in het meldingscentrum op de link Bekijken in flow om direct naar de stap, de annotatie, het veld of de wijziging te navigeren die de waarschuwing heeft geactiveerd.

![Een voorbereidende flow die een melding over een incompatibele functie toont.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_compatibility_message_alert.png)

#### Tableau Prep Builder (alle versies)

Als u een flow publiceert met incompatibele functies, wordt het volgende bericht weergegeven. Hierin worden de functies vermeld die niet worden ondersteund in de versie van Tableau Server waarbij u bent aangemeld. In Tableau Prep Builder versie 2019.2.3 en lager is dit de enige manier om te zien welke functies incompatibel zijn in uw flow.

**Opmerking**: het foutbericht vermeldt de Tableau Prep Builder\-versie waarin de functie werd geïntroduceerd. In Tableau Prep Builder worden geen functies uitgebracht in onderhoudsversies. Om de functie compatibel te maken, moet Tableau Server de volgende grote releaseversie uitvoeren. In het onderstaande voorbeeld is de functie Dubbele velden geïntroduceerd in Tableau Prep Builder versie 2019.2.3, dus het zal niet compatibel zijn met de 2019.2.3-onderhoudsreleaseversie van Tableau Server. In plaats daarvan zou het compatibel zijn met de volgende grote release voor Tableau Server, namelijk versie 2019.3.

![Foutmelding: incompatibele flowversie.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_versionerror1.png)

Als u doorgaat met het publiceren van de flow, wordt de flow gewoon gepubliceerd. Wanneer u de flow echter opent in Tableau Server of Tableau Cloud, wordt het volgende bericht weergegeven:

![De pagina Overzicht van de flow geeft een foutmelding weer waarin staat dat de flow incompatibele functies heeft en niet kan worden uitgevoerd.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_conductor_version_error.png)

Als u de flow in Tableau Server wilt plannen en uitvoeren, kunt u een van de volgende handelingen uitvoeren:

- Bekijk wat de nieuwste grote release van [Tableau Server](https://www.tableau.com/nl-nl/support/releases/server) is die compatibel is met de versie van Tableau Prep Builder die u gebruikt. Als u bijvoorbeeld functies gebruikt die zijn geïntroduceerd in Tableau Prep Builder versie 2019.2.3, dan moet de serverversie 2020.3 of hoger zijn om de flow uit te voeren in Tableau Server.
    
    Tableau Cloud wordt regelmatig, meestal elk kwartaal, automatisch bijgewerkt. Test eerst uw flow om te controleren of deze compatibel is met uw huidige versie van Tableau Cloud voordat u de flow publiceert.
- Verwijder de incompatibele functies uit de flow voordat u deze publiceert. Publiceer vervolgens de flow.
- Als u de flow al naar Tableau Server hebt gepubliceerd, probeer de flow dan rechtstreeks op de server (versie 2019.4 en hoger) te bewerken, download de flow en verwijder de functies, of maak de flow in een oudere versie van Tableau Prep Builder en gebruik alleen de functies die beschikbaar zijn in die versie.
    
    **Opmerking**: als u een specifieke versie van Tableau Prep Builder wilt downloaden, opent u de pagina [Downloads](http://www.tableau.com/nl-nl/support/esdalt) en selecteert u Tableau Prep Builder in de lijst aan de linkerkant van de pagina.

### Compatibiliteitsproblemen oplossen

Als de flow al naar Tableau Server is gepubliceerd, voer dan de onderstaande stappen uit om de incompatibele functies te verwijderen met behulp van uw huidige versie van Tableau Prep Builder. Nadat u de functies hebt verwijderd en het bericht over de incompatibiliteit van versies of de waarschuwingen niet meer worden weergegeven, publiceert u de flow opnieuw naar Tableau Server of Tableau Cloud en plant u deze in met behulp van Tableau Prep Conductor.

**Opmerking**: Tableau Prep Conductor is onderdeel van Databeheer. Het moet zijn ingeschakeld in Tableau Server of Tableau Cloud om flows uit te voeren met behulp van de planningsfunctionaliteit. Zie [Tableau Data Management](https://www.tableau.com/nl-nl/products/add-ons/data-management) voor meer informatie over Databeheer. Zie [Stap 2: flowinstellingen configureren voor uw server](https://help.tableau.com/current/server/nl-nl/prep_conductor_configure_server_site_settings.htm) in de Help van Tableau Server of [Tableau Prep Conductor](https://help.tableau.com/current/online/nl-nl/prep_conductor_online_intro.htm) in de Help van Tableau Cloud voor meer informatie over het inschakelen van Tableau Prep Conductor in Tableau Server of Tableau Cloud.

#### Incompatibele functies vaststellen

Als u in Tableau Server werkt, worden de incompatibele functies in uw flow momenteel niet vermeld. Als u wilt vaststellen welke functies uit de flow moeten worden verwijderd, moet u de flow in Tableau Prep Builder openen, vervolgens naar de functies gaan en deze in de flow verwijderen.

1. Open de flow. Als u zich in Tableau Prep Conductor bevindt, klikt u in het menu Meer acties![De menuoptie Meer opties wordt weergegeven door 3 stippen.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_server_rmoremenu.png) op de optie Downloaden om de flow te downloaden en te openen in Tableau Prep Builder of open de flow gewoon in Tableau Prep Builder.
2. Als u de flow hebt gedownload, klikt u op de gedownloade flow om deze te openen.
3. Afhankelijk van de versie voert u een van de volgende handelingen uit:
    
    - **Versie 2019.3.1 en hoger**: selecteer in het bovenste menu de opties Server >Aanmelden. Zorg ervoor dat u dezelfde server selecteert als de server die niet compatibel is met de flow. Eventuele incompatibele stappen, annotaties, velden of wijzigingen moeten worden gemarkeerd met een meldingspictogram.
        
        Klik in de rechterbovenhoek van het deelvenster Flow op Melding om de details van elke incompatibele functie te bekijken. Klik op Bekijken in flow om naar de incompatibele functie te navigeren en actie te ondernemen.
        
        ![Drie meldingen over versiecompatibiliteit in Tableau Prep.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_version_compatibility_alerts2.png)
    - **Versie 2019.2.3 en lager**: selecteer in het bovenste menu de opties Server >Flow publiceren. Als u zich opnieuw bij de server moet aanmelden, zorg er dan voor dat u dezelfde server selecteert als de server die niet compatibel is met de flow. Er wordt een waarschuwingsdialoogvenster geopend met een lijst met functies die niet compatibel zijn met uw serverversie. Noteer de functies, zodat u ze kunt identificeren en uit de flow kunt verwijderen. Klik vervolgens op Annuleren om het dialoogvenster te sluiten.
        
        ![Foutmelding: incompatibele flowversie.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_versionerror1.png)
4. Klik in het bovenste menu op Bestand > Opslaan als om een kopie van uw flow op te slaan. Gebruik de opties in de volgende secties om incompatibele functies uit de flow te verwijderen.

#### Incompatibele functies uit de flow verwijderen

Er zijn verschillende manieren waarop u functies kunt vinden en uit de flow kunt verwijderen. In deze sectie worden enkele opties vermeld aan de hand waarvan u incompatibiliteitsfouten kunt oplossen.

#### Incompatibele databronnen

Als de databron niet compatibel is, bijvoorbeeld omdat er een nieuwe connector is toegevoegd die nog niet wordt ondersteund in Tableau Prep Conductor, moet u verbinding maken met een databron die wel wordt ondersteund.

Zie [Uw databron vervangen](https://help.tableau.com/current/prep/nl-nl/prep_add_input_data.htm#input_replace) om uw dataverbinding te wijzigen.

#### Incompatibele functies

Als u incompatibele functies wilt verwijderen, moet u de stappen vinden waarin de functies werden gebruikt en deze verwijderen. U kunt de instructies in [Incompatibele functies vaststellen](#identify_incompat_features) volgen om de incompatibele functies te vinden.

1. Als de functie een staptype is, klikt u in het deelvenster Flow op de stap waarin de functie wordt gebruikt. Klik met de rechtermuisknop of Ctrl-klik (MacOS) op de stap en selecteer Verwijderen.
2. Als de functie een opschoningsbewerking is, klikt u in het deelvenster Flow op de stap waarin de functie wordt gebruikt. U kunt met de cursor over de annotaties in het deelvenster Flow of in de deelvensters Profiel of Resultaten bewegen om een lijst met wijzigingen te bekijken.
    
    **Opmerking**: in Tableau Prep Builder versie 2019.1.3 en hoger kunt u de cursor over het pictogram bewegen dat de wijziging aangeeft die u zoekt voor een stap in het deelvenster Flow of in de profielkaart. Vervolgens selecteert u de annotatie in de lijst met wijzigingen. De wijziging wordt gemarkeerd in het deelvenster Wijzigingen, de deelvensters Profiel of Resultaten en het dataraster.
3. Open het deelvenster Wijzigingen en selecteer zo nodig de wijziging die overeenkomt met de functie die u wilt verwijderen. Klik op de wijziging om deze te selecteren en klik op Verwijderen om het uit de flow te verwijderen.
    
    ![Het deelvenster Wijzigingen in een Tableau Prep-flow, waarin de 'X' is gemarkeerd om een wijziging uit de flow te verwijderen.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_conductor_remove_feature.png)
4. Herhaal deze stappen om eventuele andere functies te vervangen. Sla vervolgens de flow op en publiceer deze opnieuw.