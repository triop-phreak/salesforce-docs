---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e3ec7dad61141603188efed5b10051e5c38ebb91b7f88e45add3fd146b3fd7f9
title: Een flow naar Tableau Server of Tableau Cloud publiceren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/prep/prep_conductor_publish_flow.md
canonical_url: https://help.tableau.com/current/prep/nl-nl/prep_conductor_publish_flow.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 199083025d0e838875ed7f71b441b0ceec1e377fd2a8c890efde2bca29965cfb
description: Publish a flow to Tableau Server or Tableau Cloud from Tableau Prep Builder.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Een flow naar Tableau Server of Tableau Cloud publiceren

> [!IMPORTANT]
> 
> **Belangrijk**: vanaf versie 2020.4.1 is Databeheer niet langer vereist om uw flows te publiceren naar Tableau Server of Tableau Cloud, of om flows handmatig op het web uit te voeren. Dit is alleen vereist (als Tableau Prep Conductor is ingeschakeld) als u van plan bent uw flows volgens een planning uit te voeren.

Publiceer uw flows naar Tableau Server of Tableau Cloud om deze met anderen te delen of automatisch volgens een planning uit te voeren en de flowuitvoer met Tableau Prep Conductor te vernieuwen. U kunt ook handmatig afzonderlijke flows op de server uitvoeren. Flows die op het web zijn gemaakt of bewerkt (versie 2020.4 en later), moeten eerst worden gepubliceerd voordat ze kunnen worden uitgevoerd.

