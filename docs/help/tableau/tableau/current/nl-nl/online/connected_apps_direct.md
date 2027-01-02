---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3f4dae9db885f0a2e393d568e4eed8da1176b0e7812342966ad63f2102c12646
title: Verbonden apps configureren met directe vertrouwensrelatie
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/connected_apps_direct.md
canonical_url: https://help.tableau.com/current/online/nl-nl/connected_apps_direct.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 20f5b5955309c95f13620581e84e0f9b8e777aedd922ba53106c20068aff3f8a
description: Configure a connected app with direct trust using a secret and JWT for embedded content.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Verbonden apps configureren met directe vertrouwensrelatie

Vanaf begin januari 2022 maken met Tableau verbonden apps een naadloze en veilige verificatie-ervaring mogelijk door een expliciete vertrouwensrelatie tussen uw Tableau Cloud\-site en externe toepassingen.

**Opmerking:** wil een sessietoken geldig zijn, dan moeten de klokken van de externe toepassing en de server die de externe toepassing host, zijn ingesteld op Coordinated Universal Time (UTC). Als een van beide klokken een andere standaard gebruikt, wordt de verbonden app niet vertrouwd.

## Hoe met Tableau verbonden apps werken met directe vertrouwensrelatie

De vertrouwensrelatie tussen uw Tableau Cloud\-site en de externe toepassing worden tot stand gebracht en geverifieerd via een verificatietoken in de JSON Web Token (JWT)-standaard, die gebruikmaakt van een gedeeld geheim dat wordt verstrekt door de met Tableau verbonden app en is ondertekend door uw externe toepassing.

### Belangrijkste onderdelen van een verbonden app

De volgende onderdelen van verbonden apps werken samen met de JWT in uw externe toepassing om gebruikers te verifiëren en ingesloten inhoud weer te geven.

- **Geheimen:** geheimen zijn sleutels die worden gedeeld door Tableau en uw externe toepassing. Ze worden gebruikt in handtekeningen die de JWT vormen. Een geheim is vereist als u verbonden apps gebruikt voor het insluiten van verificatie of REST API-autorisatie. Geheimen kunnen in een verbonden app worden gemaakt, ze verlopen niet en blijven geldig totdat ze worden verwijderd.
- **Toelatingslijst van domeinen (alleen voor het insluiten van workflows):** u kunt in elke verbonden app een lijst met geaccepteerde domeinen opgeven. Tableau-inhoud die is ingesloten via een verbonden app, wordt alleen onder de opgegeven domeinen geaccepteerd. Hierdoor wordt inhoud weergegeven onder de domeinen die door uw bedrijf zijn beveiligd en goedgekeurd.
- **Toegangsniveau (alleen workflows insluiten):** door een verbonden app aan één project of aan alle projecten te koppelen kunt u opgeven welke inhoud via een verbonden app kan worden ingesloten. Als u één project opgeeft, kan alleen de inhoud van het geselecteerde project via de verbonden app worden ingesloten. Als u meerdere projecten wilt opgeven, moet u de Tableau REST API gebruiken.

### Workflow van verbonden app

#### Workflows insluiten

Het onderstaande diagram laat zien hoe verificatie tussen uw externe toepassing (webserver en webpagina) en de met Tableau verbonden app werkt.

![Een diagram dat de dataflow tussen een webpagina, een externe toepassing en Tableau aangeeft.](/tableau/current/nl-nl/online/nl-nl/Img/connectedapp_how.png)

