---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fb4c0cba2403887ee1769cc8eb501473f368a5a6e011bc58837a9d8626f1faa2
title: Konfigurera anslutna program med direkt förtroende (direkt betrodd)
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/connected_apps_direct.md
canonical_url: https://help.tableau.com/current/online/sv-se/connected_apps_direct.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 16b9f55fde21b8842bc030a2b1a70e370fe05126075a518db5006c4ed81ed1ff
description: Configure a connected app with direct trust using a secret and JWT for embedded content.
---
[Hoppa till huvudinnehåll](#main-content)

# Konfigurera anslutna program med direkt förtroende (direkt betrodd)

Från och med början av januari 2022 möjliggör Tableau-anslutna program sömlös och säker autentisering tack vare en explicit betrodd relation mellan din Tableau Cloud\-plats och externa program.

**Obs!** För att sessionstoken ska vara giltig måste klockorna för det externa programmet och servern, som är värd för det externa programmet, ställas in till Koordinerad universell tid (UTC). Om någon av klockorna använder en annan standard kommer det anslutna programmet inte att vara betrott.

## Så här fungerar Tableau-anslutna program med direkt förtroende (direkt betrodd)

Förtroendet mellan er Tableau Cloud\-plats och ert externa program upprättas och verifieras via en JSON-webbtoken, som använder en delad hemlighet från det Tableau-anslutna programmet och signeras av ert externa program.

### Viktiga komponenter i anslutna program

Följande komponenter i ett anslutet program samverkar med JWT i ert externa program för att autentisera användare och visa inbäddat innehåll.

- **Hemligheter:** Hemligheter är nycklar som delas av Tableau och ert externa program. De används i signaturer som utgör JWT. En hemlighet krävs när anslutna program används för att bädda in autentisering eller REST API-autentisering. Hemligheterna kan skapas i ett anslutet program, upphör inte att gälla och förblir giltiga tills de tas bort.
- **Lista med tillåtna domäner (endast inbäddningsarbetsflöden):** Du kan ange en lista med tillåtna domäner i varje anslutet program. Tableau-innehåll som bäddats in via ett anslutet program tillåts bara i de angivna domänerna. På så sätt kan ni försäkra er om att innehållet visas på domäner som är skyddade och godkända av företaget.
- **Åtkomstnivå (endast inbäddningsarbetsflöden):** Du kan ange vilket innehåll som kan bäddas in via ett anslutet program genom att koppla det anslutna programmet till ett eller alla projekt. Om du anger ett projekt kan bara innehållet i det valda projektet bäddas in via det anslutna programmet. Om du vill ange flera projekt måste du använda Tableau REST API.

### Arbetsflöde för anslutna program

#### Inbäddningsarbetsflöden

I diagrammet nedan ser du hur autentiseringen mellan det externa programmet (webbserver och webbsida) och det Tableau-anslutna programmet fungerar.

![Ett diagram som visar dataflödet mellan en webbsida, ett externt program och Tableau.](/tableau/current/sv-se/online/sv-se/Img/connectedapp_how.png)

1. **Användaren besöker webbsidan:** När en användare besöker det inbäddade innehållet på en webbsida skickar sidan en GET-begäran till ert externa program för att hämta HTML-koden på den webbsidan.
2. **Det externa programmet konstruerar en autentiseringstoken:** Det externa programmet konstruerar en JSON-webbtoken (JWT), som innehåller en hemlighet från det anslutna programmet (steg 3 nedan innehåller ytterligare krav för JSON-webbtoken) och användaråtkomsten för det inbäddade innehållet. Hemligheten signeras av det externa programmet och används för att verifiera förtroendet i ett senare steg.
3. **Det externa programmet svarar med en autentiseringstoken:** Det externa programmet svarar webbsidan med JSON-webbtoken i URL:en för det inbäddade innehåll som anropas av webbsidan.
4. **Webbsidan begär innehåll från Tableau**: När webbsidan försöker läsa in det inbäddade innehållet anropar sidan URL:en för det inbäddade innehållet, som då skickar en GET-begäran till Tableau.
5. **Tableau validerar token:** Tableau tar emot JWT och verifierar förtroendet med det externa programmet genom att identifiera det anslutna programmet och den delade hemligheten som används i JWT. Tableau skapar sedan en session för användaren. Sessionen tar hänsyn till de inbäddningsomfattningar som anges i JWT liksom till de begränsningar som anges i det anslutna programmet, bland annat tillåtna domäner och projekt.
6. **Tableau returnerar innehållet baserat på det begränsade inbäddningssammanhanget:** Det inbäddade innehållet läses bara in när sidan ingår i en tillåten domän och innehållet publiceras i ett tillåtet projekt (i förekommande fall). Den autentiserade användaren kan bara interagera med det inbäddade innehållet i den utsträckning som anges i JWT.

## Skapa ett anslutet program

### Steg 1: Skapa ett anslutet program

Skapa ett anslutet program från sidan Inställningar i Tableau Cloud.

1. Logga in på Tableau Cloud som platsadministratör.
2. Välj Inställningar > Anslutna program i den vänstra rutan.
3. Välj listrutan Nytt anslutet program och välj Direkt betrodd.
4. Gör _något_ av följande i dialogrutan Skapa anslutet program:
    - För _REST API-auktoriseringsarbetsflöden (inklusive de av metadata-API:ets arbetsflöden som använder REST API för autentisering)_ anger du ett namn för det anslutna programmet i textrutan Namn på anslutet program och väljer knappen Skapa.
        
        **Obs!** Du kan ignorera Åtkomstnivå och Lista med tillåtna domäner när du konfigurerar ett anslutet program för auktorisering via REST API och metadata-API.
    - Gör följande för att _bädda in arbetsflöden_:
        1. Skriv ett namn för det anslutna programmet i textrutan Namn på anslutet program.
        2. Välj Alla projekt eller Endast ett projekt på listrutemenyn Gäller för att styra vilka vyer eller mätvärden som kan bäddas in. Om du väljer alternativet ”Endast ett projekt” väljer du det projekt omfattningen ska gälla. Mer information om de här två alternativen finns i [Åtkomstnivå (endast inbäddningsarbetsflöden)](#projects).
            
            **Obs!** 
            
            - I oktober 2023 (Tableau 2023.3) fasade Tableau ut möjligheten att bädda in mätvärden.
            - I februari 2024 (Tableau 2024.1) kan du ange flera projekt med hjälp av Tableau REST API. Mer information finns i avsnitten om metoderna [Create Connected App](https://help.tableau.com/current/api/rest_api/sv-se/REST/rest_api_ref_connected_app.htm#create_connectedapp) (Skapa anslutet program) och [Update Connected App](https://help.tableau.com/current/api/rest_api/sv-se/REST/rest_api_ref_connected_app.htm#update_connectedapp) (Uppdatera anslutet program) i REST API-hjälpen.
        3. I listan med tillåtna domäner anger du domäner med de regler som beskrivs i [Domänformatering](#domain_formatting) nedan för att styra var vyer eller mätvärden kan bäddas in.
            
            **Viktig:** Vi rekommenderar att du använder domänens godkännandelista som bästa säkerhetspraxis för att säkerställa att Tableau-innehåll bara bäddas in på platser som du tillåter.
        4. När du är klar väljer du knappen Skapa.
            
            ![Ett formulär för att skapa ett anslutet program, inklusive fält för appnamn, åtkomstnivå och domängodkännandelista.](/tableau/current/sv-se/online/sv-se/Img/connectedapp_create.png)
5. Välj åtgärdsmenyn bredvid det anslutna programmets namn och välj Aktivera. Av säkerhetsskäl är anslutna program som standard inaktiverade när de skapas.
    
    ![En dialogruta för aktivering, redigering eller radering av anslutna program.](/tableau/current/sv-se/online/sv-se/Img/connectedapp_action_menu.png)
6. Anteckna det anslutna programmets ID, som också kallas klient-ID, eftersom du ska använda det i steg 3 nedan.
    
    ![Ditt klient-ID och knappen Kopiera.](/tableau/current/sv-se/online/sv-se/Img/connectedapp_clientid.png)

### Steg 2: Generera en hemlighet

Du kan generera totalt två hemligheter för varje anslutet program. Den andra hemligheten kan användas för att rotera hemligheten och ge ett extra skydd om en hemlighet skulle avslöjas.

1. På detaljsidan för det anslutna program du skapade i steg 1 väljer du knappen Generera ny hemlighet.
2. Anteckna hemlighetens ID och värde, som ska användas i steg 3 nedan.
    
    ![Ett genererat datum, ID och värde för en åtgärd.](/tableau/current/sv-se/online/sv-se/Img/connectedapp_secret.png)

### Steg 3: Konfigurera en JWT

När du har genererat en hemlighet vill du göra det möjligt för ert externa program att skicka en giltig JWT. JWT är en standard som används för att överföra information på ett säkert sätt mellan två parter. En JWT signeras av ert externa program för att på ett säkert sätt skicka information till Tableau Cloud. JWT hänvisar till det anslutna programmet, den användare som sessionen genereras för och den åtkomstnivå användaren ska ha.

En giltig JWT inkluderar följande information:

- ID för det anslutna programmet, kallas även klient-ID, från steg 1.
- Hemlighetens ID och värde som genererades i steg 2.
- Registrerat anspråk och sidhuvud:<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 126px;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 126px;"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Anspråk</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Namn</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Beskrivning eller obligatoriskt värde</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">"<code>kid</code>"</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Hemligt ID</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Obligatoriskt (i rubriken). Det anslutna programmets hemliga nyckelidentifierare.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">"<code>iss</code>"</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Utgivare</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Obligatoriskt (i rubriken). Unik utfärdar-URI som identifierar det betrodda anslutna programmet och dess signeringsnyckel.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">"<code>alg</code>"</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Algoritm</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Obligatoriskt (i rubriken). JWT-signeringsalgoritm. Endast HS256 stöds.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">"<code>sub</code>"</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Ämne</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Användarnamnet (e-postadressen) för den autentiserade <span class="mc-variable Variables.ProductName variable">Tableau Cloud</span>-användaren.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">"<code>aud</code>"</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Målgrupp</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Värdet måste vara: "<code>tableau</code>".</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">"<code>exp</code>"</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Utgångstid</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">En giltig JWT får inte förfalla. Utgångstiden (i UTC) för JWT måste vara inom den maximala giltighetsperioden, som är 10 minuter.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">"<code>jti</code>"</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">JWT ID</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Krävs som anspråk. Genom ID-anspråket får JWT en skiftlägeskänslig, unik identifierare.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">"<code>scp</code>"<p><b style="font-style: normal;">Viktigt:</b> Använd inte "<code>scope</code> ".</p></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Omfattning</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">För <i>inbäddning av arbetsflöden</i> inkluderar de värden som stöds:<p>”<code>tableau:views:embed</code>”<br>”<code>tableau:views:embed_authoring</code>” <br>”<code>tableau:metrics:embed</code>” (Utfasat i oktober&nbsp;2023 (Tableau&nbsp;2023.3))<br>”<code>tableau:ask_data:embed</code>” (Utfasat i februari&nbsp;2024 (Tableau&nbsp;2024.1))</p><p><b>Obs!</b></p><ul><li>Värdena måste skickas som en listtyp.</li><li>För <code>tableau:views:embed</code> och <code>tableau:views:embed_authoring</code> tar omfattningen hänsyn till de användarbehörigheter som redan har konfigurerats i <span class="mc-variable Variables.ProductName variable">Tableau Cloud</span> och ger användarna möjlighet att interagera med verktygen i den inbäddade vyn om de är tillgängliga i den ursprungliga vyn.</li><li>Vi rekommenderar att verktygsfältsparametern utelämnas i den inbäddade koden. Mer information finns i avsnittet <a href="#known_issues" class="xref">Kända problem (endast inbäddningsarbetsflöden)</a> nedan.</li></ul><p>För <i>REST API-auktoriseringsarbetsflöden</i> läser du <a href="https://help.tableau.com/current/online/sv-se/connected_apps_scopes.htm#scopes" class="xref">REST API-metoder som stöder JWT-auktorisering</a>.</p><p>För de av <i>metadata-API:ets arbetsflöden som använder REST API för autentisering</i> är den enda omfattning som stöds <code>tableau:content:read</code>.</p><p>För <i>VizQL Data Service-arbetsflöden som använder REST API för autentisering</i> är den enda omfattning som stöds <code>tableau:viz_data_service:read</code>.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>https://tableau.com/oda</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Åtkomst på begäran – anspråk (aktivera funktion)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Endast för <i>inbäddningsarbetsflöden</i>.<p>Värdet måste vara ”<code>true</code>” och en eller flera Tableau Cloud-grupper måste anges (se nästa rad). Mer information, inklusive förutsättningar som licensen för inbäddningsanalyser eller Kapacitetsbaserade Viewer-block, finns på sidan <a href="https://help.tableau.com/current/api/embedding_api/sv-se/docs/embedding_api_user_attributes.html#on-demand-access-for-users" target="_blank">Customize and Control Data Access</a> i hjälpen för Tableau Embedding API v3 (på engelska).</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="2"><code>https://tableau.com/groups</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Åtkomst på begäran – anspråk (ange gruppnamn)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Endast för <i>inbäddningsarbetsflöden</i>.<p>Värdet måste matcha namnet på en eller flera grupper i Tableau Cloud. Mer information, inklusive förutsättningar som licensen för inbäddningsanalyser eller Kapacitetsbaserade Viewer-block, finns på sidan <a href="https://help.tableau.com/current/api/embedding_api/sv-se/docs/embedding_api_user_attributes.html#on-demand-access-for-users" target="_blank">Customize and Control Data Access</a> i hjälpen för Tableau Embedding API v3 (på engelska).</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Dynamiskt gruppmedlemskap</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Endast för <i>inbäddningsarbetsflöden</i>.<p>Värdet måste matcha namnet på en eller flera grupper i Tableau Cloud. Mer information finns i <a href="https://help.tableau.com/current/online/sv-se/to_add_users_groups.htm#assertions" class="xref">Dynamiskt gruppmedlemskap med intyg</a>.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">(Användarattribut)</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">(Användarattributvärden)</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Endast för <i>inbäddningsarbetsflöden</i>.<p>du inkludera användarattribut i JWT. När funktionerna för användarattribut sedan används i inbäddat innehåll kontrollerar Tableau den autentiserade användarens kontext och fastställer vilka data som kan visas under körning.</p><p><b>Obs!</b></p><ul><li><p>Hjälpen för <a href="https://help.tableau.com/current/api/embedding_api/sv-se/docs/embedding_api_user_attributes.html#known-issues" target="_blank">Tableau Embedding API v3</a> innehåller <i>kända problem </i>och <i>begränsningar</i> som kan påverka arbetsflödet.</p></li><li><p>För att användarattributet ska fungera måste 1) du aktivera inställningen <span class="uicontrol">Kontrollera användaråtkomst i autentiseringsarbetsflöden</span> och 2) innehållsskaparen skapa en <a href="https://help.tableau.com/current/pro/desktop/sv-se/functions_functions_user.htm#user_attributes" target="_blank">användarattributsfunktion</a>.</p></li><li>Användarattribut är skiftlägeskänsliga.</li></ul></td></tr></tbody></table>

#### Exempel på JWT

Det här är några exempel på JWT i både Java och Python. Java- och Python-exemplen använder nimbus-jose-jwt-biblioteket respektive PyJWT-biblioteket.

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

När du har konfigurerat JWT och koden körs av det externa programmet genereras en token.

### Steg 4: Nästa steg

#### För inbäddningsarbetsflöden

När JWT har konfigurerats måste du lägga till inbäddningskod i det externa programmet. Se till att du inkluderar den giltiga JWT som du konfigurerade i steg 3 ovan i den webbkomponent som det externa programmet anropar.

Mer information om inbäddning av Tableau-innehåll och funktioner som stöds i inbäddningsarbetsflöden finns här:

- Bädda in Tableau-innehåll med [Tableaus inbäddnings-API (v3)](https://help.tableau.com/current/api/embedding_api/sv-se/index.html).
- Användarattribut för attributbaserad åtkomstkontroll (ABAC), åtkomst på begäran och dynamiskt gruppmedlemskap finns i [Anpassa och kontrollera dataåtkomst](https://help.tableau.com/current/api/embedding_api/sv-se/docs/embedding_api_user_attributes.html) i Tableaus inbäddnings-API (v3).
- Bädda in mätvärden – se ämnet [Bädda in mätvärden på webbsidor](https://help.tableau.com/current/pro/desktop/sv-se/embed_metrics.htm) i Tableau-hjälpen. (I oktober 2023 (Tableau 2023.3) fasade Tableau ut möjligheten att bädda in mätvärden.)

**Obs!** För att användarna ska kunna autentiseras när de öppnar inbäddat innehåll måste webbläsarna vara konfigurerade att tillåta kakor från tredje part.

#### För REST API-auktoriseringsarbetsflöden

När JSON-webbtoken har konfigurerats måste du lägga till den giltiga JSON-webbtoken i REST API-inloggningsbegäran för auktoriserad åtkomst. Mer information finns i [Åtkomstomfång för anslutna program](https://help.tableau.com/current/online/sv-se/connected_apps_scopes.htm).

#### För metadata-API:ets arbetsflöden

När JSON-webbtoken har konfigurerats måste du lägga till den giltiga JSON-webbtoken i REST API-inloggningsbegäran. Mer information finns i [Åtkomstomfång för anslutna program](https://help.tableau.com/current/online/sv-se/connected_apps_scopes.htm).

#### För externa token för SCIM-arbetsflöden

När JSON-webbtoken har konfigurerats måste SAML-autentisering vara konfigurerat och SCIM-funktionen aktiverad. Mer information finns i [Konfigurera anslutna program med direkt förtroende (direkt betrodd)](#scim).

## Hantera ett anslutet program

På sidan Anslutna program hanterar du alla anslutna program för en plats. Du kan skapa, ta bort och inaktivera anslutna program samt återkalla eller generera nya hemligheter om de befintliga har avslöjats.

1. Logga in på Tableau Cloud som platsadministratör.
2. Välj Inställningar > Anslutna program i den vänstra rutan.
3. Markera kryssrutan bredvid det anslutna program du vill hantera och gör en eller flera av följande saker:
    
    - **Generera en ny hemlighet** i enlighet med den rotationstid som anges i organisationens säkerhetspolicyer. Om du vill generera ytterligare en hemlighet klickar du på det anslutna programmets namn och sedan på knappen Generera ny hemlighet. Ett anslutet program får ha högst två hemligheter. Båda hemligheterna kan vara aktiva samtidigt, upphör inte att gälla och förblir giltiga tills de tas bort.
    - **Granska uppgifterna om det anslutna programmet** genom att välja dess namn och visa när det skapades, dess ID, dess projekt- och domänomfattning samt dess hemligheter.
    - **Ändra projekt- eller domänomfattning** genom att välja Redigera på menyn Åtgärder. Gör önskade ändringar och välj Uppdatera.
        
        **Obs!** Om du ändrar projekt- eller domänomfattningen och det inbäddade innehållet inte finns i det nya projektet eller den nya domänen kan den inbäddade vyn eller det inbäddade mätvärdet inte visas, och användarna ser ett felmeddelande när de försöker komma åt det inbäddade innehållet.
    - **Ta bort en hemlighet** genom att välja det anslutna programmets namn. Klicka på Åtgärder bredvid hemligheten på det anslutna programmets sida och välj Ta bort. Klicka på Ta bort igen i bekräftelsedialogrutan.
        
        **Obs!** Om det anslutna programmets hemlighet används av ett externt program kan den inbäddade vyn eller det inbäddade mätvärdet inte visas när hemligheten har tagits bort. Mer information finns i avsnittet nedan, [Vad händer om ett anslutet program inaktiveras eller tas bort eller om dess hemlighet tas bort?](#effects).
    - **Inaktivera ett anslutet program** genom att välja Inaktivera på menyn Åtgärder. Om det anslutna programmet används av ett externt program kan den inbäddade vyn eller det inbäddade mätvärdet inte visas när det anslutna programmet inaktiveras. Mer information finns i avsnittet nedan, [Vad händer om ett anslutet program inaktiveras eller tas bort eller om dess hemlighet tas bort?](#effects).
    
    ![Ett formulär som visar två slumpmässigt genererade klientkoder.](/tableau/current/sv-se/online/sv-se/Img/connectedapp_details.png)

### Vad händer om ett anslutet program inaktiveras eller tas bort eller om dess hemlighet tas bort?

För att visa inbäddat innehåll för din användare eller aktivera REST API-åtkomst via ett anslutet program måste det anslutna programmet vara aktiverat och dess hemlighet genererad. Om det anslutna programmet används i det externa programmet och det antingen inaktiveras eller tas bort, eller om dess hemlighet tas bort eller ersätts, får användarna felmeddelandet 403.

Undvik det här problemet genom att se till att det anslutna programmet är aktiverat och att JWT använder rätt ID och värde för hemligheten.

### Åtkomstnivå (endast inbäddningsarbetsflöden)

Du kan välja en av två projekttyper när du konfigurerar åtkomstnivån för ett anslutet program. Åtkomstnivån styr vilket innehåll som kan bäddas in.

- **Alla projekt:** Med det här alternativet kan innehåll i alla projekt bäddas in.
- **Endast ett projekt:** Med det här alternativet kan bara innehåll i det angivna projektet bäddas in. Om det angivna projektet innehåller kapslade projekt går det inte att bädda in innehåll i dessa kapslade projekt.

**Om flera projekt**

Från och med februari 2024 (Tableau 2024.1) kan du aktivera innehållet i flera projekt för ett anslutet program enbart med Tableau REST API. Använd projekt-ID:n i metoden [Create a Connected App](https://help.tableau.com/current/api/rest_api/sv-se/REST/rest_api_ref_connected_app.htm#create_connectedapp) (Skapa ett anslutet program) eller [Update a Connected App](https://help.tableau.com/current/api/rest_api/sv-se/REST/rest_api_ref_connected_app.htm#update_connectedapp) (Uppdatera ett anslutet program) för att ange önskade projekt.

**Obs!** När flera projekt har konfigurerats för det anslutna programmet visas **Flera projekt** för det anslutna programmets åtkomstnivå i Tableau. Om du väljer antingen Endast ett projekt eller Alla projekt och uppdaterar det anslutna programmet visas alternativet ”Flera projekt” inte längre. Om du behöver konfigurera det anslutna programmet för flera projekt igen måste du använda REST API.

### Regler för listan med tillåtna domäner (endast inbäddningsarbetsflöden)

Med det anslutna programmets lista med tillåtna domäner kan du begränsa åtkomsten till inbäddat Tableau-innehåll till alla domäner eller vissa domäner eller utesluta vissa domäner eller blockera alla domäner.

**Viktig:** Vi rekommenderar att du använder domänens godkännandelista som bästa säkerhetspraxis för att säkerställa att Tableau-innehåll bara bäddas in på platser som du tillåter.

#### Domänalternativ

Du kan välja ett av två alternativ när du konfigurerar listan över tillåtna domäner för ett anslutet program:

- **Alla domäner:** Detta är standardalternativet och ger obegränsad tillgång till det inbäddade innehållet.
- **Endast angivna domäner:** Med det här alternativet kan du begränsa tillgången till det inbäddade innehållet. Om du använder det här alternativet följer du de formateringsregler som anges i nästa avsnitt, [Domänformatering](#domain_formatting).

#### Domänformatering

I rutan för tillåtna domäner kan du ange en eller flera domäner enligt formateringsexemplen nedan.

**Obs!** Reglerna för domänformatering gäller även när du använder [metoderna för anslutna program](https://help.tableau.com/current/api/rest_api/sv-se/REST/rest_api_ref_connected_app.htm) i Tableaus REST API.

Här följer några formateringsexempel som bygger på vanliga scenarier:

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Om du vill ange följande</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Exempel</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Inbäddningsåtkomst</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Omfång med domäner</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">*.myco.com</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Det inbäddade innehållet är tillgängligt från alla underdomäner under myco.com.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Alla portar</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">myco.com:*</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Det inbäddade innehållet är tillgängligt från alla portar i myco.com.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Specifik port</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">myco.com:8080</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Det inbäddade innehållet är bara tillgängligt från port&nbsp;8080 i myco.com.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Flera diskreta domäner</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">myco.com<br>events.myco.com<br>ops.myco.com<br></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Det inbäddade innehållet är tillgängligt från alla tre domäner.</p><p><b>Obs!</b> När du anger flera domäner skriver du varje domän på en ny rad eller skiljer domänerna åt med ett mellanslag. För REST&nbsp;API måste domänerna skiljas åt med ett mellanslag.</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Endast säker trafik</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">https://</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Det inbäddade innehållet kan användas på ett säkert sätt oavsett domän.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Säker trafik till alla portar för en rad domäner</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">https://*myco.com:*</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Det inbäddade innehållet kan användas på ett säkert sätt från alla portar på alla underdomäner i myco.com.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Inga domäner</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">[inga domäner]</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Tillgången till det inbäddade innehållet är spärrad.</td></tr></tbody></table>

### Kända problem (endast inbäddningsarbetsflöden)

Det finns ett par kända problem när man använder anslutna appar som kommer att åtgärdas i en framtida version.

- **Funktioner i verktygsfältet:** När inbäddat innehåll har parametern för verktygsfältet definierad, fungerar inte alla funktioner i verktygsfältet. För att kringgå det här problemet rekommenderar vi att du döljer verktygsfältsparametern såsom i exemplet nedan.
    
    <tableau-viz id='tab-viz' src='https://online.tableau.com/t/<your\_site>/...'
    	toolbar='hidden'>
    </tableau-viz>

- **Publicerade datakällor:** Publicerade datakällor som är inställda på Fråga användare om inloggningsuppgifter för databasen, visas inte. För att kringgå det här problemet rekommenderar vi, om möjligt, att datakällans ägare istället bäddar in inloggningsuppgifterna för databasen.

- **Fråga Data-objekt på inbäddade instrumentpaneler:** Fråga data-objekt på inbäddade instrumentpaneler läses inte in. (I februari 2024 (Tableau 2024.1) fasade Tableau ut Fråga data.)
- **Mätvärden och listor med tillåtna domäner:** Inbäddade mätvärdesvyer visas trots åtkomstbegränsningar som eventuellt angetts i de anslutna programmens listor med tillåtna domäner. **Obs!** Mätvärdesdata som nås från verktygsfält i inbäddade vyer fungerar som väntat. (I oktober 2023 (Tableau 2023.3) fasade Tableau ut möjligheten att bädda in mätvärden.)

## Felsöka

Du kan läsa [Felsöka anslutna program – direkt förtroende](https://help.tableau.com/current/online/sv-se/connected_apps_troubleshoot.htm) om fel som kan vara kopplade till det anslutna programmet och få förslag på felsökningssteg.