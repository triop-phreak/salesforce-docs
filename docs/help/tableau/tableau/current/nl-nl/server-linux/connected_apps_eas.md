---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3df32ab8bb7d15ebd49f8d5ee23ed361a44abfadee67ca70f0c28ed02613199c
title: Verbonden apps configureren met OAuth 2.0-vertrouwensrelatie
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/connected_apps_eas.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/connected_apps_eas.htm
source_site: help.tableau.com
content_type: documentation
content_hash: da49df5603d3bf1e6d6305fc4b0a2c66385297deb12b49f399631c8d30e387bc
description: Configure connected apps with OAuth 2.0 trust by registering an external authorization server.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Verbonden apps configureren met OAuth 2.0-vertrouwensrelatie

Als een Tableau Server\-beheerder kunt u een of meer externe autorisatieservers (EAS's) registreren om een vertrouwensrelatie tot stand te brengen tussen uw Tableau Server en de EAS die het OAuth 2.0-standaardprotocol gebruikt.

**Belangrijk:**

- Sommige procedures in dit onderwerp vereisen configuratie met software en services van derden. We hebben ons uiterste best gedaan om de procedures voor het inschakelen van de EAS-functie op Tableau Server te verifiëren. Software en services van derden kunnen echter veranderen of uw organisatie kan veranderen. Als u problemen tegenkomt, raadpleegt u de documentatie van derden voor autoritatieve configuratiedetails en ondersteuning.
- Om insluiting via EAS mogelijk te maken moet Tableau Server worden geconfigureerd voor het gebruik van SSL voor HTTP-verkeer.
- Om ervoor te zorgen dat het sessietoken geldig is, moeten de klokken van de externe toepassing en de server die de externe toepassing host, worden ingesteld op Coordinated Universal Time (UTC). Als een van beide klokken een andere standaard gebruikt, wordt de verbonden app niet vertrouwd.

## Hoe met Tableau-verbonden apps werken met OAuth 2.0-vertrouwensrelatie

De vertrouwensrelatie tussen uw Tableau Server\-site en externe toepassingen wordt vastgesteld en geverifieerd via een verificatietoken in de JSON Web Token (JWT)-standaard.

Wanneer ingesloten Tableau-inhoud in uw externe toepassing wordt geladen, wordt Authorization Code Flow, oftewel OAuth-flow gebruikt. Nadat gebruikers zich hebben aangemeld bij de IdP, worden ze automatisch aangemeld bij Tableau Server. Volg de onderstaande stappen om uw EAS te registreren bij Tableau Server .

### Belangrijkste onderdelen van een verbonden app

De volgende onderdelen van verbonden apps werken samen met de JWT in uw externe toepassing om gebruikers te verifiëren en ingesloten inhoud weer te geven.

- **EAS (externe autorisatieserver):** de server, doorgaans uw IdP, die fungeert als interface tussen de gebruiker en de externe toepassing. De server verifieert en autoriseert gebruikerstoegang tot de beveiligde Tableau-inhoud.
- **Uitgever-URL:** de URL die de EAS-instantie op unieke wijze identificeert.

### Workflow van verbonden app

#### Workflows insluiten

Het onderstaande diagram laat zien hoe verificatie tussen uw EAS (externe autorisatieserver), externe toepassing (webserver en webpagina) en de met Tableau verbonden app werkt.

![](/tableau/current/nl-nl/server-linux/nl-nl/Img/connectedapp_how_EAS.png)

1. **Gebruiker bezoekt de webpagina:** wanneer een gebruiker de ingesloten inhoud op een webpagina bezoekt, stuurt de webpagina een GET-verzoek naar de externe toepassing.
2. **Externe toepassing stuurt verzoek door naar EAS:** de externe toepassing reageert met een webpagina die doorverwijst naar de EAS (externe autorisatieserver).
3. **Gebruiker verifieert met EAS:** de gebruiker verifieert en autoriseert via de EAS.
4. **EAS reageert op webpagina met autorisatiecode:** de EAS reageert op de pagina met een autorisatiecode en de gebruiker wordt teruggeleid naar de webpagina.
5. **EAS converteert autorisatiecode naar JWT:** de webpagina roept de EAS aan om de autorisatiecode om te zetten in een JWT dat de webpagina in de URL van de ingesloten inhoud plaatst.
6. **Webpagina vraagt inhoud op van Tableau:** de webpagina laadt het iFrame en stuurt een GET-verzoek naar Tableau.
7. **Tableau valideert het token:** Tableau valideert het JWT in de URL met de handtekening en reageert met de inhoud, waarbij de in het JWT gedefinieerde insluitingsscopes worden gerespecteerd.

## Een verbonden app maken

### Stap 1: Voordat u begint

Om een EAS bij Tableau Server\- te registreren hebt u een geconfigureerde EAS nodig. Bovendien moet de EAS een geldige JSON Web Token (JWT) sturen met de geregistreerde claims en header die in de onderstaande tabel zijn vermeld.

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Claim</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Naam</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Beschrijving of vereiste waarde</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>kid</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Sleutel-ID</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Vereist (in header). Een unieke sleutel-ID van de identiteitsprovider.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>iss</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Uitgever</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Verplicht (in header of als claim). Unieke uitgever-URIdie de vertrouwde verbonden app en de ondertekeningssleutel identificeert.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>alg</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Algoritme</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Vereist (in header). JWT-ondertekeningsalgoritme. Ondersteunde algoritmenamen worden vermeld op de pagina <a href="https://www.javadoc.io/doc/com.nimbusds/nimbus-jose-jwt/2.21/com/nimbusds/jose/JWSAlgorithm.html" target="_blank">Klasse JWSAlgoritme</a> in de javadoc.io-documentatie. Het ondertekeningsalgoritme kan worden geconfigureerd met de opdracht <a href="https://help.tableau.com/current/server-linux/nl-nl/cli_configuration-set_tsm.htm#eas_algorithms" class="xref">vizportal.oauth.external_authorization_server.blocklisted_jws_algorithms</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>sub</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Onderwerp</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Gebruikersnaam  van de geverifieerde <span class="mc-variable Variables.ProductName variable">Tableau Server</span>-gebruiker.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>aud</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Doelgroep</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Waarde moet zijn: <code>tableau</code></p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>exp</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Vervaltijd</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Een geldige JWT mag niet vervallen zijn. De vervaltijd (in UTC) van de JWT moet binnen de geconfigureerde maximale geldigheidsduur liggen. De maximale geldigheidsperiode kan worden geconfigureerd met de opdracht <a href="https://help.tableau.com/current/server-linux/nl-nl/cli_configuration-set_tsm.htm#eas_max_expiration_period" class="xref">vizportal.oauth.external_authorization_server.max_expiration_period_in_minutes</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>jti</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">JWT-ID</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">De JWT-ID-claim biedt een unieke ID voor de JWT en is hoofdlettergevoelig.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>scp</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Scope</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Voor <i>workflows insluiten</i> zijn de ondersteunde waarden onder meer:</p><p><code>tableau:views:embed</code><br><code>tableau:views:embed_authoring</code> (toegevoegd in Tableau Server 2022.3)<br><code>tableau:metrics:embed</code> (buiten gebruik gesteld in Tableau Server 2023.3)<br><code>tableau:ask_data:embed</code> (toegevoegd in Tableau Server 2023.1.buiten gebruik gesteld in Tableau Server 2024.2)</p><p><b>Opmerkingen:</b></p><ul><li>Waarden moeten worden doorgegeven als lijsttype.</li><li>Voor <code>tableau:views:embed</code>, respecteert de scope de gebruikersmachtigingen die al in <span class="mc-variable Variables.ProductName variable">Tableau Server</span> zijn geconfigureerd, en stelt gebruikers in staat om te communiceren met de tools in de ingesloten weergave, mits beschikbaar in de oorspronkelijke weergave.</li><li>We raden aan dat de insluitcode de werkbalkparameter uitsluit. Zie <a href="#known_issues" class="xref">Bekende problemen (alleen workflows insluiten)</a> hieronder voor meer informatie.</li></ul><p>Zie <i>REST API-autorisatieworkflows</i> voor <a href="https://help.tableau.com/current/server-linux/nl-nl/connected_apps_scopes.htm#scopes" class="xref">REST API-methoden die JWT-autorisatie ondersteunen</a>.</p><p>Voor <i>Metadata-API-workflows die de REST API voor verificatie gebruiken</i> is de enige ondersteunde scope <code>tableau:content:read</code>.</p><p>Voor <i>VizQL Data Service-workflows die de REST API voor verificatie gebruiken</i> is <code>tableau:viz_data_service:read</code> de enige ondersteunde scope.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>https://tableau.com/groups</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Lidmaatschap van dynamische groep</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Alleen voor <i>workflows insluiten</i>.<p>De waarde moet overeenkomen met de naam van een of meer groepen in Tableau Server. Zie <a href="https://help.tableau.com/current/server-linux/nl-nl/groups_create_local.htm#assertions" class="xref">Lidmaatschap van een dynamische groep met behulp van asserties</a> voor meer informatie.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">(Gebruikerskenmerken)</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">(Gebruikersgedefinieerde waarden)</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>Alleen voor <i>workflows insluiten</i>.</p><p>Vanaf Tableau Server 2025.1 kunt  u gebruikerskenmerken in de JWT opnemen. Wanneer functies voor gebruikerskenmerken vervolgens worden gebruikt in ingesloten inhoud, controleert Tableau de context van de geverifieerde gebruiker en bepaalt welke data tijdens runtime kunnen worden weergegeven.</p><p><b>Opmerkingen:</b></p><ul><li><p>Raadpleeg de Help van <a href="https://help.tableau.com/current/api/embedding_api/nl-nl/docs/embedding_api_user_attributes.html#known-issues" target="_blank">Tableau Embedding API v3</a> voor <i>bekende problemen</i> en <i>beperkingen</i> die van invloed kunnen zijn op de workflow.</p></li><li>Het gebruikerskenmerk werkt alleen als 1) u de gebruikerskenmerkfunctie inschakelt via de methode <a href="https://help.tableau.com/current/api/rest_api/nl-nl/REST/rest_api_ref_site.htm#update_embedding_settings_for_site" target="_blank">Insluitingsinstellingen voor een site bijwerken</a> met behulp van Tableau REST API en desgewenst de TSM-optie <a href="https://help.tableau.com/current/server/nl-nl/cli_configuration-set_tsm.htm#uaf" target="_blank">features.VizDataServiceClientEnable</a> inschakelt, en 2) de auteur van de inhoud een <a href="https://help.tableau.com/current/pro/desktop/nl-nl/functions_functions_user.htm#user_attributes" target="_blank">gebruikerskenmerkfunctie</a> maakt.</li><li>Gebruikerskenmerken zijn hoofdlettergevoelig.</li></ul></td></tr></tbody></table>

**Opmerking:** de bovenstaande JWT-claims zijn gedocumenteerd in de sectie [Geregistreerde claimnamen](https://datatracker.ietf.org/doc/html/rfc7519#section-4.1) in de documentatie die wordt gedistribueerd door de Internet Engineering Task Force (IETF)-organisatie.

### Stap 2: Registreer uw EAS bij Tableau Server

Door uw EAS te registreren bij Tableau Server brengt u een vertrouwensrelatie tot stand tussen de EAS en Tableau Server\-. Dit betekent dat wanneer gebruikers toegang krijgen tot Tableau-inhoud die is ingesloten in uw externe toepassing, ze worden omgeleid om zich te verifiëren bij de IdP. De EAS genereert de verificatietoken, dat aan Tableau Server wordt doorgegeven voor verificatie. Nadat de vertrouwensrelatie is geverifieerd, krijgen gebruikers toegang tot de ingesloten inhoud.

**Opmerking:** sommige EAS ondersteunen de optie om een toestemmingsdialoogvenster weer te geven waarin gebruikers om goedkeuring wordt gevraagd voor toegang door de toepassing tot Tableau-inhoud. Om de beste ervaring voor uw gebruikers te garanderen raden we u aan uw EAS zodanig te configureren dat deze namens gebruikers automatisch instemt met het verzoek van de externe toepassing.

#### EAS op siteniveau

Vanaf Tableau Server 2024.2 kunt u EAS op siteniveau configureren. Om een EAS op siteniveau te registreren moeten verbonden apps zijn ingeschakeld in Tableau Server Manager (TSM).

Er zijn twee manieren waarop u serverbrede EAS kunt registreren: via de TSM-webgebruikersinterface of via TSM-CLI.

Na registratie van de EAS is de tot stand gebrachte vertrouwensrelatie van toepassing op alle sites op Tableau Server.

### Optie 1: TSM-webinterface gebruiken

1. Meld u als Tableau Server-beheerder aan bij de webinterface van Tableau Services Manager (TSM). Zie [Aanmelden bij webgebruikersinterface van Tableau Services Manager](https://help.tableau.com/current/server-linux/nl-nl/sign_in_tsm.htm#sign-in-to-the-tsm-web-ui) voor meer informatie.
2. Voer _een_ van de volgende handelingen uit:
    
    - In Tableau Server 2024.2 en hoger gaat u naar de pagina Gebruikersidentiteit en toegang > tabblad Verbonden apps.
    - In Tableau Server 2023.3 en eerder gaat u naar de pagina Gebruikersidentiteit en toegang > tabblad Autorisatieserver.
3. Voer _een_ van de volgende handelingen uit:
    - In Tableau Server 2024.2 en later:
        
        1. Schakel het selectievakje Verbonden apps inschakelen in.
        2. Schakel het tweede keuzerondje Verbonden apps toestaan (configureren op siteniveau) en serverbrede OAuth 2.0-vertrouwensrelatie toestaan (hieronder configureren) in.
        3. Plak de uitgever-URL van de EAS in het tekstvak Uitgever-URL.
        4. Klik op de knop Lopende wijzigingen opslaan.
            
            ![](/tableau/current/nl-nl/server-linux/nl-nl/Img/connectedapp_eas_register_new.png)
    - In Tableau Server 2023.3 en eerder:
        
        1. Schakel het selectievakje OAuth-toegang inschakelen voor ingesloten inhoud in.
        2. Plak de uitgever-URL van de EAS in het tekstvak Uitgever-URL.
        3. Klik op de knop Lopende wijzigingen opslaan.
            
            ![Registreer een extern autorisatieserverformulier.](/tableau/current/nl-nl/server-linux/nl-nl/Img/connectedapp_eas_register.png)
4. Wanneer u klaar bent, doet u het volgende:
    1. Klik rechtsboven op de pagina op de knop Lopende wijzigingen.
    2. Klik in de rechterbenedenhoek van de pagina op de knop Wijzigingen toepassen en opnieuw opstarten om Tableau Server te stoppen en opnieuw te starten.
        
        ![Een lijst met externe configuratiewijzigingen die nog moeten worden goedgekeurd, met de optie om de wijzigingen toe te passen of te negeren.](/tableau/current/nl-nl/server-linux/nl-nl/Img/connectedapp_eas_save.png)

### Optie 2: TSM-CLI gebruiken

1. Open een opdrachtprompt als beheerder op het eerste knooppunt (waarop TSM is geïnstalleerd) in het cluster.
2. Voer de volgende opdrachten uit:
    
    tsm configuration set -k vizportal.oauth.external\_authorization.enabled -v true
    tsm configuration set -k vizportal.oauth.external\_authorization\_server.issuer -v "<issuer\_url\_of\_EAS>"
    tsm restart

Vanaf Tableau Server 2024.2 kunt u voor een site een of meer EAS's registreren. Na registratie van de EAS op siteniveau geldt de tot stand gebrachte vertrouwensrelatie alleen voor de site.

**Opmerking:** een vereiste voor het configureren van EAS op siteniveau is dat in TSM verbonden apps zijn ingeschakeld.

### Stap 1: Verbonden apps inschakelen

1. Meld u als Tableau Server-beheerder aan bij de webinterface van Tableau Services Manager (TSM). Zie [Aanmelden bij webgebruikersinterface van Tableau Services Manager](https://help.tableau.com/current/server-linux/nl-nl/sign_in_tsm.htm#sign-in-to-the-tsm-web-ui) voor meer informatie.
2. Ga naar de pagina Gebruikersidentiteit en -toegang > tabblad Verbonden apps.
3. Schakel het selectievakje Verbonden apps inschakelen in.
4. Voer _een_ van de volgende handelingen uit:
    
    - Selecteer het eerste keuzerondje Verbonden apps toestaan (configureren op siteniveau) om registratie van EAS's alleen op siteniveau mogelijk te maken.
        
        ![](/tableau/current/nl-nl/server-linux/nl-nl/Img/connectedapp_eas_register_radio.png)
    - (Standaard) Schakel het tweede keuzerondje Verbonden apps toestaan (configureren op siteniveau) en serverbrede OAuth 2.0-vertrouwensrelatie (hieronder configureren) in om het registreren van EAS's zowel op siteniveau als serverbreed mogelijk te maken. Als u deze optie kiest, zorg er dan voor dat de uitgevers-URL die op siteniveau is opgegeven, verschilt van de serverbrede uitgevers-URL.
        
        ![](/tableau/current/nl-nl/server-linux/nl-nl/Img/connectedapp_eas_register_radio_default.png)
5. Klik op de knop Lopende wijzigingen opslaan.
6. Wanneer u klaar bent, doet u het volgende:
    1. Klik rechtsboven op de pagina op de knop Lopende wijzigingen.
    2. Klik in de rechterbenedenhoek van de pagina op de knop Wijzigingen toepassen en opnieuw opstarten om Tableau Server te stoppen en opnieuw te starten.

### Stap 2: Registreer de EAS

1. Meld u als Tableau Server-beheerder aan bij Tableau Server.
2. Selecteer in het linkerdeelvenster Instellingen > Verbonden apps.
3. Klik op de vervolgkeuzepijl Nieuwe verbonden app en selecteer OAuth 2.0-vertrouwensrelatie.
4. Doe in het dialoogvenster Verbonden app maken het volgende:  
    1. Voer in het tekstvak Naam een naam voor de verbonden app in.
    2. Plak de uitgever-URL van de EAS in het tekstvak Uitgever-URL.
    3. Selecteer Verbonden app inschakelen. Om veiligheidsredenen wordt een verbonden app bij het maken standaard uitgeschakeld.
    4. Wanneer u klaar bent, klikt u op de knop Maken.
    ![](/tableau/current/nl-nl/server-linux/nl-nl/Img/connectedapp_create_eas.png)
5. Nadat de verbonden app is gemaakt, kopieert u de site-ID van de verbonden app. De site-ID wordt gebruikt voor de aud-claim (doelgroep) van JWT, zoals beschreven in stap 1 hierboven.
    
    ![Data van de externe autorisatieserver, met een knop om de site-ID te kopiëren.](/tableau/current/nl-nl/server-linux/nl-nl/Img/connectedapp_eas_button_luid.png)

### Stap 3: Volgende stappen

#### Workflows insluiten

Als u na het configureren van Tableau Server\- uw EAS wilt gebruiken, moet u insluitcode aan uw externe toepassing toevoegen. Zorg ervoor dat u de geldige JWT die door uw EAS is gegenereerd, opneemt in de webcomponent die uw externe toepassing aanroept, zoals beschreven in stap 1.

Zie de volgende onderwerpen voor meer informatie over het insluiten van Tableau-inhoud:

- Tableau-inhoud insluiten met behulp van de [Tableau Embedding-API v3](https://help.tableau.com/current/api/embedding_api/nl-nl/index.html).
- Zie [Datatoegang aanpassen en beheren](https://help.tableau.com/current/api/embedding_api/nl-nl/docs/embedding_api_user_attributes.html) in de Tableau Embedding API v3 voor gebruikerskenmerken voor op kenmerken gebaseerde toegangscontrole (ABAC), toegang op aanvraag en lidmaatschap van een dynamische groep.
- Statistieken insluiten, zie het onderwerp [Statistieken insluiten in webpagina's](https://help.tableau.com/current/pro/desktop/nl-nl/embed_metrics.htm) in de Tableau Help. (In Tableau Server 2023.3 heeft Tableau de mogelijkheid om statistieken in te sluiten buiten gebruik gesteld.)

**Opmerking:** Om ervoor te zorgen dat gebruikers zich succesvol kunnen verifiëren wanneer ze toegang krijgen tot ingesloten inhoud, moeten browsers worden geconfigureerd om cookies van externe partijen toe te staan.

##### Bepalen waar inhoud kan worden ingesloten met behulp van de toelatingslijst voor domeinen voor insluiting

Vanaf Tableau Server 2023.3 kunnen u en uw gebruikers met behulp van de methode Update Embedding Settings for Site in Tableau REST API bepalen of Tableau-inhoud zonder beperking kan worden ingesloten of beperkt moet worden tot bepaalde domeinen.

Standaard is de site-instelling `unrestrictedEmbedding` voor insluiten ingesteld op `true` om onbeperkte insluiting mogelijk te maken. Als alternatief kunnen u en uw gebruikers de instelling op `false` zetten en de domeinen opgeven waar Tableau-inhoud in externe toepassingen kan worden ingesloten met de parameter `allowList`.

Zie een of beide van de volgende items voor meer informatie:

- [Update de insluitingsinstellingen voor de site](https://help.tableau.com/current/api/rest_api/nl-nl/REST/rest_api_ref_site.htm#update_embedding_settings_for_site) in de Tableau REST API Help
- [Tableau-site-instelling voor insluiten](https://help.tableau.com/current/api/embedding_api/nl-nl/docs/embedding_api_site.html#about-tableau-site-settings-for-embedding) in de Tableau Embedding API v3 Help.

#### Voor REST API-autorisatieworkflows

Nadat de JWT is geconfigureerd, moet u de geldige JWT toevoegen aan het REST API-aanmeldingsverzoek voor geautoriseerde toegang. Zie [Toegangsbereiken voor verbonden apps](https://help.tableau.com/current/server-linux/nl-nl/connected_apps_scopes.htm) voor meer informatie.

#### Voor Tableau-metadata-API-workflows

Nadat de JWT is geconfigureerd, moet u de geldige JWT toevoegen aan het REST API-aanmeldingsverzoek. Zie [Toegangsbereiken voor verbonden apps](https://help.tableau.com/current/server-linux/nl-nl/connected_apps_scopes.htm) voor meer informatie.

#### Voor externe tokens voor SCIM-workflows

Nadat de JWT is geconfigureerd, moet u de SCIM-mogelijkheid hebben ingeschakeld. Zie [Verbonden apps configureren met OAuth 2.0-vertrouwensrelatie](#scim) voor meer informatie.

### Bekende problemen (alleen workflows insluiten)

Er zijn een aantal bekende problemen bij het gebruik van verbonden apps die in een toekomstige release zullen worden aangepakt.

- **Functies van de werkbalk:** Als bij ingesloten inhoud de werkbalkparameter is gedefinieerd, werken niet alle werkbalkfuncties. Om dit probleem te omzeilen, raden we u aan de werkbalkparameter te verbergen, zoals in het onderstaande voorbeeld.
    
    <tableau-viz id='tab-viz' src='https://<your\_server>/t/<your\_site>/...'
    	toolbar='hidden'>
    </tableau-viz>

- **Gepubliceerde databronnen:** Gepubliceerde databronnen die voor databasereferenties zijn ingesteld op Gebruiker vragen, worden niet weergegeven. Om dit probleem te omzeilen, raden we eigenaren van databronnen aan om in plaats daarvan hun databasereferenties in te sluiten.
- **Ingesloten weergaven op meerdere sites:** In Tableau Server 2023.1 en eerder veroorzaakt het schakelen tussen weergaven op verschillende sites in dezelfde browser fout 1008: Kan geheim voor verbonden app niet ophalen. Om dit probleem te omzeilen, kunt u upgraden naar Tableau Server 2023.3 of hoger.

### Problemen oplossen

Wanneer ingesloten inhoud niet wordt weergegeven in uw externe toepassing of de Tableau REST API-autorisatie mislukt, kunt u de ontwikkelaarstools van een browser gebruiken om foutcodes te inspecteren en te identificeren die mogelijk verband houden met de ingeschakelde EAS-functie op Tableau Server\-.

Raadpleeg de onderstaande tabel om de beschrijving van de foutcode en de mogelijke oplossing te bekijken.

<table style="width: 90%;margin-left: 0;margin-right: auto;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Foutcode</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Samenvatting</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Beschrijving</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Mogelijke oplossing of verklaring</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">5</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">SYSTEM_USER_NOT_FOUND</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Kan Tableau-gebruiker niet vinden</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><br>Om dit probleem op te lossen controleert u of de claimwaarde <code>sub</code> (onderwerp) in de JWT 'username' is voor de geverifieerde Tableau Server. Deze waarde is hoofdlettergevoelig.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">16</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">LOGIN_FAILED</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Inloggen is mislukt</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Deze fout wordt doorgaans veroorzaakt door een van de volgende problemen met claims in de JWT:<ul><li>De <code>exp</code> (vervaltijd) overschrijdt de standaard maximale geldigheidsperiode. Om dit probleem op te lossen bekijkt u <a href="https://help.tableau.com/current/server/nl-nl/connected_apps_eas.htm#jwt" target="_blank">geregistreerde claims</a> die zijn vereist voor een geldige JWT en controleert u of de juiste waarde is gebruikt. Om de maximale geldigheidsduur te wijzigen kunt u gebruikmaken van de opdracht <a href="https://help.tableau.com/current/server-linux/nl-nl/cli_configuration-set_tsm.htm#eas_max_expiration_period" class="xref">vizportal.oauth.external_authorization_server.max_expiration_period_in_minutes</a>.</li><li>De <code>sub</code> (onderwerp) belt een onbekende gebruiker. Om dit probleem op te lossen controleert u of de claim <code>sub</code> de 'username' is. Deze waarde is hoofdlettergevoelig.</li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">67</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">FEATURE_NOT_ENABLED</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">On-demand toegang wordt niet ondersteund</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">On-demand toegang is alleen beschikbaar via gelicentieerde Tableau Cloud-sites.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10081</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">COULD_NOT_RETRIEVE_IDP_METADATA</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Ontbrekend EAS-metadata-eindpunt</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Om dit probleem op te lossen controleert u of de EAS correct is geconfigureerd en of de juiste uitgever wordt aangeroepen.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10082</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">AUTHORIZATION_SERVER_ISSUER_NOT_SPECIFIED</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Ontbrekende uitgever</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Om dit probleem op te lossen controleert u of de juiste uitgever wordt aangeroepen. Om de URL van de uitgever te wijzigen kunt u de opdracht <a href="https://help.tableau.com/current/server-linux/nl-nl/cli_configuration-set_tsm.htm#eas_issuer" class="xref">vizportal.oauth.external_authorization_server.issuer</a> gebruiken.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10083</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BAD_JWT</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">JWT-header bevat problemen</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">De claims <code>kid</code> (geheim-ID) of <code>clientId</code> (uitgever) ontbreken in de JWT-header. Om dit probleem op te lossen zorgt u ervoor dat deze informatie wordt opgenomen.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10084</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">JWT_PARSE_ERROR</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">JWT bevat problemen</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Controleer het volgende om dit probleem op te lossen:<ul><li>De waarde <code>aud</code> (doelgroep) waarnaar in de JWT wordt verwezen, gebruikt de waarde 'tableau'. Deze waarde is hoofdlettergevoelig.</li><li>De <code>aud</code> (publiek) en <code>sub</code> (onderwerp) zijn in de JWT opgenomen.</li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10085</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">COULD_NOT_FETCH_JWT_KEYS</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">JWT kan de sleutels niet vinden</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Kan het geheim niet vinden.<p>Om dit probleem op te lossen controleert u of de juiste uitgever wordt aangeroepen. Om de URL van de uitgever te wijzigen kunt u de opdracht <a href="https://help.tableau.com/current/server-linux/nl-nl/cli_configuration-set_tsm.htm#eas_issuer" class="xref">vizportal.oauth.external_authorization_server.issuer</a> gebruiken.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10087</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BLOCKLISTED_JWS_ALGORITHM_USED_TO_SIGN</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Probleem met het JWT-ondertekeningsalgoritme</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Om het probleem op te lossen kunt u het ondertekeningsalgoritme verwijderen. Zie <a href="https://help.tableau.com/current/server-linux/nl-nl/cli_configuration-set_tsm.htm#eas_algorithms" class="xref">vizportal.oauth.external_authorization_server.blocklisted_jws_algorithms</a> voor meer informatie.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10088</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">RSA_KEY_SIZE_INVALID</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Probleem met JWT-ondertekeningsvereisten</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Om dit probleem op te lossen moet u bij de EAS of IdP verifiëren of de JWT is ondertekend met een RSA-sleutelgrootte van 2048.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10091</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">JTI_ALREADY_USED</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Unieke JWT&nbsp;vereist</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">De JWT wordt al gebruikt in het verificatieproces. Om dit probleem op te lossen moet de EAS of IdP een nieuwe JWT genereren.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10092</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">NOT_IN_DOMAIN_ALLOW_LIST</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Het domein van de ingesloten inhoud is niet gespecificeerd</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Om dit probleem op te lossen zorgt u ervoor dat de <code>unrestrictedEmbedding</code> is ingesteld op <code>true</code> en of de parameter <code>domainAllowlist</code> de domeinen omvat waarin Tableau-inhoud is ingesloten met behulp van de methode <a href="https://help.tableau.com/current/api/rest_api/nl-nl/REST/rest_api_ref_site.htm#embedding_settings_for_site" target="_blank">Insluitingsinstellingen voor de site bijwerken</a> in de Tableau REST API.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10094</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">MISSING_REQUIRED_JTI</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Ontbrekende JWT-ID</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Om dit probleem op te lossen controleert u of de <code>jti</code> (JWT-ID) is opgenomen in de JWT.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10096</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">JWT_EXPIRATION_EXCEEDS_CONFIGURED_EXPIRATION_PERIOD</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">De <code>exp</code> (vervaltijd) overschrijdt de standaard maximale geldigheidsperiode. Om dit probleem op te lossen bekijkt u <a href="https://help.tableau.com/current/server/nl-nl/connected_apps_eas.htm#jwt" target="_blank">geregistreerde claims</a> die zijn vereist voor een geldige JWT en controleert u of de juiste waarde is gebruikt. Om de maximale geldigheidsduur te wijzigen kunt u gebruikmaken van de opdracht <a href="https://help.tableau.com/current/server-linux/nl-nl/cli_configuration-set_tsm.htm#eas_max_expiration_period" class="xref">vizportal.oauth.external_authorization_server.max_expiration_period_in_minutes</a>. </td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10097</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">SCOPES_MALFORMED</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Problemen met scopeclaim</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Deze fout kan optreden wanneer de claim <code>scp</code> (scope) in de JWT ontbreekt of niet wordt doorgegeven als lijsttype. Om dit probleem op te lossen controleert u of <code>scp</code> in de JWT is opgenomen en doorgegeven als lijsttype. Voor hulp bij het oplossen van problemen met een JWT raadpleegt u <a href="https://jwt.io/" target="_blank">Debugger</a> op de auth0-site.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10098</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">JWT_UNSIGNED_OR_ENCRYPTED</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">JWT is niet ondertekend of versleuteld</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Tableau ondersteunt geen niet-ondertekende of niet-versleutelde JWT.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10099</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">SCOPES_MISSING_IN_JWT</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Claim voor ontbrekende scopes</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">De vereiste claim <code>scp</code> (scope) ontbreekt in de JWT. Om dit probleem op te lossen controleert u of <code>scp</code> in de JWT is opgenomen. Voor hulp bij het oplossen van problemen met een JWT raadpleegt u <a href="https://jwt.io/" target="_blank">Debugger</a> op de auth0-site.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10100</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">JTI_PERSISTENCE_FAILED</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Onverwachte JWT-ID-fout</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Er is een onverwachte fout opgetreden met de <code>jti</code> (JWT-ID). Om dit probleem op te lossen moet er een nieuwe JWT met een nieuwe <code>jti</code> worden gegenereerd.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">10103</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">JWT_MAX_SIZE_EXCEEDED</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">JWT overschrijdt de maximale grootte</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Deze fout kan optreden als de JWT-grootte meer is dan 8000 bytes. Om dit probleem op te lossen moet u ervoor zorgen dat alleen de noodzakelijke claims worden doorgegeven aan <span class="mc-variable Variables.ProductName variable">Tableau Server</span>.</td></tr></tbody></table>