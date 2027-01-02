---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cc9e456f80ace45af08b56a7863ee46b5901b79a5f55c7b6cfb309fcb26c5dd5
title: Gebruikersfuncties
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/functions_functions_user.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/functions_functions_user.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2ec69550c0dd170939bc6e00930854e46df76dd2e0c2b9c948b39f0a87b6cd8b
description: Reference for user functions used to build user filters and row-level security.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Gebruikersfuncties

Dit artikel introduceert gebruikersfuncties en hun gebruik in Tableau. Het laat ook zien hoe u een gebruikersberekening kunt maken aan de hand van een voorbeeld.

## Waarom gebruikersfuncties gebruiken

Met gebruikersfuncties kunt u gebruikers- of beveiligingsfilters op rijniveau maken. Deze zijn van invloed op visualisaties die zijn gepubliceerd in Tableau Server of Tableau Cloud, zodat alleen bepaalde personen uw visualisatie kunnen zien.

Als u bijvoorbeeld een visualisatie hebt gepubliceerd op Tableau Server of Tableau Cloud waarin de verkoopprestaties van elke medewerker van uw afdeling worden weergegeven, wilt u wellicht alleen toestaan dat medewerkers hun eigen verkoopcijfers zien wanneer ze die visualisatie openen.

In dit geval kunt u de functie ISMEMBEROF gebruiken om een veld te maken dat ‘true’ retourneert als de gebruikersnaam van de persoon die is aangemeld bij de server lid is van een opgegeven groep (op de server), zoals bijvoorbeeld de groep 'Managers'. Wanneer u de weergave vervolgens met dit berekende veld filtert, kan alleen de persoon die deel uitmaakt van die groep de data zien.

De berekening zou er in dit geval als volgt uit kunnen zien:

ISMEMBEROF('Managers')

Opmerking: als uw groeps- of gebruikersnamen bepaalde niet-alfanumerieke tekens bevatten, moet u HTML URL-codering gebruiken voor de speciale tekens wanneer u de functies gebruikt.

Sommige speciale tekens zijn toegestaan zonder HTML URL-codering, zoals onderstrepingstekens, haakjes en uitroeptekens. `_ ( ) !` Veel andere tekens moeten gecodeerd worden.

