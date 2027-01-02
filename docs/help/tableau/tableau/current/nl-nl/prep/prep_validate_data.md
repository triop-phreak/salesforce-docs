---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c07ad5c5589b6c760d815b61bc1515ca55d92b4d9a372a0843b270b40eb3e3f0
title: Datarollen gebruiken om uw data te valideren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/prep/prep_validate_data.md
canonical_url: https://help.tableau.com/current/prep/nl-nl/prep_validate_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 09b398f6c7b2381c4805f1aa8ad0264df676924ffea4af9c782c3765aaf5510c
description: Use standard and custom data roles to validate data in Tableau Prep.
products:
  - Tableau Prep
---
[Doorgaan naar hoofdinhoud](#main-content)

# Datarollen gebruiken om uw data te valideren

**Opmerking**: eigenaars van databronnen en Tableau-beheerders kunnen synoniemen toevoegen voor specifieke dataveldnamen en -waarden voor Data opvragen.Voor informatie over het gebruik van datarollen voor Data opvragen raadpleegt u [Synoniemen toevoegen voor Data opvragen](https://help.tableau.com/current/pro/desktop/nl-nl/ask_data_synonyms.htm) in de Tableau Desktop Help.

> [!WARNING]
> 
> **Opmerking**: De functie Data opvragen van Tableau is in februari 2024 buiten gebruik gesteld in Tableau Cloud en in Tableau Server versie 2024.2.

Gebruik datarollen om snel te bepalen of de waarden in een veld geldig zijn of niet.Tableau Prep biedt een standaardset datarollen waaruit u kunt kiezen. U kunt ook zelf rollen maken met behulp van de unieke veldwaarden in uw dataset.

Wanneer u een datarol toewijst, vergelijkt Tableau Prep de standaardwaarden die voor de datarol zijn gedefinieerd, met de waarden in uw veld.Waarden die niet overeenkomen, worden gemarkeerd met een rood uitroepteken.U kunt uw veld filteren, zodat alleen de geldige of de ongeldige waarden worden weergegeven en u de juiste maatregelen kunt nemen om deze te corrigeren.Zodra u een datarol aan uw velden hebt toegewezen, kunt u de optie Groepswaarden gebruiken om ongeldige waarden te groeperen en te matchen met geldige waarden op basis van spelling en uitspraak.

**Opmerking**: vanaf versie 2020.4.1 kunt u flows maken en bewerken in Tableau Server en Tableau Cloud.De inhoud van dit onderwerp is van toepassing op alle platforms, tenzij specifiek anders vermeld.Zie [Tableau Prep op het web](https://help.tableau.com/current/server/nl-nl/prep_web_auth.htm) in de Help van Tableau Server voor meer informatie over het maken van flows op het web.

## Standaarddatarollen aan uw data toewijzen

Wijs de door Tableau Prep geleverde datarollen aan uw veld toe op dezelfde manier als u een datatype toewijst.In de datarol wordt geïdentificeerd waar uw datawaarden voor staan, zodat Tableau Prep automatisch waarden kan valideren en de waarden die niet geldig zijn voor die rol, kan highlighten.

![Velden zonder toegepaste datarol.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_roles3.png)

Als u bijvoorbeeld veldwaarden hebt voor geografische data, kunt u een datarol voor Stad toewijzen en Tableau Prep vergelijkt de waarden in het veld met een reeks bekende domeinwaarden om waarden te identificeren die niet matchen.

**Opmerking**: elk veld wordt afzonderlijk geanalyseerd. Zo is de waarde 'Portland' in de staat 'Washington' in het land 'VS' mogelijk geen geldige combinatie van stad en staat. Toch wordt de naam niet op die manier geïdentificeerd, omdat het een geldige stadsnaam is.

Tableau Prep Builder biedt de volgende datarollen:

- E-mailadres
- URL
- Geografische rollen (gebaseerd op actuele geografische data en dezelfde data die door Tableau Desktop worden gebruikt)
    
    - Luchthaven
    - Netnummer (VS)
    - CBSA/MSA
    - Stad
    - Congresdistrict (VS)
    - Land/regio
    - Bestuurlijk gebied
    - NUTS Europa
    - Staat/provincie
    - Postcode

> [!TIP]
> 
> in versie Tableau Prep Builder 2019.1.4 en hoger en op internet kunt u, als u een geografische rol aan een veld toewijst, deze datarol ook gebruiken om waarden te matchen en te groeperen met de standaardwaarde die door uw datarol is gedefinieerd.Voor meer informatie over het groeperen van waarden met behulp van datarollen raadpleegt u [Data opschonen en vormgeven](https://help.tableau.com/current/prep/nl-nl/prep_clean.htm#Group_datarole).

Ga als volgt te werk om een datarol aan een veld toe te wijzen:

1. Klik in het deelvenster Profiel, het deelvenster Resultaten of het dataraster op het datatype voor het veld.
2. Selecteer de datarol voor het veld.
    
    ![Het menu Datarol en het submenu Geografie.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_datarolemenu.png)
    
    Tableau Prep vergelijkt de datawaarden van het veld met bekende domeinwaarden of patronen (voor e-mail of URL) voor de door u geselecteerde datarol en markeert alle waarden die niet matchen, met een rood uitroepteken.
3. Klik op de vervolgkeuzepijl voor het veld en selecteer in de sectie Waarden weergeven een optie om alle waarden weer te geven, of alleen waarden die geldig of ongeldig zijn voor de datarol.
    
    <table><tbody><tr><td><img src="https://help.tableau.com/current/prep/nl-nl/Img/prep_filterdataroles.png" alt="Via het menu Meer opties kunt u alleen geldige of ongeldige datarollen weergeven."></td><td><img src="https://help.tableau.com/current/prep/nl-nl/Img/prep_invalidroles.png" alt="Data voorbereiden zonder dat er een geldige datarol is toegepast."></td></tr></tbody></table>
4. Gebruik de opties voor opschonen in het menu Meer opties![Het menu Meer opties wordt weergegeven door 3 puntjes.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_moreoptions_icon.png) voor het veld om ongeldige waarden te corrigeren.Voor meer informatie over het opschonen van uw veldwaarden raadpleegt u [Over opschoonbewerkingen](https://help.tableau.com/current/prep/nl-nl/prep_clean.htm#Edit).

## Aangepaste datarollen maken

> [!WARNING]
> 
> **Belangrijk**: Aangepaste datarollen zijn in februari 2024 buiten gebruik gesteld in Tableau Cloud en in Tableau Server versie 2024.2.

Vanaf Tableau Prep Builder versie 2019.3.1 en op internet kunt u zelf aangepaste datarollen maken met behulp van de veldwaarden in uw datasets. Zo maakt u een standaardset waarden die u of anderen vervolgens kunnen gebruiken om velden te valideren bij het opschonen van data.Selecteer het veld dat u wilt gebruiken, pas er zo nodig opschoonwerkzaamheden op toe en publiceer het vervolgens naar Tableau Server of Tableau Cloud om het in uw flow te gebruiken of om uw datarollen met anderen te delen.

Als u bij het bewerken van flows op internet aangepaste datarollen maakt, kunt u de aangepaste datarol rechtstreeks publiceren op de server waarop u bent aangemeld.

### Vereisten

- U kunt aangepaste datarollen maken op basis van afzonderlijke velden in uw dataset.Het maken van aangepaste datarollen op basis van een combinatie van velden wordt niet ondersteund.
- Het publiceren van datarollen naar projecten met vergrendelde machtigingen wordt niet ondersteund.
- U kunt alleen aangepaste datarollen maken voor velden die zijn toegewezen aan het datatype Tekenreeks en Getal (geheel).
- Wanneer u een aangepaste datarol maakt, maakt Tableau Prep een uitvoerstap in uw flow die specifiek is voor het publiceren van de datarol.
- Het publiceren van aangepaste datarollen naar meerdere sites in dezelfde flow wordt niet ondersteund.Als u de flow publiceert, moet u de aangepaste datarol publiceren op dezelfde site of server waar de flow wordt gepubliceerd.
- Aangepaste datarollen zijn specifiek voor de site, de server en het project waarop u ze publiceert.Alle gebruikers met machtigingen voor de locatie kunnen de aangepaste datarol gebruiken, maar moeten bij de site of server zijn aangemeld om deze te kunnen selecteren of toepassen.Aangepaste datarollen krijgen de standaardmachtiging voor de groep Alle gebruikers voor nieuwe projecten in plaats van Geen.
- Aangepaste datarollen zijn niet versiespecifiek.Wanneer u een aangepaste datarol toepast, wordt de meest recente versie toegepast.
- Eenmaal gepubliceerd naar Tableau Server of Tableau Cloud kan een gebruiker met toegang tot de site, de server en het project alle datarollen op die locatie bekijken.
    - Gebruikers met de juiste machtigingen kunnen machtigingen voor de datarollen verplaatsen, verwijderen of bewerken.
    - De machtigingen die u kunt instellen en de acties die u kunt uitvoeren voor een aangepaste datarol, zijn vergelijkbaar met wat u met een flow kunt doen.Zie [Manage a Flow](https://help.tableau.com/current/server/nl-nl/prep_conductor_manage_flow.htm) en [Permission capabilities](https://help.tableau.com/current/server/nl-nl/permissions.htm#permission-capabilities) in de Tableau Server Help voor meer informatie.
- Voor het bewerken van een datarol moet u uw wijzigingen aanbrengen in Tableau Prep Builder of in de flow op het web, en vervolgens de datarol opnieuw publiceren met dezelfde naam om deze te overschrijven.Dit proces is vergelijkbaar met het bewerken van een gepubliceerde databron.

### Een aangepaste datarol maken

1. In het deelvenster Profiel, het dataraster of het deelvenster Resultaten selecteert u het veld dat u wilt gebruiken om een aangepaste datarol te maken.
2. Klik op Meer opties![Het menu Meer opties wordt weergegeven door 3 puntjes.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_moreoptions_icon.png) voor het veld en selecteer Publiceren als datarol.
    
    ![Een profielkaart in een Tableau Prep-flow met het menu Meer opties en de optie Publiceren als datarol gehighlight.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_custom_data_role.png)
3. Selecteer de server en het project waarnaar u de datarol wilt publiceren.
    
    ![Het deelvenster Uitvoer van de Tableau Prep-flow, waar u de server en het project selecteert waarnaar u de datarol wilt publiceren.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_custom_data_role3.png)
4. Klik op Flow uitvoeren om de datarol te maken.Nadat het publicatieproces is voltooid, kunt u de datarol bekijken in Tableau Server of Tableau Cloud.Het verwerken van de datarol kan enige tijd duren, afhankelijk van de belasting van uw Tableau Server\- of Tableau Cloud\-site.Als uw datarol niet meteen beschikbaar is, wacht u een paar minuten en probeert u deze vervolgens opnieuw te selecteren.
    
    ![Een aangepaste datarol voor baksteenmaterialen, waarin de waarden worden weergegeven die zijn opgenomen in de definitie van de datarol.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_custom_data_role_server2.png)

### Een aangepaste datarol toepassen

1. Klik in het deelvenster Profiel, het deelvenster Resultaten of het dataraster op het datatype voor het veld waarop u de aangepaste datarol wilt toepassen.
2. Selecteer Aangepast en selecteer vervolgens de datarol die u op het veld wilt toepassen.
    
    > [!IMPORTANT]
    > 
    > **Belangrijk**: zorg in Tableau Prep Builder dat u bent aangemeld bij de site of server waar de datarol is gepubliceerd, anders ziet u deze optie niet.
    
    ![Een vervolgkeuzemenu met datatypen, datarollen en een uitgebreid woordenboek met 11 waarden voor baksteenmaterialen.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_custom_data_role2.png)
    
    Tableau Prep vergelijkt de datawaarden van het veld met bekende domeinwaarden voor de door u geselecteerde datarol en markeert alle waarden die niet matchen, met een rood uitroepteken.
    
    ![Een profielkaart in een Tableau Prep-flow met een rood uitroepteken naast waarden die niet geldig zijn voor een toegewezen datarol.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_custom_data_role_invalid.png)
3. Klik op de vervolgkeuzepijl voor het veld en selecteer in de sectie Waarden weergeven een optie om alle waarden weer te geven, of alleen waarden die geldig of ongeldig zijn voor de datarol.
    
    ![Een profielkaart in een Tableau Prep-flow waarbij de menuoptie Niet geldig is geselecteerd om alleen waarden weer te geven die niet geldig zijn voor de datarol.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_custom_data_role_invalid2.png)
4. Gebruik de opties voor opschonen in het menu Meer opties![Het menu Meer opties wordt weergegeven door 3 puntjes.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_moreoptions_icon.png) voor het veld om ongeldige waarden te corrigeren.Voor meer informatie over het opschonen van uw veldwaarden raadpleegt u [Over opschoonbewerkingen](https://help.tableau.com/current/prep/nl-nl/prep_clean.htm#Edit).

### Aangepaste datarollen bekijken en beheren

U kunt gepubliceerde aangepaste datarollen bekijken en beheren op Tableau Server en Tableau Cloud.U kunt alle aangepaste datarollen bekijken die op uw site of server zijn gepubliceerd.Klik op Meer acties![Het menu Meer opties wordt weergegeven door 3 puntjes.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_moreoptions_icon.png) om een geselecteerde datarol naar een ander project te verplaatsen, machtigingen te wijzigen of de rol te verwijderen.

![De pagina Verkennen met een menu waarmee u uw gepubliceerde aangepaste datarollen op Tableau Server en Tableau Cloud kunt bekijken en beheren.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_conductor_dataroles.png)

## Vergelijkbare waarden groeperen volgens datarol

**Opmerking**: in Tableau Prep Builder versie 2019.1.4 en 2019.2.1 is deze optie gelabeld als Overeenkomsten datarol.

Als u een geografische datarol aan een veld toewijst, kunt u de waarden in de datarol gebruiken om waarden in uw dataveld te groeperen en te matchen op basis van spelling en uitspraak, om ze zo te standaardiseren.U kunt Spelling of Spelling en uitspraak gebruiken om ongeldige waarden te groeperen en te matchen met geldige waarden.

Deze opties gebruiken de standaardwaarde die door de datarol is gedefinieerd.Als de standaardwaarde niet in uw datasetsteekproef voorkomt, voegt Tableau Prep deze automatisch toe en wordt de waarde gemarkeerd als niet voorkomend in de oorspronkelijke dataset.Voor meer informatie over het toewijzen van datarollen aan velden raadpleegt u [Standaarddatarollen aan uw data toewijzen](#datarole).

Voer de volgende stappen uit om datarollen te gebruiken voor het groeperen van waarden.

1. Klik in het deelvenster Profiel, het deelvenster Resultaten of het dataraster op het datatype voor het veld.
2. Selecteer een van de volgende datarollen voor het veld:
    
    - Luchthaven
    - Stad
    - Land/regio
    - Bestuurlijk gebied
    - Staat/provincie
    
    Vanaf Tableau Prep Builder versie 2019.3.2 en op het web kunt u ook kiezen uit uw aangepaste datarollen.
    
    <table style="width: 100%;"><colgroup><col><col></colgroup><tbody><tr><th>Standaarddatarollen (versie 2019.1.4 en later)</th><th>Aangepaste datarollen (versie 2019.3.2 en later)</th></tr><tr><td><p><img src="https://help.tableau.com/current/prep/nl-nl/Img/prep_datarolemenu.png" alt="Het menu Datarol en het submenu Geografie."></p></td><td><img src="https://help.tableau.com/current/prep/nl-nl/Img/prep_custom_data_role2.png" alt="Een vervolgkeuzemenu met datatypen, datarollen en een uitgebreid woordenboek met 11 waarden voor baksteenmaterialen."></td></tr></tbody></table>
    
    Tableau Prep vergelijkt de datawaarden van het veld met bekende domeinwaarden voor de door u geselecteerde datarol en markeert alle waarden die niet matchen, met een rood uitroepteken.
3. Klik op Meer opties![Het menu Meer opties wordt weergegeven door 3 puntjes.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_moreoptions_icon.png), selecteer Waarden groeperen (Groeperen en vervangen in eerdere versies) en selecteer vervolgens een van de volgende opties:
    
    - Spelling: hiermee worden ongeldige waarden gematcht met de dichtstbijzijnde geldige waarden die van elkaar verschillen door toegevoegde, verwijderde of vervangen tekens.
    - Uitspraak en spelling: matcht ongeldige waarden met de meest vergelijkbare geldige waarde op basis van spelling en uitspraak.
    
    ![Het submenu 'Waarden groeperen op' toont opties om ongeldige waarden voor de datarol te groeperen en te matchen.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_datarole_match3.png)
    
    U kunt ook klikken op het pictogram Aanbevelingen![Pictogram Tableau Prep-suggesties.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_suggestions_icon.png) op het veld om de aanbeveling toe te passen en de ongeldige waarden te groeperen en te vervangen door geldige waarden.Bij deze optie wordt gebruikgemaakt van de optie Uitspraak en spelling van Waarden groeperen.
    
    Tableau Prep vergelijkt de waarden op spelling of op spelling en uitspraak en groepeert vervolgens vergelijkbare waarden onder de gestandaardiseerde waarde voor de datarol.Als de gestandaardiseerde waarde niet in uw dataset voorkomt, wordt de waarde toegevoegd en gemarkeerd met een rode stip.
    
    ![Het dialoogvenster 'Waarden groeperen op uitspraak en spelling' wordt gebruikt om vergelijkbare waarden te groeperen onder de gestandaardiseerde waarde voor de datarol.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_datarole_match2.png)