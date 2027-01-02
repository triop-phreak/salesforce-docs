---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 357b7187d480c66d43261439f7b2ee3d43cbbaa59821037da80c584fb32d3042
title: Användarfunktioner
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/functions_functions_user.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/functions_functions_user.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bde9978ba54f490ce064c9b0e169af1b90ab46bdc331e6f9cbf9d64f8e5d77d6
description: Reference for user functions used to build user filters and row-level security.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Användarfunktioner

I denna artikel introduceras användarfunktioner och hur de används i Tableau. Den visar även hur man skapar en användarberäkning med hjälp av ett exempel.

## Varför använda användarfunktioner?

Användarfunktioner kan användas för att skapa användarfilter eller filter för säkerhet på radnivå som påverkar visualiseringar som publiceras på Tableau Server eller Tableau Cloud, så att endast vissa personer kan se din visualisering.

Om du till exempel har en visualisering som visar säljresultatet för varje anställd på din avdelning och den har publicerats på Tableau Server eller Tableau Cloud, kanske du bara vill tillåta anställda att se sina egna försäljningssiffror när de öppnar den visualiseringen.

Då kan du använda funktionen ISMEMBEROF för att skapa ett fält som returnerar true om användarnamnet för den person som är inloggad på servern är medlem i en angiven grupp (på servern), till exempel gruppen ”Chefer”. När du sedan filtrerar vyn med det här beräknade fältet kan bara en person som ingår i den gruppen se data.

Beräkningen kan i detta fall se ut ungefär så här:

ISMEMBEROF('Managers')

Obs! Om gruppen eller användarnamnen innehåller vissa icke-alfanumeriska tecken måste du använda HTML-URL-kodning för specialtecken när du använder de här funktionerna.

Vissa specialtecken är tillåtna utan HTML-URL-kodning, till exempel understreck, parenteser och utropstecken. `_ ( ) !` Många andra tecken måste kodas.