Vanaf Tableau Cloud versie 2026.2.4 kunnen Creators flows ook rechtstreeks naar uw site uploaden. Zie [Een flow beheren](https://help.tableau.com/current/online/nl-nl/prep_conductor_manage_flow.htm) voor meer informatie.

Zie **Flows publiceren** in de Help van [Tableau Server](https://help.tableau.com/current/server/nl-nl/prep_web_auth.htm#publishing-flows) of [Tableau Cloud](https://help.tableau.com/current/online/nl-nl/prep_web_auth.htm#publishing-flows) voor informatie over het publiceren van flows op het web. Zie [Uw flow uitvoeren](https://help.tableau.com/current/prep/nl-nl/prep_conductor_run_flow.htm) voor informatie over het uitvoeren van flows.

## Voordat u publiceert

Controleer het volgende om er zeker van te zijn dat u uw flow kunt uitvoeren:

1. Controleer of er geen fouten in de flow zitten.
    
    Flows met fouten mislukken wanneer u deze probeert uit te voeren in Tableau Server of Tableau Cloud. Fouten in de flow worden aangegeven met een rood uitroepteken en een rode stip met een foutindicatie in de rechterbovenhoek van het canvas.
    
    ![Een Tableau Prep-flow met het rode driehoekige foutpictogram voor flowstappen met fouten.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_flow_error.png)
2. Controleer of er geen invoerverbindingen in uw flow aanwezig zijn die niet compatibel zijn met uw versie van Tableau Server. Flows die op het web zijn gemaakt, zijn altijd compatibel met de serverversie waarop ze zijn gemaakt.
    
    U kunt nog steeds flows van Tableau Prep Builder publiceren die connectors of functies bevatten die nog niet worden ondersteund in uw versie van Tableau Server, maar u kunt deze flows niet in een planning opnemen.
    
    De SAP HANA-connector bijvoorbeeld werd geïntroduceerd in Tableau Prep Builder-versie 2019.1.4, maar deze connector wordt pas ondersteund vanaf Tableau Server-versie 2019.2 voor Tableau Prep Conductor. Wanneer u de flow publiceert, ziet u een bericht dat lijkt op het volgende:
    
    ![Een melding dat er een verouderde versie van Tableau Prep Conductor actief is.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_incompatible2.png)
    
    **Opmerking**: als u flows wilt plannen voor uitvoering op Tableau Server, moet u Tableau Server versie 2019.1 of hoger gebruiken en moet Tableau Prep Conductor zijn ingeschakeld.
    
    Om uw flow in Tableau Server uit te voeren, moet u de juiste maatregelen nemen om de flow compatibel te maken. Zie [Versiecompatibiliteit met Tableau Prep](https://help.tableau.com/current/prep/nl-nl/prep_conductor_compatibility.htm) voor meer informatie over het werken met incompatibele flows.
3. Flows met invoer- of uitvoerstappen die verbindingen hebben naar een netwerkshare, moeten als geaccepteerd worden vermeld. Tableau Cloud ondersteunt deze optie niet en bestanden moeten bij publicatie in de flow worden verpakt.
    
    **Opmerking**: momenteel kunnen flows die op het web zijn gemaakt, alleen uitvoer naar een gepubliceerde databron of een database genereren.
    
    **Tableau Prep Builder**
    
    Flowinvoer- en uitvoerstappen die verwijzen naar bestanden die zijn opgeslagen op een netwerkshare (UNC-pad) zijn niet toegestaan, tenzij het bestand en het pad toegankelijk zijn voor de server en deze zijn opgenomen in de lijst met geaccepteerde locaties van uw organisatie. Als u de flow publiceert zonder de bestandslocatie toe te voegen aan uw lijst met geaccepteerde locaties, wordt de flow gepubliceerd, maar krijgt u een foutmelding wanneer u de flow handmatig of met behulp van een planning in Tableau Server probeert uit te voeren.
    
    Als de bestanden niet op een geaccepteerde locatie zijn opgeslagen, ziet u een waarschuwingsbericht wanneer u de flow publiceert.
    
    ![Een foutmelding waarin staat dat de uitvoerlocatie niet op uw toelatingslijst staat en dat u de lijst moet koppelen om de locatie aan de lijst toe te voegen.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_serverfiles_safelist.png)
    
    Klik op de link naar de lijst in het bericht om een lijst met toegestane locaties te bekijken. Verplaats uw bestanden naar een van de locaties in de lijst en zorg ervoor dat uw flow naar deze nieuwe locatie verwijst.
    
    ![De toelatingslijst met veilige bestandslocaties.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_conductor_safelist_locations.png)
    
    In Tableau Server gebruikt u de tsm-opdrachtopties die worden beschreven in [Stap 4: Acceptatielijst invoer- en uitvoerlocaties](https://help.tableau.com/current/server/nl-nl/prep_conductor_configure_network_shares.htm) in de Help van Tableau Server om de toegestane netwerkpaden te configureren.
    
    Als u uw bestanden niet naar een geaccepteerde locatie wilt verplaatsen, moet u de invoerbestanden samen met de flow verpakken en de uitvoer van de flow als een gepubliceerde databron op Tableau Server publiceren. Zie [Een flow van Tableau Prep Builder publiceren](#Publish) in dit onderwerp voor meer informatie over het instellen van deze opties.
4. (**Alleen Tableau Prep Builder**) Als uw uitvoerstappen voor de flow zijn ingesteld op Publiceren als databronmoeten alle uitvoerstappen van de flow verwijzen naar dezelfde server of site waar de flow is gepubliceerd. Ze kunnen naar verschillende projecten op die server of site verwijzen, maar er kan slechts één server of site worden geselecteerd.
    
    Ga als volgt te werk om de publicatielocatie voor uw uitvoerstappen in te stellen:
    
    1. Selecteer de uitvoerstap in het deelvenster Flow.
    2. Selecteer **Publiceren als databron** in het publicatiedeelvenster.
    3. Selecteer de server of site en het project waarop u de flow wilt publiceren. Meld u indien nodig aan bij de server of site.
    4. Voer een naam en beschrijving in voor elke uitvoer.
        
        De naam van het uitvoerbestand moet onderscheidend genoeg zijn, zodat degene die de flow uitvoert, eenvoudig kan zien welke uitvoerbestanden vernieuwd moeten worden. De bestandsnaam wordt weergegeven op de pagina Overzicht en de pagina Verbindingen voor de flow in Tableau Server of Tableau Cloud.
    5. Sla uw flow op.
        
        ![Het veld Uitvoer opslaan naar veld is ingesteld op Gepubliceerde databron. Er wordt een tabel met data weergegeven.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_publishasdatasource2.png)
        
        Zie [Data-extractbestanden en gepubliceerde databronnen maken](https://help.tableau.com/current/prep/nl-nl/prep_save_share.htm#Extract) voor meer informatie over het configureren van uitvoerstappen voor publicatie.
5. Uw serververificatiemethode instellen (versie 2025.3 en later)
    
    Voor betere ondersteuning van SSO- en MFA-verificatie (respectievelijk eenmalige aanmelding en meervoudige verificatie) bij het aanmelden bij Tableau Server of Tableau Cloud vanuit Tableau Prep Builder, kunt u ervoor kiezen om u te verifiëren via de ingesloten browser die is meegeleverd met Tableau Prep of via uw externe browser. De standaardinstelling is Serverinstellingen gebruiken.
    
    Wanneer u zich aanmeldt, controleert Tableau Prep Builder of de voorkeursverificatiemethode van de server is ingesteld op Externe browser. Dit wordt ingeschakeld door uw beheerder. Als deze instelling niet is ingeschakeld, gebruikt Tableau Prep standaard de ingesloten browser. U kunt ook handmatig een andere optie selecteren in het menu. Tableau Prep gebruikt dan de geselecteerde methode voor verificatie.
    
    ![Menu voor serververificatiemethode van Tableau Prep Builder.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_server_authentication_method_menu.png)
    
    Ga als volgt te werk om uw verificatiemethode te bekijken of te wijzigen:
    
    1. Selecteer in Tableau Prep Builder Server > Serververificatiemethode in het bovenste menu.
    2. Klik in het menu op een van de volgende opties om uw verificatiemethode in te stellen:
        
        - Serverinstellingen gebruiken (standaard): gebruik de voorkeursmethode voor verificatie die door uw beheerder is ingesteld. Dit kan de standaardbrowser of de ingesloten browser zijn. Zie [tsm configuration set-opties](https://help.tableau.com/current/server-linux/nl-nl/cli_configuration-set_tsm.htm#wgserverauthenticationprepbuilderexternalbrowser) voor meer informatie over het configureren van deze instelling (door beheerders).
        - Ingesloten browser: gebruik de standaardversie van Chromium die bij Tableau Builder is meegeleverd.
        - Standaardbrowser: gebruik de browser die als standaard is ingesteld voor uw apparaat, zoals Chrome, Edge, Firefox, Safari, enzovoort.

## Een flow van Tableau Prep Builder publiceren

**Opmerking**: wanneer u een flow publiceert, wordt u automatisch aangewezen als de standaardeigenaar van de flow. Als de flow verbinding maakt met een gepubliceerde databron, gebruikt de server de floweigenaar om verbinding te maken met de gepubliceerde databron. Alleen de site- of serverbeheerder kan de eigenaar van de flow wijzigen, en alleen voor zichzelf.

1. Open uw flow in Tableau Prep Builder.
2. Selecteer **Server** \> **Flow publiceren** in het bovenste menu.
    
    ![Een servermenu met de optie om de flow te publiceren.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_server_publish_flow.png)
3. Vul de velden voor uw platform in. Klik vervolgens op **Publiceren**. Tableau Server of Tableau Cloud wordt automatisch geopend in uw standaardbrowser op de pagina **Overzicht** van de flow.

1. Vul in het dialoogvenster Publiceren naar Tableau Server de volgende velden in:
    - **Project:** klik op de vervolgkeuzelijstoptie om uw project in de projecthiërarchie te selecteren. Dit moet hetzelfde project zijn waarnaar de uitvoerbestanden worden gepubliceerd.
    - **Naam:** voer een naam voor uw flow in. Deze naam wordt op de server op de flowpagina's weergegeven. Als u een bestaande flow wilt overschrijven, klikt u op de vervolgkeuzelijstoptie om een naam in de lijst te selecteren.
    - **Beschrijving (optioneel):** voer een beschrijving voor de flow in.
    - **Tags (optioneel):** klik op Toevoegen om een of meer tags te typen om uw flow te identificeren, zodat gebruikers deze gemakkelijk kunnen vinden. Tags kunnen ook na publicatie worden toegevoegd op de flowpagina's in Tableau Server.
2. Klik op Bewerken in het gedeelte Verbindingen om verbindingsinstellingen te bewerken of de verificatie te wijzigen.
    
    ![Een formulier voor het publiceren van een flow naar Tableau Server.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_serverfiles2.png)
    
    #### Bestanden
    
    Bestandsinvoerverbindingen worden standaard verpakt in de flow. Verpakte bestanden worden niet vernieuwd wanneer de flow wordt uitgevoerd in Tableau Server. Alle bestanden moeten dezelfde instelling hebben, namelijk Uploaden óf Directe verbinding.
    
    **Directe verbinding**
    
    Om de meest recente data op te halen bij het vernieuwen van de uitvoerbestanden, selecteert u Directe verbinding als Tableau Server verbinding kan maken met de bestandslocatie en als de locatie op de lijst met geaccepteerde locaties van uw organisatie staat.
    
    ![De optie Flow publiceren naar Tableau Server met keuzerondjes om een verbinding te kiezen.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_serverfiles.png)
    
    **Bestanden opgeslagen in een netwerkshare**
    
    Als uw invoer- of uitvoerstappen verwijzen naar bestanden die zijn opgeslagen in een netwerkshare (UNC-pad) en de locatie niet op de lijst met geaccepteerde locaties van uw organisatie staat, ziet u een waarschuwingsbericht. Klik op de link in het bericht om een lijst met geaccepteerde locaties te bekijken, uw bestanden te verplaatsen en uw invoer- en uitvoerstappen toe te wijzen aan de nieuwe bestandslocatie. Zie Stap 3 in [Voordat u publiceert](#pre-publish) voor meer informatie.
    
    Zie [Stap 4: Acceptatielijst invoer- en uitvoerlocaties](https://help.tableau.com/current/server/nl-nl/prep_conductor_configure_network_shares.htm) in de Help van Tableau Server voor informatie over het toevoegen van locaties aan de lijst met geaccepteerde locaties van uw organisatie.
    
    ![Een foutmelding waarin staat dat de uitvoerlocatie niet op uw toelatingslijst staat en dat u de lijst moet koppelen om de locatie aan de lijst toe te voegen.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_serverfiles_safelist.png)
    
    **Parameters in het pad naar het invoerbestand**
    
    Vanaf versie 2022.1.1 kunt u flows plannen en uitvoeren op het web die parameters in het pad naar het invoerbestand bevatten. Hiervoor is een directe bestandsverbinding nodig.
    
    Als uw bestanden zijn verpakt met uw flow of als u een eerdere versie van Tableau Prep gebruikt, worden alle parameters in de bestandspaden gewijzigd in de huidige (standaard)waarde en wordt het bestandspad statisch gemaakt. Zie [Parameters toepassen op invoerstappen](https://help.tableau.com/current/prep/nl-nl/prep_parameters.htm#parameters_input_steps) voor meer informatie over het gebruik van parameters in flows.
    
    #### Databases
    
    Als uw flow verbinding maakt met een of meer databases, selecteert u een van de volgende verificatietypen om verbinding te maken met de invoerdatabronnen van de flow.
    
    - **Server uitvoeren als account:** het Uitvoeren als gebruiker\-serveraccount verifieert alle gebruikers.
    - **Gebruiker vragen:** u moet de verbinding in Tableau Server bewerken en de databasereferenties invoeren voordat u de flow uitvoert.
    - **Ingesloten wachtwoord:** de referenties die u hebt gebruikt om verbinding te maken met de data, worden bij de verbinding opgeslagen en gebruikt wanneer de flow volgens een planning wordt uitgevoerd. Als u de flow opent om deze te bewerken, moet u uw referenties opnieuw invoeren.
        
        ![Het dialoogvenster Flow publiceren naar Tableau Online met verbindingsinstellingen. Ingesloten wachtwoord is geselecteerd.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_publishwithdatabase.png)
        
        **Referenties toevoegen** (versie 2020.1.1 en hoger)
        
        Als u verbinding maakt met cloudconnectors, kunt u uw referenties rechtstreeks vanuit het dialoogvenster Publicatieflow toevoegen om deze in de flow in te sluiten.
        
        1. Klik op Bewerken in het gedeelte Verbindingen, of klik op Referenties bewerken in het waarschuwingsbericht. Klik vervolgens op Referenties toevoegen in het vervolgkeuzemenu Verificatie.
            
            ![Het dialoogvenster Flow publiceren naar Tableau Server, met het dialoogvenster Verbindingen en de optie Referenties toevoegen.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_embed_cloud_cred2.png)
        2. Klik in het bevestigingsdialoogvenster op Doorgaan. Tableau Prep Builder opent automatisch de pagina Accountinstellingen voor de server waarop u bent aangemeld.
            
            ![Het dialoogvenster 'Rererenties toevoegen aan uw account'.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_embed_cloud_cred3.png)
        3. Voeg uw referenties toe en navigeer vervolgens terug naar Tableau Prep Builder.
            
            ![Het tabblad Accountinstellingen op de server toont een lijst met databronnen en knoppen waarmee u uw referenties kunt toevoegen.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_embed_cloud_cred4.png)
        4. In het dialoogvenster Toevoegen van referenties voltooien klikt u op Gereed.
            
            ![Het dialoogvenster 'Toevoegen van referenties voltooien' met de knop Gereed.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_embed_cloud_cred5.png)
        5. Klik op Bewerken in het gedeelte Verbindingen en controleer of uw referenties zijn toegevoegd en ingesloten in uw flow.
            
            ![Het dialoogvenster Flow publiceren naar Tableau Server toont het dialoogvenster Verbindingen met de nieuw toegevoegde referenties.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_embed_cloud_cred6.png)

1. Vul in het dialoogvenster Publiceren naar Tableau Cloud de volgende velden in:
    - **Project:** klik op de vervolgkeuzelijstoptie om uw project in de projecthiërarchie te selecteren. Dit moet hetzelfde project zijn waarnaar de uitvoerbestanden worden gepubliceerd.
    - **Naam:** voer een naam voor uw flow in. Deze naam wordt op de server op de flowpagina's weergegeven. Als u een bestaande flow wilt overschrijven, klikt u op de vervolgkeuzelijstoptie om een naam in de lijst te selecteren.
    - **Beschrijving (optioneel):** voer een beschrijving voor de flow in.
    - **Tags (optioneel):** klik op Toevoegen om een of meer tags te typen om uw flow te identificeren, zodat gebruikers deze gemakkelijk kunnen vinden. Tags kunnen ook na publicatie worden toegevoegd op de flowpagina's in Tableau Server.
2. Klik op Bewerken in het gedeelte Verbindingen om verbindingsinstellingen te bewerken of de verificatie te wijzigen.
    
    ![Een formulier voor het publiceren van een flow naar Tableau Server.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_serverfiles2.png)
    
    #### Bestanden
    
    Tableau Cloud ondersteunt geen directe bestandsverbindingen voor invoerstapdata en u moet uw bestanden samen met de flow verpakken. Verpakte bestanden worden niet vernieuwd wanneer de flow wordt uitgevoerd in Tableau Cloud.
    
    Het uitvoeren van Tableau Prep Conductor voor het vernieuwen van Tableau Prep-flows die via Bridge verbinding maken met bestanden zonder opmaak wordt niet ondersteund. Om de Prep Conductor-flows te kunnen vernieuwen, verplaatst u het bestand zonder opmaak naar een locatie waartoe Tableau Cloud rechtstreeks toegang heeft (Google Drive, Box, Dropbox, enz.).
    
    **Opmerking**: het plannen en uitvoeren van flows die parameters in het pad naar het invoerbestand bevatten, wordt momenteel niet ondersteund in Tableau Cloud, omdat hiervoor een directe bestandsverbinding nodig is. Wanneer u de flow publiceert, worden alle parameters in de bestandspaden gewijzigd naar de huidige (standaard)waarde en wordt het bestandspad statisch gemaakt.  
      
    Als alternatief kunt u flows uitvoeren met parameters in het bestandspad in Tableau Prep Builder of via de opdrachtregel. Zie [Parameters toepassen op invoerstappen](https://help.tableau.com/current/prep/nl-nl/prep_parameters.htm#parameters_input_steps) voor meer informatie over het gebruik van parameters in flows.
    
    #### Databases
    
    Om data actueel te houden bij het publiceren van flows naar Tableau Cloud, kunt u alleen rechtstreeks verbinding maken met in de cloud gehoste databronnen. Zie [Rechtstreekse verbindingen met data die worden gehost op een Cloud-platform toestaan](https://help.tableau.com/current/online/nl-nl/to_connect_live_sql.htm) voor meer informatie over directe verbindingen die worden ondersteund door Tableau Cloud.
    
    Als u verbinding maakt met databronnen op locatie, kunt u vanaf versie 2025.1 een Tableau Bridge-client gebruiken om verbinding te maken met uw data in Tableau Cloud en om deze te vernieuwen. De Tableau Bridge-client gebruiken:
    
    - De Tableau Bridge-client moet worden geconfigureerd om een Bridge-clientpool te gebruiken (niet de standaardpool)
    - Eén of meer verbonden Bridge-clients moeten in de pool zijn opgenomen en de clients moeten actief zijn
    - Het domein moet worden opgegeven via de Toelatingslijst van privénetwerken en geconfigureerd om deel uit te maken van de pool.
    
    ![Site-instellingen van Tableau Bridge met de configuratie van de Bridge-pool.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_bridge_setting.png)
    
    Zie [De Bridge-clientpool configureren](https://help.tableau.com/current/online/nl-nl/to_enable_bridge_live_connections.htm) in de Help bij Tableau Cloud voor meer informatie.
    
    **Opmerking**: Wanneer u in eerdere versies van Tableau Prep verbinding maakt met de databronnen op locatie, moet u eerst de databronnen converteren naar een gepubliceerde databron en kan Tableau Cloud een Tableau Bridge-client gebruiken om verbinding te maken met uw data als Tableau Bridge voor de databron is geconfigureerd.
    
    Zie [Uw uitgevers mogen live verbindingen onderhouden met data op locatie](https://help.tableau.com/current/online/nl-nl/to_enable_bridge_live_connections.htm#clientsummary) voor meer informatie over het gebruik van Tableau Bridge.
    
    Als uw flow verbinding maakt met een databron in de cloud die een directe verbinding ondersteunt, selecteert u een van de volgende verificatietypen om verbinding te maken met de invoerdatabronnen van de flow.
    
    - **Gebruiker vragen:** u moet de verbinding in Tableau Cloud bewerken en de databasereferenties invoeren voordat u de flow uitvoert.
    - **Ingesloten wachtwoord:** de referenties die u hebt gebruikt om verbinding te maken met de data, worden bij de verbinding opgeslagen en gebruikt wanneer de flow volgens een planning wordt uitgevoerd. Als u de flow opent om deze te bewerken, moet u uw referenties opnieuw invoeren.
    
    ![Het dialoogvenster Flow publiceren naar Tableau Online met verbindingsinstellingen.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_publishdatasource_online.png)
    
    - Als u geen Tableau Bridge-client gebruikt om verbinding te maken met uw databron op locatie, selecteert u het keuzerondje Databron publiceren. Als u deze optie selecteert, wordt de invoerverbinding van de databron omgezet naar een gepubliceerde databron wanneer u de flow publiceert naar Tableau Cloud.
    
    Als Tableau Bridge is geconfigureerd voor de databron en de databron wordt ondersteund door Tableau Cloud, kunnen de data worden vernieuwd wanneer de flow wordt uitgevoerd. Zie [Rechtstreekse verbindingen met data die worden gehost op een Cloud-platform toestaan](https://help.tableau.com/current/online/nl-nl/to_connect_live_sql.htm) voor meer informatie.
    
    - Om de databronverbindingen op locatie voor de flow te vervangen in Tableau Prep Builder door de gepubliceerde databron, selecteert u Flowinvoergegevens bijwerken om gepubliceerde databronnen te gebruiken in het gedeelte Meer opties voordat u uw flow publiceert.
    
    Als u het selectievakje niet inschakelt, blijft de flow in Tableau Prep Builder verbonden met de lokale databron op locatie en kan de flow in Tableau Prep Builder de synchronisatie met de gepubliceerde versie van de flow verliezen. Om verder te kunnen werken met uw flow, moet u de flow downloaden van Tableau Cloud en deze bewerken en vervolgens opnieuw publiceren.
    
    ![Het dialoogvenster Flow publiceren naar Tableau Online met het gehighlighte selectievakje Flowinvoer bijwerken om gepubliceerde databronnen te gebruiken.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_conductor_publish_online4.png)
    
    **Referenties toevoegen** (versie 2020.1.1 en hoger)
    
    Als u verbinding maakt met cloudconnectors, kunt u uw referenties rechtstreeks vanuit het dialoogvenster Publicatieflow toevoegen om deze in de flow in te sluiten.
    
    1. Klik op Bewerken in het gedeelte Verbindingen, of klik op Referenties bewerken in het waarschuwingsbericht. Klik vervolgens op Referenties toevoegen in het vervolgkeuzemenu Verificatie.
        
        ![Het dialoogvenster Flow publiceren naar Tableau Online, met het dialoogvenster Verbindingen en de optie Referenties toevoegen.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_embed_cloud_Online_cred2.png)
    2. Klik in het bevestigingsdialoogvenster op Doorgaan. Tableau Prep Builder opent automatisch de pagina Accountinstellingen voor de server waarop u bent aangemeld.
        
        ![Het dialoogvenster 'Rererenties toevoegen aan uw account'.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_embed_cloud_cred3.png)
    3. Voeg uw referenties toe en navigeer vervolgens terug naar Tableau Prep Builder.
        
        ![Het tabblad Accountinstellingen op de server toont een lijst met databronnen en knoppen waarmee u uw referenties kunt toevoegen.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_embed_cloud_cred4_254.png)
    4. In het dialoogvenster Toevoegen van referenties voltooien klikt u op Gereed.
        
        ![Het dialoogvenster 'Toevoegen van referenties voltooien' met de knop Gereed.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_embed_cloud_cred5.png)
    5. Klik op Bewerken in het gedeelte Verbindingen en controleer of uw referenties zijn toegevoegd en ingesloten in uw flow.
        
        ![Het dialoogvenster Flow publiceren naar Tableau Online toont het dialoogvenster Verbindingen met de nieuw toegevoegde referenties.](/tableau/current/nl-nl/prep/nl-nl/Img/prep_embed_cloud_Online_cred6.png)

### Wie kan dit doen?

- Serverbeheerder, Sitebeheerder Creator en Creator hebben volledige verbindings- en publicatietoegang.
- Creator kan webauthoringtaken uitvoeren.
- Explorer (kan publiceren)