1. **Gebruiker bezoekt de webpagina:** wanneer een gebruiker de ingesloten inhoud op een webpagina bezoekt, stuurt de webpagina een GET-verzoek naar uw externe toepassing om de HTML op die webpagina op te halen.
2. **Externe toepassing construeert een verificatietoken:** de externe toepassing construeert een JWT die een geheim van de verbonden app bevat (zie stap 3 hieronder voor aanvullende JWT-vereisten) en de scope van gebruikerstoegang voor de ingesloten inhoud. Het geheim wordt ondertekend door de externe toepassing en wordt in een latere stap gebruikt voor verificatie van de vertrouwensrelatie.
3. **Externe toepassing reageert met verificatietoken:** de externe toepassing reageert op de pagina met de JWT in de URL van de ingesloten inhoud die door de webpagina wordt aangeroepen.
4. **Webpagina vraagt om inhoud van Tableau**: bij de poging om de ingesloten inhoud te laden roept de webpagina de URL van de ingesloten inhoud aan, die een GET-verzoek naar Tableau verzendt.
5. **Tableau valideert het token:** Tableau ontvangt de JWT en verifieert de vertrouwensrelatie met de externe toepassing door de verbonden app en het gedeelde geheim te identificeren dat in de JWT wordt gebruikt. Vervolgens maakt Tableau een sessie voor de gebruiker. De sessie houdt niet alleen rekening met de insluitingsscopes die in de JWT zijn gedefinieerd, maar ook met de beperkingen die in de verbonden app zijn opgegeven, inclusief de geaccepteerde domeinen en projecten.
6. **Tableau retourneert de inhoud op basis van de beperkte insluitingscontext:** de ingesloten inhoud wordt alleen geladen als de pagina zich onder een geaccepteerd domein bevindt en de inhoud naar een geaccepteerd project wordt gepubliceerd (indien van toepassing). De geverifieerde gebruiker kan alleen communiceren met de ingesloten inhoud binnen de scope die in de JWT is gedefinieerd.

## Een verbonden app maken

### Stap 1: Maak een verbonden app

Maak een verbonden app van de instellingenpagina van Tableau Cloud.