Funktionen `ISMEMBEROF("USERS+")` måste till exempel skrivas som `ISMEMBEROF("USERS%2B")`, eftersom ”%2B”är HTML-URL-kodningen för ”+”-symbolen. Information om HTML-URL-kodning finns i [Kodningsreferens för HTML URL](https://www.w3schools.com/tags/ref_urlencode.asp) på W3schools webbplats för webbutvecklare.

### Använda funktioner för användarattribut för att styra och anpassa dataåtkomst

Bland användarfunktionerna i Tableau finns en delmängd funktioner som kallas funktioner för användarattribut, som kan användas för att dölja eller visa data baserat på vem som kommer åt innehållet. För att funktionerna för användarattribut ska fungera måste användarattribut överföras till Tableau under körning, som en del av autentiseringsarbetsflödet.

Att tänka på när du skapar innehåll:

- Användarattributsfunktioner kan inkluderas i innehåll som har skapats i Tableau Desktop, Tableau Cloud eller Tableau Server.
- Funktioner för användarattribut för innehåll som nås via OIDC- eller SAML-arbetsflöden med enkel inloggning (SSO) stöds i Tableau Cloud och Tableau Server.
- Ingen förhandsgranskning av innehållet med de här funktionerna är tillgänglig när innehåll skapas i Tableau Desktop, Tableau Cloud eller Tableau Server. Funktioner för användarattribut returnerar värden NULL eller FALSE. För att se till att funktioner för användarattribut fungerar som väntat bör du granska innehållet efter att det gjorts tillgängligt. Mer information om arbetsflöden som inkluderar de här användarfunktionerna finns i hjälpen för [Tableaus inbäddnings-API v3](https://help.tableau.com/current/api/embedding_api/sv-se/docs/embedding_api_user_attributes.html), i avsnitten om [OIDC](https://help.tableau.com/current/online/sv-se/openid_auth_server_config.htm#user_attributes) och [SAML](https://help.tableau.com/current/online/sv-se/saml_config_site.htm#user_attributes) i hjälpen för Tableau Cloud eller i avsnitten om [OIDC](https://help.tableau.com/current/server/sv-se/openid_auth_requirements.htm#user_attributes) och [SAML](https://help.tableau.com/current/server/sv-se/config_saml.htm#user_attributes) i hjälpen för Tableau Server.
- Funktioner för användarattribut kan inte användas i arbetsflöden som är beroende av Tableau Bridge.

#### Arbetsflöde 1: Inbäddningsarbetsflöden (JWT med Tableau-anslutna program eller enhetliga åtkomsttoken)

Funktioner för användarattribut (USERATTRIBUTE och USERATTRIBUTEINCLUDES) i inbäddat innehåll kan aktiveras via användarattribut som skickas i en JSON-webbtoken (JWT) via:

- [Tableau-anslutna program](https://help.tableau.com/current/online/sv-se/connected_apps.htm) i Tableau Cloud
- [Tableau-anslutna program](https://help.tableau.com/current/online/sv-se/connected_apps.htm) på Tableau Server 2025.1 och senare
- [Enhetliga åtkomsttoken](https://help.tableau.com/current/api/cloud-manager/sv-se/docs/unified_access_tokens.html) i Tableau Cloud från och med december 2025

När användarattribut skickas från JWT kan inbäddat innehåll som har skapats med dessa funktioner styra och anpassa de data som visas för användarna.

**Obs!**

- Hjälpen för [Tableau Embedding API v3](https://help.tableau.com/current/api/embedding_api/sv-se/docs/embedding_api_user_attributes.html#known-issues) innehåller _kända problem_ och _begränsningar_ som kan påverka arbetsflödet.
- Följande krävs för att användarattributet ska fungera:
    
    - I Tableau Cloud måste platsadministratören aktivera inställningen Kontrollera användaråtkomst i autentiseringsarbetsflöden och konfigurera det anslutna programmet eller den enhetliga åtkomsttoken med anspråksvärdena för användarattribut i JWT, och innehållsförfattaren måste skapa en funktion för användarattribut (USERATTRIBUTE eller USERATTRIBUTEINCLUDES).
    - I Tableau Server måste serveradministratören aktivera användarattributsfunktionen via metoden [Uppdatera platsen](https://help.tableau.com/current/api/rest_api/sv-se/REST/rest_api_ref_site.htm#update_site) med Tableau REST API, och eventuellt även aktivera TSM-alternativet [features.VizDataServiceClientEnable](https://help.tableau.com/current/server/sv-se/cli_configuration-set_tsm.htm#uaf) (valfritt), samt konfigurera det anslutna programmet med anspråksvärdena för användarattribut i JWT, och innehållsförfattaren måste skapa en [funktion för användarattribut](https://help.tableau.com/current/pro/desktop/sv-se/functions_functions_user.htm#user_attributes).
        
        Mer information finns i [Customize and Control Data Access Using User Attributes](https://help.tableau.com/current/api/embedding_api/sv-se/docs/embedding_api_user_attributes.html) i hjälpen för Tableau Embedding API v3 (på engelska).

#### Arbetsflöde 2: Innehållsarbetsflöden med direkt SAML- eller OIDC-inloggning

Utöver inbäddningsarbetsflödet som beskrivs ovan har funktionerna för användarattribut utökats för ytterligare till inbäddnings- och icke-inbäddningsbaserade arbetsflöden. Funktioner för användarattribut i innehåll kan aktiveras genom användarattribut som skickas i OIDC-anspråk eller SAML-kontroller som samlas in när användaren loggar in för att komma åt innehållet, förutsatt att de konfigurerats för enkel inloggning via OIDC eller SAML. När attribut skickas från anspråken eller kontrollerna kan innehåll som skapats med funktionerna (USERATTRIBUTE och USERATTRIBUTEINCLUDES) styra och anpassa de data som visas för användarna.

**Obs!**

- Avsnitten [OIDC](https://help.tableau.com/current/online/sv-se/openid_auth_server_config.htm#user_attributes_known_issues) och [SAML](https://help.tableau.com/current/online/sv-se/saml_config_site.htm#user_attributes_known_issues) i hjälpen för Tableau Cloud eller avsnitten [OIDC](https://help.tableau.com/current/server/sv-se/openid_auth_requirements.htm#user_attributes) och [SAML](https://help.tableau.com/current/server/sv-se/config_saml.htm#user_attributes) i hjälpen för Tableau Server (från och med Tableau Server 2026.2) innehåller med information om kända problem och begränsningar som kan påverka arbetsflödet.
- För att användarattributet ska fungera måste administratören inkludera användarattributen i OIDC-anspråken eller SAML-kontrollerna, och innehållsutvecklaren måste skapa en funktion för användarattributet (USERATTRIBUTE eller USERATTRIBUTEINCLUDES).

## Användarfunktioner i Tableau

### FULLNAME( )

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>FULLNAME( )</code></td></tr><tr><td>Utdata</td><td>Sträng</td></tr><tr><td>Definition</td><td><p>Returnerar det fullständiga namnet på den aktuella användaren.</p></td></tr><tr><td>Exempel</td><td><pre>FULLNAME( )</pre><p>Detta returnerar det fullständiga namnet på den inloggade användaren, till exempel ”Hamlin Myrer”.</p><pre xml:space="preserve">[Manager] = FULLNAME( )</pre><p>Om chefen ”Hamlin Myrer” är inloggad returnerar det här exemplet endast TRUE om fältet Manager i vyn innehåller ”Hamlin Myrer”.</p></td></tr><tr><td>Obs!</td><td><p>Den här funktionen kontrollerar följande:</p><ul><li><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> och <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>:&nbsp;den inloggade användarens fullständiga namn</li><li><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: det fullständiga lokala namnet eller nätverksnamnet för användaren</li></ul><p><b>Användarfilter</b></p><p>När ett beräknat fält som <code>[Username field] = FULLNAME( )</code> används som ett filter kan det användas för att skapa ett användarfilter som endast visar data som är relevanta för den person som är inloggad på servern.</p></td></tr></tbody></table>

### ISFULLNAME

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>ISFULLNAME("User Full Name")</code></td></tr><tr><td>Utdata</td><td>Booleskt</td></tr><tr><td>Definition</td><td><p>Returnerar <code>TRUE</code> om den aktuella användarens fullständiga namn stämmer överens med det angivna fullständiga namnet eller <code>FALSE</code> om det inte stämmer överens.</p></td></tr><tr><td>Exempel</td><td><pre>ISFULLNAME("Hamlin Myrer")</pre></td></tr><tr><td>Obs!</td><td><p>Argumentet <code>&lt;"User Full Name"&gt;</code> måste vara en litteralsträng, inte ett fält.</p><p>Den här funktionen kontrollerar följande:</p><ul><li><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> och <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>:&nbsp;den inloggade användarens fullständiga namn</li><li><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: det fullständiga lokala namnet eller nätverksnamnet för användaren</li></ul></td></tr></tbody></table>

### ISMEMBEROF

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>ISMEMBEROF("Group Name")</code></td></tr><tr><td>Utdata</td><td>Booleskt värde eller null</td></tr><tr><td>Definition</td><td><p>Returnerar <code>TRUE</code> om personen som för närvarande använder Tableau är medlem i en grupp som matchar den givna strängen, <code>FALSE</code> om personen inte är medlem och <code>NULL</code> om personen inte är inloggad.</p></td></tr><tr><td>Exempel</td><td><pre>ISMEMBEROF('Superstars')</pre><pre>ISMEMBEROF('domain.lan\Sales')</pre></td></tr><tr><td>Obs!</td><td><p>Argumentet <code>&lt;"Group Full Name"&gt;</code> måste vara en litteralsträng, inte ett fält.</p><p>Om användaren är inloggad på <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> eller <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> fastställs gruppmedlemskapet av Tableaus grupper. Funktionen returnerar TRUE om den givna strängen är ”All Users”.</p><p>Funktionen <code>ISMEMBEROF( )</code> accepterar också Active&nbsp;Directory-domäner. Active Directory-domänen måste deklareras i beräkningen med gruppnamnet.</p><p>Om en ändring görs i en användares gruppmedlemskap återspeglas ändringen i data som är baserade på gruppmedlemskapet i en arbetsbok eller vy med en ny session. Den befintliga sessionen kommer att återspegla inaktuella data.</p></td></tr></tbody></table>

### ISUSERNAME

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>ISUSERNAME("username")</code></td></tr><tr><td>Utdata</td><td>Booleskt</td></tr><tr><td>Definition</td><td>Returnerar <code>TRUE</code> om den aktuella användarens användarnamn stämmer överens med det angivna användarnamnet eller <code>FALSE</code> om det inte stämmer överens.</td></tr><tr><td>Exempel</td><td><pre xml:space="preserve">ISUSERNAME("hmyrer")</pre></td></tr><tr><td>Obs!</td><td><p>Argumentet <code>&lt;"username"&gt;</code> måste vara en litteralsträng, inte ett fält.</p><p>Den här funktionen kontrollerar följande:</p><ul><li><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> och <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>:&nbsp;den inloggade användarens användarnamn</li><li><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: användarens lokala användarnamn eller nätverksanvändarnamn</li></ul></td></tr></tbody></table>

### USERDOMAIN( )

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>USERDOMAIN(&nbsp;)</code></td></tr><tr><td>Utdata</td><td>Sträng</td></tr><tr><td>Definition</td><td>Returnerar den aktuella användarens domän.</td></tr><tr><td>Obs!</td><td><p>Den här funktionen kontrollerar följande:</p><ul><li><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> och <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>:&nbsp;den inloggade användarens användardomän</li><li><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: den lokala domänen om användaren befinner sig på en domän</li></ul></td></tr></tbody></table>

### USERNAME( )

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>USERNAME( )</code></td></tr><tr><td>Utdata</td><td>Sträng</td></tr><tr><td>Definition</td><td>Returnerar den aktuella användarens användarnamn.</td></tr><tr><td>Exempel</td><td><pre xml:space="preserve">USERNAME( )</pre><p>Detta returnerar användarnamnet på den inloggade användaren, till exempel ”hmyrer”.</p><pre xml:space="preserve">[Manager] = USERNAME( )</pre><p>Om chefen ”hmyrer” är inloggad returnerar det här exemplet endast TRUE om fältet Manager i vyn innehåller ”hmyrer”.</p></td></tr><tr><td>Obs!</td><td><p>Den här funktionen kontrollerar följande:</p><ul><li><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> och <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>:&nbsp;den inloggade användarens användarnamn</li><li><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: användarens lokala användarnamn eller nätverksanvändarnamn</li></ul><p><b>Användarfilter</b></p><p>När ett beräknat fält som <code>[Username field] = USERNAME( )</code> används som ett filter kan det användas för att skapa ett användarfilter som endast visar data som är relevanta för den person som är inloggad på servern.</p></td></tr></tbody></table>

### USERATTRIBUTE

**Obs!** Läs [Använda funktioner för användarattribut för att styra och anpassa dataåtkomst](#user_attributes) innan du använder den här funktionen. Mer information, beroende på arbetsflöde, finns i [Authentication and Embedding](https://help.tableau.com/current/api/embedding_api/sv-se/docs/embedding_api_auth.html) i hjälpen för Embedding API v3 (på engelska), Tableau Cloud-avsnittet [OIDC](https://help.tableau.com/current/online/sv-se/openid_auth_server_config.htm#user_attributes) eller [SAML](https://help.tableau.com/current/online/sv-se/saml_config_site.htm#user_attributes), eller Tableau Server-avsnittet [OIDC](https://help.tableau.com/current/server/sv-se/openid_auth_requirements.htm#user_attributes) eller [SAML](https://help.tableau.com/current/server/sv-se/config_saml.htm#user_attributes).

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>USERATTRIBUTE('attribute_name')</code></td></tr><tr><td>Utdata</td><td>Sträng eller null</td></tr><tr><td>Definition</td><td><p>Om <code>&lt;'attribute_name'&gt;</code> ingår i JWT-svaret (via anslutet program, UAT, OIDC-anspråk) eller SAML XML-svaret som skickas till Tableau returnerar beräkningen det första värdet i <code>&lt;'attribute_name'&gt;</code>.</p><p>Returnerar null om <code>&lt;'attribute_name'&gt;</code> inte existerar.</p></td></tr><tr><td>Exempel</td><td><p>Anta att ”Region” är användarattributet som ingår i JWT- eller SAML-svaret och skickas till Tableau.</p><p>Som arbetsboksutvecklare kan en visualisering konfigureras för att filtrera data baserat på en angiven region. I det filtret kan du referera till följande beräkning.</p><pre xml:space="preserve">[Region] = USERATTRIBUTE("Region")</pre><p>När Användare2 från region Väst ser den inbäddade visualiseringen visar Tableau endast lämpliga data för region Väst.</p></td></tr><tr><td>Obs!</td><td>Du kan använda funktionen <code>USERATTRIBUTEINCLUDES</code> om du förväntar dig att <code>&lt;'attribute_name'&gt;</code> returnerar flera värden.</td></tr></tbody></table>

### USERATTRIBUTEINCLUDES

**Obs!** Läs [Använda funktioner för användarattribut för att styra och anpassa dataåtkomst](#user_attributes) innan du använder den här funktionen. Mer information, beroende på arbetsflöde, finns i [Authentication and Embedding](https://help.tableau.com/current/api/embedding_api/sv-se/docs/embedding_api_auth.html) i hjälpen för Embedding API v3 (på engelska), Tableau Cloud-avsnittet [OIDC](https://help.tableau.com/current/online/sv-se/openid_auth_server_config.htm#user_attributes) eller [SAML](https://help.tableau.com/current/online/sv-se/saml_config_site.htm#user_attributes), eller Tableau Server-avsnittet [OIDC](https://help.tableau.com/current/server/sv-se/openid_auth_requirements.htm#user_attributes) eller [SAML](https://help.tableau.com/current/server/sv-se/config_saml.htm#user_attributes).

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>USERATTRIBUTEINCLUDES('attribute_name', 'expected_value')</code></td></tr><tr><td>Utdata</td><td>Booleskt</td></tr><tr><td>Definition</td><td><p>Returnerar <code>TRUE</code> om båda följande alternativ är sanna:</p><ul><li><code>&lt;'attribute_name'&gt;</code> ingår i JWT-svaret (via anslutet program, UAT, OIDC-anspråk) eller SAML XML-svaret som skickas till Tableau</li><li>Ett av <code>&lt;'attribute_name'&gt;</code>-värdena är lika med <code>&lt;'expected_value'&gt;</code>.</li></ul><p>Annars returneras <code>FALSE</code>.</p></td></tr><tr><td>Exempel</td><td><p>Anta att ”Region” är användarattributet som ingår i JWT- eller SAML-svaret och skickas till Tableau.</p><p>Som arbetsboksutvecklare kan en visualisering konfigureras för att filtrera data baserat på en angiven region. I det filtret kan du referera till följande beräkning.</p><pre xml:space="preserve">USERATTRIBUTEINCLUDES('Region', [Region])</pre><p>Om Användare2 från region Väst har visar den inbäddade visualiseringen kontrollerar Tableau om användarattributet Region matchar ett av [Region]-fältvärdena. När det är sant visar visualiseringen lämpliga data.</p><p>När Användare3 från region Norr visar samma visualisering kan hon inte se några data då det inte finns någon matchning med [Region]-fältvärdena.</p></td></tr></tbody></table>

## Skapa en användarberäkning

Användarberäkningar fungerar direkt med de användare och grupper som har konfigurerats Tableau Server eller Tableau Cloud. Det går att skapa användarberäkningar och använda dem som filter så att användarna bara ser de data som är relevanta för dem.

Om du till exempel har en kartvisualisering som liknar den nedan – som visar försäljningsdata för 48 amerikanska delstater – kan du skapa en användarberäkning så att endast delar av kartan som är relevanta för varje användare visas, till exempel data som är relevanta för en regionchef kontra en landschef. (En landschef bör kunna se data för hela landet, medan en regionchef endast bör kunna se data för den region denne är chef över).

När den landschefen är inloggad ser denne följande visualisering:

![En ifylld karta över USA som visar total försäljning per region.](/tableau/current/sv-se/pro/desktop/sv-se/Img/userfunctions1.png)

När chefen för den västra regionen är inloggad ser denne endast försäljning för sin region:

![En färgkodad karta över västra USA, där Kalifornien sticker ut med den högsta försäljningsvolymen.](/tableau/current/sv-se/pro/desktop/sv-se/Img/userfunctions2.png)

Följ stegen nedan för att skapa en användarfunktion som fungerar på samma sätt som det här exemplet.

### Innan du börjar

För att följa detta exempel måste du ha tillgång till Tableau Server eller CloudTableau Cloud. Du måste även vara server- eller platsadministratör.

### Steg 1: Skapa användare och grupper

1. Logga in på Tableau Server eller Tableau Cloud.
2. Lägg till följande användare i Tableau Server eller Tableau Cloud:
    
    - Sadie Pawthorne
    - Chuck Magee
    - Fred Suzuki
    - Roxanne Rodriguez
    
    Mer information finns i [Lägg till användare till en plats](http://onlinehelp.tableau.com/current/server/sv-se/sites_addusers.htm) i Tableau Server-hjälpen.
3. Skapa en ny grupp som heter **Landschefer**.
    
    Mer information finns i [Skapa en lokal grupp](http://onlinehelp.tableau.com/current/server/sv-se/groups_create_local.htm) i Tableau Server-hjälpen.
4. Lägg till dig själv i gruppen Landschefer.
    
    Mer information finns i [Lägg a till användare i en grupp](http://onlinehelp.tableau.com/current/server/sv-se/users_add_group.htm) i Tableau Server-hjälpen.

### Steg 2: Skapa visualiseringen

1. Öppna Tableau Desktop och anslut till datakällan **Sample-Superstore**, som medföljer Tableau.
2. Klicka på fliken Datakälla i arbetsytans nedre vänstra hörn.
3. Från rutan Anslutningar, till vänster på sidan Datakälla, drar du bladet Personer till arbetsytan.
4. Klicka på kopplingsikonen och välj vänster.
    
    ![Skapa en vänsterkoppling.](/tableau/current/sv-se/pro/desktop/sv-se/Img/user_functions1.gif)
5. Navigera till ett nytt arbetsblad.
6. I rutan **Data**, under Dimensioner, dubbelklickar du på Län.
    
    En kartvy skapas.
7. Från rutan **Data**, under Mätvärden, drar du Försäljning till Färg på kortet Markeringar.
8. På hyllan Kolumner markerar du fältet Longitud och håller ned Ctrl-tangenten (Kommando på Mac) på tangentbordet för att kopiera det. Dra kopian till höger om originalet på hyllan Kolumner.
    
    ![Skapa en dubbelaxlad karta i Tableau.](/tableau/current/sv-se/pro/desktop/sv-se/Img/user_functions2.gif)
9. På kortet Markeringar klickar du på den andra **Longitud**\-fliken (nederst).
10. Från rutan **Data** drar du Region till Färg på kortet Markeringar.
    
    Kartvyn till höger uppdateras med nya färger.
    
    ![En kartvy med den nya färgpaletten tillämpad.](/tableau/current/sv-se/pro/desktop/sv-se/Img/user_functions3.png)
11. Klicka på listrutan Markeringstyp på kortet Markeringar och välj **Karta**.
    
    ![Kortet Markeringar med Karta valt.](/tableau/current/sv-se/pro/desktop/sv-se/Img/user_functions4.png)
12. Klicka på **Färg** på kortet Markeringar och justera reglaget till 50 % under Opacitet.
13. Klicka på den första **Longitud**\-fliken på kortet Markeringar.
14. Klicka på Färg \> Redigera färgerpå kortet Markeringar och välj **Grå** i listrutan för färgpaletten.
    
    Kartvyn till vänster uppdateras.
    
    ![En kartvy med den nya färgpaletten tillämpad.](/tableau/current/sv-se/pro/desktop/sv-se/Img/user_functions5.png)
15. Högerklicka på fältet **Longitud** till höger på hyllan Kolumner och välj Dubbel axel.
    
    ![Menyn Kolumner med Dubbel axel valt.](/tableau/current/sv-se/pro/desktop/sv-se/Img/user_functions7.png)

Kartan ser ut så här:

![En kartvy med de nya kolumnerna tillämpade.](/tableau/current/sv-se/pro/desktop/sv-se/Img/user_functions6.png)

### Steg 3: Skapa användarberäkningen

1. Välj Analys > Skapa beräknat fält.
2. Gör följande i den beräkningsredigerare som visas:

- Ge det beräknade fältet namnet Användarfilter.
- Ange följande formel:
    
    `[Regional Manager] = USERNAME() OR ISMEMBEROF("National Managers")`
    
    Denna beräkning kontrollerar om en person inkluderas i fältet Region (personer), eller om en person inkluderas i gruppen Landschefer. Om så är fallet returneras det true.
- Klicka på OK när du är klar.

Den nya användarberäkningen visas under Dimensioner i rutan Data. Precis som med de andra fälten kan du använda detta i en eller flera visualiseringar.

### Steg 4: Lägg till användarberäkningen på hyllan Filter

1. I rutan Data, under Dimensioner, drar du Användarfilter till hyllan Filter.
2. I filterdialogrutan som öppnas väljer du True och klickar sedan på OK.
    
    **Obs!** Om du inte är inloggad på Tableau Server eller Tableau Cloud är alternativet True inte synligt. Logga in på Tableau Server eller Tableau Cloud i Tableau Desktop för att välja det. Mer information finns i [Logga in på Tableau Server eller Tableau Cloud från Tableau Desktop](https://help.tableau.com/current/pro/desktop/sv-se/sign_in_server.htm).

### Steg 5: Testa beräkningen

1. I arbetsytans nedre högra hörn i Tableau Desktop klickar du på listrutan Filtrera som användare och ändrar användare till Sadie Pawthorne.
    
    Kartan uppdateras så att den endast visar den västra regionen i USA eftersom Sadie är tilldelad till den västra regionen i bladet Personer.
2. Välj listrutan Filtrera som användare igen och ändra användare till Roxanne Rodriguez.
    
    Kartan uppdateras så att den endast visar den centrala regionen i USA eftersom Roxanne är tilldelad till den centrala regionen i bladet Personer.
3. Välj listrutan Filtrera som användare igen och ändra användare till Chuck Magee.
    
    Kartan uppdateras så att den endast visar den östra regionen i USA eftersom Chuck är tilldelad till den östra regionen i bladet Personer.
4. Välj listrutan Filtrera som användare igen och ändra användare till Fred Suzuki.
    
    Kartan uppdateras så att den endast visar den södra regionen i USA eftersom Fred är tilldelad till den södra regionen i bladet Personer.
5. Välj listrutan Filtrera som användare en gång till och ändra användare tillbaka till dig själv.
    
    Kartan uppdateras så att den visar alla data eftersom du ingår i gruppen Landschefer på servern.

Detta beteende kvarstår när du publicerar vyn till Tableau Server eller Tableau Cloud. Användare som inte finns med i gruppen landschefer eller i bladet Personer i datakällan Sample Superstore ser endast en tom visualisering.

## Se även

[Funktioner i Tableau](https://help.tableau.com/current/pro/desktop/sv-se/functions.htm)

[Tableau-funktioner (efter kategori)](https://help.tableau.com/current/pro/desktop/sv-se/functions_all_categories.htm)

[Tableau-funktioner (i bokstavsordning)](https://help.tableau.com/current/pro/desktop/sv-se/functions_all_alphabetical.htm)