Bijvoorbeeld de functie `ISMEMBEROF("USERS+")` moet worden geschreven als `ISMEMBEROF("USERS%2B")`, omdat de '+' de HTML URL-codering voor het symbool '+' is. Zie [HTML URL-coderingsreferentie](https://www.w3schools.com/tags/ref_urlencode.asp) op de site W3schools Web Developer voor informatie over HTML URL-codering.

### Functies voor gebruikerskenmerken gebruiken om toegang tot data te beheren en aan te passen

Tot de gebruikersfuncties in Tableau behoren de zogenaamde functies voor gebruikerskenmerken. Deze kunnen worden gebruikt om data te verbergen of te tonen op basis van wie toegang probeert te krijgen tot de inhoud. De functies voor gebruikerskenmerken werken alleen als de gebruikerskenmerken tijdens de runtime als onderdeel van de verificatieworkflow aan Tableau worden doorgegeven.

Aandachtspunten tijdens authoring:

- Functies voor gebruikerskenmerken kunnen worden opgenomen in inhoud die in Tableau Desktop, Tableau Cloud of Tableau Server is geschreven.
- Functies voor gebruikerskenmerken in inhoud die wordt geopend via SAML SSO (eenmalige aanmelding)- of OIDC-workflows worden ondersteund in Tableau Cloud en Tableau Server.
- Wanneer u in Tableau Desktop, Tableau Cloud of Tableau Server schrijft, is er met deze functies geen voorbeeld van de inhoud beschikbaar. Functies voor gebruikerskenmerken retourneren de waarden NULL of FALSE. We raden u aan de inhoud te controleren nadat deze beschikbaar is gesteld om er zeker van te zijn dat de functies voor gebruikerskenmerken werken zoals verwacht. Zie de Help bij [Tableau Embedding API v3](https://help.tableau.com/current/api/embedding_api/nl-nl/docs/embedding_api_user_attributes.html), de Tableau Cloud-onderwerpen [OIDC](https://help.tableau.com/current/online/nl-nl/openid_auth_server_config.htm#user_attributes) of [SAML](https://help.tableau.com/current/online/nl-nl/saml_config_site.htm#user_attributes), of de Tableau Server-onderwerpen [OIDC](https://help.tableau.com/current/server/nl-nl/openid_auth_requirements.htm#user_attributes) of [SAML](https://help.tableau.com/current/server/nl-nl/config_saml.htm#user_attributes) voor meer informatie over workflows die deze gebruikersfuncties bevatten.
- Functies voor gebruikerskenmerken kunnen niet worden gebruikt in workflows die afhankelijk zijn van Tableau Bridge.

#### Workflow 1: workflows insluiten (JWT met Tableau verbonden apps of uniforme toegangstokens)

Functies voor gebruikerskenmerken (USERATTRIBUTE en USERATTRIBUTEINCLUDES) in ingesloten inhoud kunnen worden ingeschakeld via gebruikerskenmerken die worden doorgegeven in een JSON Web Token (JWT) via:

- [met Tableau verbonden apps](https://help.tableau.com/current/online/nl-nl/connected_apps.htm) in Tableau Cloud
- [met Tableau verbonden apps](https://help.tableau.com/current/online/nl-nl/connected_apps.htm) in Tableau Server 2025.1 en later
- [uniforme toegangstokens](https://help.tableau.com/current/api/cloud-manager/nl-nl/docs/unified_access_tokens.html) in Tableau Cloud vanaf december 2025

Wanneer gebruikerskenmerken worden doorgegeven vanuit JWT's, kan ingesloten inhoud die met deze functies is geschreven, de voor gebruikers weergegeven data beheren en aanpassen.

**Opmerkingen:**

- Raadpleeg de Help van [Tableau Embedding API v3](https://help.tableau.com/current/api/embedding_api/nl-nl/docs/embedding_api_user_attributes.html#known-issues) voor _bekende problemen_ en _beperkingen_ die van invloed kunnen zijn op de workflow.
- Het gebruikerskenmerk laten werken:
    
    - In Tableau Cloud moet de sitebeheerder 1) de instelling Gebruikerstoegang beheren in verificatieworkflows inschakelen, 2) de verbonden app of het uniforme toegangstoken configureren met de claimwaarden van de gebruikerskenmerken in het JWT, en 3) de auteur van de inhoud moet een functie voor gebruikerskenmerken (USERATTRIBUTE of USERATTRIBUTEINCLUDES) maken.
    - In Tableau Server moet de serverbeheerder 1) de functie voor gebruikerskenmerken inschakelen via de methode [Site bijwerken](https://help.tableau.com/current/api/rest_api/nl-nl/REST/rest_api_ref_site.htm#update_site) met gebruik van Tableau REST API en optioneel de TSM-optie [features.VizDataServiceClientEnable](https://help.tableau.com/current/server/nl-nl/cli_configuration-set_tsm.htm#uaf) inschakelen, 2) de verbonden app configureren met de claimwaarden van de gebruikerskenmerken in het JWT, en 3) de auteur van de inhoud moet een [functie voor gebruikerskenmerken](https://help.tableau.com/current/pro/desktop/nl-nl/functions_functions_user.htm#user_attributes) maken.
        
        Lees [Datatoegang aanpassen en beheren met behulp van gebruikerskenmerken](https://help.tableau.com/current/api/embedding_api/nl-nl/docs/embedding_api_user_attributes.html) in de Help van Tableau Embedding API v3 voor meer informatie.

#### Workflow 2: inhoudworkflows met directe SAML- of OIDC-aanmelding

Naast de hierboven beschreven workflow voor insluiting worden de functies voor gebruikerskenmerken uitgebreid met aanvullende workflows voor insluiting en niet-insluiting. Functies voor gebruikerskenmerken in inhoud kunnen worden ingeschakeld via gebruikerskenmerken die worden doorgegeven in OIDC-claims of SAML-asserties. Deze worden vastgelegd wanneer gebruikers zich aanmelden om toegang te krijgen tot de inhoud, mits ze zijn geconfigureerd voor aanmelding via OIDC of SAML SSO. Wanneer kenmerken worden doorgegeven vanuit de claims of asserties, kan inhoud die met deze functies (USERATTRIBUTE en USERATTRIBUTEINCLUDES) is geschreven, de voor gebruikers weergegeven data beheren en aanpassen.

**Opmerkingen:**

- Raadpleeg de Tableau Cloud-onderwerpen [OIDC](https://help.tableau.com/current/online/nl/nl/openid_auth_server_config.htm#user_attributes_known_issues) of [SAML](https://help.tableau.com/current/online/nl-nl/saml_config_site.htm#user_attributes_known_issues) of de Tableau Server-onderwerpen [OIDC](https://help.tableau.com/current/server/nl-nl/openid_auth_requirements.htm#user_attributes) of [SAML](https://help.tableau.com/current/server/nl-nl/config_saml.htm#user_attributes) (vanaf Tableau Server 2026.2) voor informatie over bekende problemen en beperkingen die van invloed kunnen zijn op uw workflow.
- Gebruikerskenmerken werken alleen als de beheerder de gebruikerskenmerken opneemt in de OIDC-claims of SAML-asserties en als de auteur van de inhoud een gebruikerskenmerkfunctie maakt (USERATTRIBUTE of USERATTRIBUTEINCLUDES).

## Gebruikersfuncties in Tableau

### FULLNAME( )

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxis</td><td><code>FULLNAME( )</code></td></tr><tr><td>Uitvoer</td><td>Tekenreeks</td></tr><tr><td>Definitie</td><td><p>Retourneert de volledige naam voor de huidige gebruiker.</p></td></tr><tr><td>Voorbeeld</td><td><pre>FULLNAME( )</pre><p>Hiermee wordt de volledige naam van de aangemelde gebruiker geretourneerd, bijvoorbeeld 'Hamlin Myrer'.</p><pre xml:space="preserve">[Manager] = FULLNAME( )</pre><p>Als manager 'Hamlin Myrer' is aangemeld, retourneert dit voorbeeld alleen TRUE als het veld Manager in de weergave 'Hamlin Myrer' bevat.</p></td></tr><tr><td>Opmerkingen</td><td><p>Deze functie controleert:</p><ul><li><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> en <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>: de volledige naam van de aangemelde gebruiker</li><li><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: de volledige lokale of netwerknaam voor de gebruiker</li></ul><p><b>Gebruikersfilters</b></p><p>Wanneer een berekend veld zoals <code>[Username field] = FULLNAME( )</code> als filter wordt gebruikt, wordt een gebruikersfilter gemaakt dat alleen data weergeeft die relevant zijn voor de persoon die is aangemeld bij de server.</p></td></tr></tbody></table>

### ISFULLNAME

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxis</td><td><code>ISFULLNAME("User Full Name")</code></td></tr><tr><td>Uitvoer</td><td>Booleaanse waarde</td></tr><tr><td>Definitie</td><td><p>Retourneert <code>TRUE</code> als de volledige naam van de gebruiker overeenkomt met de opgegeven volledige naam, of <code>FALSE</code> als deze niet overeenkomt.</p></td></tr><tr><td>Voorbeeld</td><td><pre>ISFULLNAME("Hamlin Myrer")</pre></td></tr><tr><td>Opmerkingen</td><td><p>Het argument <code>&lt;"User Full Name"&gt;</code> moet een letterlijke tekenreeks zijn, geen veld.</p><p>Deze functie controleert:</p><ul><li><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> en <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>: de volledige naam van de aangemelde gebruiker</li><li><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: de volledige lokale of netwerknaam voor de gebruiker</li></ul></td></tr></tbody></table>

### ISMEMBEROF

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxis</td><td><code>ISMEMBEROF("Group Name")</code></td></tr><tr><td>Uitvoer</td><td>Booleaanse waarde of null-waarde</td></tr><tr><td>Definitie</td><td><p>Retourneert <code>TRUE</code> als de persoon die momenteel Tableau gebruikt, lid is van een groep die overeenkomt met de opgegeven tekenreeks, <code>FALSE</code> als deze geen lid is en <code>NULL</code> als deze niet is aangemeld.</p></td></tr><tr><td>Voorbeeld</td><td><pre>ISMEMBEROF('Superstars')</pre><pre>ISMEMBEROF('domain.lan\Sales')</pre></td></tr><tr><td>Opmerkingen</td><td><p>Het argument <code>&lt;"Group Full Name"&gt;</code> moet een letterlijke tekenreeks zijn, geen veld.</p><p>Als de gebruiker is aangemeld bij <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> of <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>, wordt het groepslidmaatschap bepaald door Tableau-groepen. De functie retourneert TRUE als de opgegeven tekenreeks 'Alle gebruikers' is</p><p>De functie <code>ISMEMBEROF( )</code> accepteert ook Active Directory-domeinen. Het Active Directory-domein moet in de berekening worden verklaard met de groepsnaam.</p><p>Als er een wijziging wordt aangebracht in het groepslidmaatschap van een gebruiker, wordt de wijziging in de gegevens die op het groepslidmaatschap zijn gebaseerd, doorgevoerd in een werkmap of weergave met een nieuwe sessie. De bestaande sessie weerspiegelt oude gegevens.</p></td></tr></tbody></table>

### ISUSERNAME

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxis</td><td><code>ISUSERNAME("username")</code></td></tr><tr><td>Uitvoer</td><td>Booleaanse waarde</td></tr><tr><td>Definitie</td><td>Retourneert <code>TRUE</code> als de gebruikersnaam van de huidige gebruiker overeenkomt met de opgegeven gebruikersnaam, of <code>FALSE</code> als deze niet overeenkomen.</td></tr><tr><td>Voorbeeld</td><td><pre xml:space="preserve">ISUSERNAME("hmyrer")</pre></td></tr><tr><td>Opmerkingen</td><td><p>Het argument <code>&lt;"username"&gt;</code> moet een letterlijke tekenreeks zijn, geen veld.</p><p>Deze functie controleert:</p><ul><li><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> en <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>: de gebruikersnaam van de aangemelde gebruiker</li><li><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: de lokale gebruikersnaam of de netwerkgebruikersnaam voor de gebruiker</li></ul></td></tr></tbody></table>

### USERDOMAIN( )

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxis</td><td><code>USERDOMAIN(&nbsp;)</code></td></tr><tr><td>Uitvoer</td><td>Tekenreeks</td></tr><tr><td>Definitie</td><td>Retourneert het domein voor de huidige gebruiker.</td></tr><tr><td>Opmerkingen</td><td><p>Deze functie controleert:</p><ul><li><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> en <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>: het gebruikersdomein van de aangemelde gebruiker</li><li><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: het lokale domein als de gebruiker zich in een domein bevindt</li></ul></td></tr></tbody></table>

### USERNAME( )

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxis</td><td><code>USERNAME( )</code></td></tr><tr><td>Uitvoer</td><td>Tekenreeks</td></tr><tr><td>Definitie</td><td>Retourneert de gebruikersnaam voor de huidige gebruiker.</td></tr><tr><td>Voorbeeld</td><td><pre xml:space="preserve">USERNAME( )</pre><p>Hiermee wordt de gebruikersnaam van de aangemelde gebruiker geretourneerd, bijvoorbeeld 'hmyrer'.</p><pre xml:space="preserve">[Manager] = USERNAME( )</pre><p>Als manager 'hmyrer' is aangemeld, retourneert dit voorbeeld alleen TRUE als het veld Manager in de weergave 'hmyrer' bevat.</p></td></tr><tr><td>Opmerkingen</td><td><p>Deze functie controleert:</p><ul><li><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> en <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>: de gebruikersnaam van de aangemelde gebruiker</li><li><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: de lokale gebruikersnaam of de netwerkgebruikersnaam voor de gebruiker</li></ul><p><b>Gebruikersfilters</b></p><p>Wanneer een berekend veld zoals <code>[Username field] = USERNAME( )</code> als filter wordt gebruikt, wordt een gebruikersfilter gemaakt dat alleen data weergeeft die relevant zijn voor de persoon die is aangemeld bij de server.</p></td></tr></tbody></table>

### USERATTRIBUTE

**Opmerking**: Raadpleeg [Functies voor gebruikerskenmerken gebruiken om toegang tot data te beheren en aan te passen](#user_attributes) voordat u deze functie gebruikt. Zie [Verificatie en ingesloten weergaven](https://help.tableau.com/current/api/embedding_api/nl-nl/docs/embedding_api_auth.html) in de Help-functie bij de Embedding API v3, Tableau Cloud [OIDC](https://help.tableau.com/current/online/nl-nl/openid_auth_server_config.htm#user_attributes) - of [SAML](https://help.tableau.com/current/online/nl-nl/saml_config_site.htm#user_attributes)\-onderwerpen, of Tableau Server [OIDC](https://help.tableau.com/current/server/nl-nl/openid_auth_requirements.htm#user_attributes)\- of [SAML](https://help.tableau.com/current/server/nl-nl/config_saml.htm#user_attributes)\-onderwerpen voor meer informatie, afhankelijk van uw workflow.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxis</td><td><code>USERATTRIBUTE('attribute_name')</code></td></tr><tr><td>Uitvoer</td><td>String of null-waarde</td></tr><tr><td>Definitie</td><td><p>Als <code>&lt;'attribute_name'&gt;</code> onderdeel is van de JWT-respons (via verbonden apps, UAT of OIDC-claim) of van de SAML XML-respons die aan Tableau wordt doorgegeven, retourneert de berekening de eerste waarde van <code>&lt;'attribute_name'&gt;</code>.</p><p>Retourneert null als <code>&lt;'attribute_name'&gt;</code> niet bestaat.</p></td></tr><tr><td>Voorbeeld</td><td><p>Stel dat 'Regio' het gebruikerskenmerk is dat is opgenomen in de JWT- of SAML-respons en wordt doorgegeven aan Tableau.</p><p>Als auteur van de werkmap kunt u uw visualisatie zo instellen dat de data worden gefilterd op basis van een opgegeven regio. In dat filter kunt u de volgende berekening gebruiken.</p><pre xml:space="preserve">[Region] = USERATTRIBUTE("Region")</pre><p>Wanneer Gebruiker2 uit de regio West de ingesloten visualisatie bekijkt, toont Tableau alleen de juiste data voor de regio West.</p></td></tr><tr><td>Opmerkingen</td><td>U kunt de functie <code>USERATTRIBUTEINCLUDES</code> gebruiken als u verwacht dat <code>&lt;'attribute_name'&gt;</code> meerdere waarden retourneert.</td></tr></tbody></table>

### USERATTRIBUTEINCLUDES

**Opmerking**: Raadpleeg [Functies voor gebruikerskenmerken gebruiken om toegang tot data te beheren en aan te passen](#user_attributes) voordat u deze functie gebruikt. Zie [Verificatie en ingesloten weergaven](https://help.tableau.com/current/api/embedding_api/nl-nl/docs/embedding_api_auth.html) in de Help-functie bij de Embedding API v3, Tableau Cloud [OIDC](https://help.tableau.com/current/online/nl-nl/openid_auth_server_config.htm#user_attributes) - of [SAML](https://help.tableau.com/current/online/nl-nl/saml_config_site.htm#user_attributes)\-onderwerpen, of Tableau Server [OIDC](https://help.tableau.com/current/server/nl-nl/openid_auth_requirements.htm#user_attributes)\- of [SAML](https://help.tableau.com/current/server/nl-nl/config_saml.htm#user_attributes)\-onderwerpen voor meer informatie, afhankelijk van uw workflow.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxis</td><td><code>USERATTRIBUTEINCLUDES('attribute_name', 'expected_value')</code></td></tr><tr><td>Uitvoer</td><td>Booleaanse waarde</td></tr><tr><td>Definitie</td><td><p>Retourneert <code>TRUE</code> als beide volgende beweringen waar zijn:</p><ul><li><code>&lt;'attribute_name'&gt;</code> maakt deel uit van de JWT-respons (via een verbonden app, UAT of OIDC-claim) of van de SAML XML-respons die aan Tableau wordt doorgegeven.</li><li>een van de waarden voor <code>&lt;'attribute_name'&gt;</code> is gelijk aan <code>&lt;'expected_value'&gt;</code>.</li></ul><p>Zo niet, dan wordt <code>FALSE</code> geretourneerd.</p></td></tr><tr><td>Voorbeeld</td><td><p>Stel dat 'Regio' het gebruikerskenmerk is dat is opgenomen in de JWT- of SAML-respons en wordt doorgegeven aan Tableau.</p><p>Als auteur van de werkmap kunt u uw visualisatie zo instellen dat de data worden gefilterd op basis van een opgegeven regio. In dat filter kunt u de volgende berekening gebruiken.</p><pre xml:space="preserve">USERATTRIBUTEINCLUDES('Region', [Region])</pre><p>Als Gebruiker2 uit de regio West toegang krijgt tot de ingesloten visualisatie, controleert Tableau of het gebruikerskenmerk Regio overeenkomt met een van de veldwaarden [Regio]. Als dit waar is, toont de visualisatie de juiste data.</p><p>Wanneer Gebruiker3 uit de regio Noord dezelfde visualisatie opent, kan deze geen data zien omdat er geen overeenkomst is met de veldwaarden van [Regio].</p></td></tr></tbody></table>

## Een gebruikersberekening maken

Gebruikersberekeningen werken rechtstreeks met de gebruikers en groepen die u hebt ingesteld in Tableau Server of Tableau Cloud. U kunt gebruikersberekeningen maken en deze gebruiken als filters, zodat gebruikers alleen de data zien die voor hen relevant zijn.

Als u bijvoorbeeld een kaart hebt die er ongeveer zo uitziet, met verkoopdata voor 48 Amerikaanse staten, kunt u een gebruikersberekening maken om alleen de delen van de kaart weer te geven die relevant zijn voor elke gebruiker, zoals data die relevant zijn voor een regionale manager versus data die relevant zijn voor een nationale manager. (Een nationale manager zou data voor het hele land moeten kunnen zien, terwijl regionale managers alleen data zouden moeten kunnen zien voor de regio die ze beheren.)

Wanneer de nationale manager is ingelogd, ziet deze de volgende visualisatie:

![Een ingevulde kaart van de Verenigde Staten toont de totale omzet per regio.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/userfunctions1.png)

Wanneer de regiomanager voor het westen is ingelogd, ziet deze alleen de verkopen voor diens eigen regio:

![Een kleurgecodeerde kaart van het westen van de Verenigde Staten, waarbij Californië opvalt vanwege het hoogste verkoopvolume.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/userfunctions2.png)

Volg de onderstaande stappen om een gebruikersfunctie te maken die vergelijkbaar is met dit voorbeeld.

### Voordat u begint

Om dit voorbeeld te kunnen volgen, moet u toegang hebben tot Tableau Server of Tableau Cloud. U moet ook een server- of sitebeheerder zijn.

### Stap 1: de gebruikers en groepen maken

1. Aanmelden bij Tableau Server of Tableau Cloud.
2. Voeg de volgende gebruikers toe in Tableau Server of Tableau Cloud:
    
    - Sadie Pawthorne
    - Chuck Magee
    - Fred Suzuki
    - Roxanne Rodriguez
    
    Zie [Gebruikers toevoegen aan een site](http://onlinehelp.tableau.com/current/server/nl-nl/sites_addusers.htm) in de Tableau Server Help voor meer informatie.
3. Maak een nieuwe groep aan met de naam **Nationale Managers**.
    
    Zie [Een lokale groep maken](http://onlinehelp.tableau.com/current/server/nl-nl/groups_create_local.htm) in de Tableau Server Help voor meer informatie.
4. Voeg uzelf toe aan de groep Nationale Managers.
    
    Zie [Gebruikers toevoegen aan een groep](http://onlinehelp.tableau.com/current/server/nl-nl/users_add_group.htm) in de Tableau Server Help voor meer informatie.

### Stap 2: de visualisatie maken

1. Open Tableau Desktop en maak verbinding met de databron **Voorbeeld: Superstore** die bij Tableau wordt geleverd.
2. Klik in de linkerbenedenhoek van de werkruimte op het tabblad Databron.
3. Sleep op de pagina Databron vanuit het deelvenster Verbindingen aan de linkerkant het werkblad Personen naar het joingebied.
4. Klik op het pictogram 'Join' en selecteer Links.
    
    ![Een linker-join maken.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/user_functions1.gif)
5. Navigeer naar een nieuw werkblad.
6. Dubbelklik in het deelvenster **Data**, onder Dimensies, op Staat.
    
    Er wordt een kaartweergave gemaakt.
7. Sleep in het deelvenster **Data**, onder Meetwaarden, de optie Verkoop naar Kleur op de kaart Markeringen.
8. Selecteer het veld Lengtegraad in de container Kolommen en houd Control (Command op Mac) op uw toetsenbord ingedrukt om het te kopiëren. Sleep de kopie naar de rechterkant van het origineel in de container Kolommen.
    
    ![Een kaart met een dubbele as maken in Tableau.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/user_functions2.gif)
9. Klik op het tweede (onderste) tabblad **Lengtegraad** op de kaart Markeringen.
10. Sleep in het deelvenster **Data** Regio naar Kleur op de kaart Markeringen.
    
    De kaartweergave aan de rechterkant wordt bijgewerkt met nieuwe kleuren.
    
    ![Een kaartweergave met het nieuwe kleurenpalet toegepast.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/user_functions3.png)
11. Klik op de kaart Markeringen op de vervolgkeuzelijst Markeringstype en selecteer **Kaart**.
    
    ![De kaart Markeringen met geselecteerde kaart.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/user_functions4.png)
12. Klik op de kaart Markeringen op **Kleur** en pas onder Opaciteit de schuifregelaar aan naar 50%.
13. Klik op het eerste tabblad **Lengtegraad** op de kaart Markeringen.
14. Klik op de kaart Markeringen op Kleur \> Kleuren bewerkenen selecteer vervolgens **Grijs** uit de vervolgkeuzelijst met kleurenpaletten.
    
    De kaartweergave aan de linkerkant wordt bijgewerkt.
    
    ![Een kaartweergave met het nieuwe kleurenpalet toegepast.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/user_functions5.png)
15. Klik op de container Kolommen met de rechtermuisknop op het veld **Lengtegraad** aan de rechterkant en selecteer Dubbele as.
    
    ![Het menu Kolommen met Dubbele as geselecteerd.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/user_functions7.png)

De kaart ziet er als volgt uit:

![Een kaartweergave met de nieuwe kolommen toegepast.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/user_functions6.png)

### Stap 3: de gebruikersberekening maken

1. Selecteer Analyse \> Berekend veld maken.
2. Doe het volgende in de berekeningseditor die wordt geopend:

- Geef het berekende veld de naam: Gebruikersfilter.
- Voer de volgende formule in:
    
    `[Regional Manager] = USERNAME() OR ISMEMBEROF("National Managers")`
    
    Met deze berekening wordt gecontroleerd of een persoon is opgenomen in het veld Regio (Personen) of dat een persoon is opgenomen in de groep Nationale managers. Als dat zo is, wordt ‘true’ geretourneerd.
- Klik op OK als u klaar bent.

De nieuwe gebruikersberekening wordt getoond onder Dimensies in het deelvenster Data. Net als uw andere velden kunt u deze in een of meer visualisaties gebruiken.

### Stap 4: de gebruikersberekening aan de container Filters toevoegen

1. Sleep Gebruikersfilter in het deelvenster Data onder Dimensies naar de container Filters.
2. Selecteer in het dialoogvenster Filter dat wordt geopend True en klik vervolgens op OK.
    
    **Opmerking**: als u niet bent aangemeld bij Tableau Server of Tableau Cloud, is de optie ‘True’ niet zichtbaar. Meld u in Tableau Desktop aan bij Tableau Server of Tableau Cloud om deze optie te selecteren. Zie [Aanmelden bij Tableau Server of Tableau Cloud vanuit Tableau Desktop](https://help.tableau.com/current/pro/desktop/nl-nl/sign_in_server.htm) voor meer informatie.

### Stap 5: de tabelberekening testen

1. Klik in Tableau Desktop in de rechterbenedenhoek van de werkruimte op de vervolgkeuzelijst Filteren als gebruiker en wijzig de gebruiker in Sadie Pawthorne.
    
    De kaart wordt bijgewerkt en toont nu alleen het westelijke deel van de Verenigde Staten, omdat Sadie in het werkblad Personen aan dat deel is toegewezen.
2. Selecteer opnieuw de vervolgkeuzelijst Filter als gebruiker en wijzig de gebruiker in Roxanne Rodriguez.
    
    De kaart wordt bijgewerkt en toont nu alleen de centrale regio van de Verenigde Staten, omdat Roxanne in het werkblad Personen aan de centrale regio is toegewezen.
3. Selecteer opnieuw de vervolgkeuzelijst Filter als gebruiker en wijzig de gebruiker in Chuck Magee.
    
    De kaart wordt bijgewerkt en toont nu alleen het oostelijke deel van de Verenigde Staten, omdat Chuck in het werkblad Personen aan dat oostelijke deel is toegewezen.
4. Selecteer opnieuw de vervolgkeuzelijst Filter als gebruiker en wijzig de gebruiker in Fred Suzuki.
    
    De kaart wordt bijgewerkt en toont nu alleen de zuidelijke regio van de Verenigde Staten, omdat Fred in het werkblad Personen aan die regio is toegewezen.
5. Selecteer nogmaals de vervolgkeuzelijst Filter als gebruiker en wijzig de gebruiker weer in uzelf.
    
    De kaart wordt bijgewerkt en toont alle data, omdat u deel uitmaakt van de groep Nationale Managers op de server.

Dit gedrag blijft bestaan wanneer u de weergave publiceert naar Tableau Server of Tableau Cloud. Gebruikers die niet zijn opgenomen in de groep Nationale managers of in het werkblad Personen in de databron Voorbeeld Superstore staan, zien alleen een lege visualisatie.

## Zie ook

[Functies in Tableau](https://help.tableau.com/current/pro/desktop/nl-nl/functions.htm)

[Tableau-functies (op categorie)](https://help.tableau.com/current/pro/desktop/nl-nl/functions_all_categories.htm)

[Tableau-functies (alfabetische lijst)](https://help.tableau.com/current/pro/desktop/nl-nl/functions_all_alphabetical.htm)