1. Meld u als sitebeheerder aan bij Tableau Cloud.
2. Selecteer in het linkerdeelvenster Instellingen > Verbonden apps.
3. Selecteer de vervolgkeuzepijl van de knop Nieuwe verbonden app en selecteer Directe vertrouwensrelatie.
4. In het dialoogvenster Verbonden app maken doet u dat _een_ van de volgende dingen:
    - Voor _REST API-autorisatieworkflows (inclusief Metadata API-workflows die de REST API gebruiken voor verificatie)_ voert u in het tekstvak Naam van verbonden app een naam voor de verbonden app in en selecteert u de knop Maken.
        
        **Opmerking:** u kunt bij het configureren van een verbonden app voor REST API- en Tableau-metadata-API-autorisatie de opties Toegangsniveau en Toelatingslijst van domeinen negeren.
    - Voor _workflows insluiten_ doet u het volgende:
        1. Voer in het tekstvak Naam van verbonden app een naam voor de verbonden app in.
        2. Selecteer in het vervolgkeuzemenu Van toepassing op de optie Alle projecten of Slechts één project om te bepalen welke weergaven of statistieken kunnen worden ingesloten. Als u de optie Slechts één project selecteert, selecteert u het specifieke project waarop u zich wilt richten. Zie [Toegangsniveau (alleen workflows insluiten)](#projects) voor meer informatie over deze twee opties.
            
            **Opmerkingen:** 
            
            - In oktober 2023 (Tableau 2023.3) heeft Tableau de mogelijkheid om statistieken in te sluiten buiten gebruik gesteld.
            - In februari 2024 (Tableau 2024.1) kunt u meerdere projecten opgeven met behulp van de Tableau REST API. Zie de methoden [Verbonden app maken](https://help.tableau.com/current/api/rest_api/nl-nl/REST/rest_api_ref_connected_app.htm#create_connectedapp) en [Verbonden app bijwerken](https://help.tableau.com/current/api/rest_api/nl-nl/REST/rest_api_ref_connected_app.htm#update_connectedapp) methoden in de REST API Help voor meer informatie.
        3. Geef op de toelatingslijst van domeinen de domeinen op met behulp van de regels die worden beschreven in [Domeinnotatie](#domain_formatting) hieronder om te bepalen waar weergaven of statistieken kunnen worden ingesloten.
            
            **Belangrijk:** we raden u aan de toelatingslijst van domeinen te gebruiken als best practice voor beveiliging om ervoor te zorgen dat Tableau-inhoud alleen wordt ingesloten op locaties die u toestaat.
        4. Wanneer u klaar bent, selecteert u de knop Maken.
            
            ![Een formulier voor het maken van een verbonden app, waaronder velden voor de app-naam, het toegangsniveau en de domeintoelatingslijst.](/tableau/current/nl-nl/online/nl-nl/Img/connectedapp_create.png)
5. Selecteer de naam van de verbonden app, selecteer het menu Actie en selecteer Inschakelen. Om veiligheidsredenen wordt een verbonden app bij het maken standaard uitgeschakeld.
    
    ![Het dialoogvenster Verbonden apps inschakelen, bewerken of verwijderen.](/tableau/current/nl-nl/online/nl-nl/Img/connectedapp_action_menu.png)
6. Noteer de ID van de verbonden app, ook wel de client-ID genoemd, zodat u deze in stap 3 hieronder kunt gebruiken.
    
    ![Uw klant-ID en de knop Kopiëren.](/tableau/current/nl-nl/online/nl-nl/Img/connectedapp_clientid.png)

### Stap 2: Genereer een geheim

U kunt voor elke verbonden app in totaal twee geheimen genereren. Het tweede geheim kan worden gebruikt voor geheime rotatiedoeleinden ter bescherming tegen problemen als een geheim bekend is geworden.

1. Selecteer op de detailpagina van de verbonden app die u in stap 1 hebt gemaakt de knop Nieuw geheim genereren.
2. Noteer de geheim-ID en de waarde van het geheim die in stap 3 hieronder moet worden gebruikt.
    
    ![Gegenereerde datum, ID en waarde van een actie.](/tableau/current/nl-nl/online/nl-nl/Img/connectedapp_secret.png)

### Stap 3: Configureer de JWT

Nadat u een geheim hebt gegenereerd, wilt u ervoor zorgen dat uw externe toepassing een geldige JWT kan verzenden. JWT is een standaard die wordt gebruikt om informatie tussen twee partijen veilig over te dragen. De JWT wordt ondertekend door uw externe toepassing om veilig informatie naar Tableau Cloud te verzenden. De JWT verwijst naar de verbonden app, de gebruiker voor wie de sessie wordt gegenereerd en het toegangsniveau dat de gebruiker nodig heeft.

Een geldige JWT bevat de volgende informatie:

- ID van de verbonden app, ook wel de client-ID genoemd, uit stap 1
- Geheim-ID en waarde van het geheim gegenereerd in stap 2
- Geregistreerde claims en header:<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 126px;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 126px;"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Claim</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Naam</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Beschrijving of vereiste waarde</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>kid</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Geheim-ID</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Vereist (in header). De sleutel-ID van het geheim van de verbonden app.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>iss</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Uitgever</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Vereist (in header). Unieke uitgever-URI die de vertrouwde verbonden app en de ondertekeningssleutel identificeert.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>alg</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Algoritme</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Vereist (in header). JWT-ondertekeningsalgoritme. Alleen HS256 wordt ondersteund.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>sub</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Onderwerp</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Gebruikersnaam (e-mailadres) van de geverifieerde <span class="mc-variable Variables.ProductName variable">Tableau Cloud</span>-gebruiker.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>aud</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Doelgroep</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Waarde moet zijn: <code>tableau</code>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>exp</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Vervaltijd</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Een geldige JWT mag niet vervallen zijn. De vervaltijd (in UTC) van de JWT moet binnen de maximale geldigheidsduur liggen, namelijk 10 minuten.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>jti</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">JWT-ID</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Vereist als claim. De JWT-ID-claim biedt een unieke ID voor de JWT en is hoofdlettergevoelig.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>scp</code><p><b style="font-style: normal;">Belangrijk:</b> gebruik niet <code>scope</code>.</p></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Scope</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Voor <i>workflows insluiten</i> zijn de ondersteunde waarden onder meer:<p><code>tableau:views:embed</code><br><code>tableau:views:embed_authoring</code><br><code>tableau:metrics:embed</code> (buiten gebruik gesteld in oktober 2023 (Tableau 2023.3))<br><code>tableau:ask_data:embed</code>(buiten gebruik gesteld in februari 2024 (Tableau 2024.1))</p><p><b>Opmerkingen:</b></p><ul><li>Waarden moeten worden doorgegeven als lijsttype.</li><li>Voor <code>tableau:views:embed</code> en <code>tableau:views:embed_authoring</code> houdt de scope rekening met de gebruikersmachtigingen die al in <span class="mc-variable Variables.ProductName variable">Tableau Cloud</span> zijn geconfigureerd, en stelt gebruikers in staat om te communiceren met de tools in de ingesloten weergave, mits beschikbaar in de oorspronkelijke weergave.</li><li>We raden aan dat de insluitcode de werkbalkparameter uitsluit. Zie <a href="#known_issues" class="xref">Bekende problemen (alleen workflows insluiten)</a> hieronder voor meer informatie.</li></ul><p>Zie <i>REST API-autorisatieworkflows</i> voor <a href="https://help.tableau.com/current/online/nl-nl/connected_apps_scopes.htm#scopes" class="xref">REST API-methoden die JWT-autorisatie ondersteunen</a>.</p><p>Voor <i>Metadata-API-workflows die de REST API voor verificatie gebruiken</i> is de enige ondersteunde scope <code>tableau:content:read</code>.</p><p>Voor <i>VizQL Data Service-workflows die de REST API voor verificatie gebruiken</i> is <code>tableau:viz_data_service:read</code> de enige ondersteunde scope.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>https://tableau.com/oda</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">On-demand toegang - claim (mogelijkheid inschakelen)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Alleen voor <i>workflows insluiten</i>.<p>De waarde moet <code>true</code> zijn en er moeten een of meer Tableau Cloud-groepen worden opgegeven (zie volgende regel). Zie <a href="https://help.tableau.com/current/api/embedding_api/nl-nl/docs/embedding_api_user_attributes.html#on-demand-access-for-users" target="_blank">Toegang tot data aanpassen en beheren</a> in de Help van Tableau Embedding API v3 voor meer informatie, waaronder vereisten zoals de licentie voor het insluiten van analyses of op capaciteit gebaseerde Viewer-blokken.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="2"><code>https://tableau.com/groups</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">On-demand toegang - claim (groepsnaam opgeven)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Alleen voor <i>workflows insluiten</i>.<p>De waarde moet overeenkomen met de naam van een of meer groepen in Tableau Cloud. Zie <a href="https://help.tableau.com/current/api/embedding_api/nl-nl/docs/embedding_api_user_attributes.html#on-demand-access-for-users" target="_blank">Toegang tot data aanpassen en beheren</a> in de Help van Tableau Embedding API v3 voor meer informatie, waaronder vereisten zoals de licentie voor het insluiten van analyses of op capaciteit gebaseerde Viewer-blokken.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Lidmaatschap van dynamische groep</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Alleen voor <i>workflows insluiten</i>.<p>De waarde moet overeenkomen met de naam van een of meer groepen in Tableau Cloud. Zie <a href="https://help.tableau.com/current/online/nl-nl/to_add_users_groups.htm#assertions" class="xref">Lidmaatschap van een dynamische groep met behulp van asserties</a> voor meer informatie.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">(Gebruikerskenmerk)</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">(Gebruikersgedefinieerde waarden)</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Alleen voor <i>workflows insluiten</i>.<p> u gebruikerskenmerken in de JWT opnemen. Wanneer functies voor gebruikerskenmerken vervolgens worden gebruikt in ingesloten inhoud, controleert Tableau de context van de geverifieerde gebruiker en bepaalt welke data tijdens runtime kunnen worden weergegeven.</p><p><b>Opmerkingen:</b></p><ul><li><p>Raadpleeg de Help van <a href="https://help.tableau.com/current/api/embedding_api/nl-nl/docs/embedding_api_user_attributes.html#known-issues" target="_blank">Tableau Embedding API v3</a> voor <i>bekende problemen</i> en <i>beperkingen</i> die van invloed kunnen zijn op de workflow.</p></li><li><p>Het gebruikerskenmerk werkt alleen als 1) u de instelling <span class="uicontrol">Gebruikerstoegang beheren in verificatieworkflows</span> inschakelt en 2) de auteur van de inhoud een <a href="https://help.tableau.com/current/pro/desktop/nl-nl/functions_functions_user.htm#user_attributes" target="_blank">gebruikerskenmerkfunctie</a> maakt.</p></li><li>Gebruikerskenmerken zijn hoofdlettergevoelig.</li></ul></td></tr></tbody></table>

#### Voorbeelden van JWT's

Hier zijn voorbeelden van JWT's in zowel Java als Python. De Java- en Python-voorbeelden maken gebruik van respectievelijk de nimbus-jose-jwt-bibliotheek en de PyJWT-bibliotheek.

**Java**

import com.nimbusds.jose.\*;
import com.nimbusds.jose.crypto.\*;
import com.nimbusds.jwt.\*;

import java.util.\*;

...

String secret = "secretvalue";
	String kid = "connectedAppSecretId";
	String clientId = "connectedAppClientId";
	List<String> scopes = new
ArrayList<>(Arrays.asList("tableau:views:embed"));
	String username = "user@domain.com";
	JWSSigner signer = new MACSigner(secret);
	JWSHeader header = new
JWSHeader.Builder(JWSAlgorithm.HS256).keyID(kid).customParam("iss", clientId).build();
	JWTClaimsSet claimsSet = new JWTClaimsSet.Builder()
		.issuer(clientId)
		.expirationTime(new Date(new Date().getTime() + 60 \* 1000)) //expires in 1 minute
		.jwtID(UUID.randomUUID().toString())
		.audience("tableau")
		.subject("username")
		.claim("scp", scopes)
		.claim("https://tableau.com/oda", "true")
		.claim("https://tableau.com/groups", "Contractors", "Team C", "Group1", "Group2")
		.claim("Region", "East")
		.build();
	SignedJWT signedJWT = new SignedJWT(header, claimsSet);
	signedJWT.sign(signer);
	model.addAttribute("token", signedJWT.serialize());

**Python**

import jwt

token = jwt.encode(
	{
		"iss": connectedAppClientId,
		"exp": datetime.datetime.utcnow() + datetime.timedelta(minutes=5),
		"jti": str(uuid.uuid4()),
		"aud": "tableau",
		"sub": user,
		"scp": \["tableau:views:embed", "tableau:metrics:embed"\],
		        "https://tableau.com/oda":"true",
		        "https://tableau.com/groups": \["Contractors", "Team C", "Group1", "Group2"\],
		        "Region": "East"
	},
		connectedAppSecretKey,
		algorithm = "HS256",
		headers = {
		'kid': connectedAppSecretId,
		'iss': connectedAppClientId
        }
  )

Nadat u de JWT hebt geconfigureerd en de code door uw externe toepassing wordt uitgevoerd, genereert deze een token.

### Stap 4: Volgende stappen

#### Workflows insluiten

Nadat de JWT is geconfigureerd, moet u insluitcode toevoegen aan uw externe toepassing. Zorg ervoor dat u de geldige JWT die u in stap 3 hierboven hebt geconfigureerd, opneemt in het webonderdeel dat uw externe toepassing aanroept.

Zie de volgende onderwerpen voor meer informatie over het insluiten van Tableau-inhoud en de mogelijkheden die worden ondersteund in workflows voor insluiting:

- Tableau-inhoud insluiten met behulp van de [Tableau Embedding-API v3](https://help.tableau.com/current/api/embedding_api/nl-nl/index.html).
- Zie [Datatoegang aanpassen en beheren](https://help.tableau.com/current/api/embedding_api/nl-nl/docs/embedding_api_user_attributes.html) in de Tableau Embedding API v3 voor gebruikerskenmerken voor op kenmerken gebaseerde toegangscontrole (ABAC), toegang op aanvraag en lidmaatschap van een dynamische groep.
- Statistieken insluiten, zie het onderwerp [Statistieken insluiten in webpagina's](https://help.tableau.com/current/pro/desktop/nl-nl/embed_metrics.htm) in de Tableau Help. (In oktober 2023 (Tableau 2023.3) heeft Tableau de mogelijkheid om statistieken in te sluiten buiten gebruik gesteld.)

**Opmerking:** Om ervoor te zorgen dat gebruikers zich succesvol kunnen verifiëren wanneer ze toegang krijgen tot ingesloten inhoud, moeten browsers worden geconfigureerd om cookies van externe partijen toe te staan.

#### Voor REST API-autorisatieworkflows

Nadat de JWT is geconfigureerd, moet u de geldige JWT toevoegen aan het REST API-aanmeldingsverzoek voor geautoriseerde toegang. Zie [Toegangsbereiken voor verbonden apps](https://help.tableau.com/current/online/nl-nl/connected_apps_scopes.htm) voor meer informatie.

#### Voor Tableau-metadata-API-workflows

Nadat de JWT is geconfigureerd, moet u de geldige JWT toevoegen aan het REST API-aanmeldingsverzoek. Zie [Toegangsbereiken voor verbonden apps](https://help.tableau.com/current/online/nl-nl/connected_apps_scopes.htm) voor meer informatie.

#### Voor externe tokens voor SCIM-workflows

Nadat de JWT is geconfigureerd, moet u SAML-verificatie configureren en de SCIM-mogelijkheid inschakelen. Zie [Verbonden apps configureren met directe vertrouwensrelatie](#scim) voor meer informatie.

## Een verbonden app beheren

Op de pagina Verbonden apps kunt u alle verbonden apps voor uw site beheren. U kunt taken uitvoeren zoals het maken, verwijderen en uitschakelen van verbonden apps; en het intrekken of genereren van nieuwe geheimen als bestaande geheimen bekend zijn geworden.

1. Meld u als sitebeheerder aan bij Tableau Cloud.
2. Selecteer in het linkerdeelvenster Instellingen > Verbonden apps.
3. Schakel het selectievakje in naast de verbonden app die u wilt beheren en voer een of meer van de volgende handelingen uit:
    
    - **Nieuw geheim genereren** volgens de rotatietijdlijn die is gespecificeerd in het beveiligingsbeleid van uw organisatie. Om een extra geheim te genereren klikt u op de naam van de verbonden app en vervolgens op de knop Nieuw geheim genereren. Een verbonden app kan maximaal twee geheimen hebben. Beide geheimen kunnen tegelijkertijd actief zijn, verlopen niet en blijven geldig totdat ze worden verwijderd.
    - **Details van verbonden app bekijken** door de naam van de verbonden app te selecteren om te zien wanneer de verbonden app is gemaakt, en wat de ID, de scope van het project en het domein en de geheimen van de app zijn.
    - **Projectscope of het domein wijzigen**, selecteer in het menu Acties de optie Bewerking. Breng uw wijzigingen aan en selecteer Update.
        
        **Opmerking:** als u de scope van het project of domein wijzigt en de ingesloten inhoud in het nieuwe project of nieuwe domein niet bestaat, kan de ingesloten weergave of statistiek niet meer worden weergegeven en krijgen gebruikers bij het openen van de ingesloten inhoud een foutmelding te zien.
    - **Geheim verwijderen** door de naam van de verbonden app te selecteren. Klik op de pagina van de verbonden app op Acties naast het geheim en selecteer Verwijderen. Selecteer in het bevestigingsdialoogvenster opnieuw Verwijderen.
        
        **Opmerking:** als het geheim van de verbonden app wordt gebruikt door een externe toepassing, kan de ingesloten weergave of statistiek niet meer worden weergegeven nadat het geheim is verwijderd. Zie [Effecten van het uitschakelen of verwijderen van een verbonden app of het verwijderen van een geheim](#effects) hieronder voor meer informatie.
    - **Verbonden app uitschakelen**, selecteer in het menu Acties de optie Uitschakelen. Als de verbonden app wordt gebruikt door een externe toepassing, kan de ingesloten weergave of statistiek niet meer worden weergegeven nadat de verbonden app is verwijderd. Zie [Effecten van het uitschakelen of verwijderen van een verbonden app of het verwijderen van een geheim](#effects) hieronder voor meer informatie.
    
    ![Een formulier met twee willekeurig gegenereerde clientcodes.](/tableau/current/nl-nl/online/nl-nl/Img/connectedapp_details.png)

### Effecten van het uitschakelen of verwijderen van een verbonden app of het verwijderen van een geheim

Als u ingesloten inhoud voor uw gebruikers wilt weergeven of REST API-toegang wilt inschakelen via een verbonden app, moet de verbonden app zijn ingeschakeld en moet het geheim zijn gegenereerd. Als de verbonden app in uw externe toepassing wordt gebruikt en wordt uitgeschakeld of verwijderd, of als het geheim wordt verwijderd of vervangen, krijgen gebruikers foutmelding 403.

Om dit probleem te voorkomen moet u ervoor zorgen dat de verbonden app is ingeschakeld en dat de JWT de juiste geheim-ID en waarde gebruikt.

### Toegangsniveau (alleen workflows insluiten)

Bij het configureren van het toegangsniveau van een verbonden app kunt u een van de twee projecttypen selecteren. Het toegangsniveau bepaalt welke inhoud kan worden ingesloten.

- **Alle projecten:** met deze optie kan de inhoud van alle projecten worden ingesloten
- **Slechts één project:** met deze optie kan alleen de inhoud van het opgegeven project worden ingesloten. Als het opgegeven project geneste projecten bevat, is het insluiten van inhoud in die geneste projecten niet ingeschakeld.

**Meerdere projecten**

Vanaf februari 2024 (Tableau 2024.1) kunt u de inhoud in meerdere projecten voor een verbonden app alleen inschakelen met behulp van de Tableau REST API. Om de projecten op te geven gebruikt u de project-ID's in de methode [Verbonden app maken](https://help.tableau.com/current/api/rest_api/nl-nl/REST/rest_api_ref_connected_app.htm#create_connectedapp) of [Verbonden app bijwerken](https://help.tableau.com/current/api/rest_api/nl-nl/REST/rest_api_ref_connected_app.htm#update_connectedapp).

**Opmerking:** wanneer voor uw verbonden app meerdere projecten zijn geconfigureerd, geeft Tableau **Meerdere projecten** weer als toegangsniveau van de verbonden app. Als u Slechts één project of Alle projecten selecteert en de verbonden app bijwerkt, is de optie Meerdere projecten niet meer zichtbaar. Als u de verbonden app opnieuw voor meerdere projecten wilt configureren, moet u de REST API gebruiken.

### Regels voor de toelatingslijst van domeinen (alleen workflows insluiten)

Met de toelatingslijst van domeinen van de verbonden app kunt u de toegang tot ingesloten Tableau-inhoud beperken tot alle domeinen of sommige domeinen; of u kunt sommige domeinen uitsluiten of alle domeinen blokkeren.

**Belangrijk:** we raden u aan de toelatingslijst van domeinen te gebruiken als best practice voor beveiliging om ervoor te zorgen dat Tableau-inhoud alleen wordt ingesloten op locaties die u toestaat.

#### Domeinopties

Bij het configureren van de toelatingslijst van domeinen van een verbonden app kunt u een van deze twee opties selecteren:

- **Alle domeinen:** als standaardoptie maakt deze optie onbeperkte toegang tot ingesloten inhoud mogelijk.
- **Alleen specifieke domeinen:** met deze optie kunt u de toegang tot ingesloten inhoud beperken. Als u deze optie gebruikt, volgt u de opmaakregels die zijn gespecificeerd in de volgende sectie: [Domeinnotatie](#domain_formatting).

#### Domeinnotatie

In het tekstvak voor de toelatingslijst van domeinen kunt u een of meer domeinen invoeren met behulp van de onderstaande notatievoorbeelden.

**Opmerking:** regels voor domeinnotatie gelden ook bij gebruik van de [Connect App-methoden](https://help.tableau.com/current/api/rest_api/nl-nl/REST/rest_api_ref_connected_app.htm) in de Tableau REST API.

Hier ziet u een aantal notatievoorbeelden op basis van veelvoorkomende scenario's:

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Opgeven...</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Voorbeeld</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Insluitingstoegang</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Domeinenbereik</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">*.myco.com</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Ingesloten inhoud is toegankelijk vanuit alle subdomeinen onder myco.com.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Alle poorten</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">myco.com:*</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Ingesloten inhoud is toegankelijk via alle poorten in myco.com.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Specifieke poort</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">myco.com:8080</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Ingesloten inhoud is alleen toegankelijk via poort 8080 in myco.com.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Meerdere discrete domeinen</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">myco.com<br>events.myco.com<br>ops.myco.com<br></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Ingesloten inhoud is toegankelijk vanuit alle drie de domeinen.</p><p><b>Opmerking:</b> wanneer u meerdere domeinen opgeeft, typt u elk domein op een nieuwe regel of scheidt u domeinen met een spatie. Voor de REST API moeten domeinen worden gescheiden door een spatie.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Alleen beveiligd verkeer</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">https://</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Ingesloten inhoud is veilig toegankelijk, ongeacht het domein.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Verkeer naar alle poorten voor een reeks domeinen beveiligen</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">https://*myco.com:*</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Ingesloten inhoud is veilig toegankelijk via alle poorten op alle subdomeinen onder myco.com.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Geen domeinen</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">[geen domeinen]</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">De toegang tot ingesloten inhoud is geblokkeerd.</td></tr></tbody></table>

### Bekende problemen (alleen workflows insluiten)

Er zijn een aantal bekende problemen bij het gebruik van verbonden apps die in een toekomstige release zullen worden aangepakt.

- **Functies van de werkbalk:** Als bij ingesloten inhoud de werkbalkparameter is gedefinieerd, werken niet alle werkbalkfuncties. Om dit probleem te omzeilen, raden we u aan de werkbalkparameter te verbergen, zoals in het onderstaande voorbeeld.
    
    <tableau-viz id='tab-viz' src='https://online.tableau.com/t/<your\_site>/...'
    	toolbar='hidden'>
    </tableau-viz>

- **Gepubliceerde databronnen:** Gepubliceerde databronnen die voor databasereferenties zijn ingesteld op Gebruiker vragen, worden niet weergegeven. Om dit probleem te omzeilen, raden we eigenaren van databronnen aan om in plaats daarvan hun databasereferenties in te sluiten.

- **Data opvragen-objecten in ingesloten dashboards:** Data opvragen-objecten in ingesloten dashboards wordt niet geladen. (In februari 2024 (Tableau 2024.1) heeft Tableau de optie Data opvragen buiten gebruik gesteld.)
- **Statistieken en toelatingslijst van domeinen:** Ingesloten weergaven van statistieken worden weergegeven ondanks toegangsbeperkingen die mogelijk zijn opgegeven in de acceptatielijsten van domeinen van de verbonden apps. **Opmerking:** Statistieken die toegankelijk zijn via werkbalken van ingesloten weergaven zullen normaal werken. (In oktober 2023 (Tableau 2023.3) heeft Tableau de mogelijkheid om statistieken in te sluiten buiten gebruik gesteld.)

## Problemen oplossen

Raadpleeg [Problemen met verbonden apps oplossen – Directe vertrouwensrelatie](https://help.tableau.com/current/online/nl-nl/connected_apps_troubleshoot.htm) in geval van fouten die mogelijk verband houden met de verbonden app. U vindt er ook voorgestelde stappen voor probleemoplossing.