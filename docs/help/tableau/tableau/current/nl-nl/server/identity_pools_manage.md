---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a8a60dfccf85da6421aac1b470334922fc8a5eefa642ddf3d7a9c677a1ae5411
title: Identiteitspools instellen en beheren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/identity_pools_manage.md
canonical_url: https://help.tableau.com/current/server/nl-nl/identity_pools_manage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 581a2105dff43d2cc96e7b1ecd9b11a26a1b3f1ceb8a35325e92ed8f56c87039
description: Set up and manage identity pools using the Tableau REST API and server UI, respectively.
products:
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Identiteitspools instellen en beheren

Om identiteitspools te maken en te beheren, moet u met behulp van de Tableau REST OpenAPI programmatische oproepen plaatsen bij de [Identiteitspoolmethoden](https://help.tableau.com/current/api/rest_api/nl-nl/REST/TAG/index.html#tag/Identity-Pools-Methods). U kunt de gebruikersinterface (UI) van Tableau Server rechtstreeks of via de Tableau REST API gebruiken om gebruikers aan een identiteitspool toe te voegen of te beheren.

Het proces voor het instellen van identiteitspools wordt in de volgende stappen samengevat.

1. **Tableau Server configureren en een sessie instellen**.
2. **Gebruikers instellen** door een nieuwe lokale instantie van het identiteitenarchief in te stellen. **Opmerking:** u kunt deze stap overslaan als u een bestaand lokaal identiteitenarchief of het externe identiteitenarchief wilt gebruiken dat u tijdens de installatie van Tableau Server in TSM hebt geconfigureerd.
3. **Verificatie instellen** om uw gebruikers met behulp van OpenID Connect (OIDC) te verifiëren bij Tableau Server.
4. **Een identiteitspool maken** die gebruikmaakt van het identiteitenarchief en OIDC-verificatie die u hebt geconfigureerd.
5. **Gebruikers toevoegen aan een identiteitspool** door Tableau Server UI of REST API te gebruiken om gebruikers in staat te stellen zich aan te melden bij Tableau Server.

Na de installatie kunt u [testen](#test), [beheren](#manage) en [problemen oplossen](#troubleshoot) met uw identiteitspools.

**Opmerking:** u kunt de Postman-verzameling van de [identiteitspools](https://www.postman.com/salesforce-developers/workspace/salesforce-developers/folder/12721794-b229dea8-ee9c-4fbb-80d1-7e9153c207ee) in de Postman-werkruimte van Salesforce Developer gebruiken om meer te weten te komen over de methoden die in dit onderwerp worden beschreven, en om deze methoden te ontwikkelen en testen.

## Vereisten

Voordat u aan de slag kunt gaan met identiteitspools, moet aan de volgende vereisten zijn voldaan:

- Er moet al een integratie met een OIDC-identiteitsprovider (IdP), zoals Okta, zijn geconfigureerd
- U voert Tableau Server 2023.1 of hoger uit
- U hebt de [identiteitsmigratie](https://help.tableau.com/current/server/nl-nl/identity_migration.htm) uitgevoerd. Dit is vereist voor zowel nieuwe Tableau Server-implementaties als Tableau Server-upgrades

## Aan de slag

### Stap 1: Configureer Tableau Server en stel een sessie in

Om wijzigingen in te schakelen die verband houden met het instellen van identiteitspools, is een eenmalige TSM-configuratie en een declaratie van sessie- en hostvariabelen vereist.

**Tableau Server configureren**

1. Open een opdrachtprompt als beheerder op het eerste knooppunt (waar TSM is geïnstalleerd) in het cluster.
2. Voer de volgende opdracht uit:
    
    1. `tsm configuration set -k gateway.external_url -v http://<host>`
    2. `tsm pending-changes apply`
    
    U kunt bijvoorbeeld de volgende opdrachten uitvoeren om uw Tableau Server te configureren, http://myco:
    
    `tsm configuration set -k gateway.external_url -v http://myco`  
    `tsm pending-changes apply`
    
    Zie [gateway.external\_url](https://help.tableau.com/current/server/nl-nl/cli_configuration-set_tsm.htm#gateway_external_url) voor meer informatie.
    
    **Opmerking:** Als deze optie is ingeschakeld, is de opgegeven URL met ingang van versie 2025.3 het eindpunt dat wordt gebruikt voor eenmalige afmelding (SLO).
3. (Optioneel) Voer de volgende opdrachten uit om een beschrijving toe te voegen voor de initiële pool (TSM geconfigureerd):
    
    1. `tsm configuration set -k wgserver.authentication.identity_pools.default_pool_description -v "<description>"`
    2. `tsm pending-changes apply`
    
    U kunt bijvoorbeeld de volgende opdrachten uitvoeren om de beschrijving 'Sign-in for MyCo employees' toe te voegen:
    
    `tsm configuration set -k wgserver.authentication.identity_pools.default_pool_description -v "Sign-in for MyCo employees"`  
    `tsm pending-changes apply`
    
    Zie [wgserver.authentication.identity\_pools.default-poolbeschrijving](https://help.tableau.com/current/server/nl-nl/cli_configuration-set_tsm.htm#initial_pool_description) voor meer informatie.
4. (Optioneel) Voer de volgende opdrachten uit om eenmalig afmelden (SLO) in te schakelen voor de initiële pool (TSM geconfigureerd):
    
    `tsm authentication openid enable-slo`  
    `tsm authentication openid get-slo-redirect-url`
5. Meld u als beheerder aan bij Tableau Server en doe het volgende:
    
    1. Ga naar het ontwikkelaarsgereedschap van de browser en navigeer naar de cookies van de toepassing.
    2. Let op de waarde van workgroup\_session\_id.
    
    Als u bijvoorbeeld in Chrome werkt, klikt u met de rechtermuisknop ergens op de startpagina van Tableau Server, klikt u met de rechtermuisknop en selecteert u Inspecteren. Klik Toepassing in het bovenste navigatiedeelvenster en klik op Cookies in het linker navigatiedeelvenster. Klik onder Cookies op de naam van uw Tableau Server, bijvoorbeeld http://myco.com, en noteer de waarde voor workgroup\_session\_id in het middelste deelvenster.
6. Doe het volgende in het script of het API-ontwikkelaarsgereedschap waarmee u identiteitspoolaanvragen doet met behulp van Tableau REST OpenAPI:
    
    1. Voeg de waarde van workgroup\_session\_id toe als een algemene variabele.
    2. Voeg daarnaast poort 80, de host (de URL van uw Tableau Server) en het protocol (HTTP of HTTPS) toe aan uw algemene variabelen.
    
    In de volgende tabel staan bijvoorbeeld de algemene variabelen die nodig zijn voor uw Tableau Server: http://myco.

| Algemene variabele | Waarde |
| --- | --- |
| Werkgroepsessie-ID | XXX\_2abcDefDwGVzPu1hCQ|FJk5Z6OroPCLEDTKkwDxaeA0YzrIY04f|ca608d3c-fc01-4e40-ae5e-9b2131e4e7xx |
| Poort | 80 |
| Host | http://myco |
| Protocol | HTTP |

### Stap 2: Stel de visualisatie in

Voor Tableau Server moet u een identiteitenarchief configureren om uw Tableau Server-gebruikers op te halen of in te richten.

Bij het opzetten van een identiteitspool kunt u een nieuw of bestaand [lokaal identiteitenarchief](https://help.tableau.com/current/server-linux/nl-nl/plan_identity_store.htm#local-identity-store) gebruiken, of u kunt een [extern identiteitenarchief](https://help.tableau.com/current/server-linux/nl-nl/plan_identity_store.htm#external-identity-store) gebruiken, hetzij Active Directory (AD) of Lightweight Directory Access Protocol (LDAP) als dat externe identiteitenarchief tijdens de installatie van Tableau Server is geconfigureerd.

**Opmerking:** nieuwe AD- of LDAP-instanties die niet de AD- of LDAP-instantie zijn die u tijdens de installatie van Tableau Server in TSM hebt geconfigureerd (ook wel de initiële pool (TSM geconfigureerd) genoemd), kunnen niet worden geconfigureerd met identiteitspools.

**Een identiteitenarchief instellen**

Volg de onderstaande procedure om een nieuw lokaal identiteitenarchief in te stellen. Ga naar [Stap 3: Stel de visualisatie in](#step3) als u een bestaand lokaal identiteitenarchief wilt gebruiken of het identiteitenarchief wilt gebruiken dat u tijdens de installatie van Tableau Server hebt geconfigureerd.

1. Maak een [Aanmelden](https://help.tableau.com/current/api/rest_api/nl-nl/REST/rest_api_ref_authentication.htm#sign_in)\-aanvraag voor de Tableau REST API om een referentietoken te genereren.
    
    #### Voorbeeld
    
    ##### URI
    
    `POST https://myco/api/3.19/auth/signin`
2. Nadat de referentietoken is gegenereerd, voegt u het referentietoken toe aan de header van alle volgende API-aanvragen.
3. Configureer het identiteitenarchief door het eindpunt [Identiteitenarchief configureren](https://help.tableau.com/current/api/rest_api/nl-nl/REST/TAG/index.html#tag/Identity-Pools-Methods/operation/AuthnService_RegisterIdentityStoreTAG) aan te roepen met behulp van de Tableau REST API OpenAPI.
4. Geef in de aanvraag het volgende op:
    
    1. Type. De typewaarde is altijd 0 voor een lokaal identiteitenarchieftype. Als u een bestaand lokaal identiteitenarchief wilt gebruiken of het identiteitenarchief wilt gebruiken dat u tijdens de installatie van Tableau Server in TSM hebt geconfigureerd, hoeft u geen nieuwe instantie van het lokale identiteitenarchief in te stellen. Ga in plaats daarvan naar Stap 3: Stel verificatie in, hieronder.
    2. Naam. De naam moet uniek zijn.
    3. Weergavenaam. Dit is optioneel.
    
    #### Voorbeeld
    
    ##### URI
    
    https://myco/api/-/authn-service/identity-stores/
    
    ##### Hoofdtekst van aanvraag (JSON)
    
    ```
    {
    "type": "0",
    "name": "Local identity store #1",
    "display_name": "Local identity store #1"
    }
    ```
    
    ##### Tekst van reactie
    
    _Geen_

### Stap 3: Stel de visualisatie in

U kunt de verificatiemethode OpenID Connect (OIDC) configureren om uw gebruikers te verifiëren.

**Opmerking:** OIDC is momenteel de enige verificatiemethode die kan worden geconfigureerd voor identiteitspools, ongeacht het type identiteitenarchief dat u met de identiteitspool gebruikt.

**Configuratie van doorstuurproxy (optioneel)**

Als uw organisatie een doorstuurproxy-server gebruikt en Tableau Server op Windows is geïnstalleerd, moet u Tableau Server mogelijk configureren om OIDC-verzoeken naar de IdP via de proxy te routeren. Om de proxy te configureren volgt u de stappen die worden beschreven in [De fout 'OpenID Connect is niet correct geconfigureerd op de server' bij aanmelding](#proxy) nadat u de verificatie hebt ingesteld.

**Verificatie instellen**

1. Nadat u een identiteitenarchief hebt ingesteld, roept u het [verificatieconfiguratie maken](https://help.tableau.com/current/api/rest_api/nl-nl/REST/TAG/index.html#tag/Identity-Pools-Methods/operation/AuthnService_RegisterAuthConfiguration)\-eindpunt aan met behulp van de Tableau REST API OpenAPI.
2. Geef in de aanvraag het volgende op:
    
    1. Verificatietype. De waarden voor het verificatietype zijn "`OIDC`".
    2. iFrame. De standaardwaarde van iFrame is "`false`".
    3. De vereiste OIDC-client-ID, het clientgeheim, de configuratie-URL, de ID-claim, clientverificatie en gebruikersnaamclaim.
        
        - De client-ID en het clientgeheim worden door uw OIDC IdP verstrekt.
        - De configuratie-URL wordt ook door uw IdP verstrekt. De URL heeft doorgaans de volgende indeling: `https://<idp_url>/.well-known/openid-configuration`.
        - De standaardwaarde van de ID-claim is "`sub`". Zie [De sub-claim wijzigen](https://help.tableau.com/current/server/nl-nl/openid_auth_requirements.htm#sub) voor meer informatie.
        - De standaardwaarde voor clientverificatie is "`CLIENT_SECRET_BASIC`".
        - De standaardwaarde voor de gebruikersnaamclaim is "`email`". Zie [Standaard: e-mailclaim gebruiken om gebruikers toe te wijzen](https://help.tableau.com/current/server/nl-nl/openid_auth_requirements.htm#email) voor meer informatie.
        
        **Over gebruikersnaamclaim**
        
        Tableau gebruikt de gebruikersnaamclaim om overeenkomende identiteiten te vinden. Als u ID's opgeeft bij het aan Tableau Server toevoegen van gebruikers, wordt de ID gebruikt om de waarde te vinden die is opgegeven in de gebruikersnaamclaim. Als er geen identificatiedata worden opgegeven, gebruikt Tableau standaard de gebruikersnaam die in Tableau Server is ingesteld.
        
        **Opmerkingen:**
        
        - Als u van plan bent deze verificatieconfiguratie te gebruiken met een identiteitspool die AD als identiteitenarchief gebruikt, moet u ervoor zorgen dat de toegewezen gebruiker de AD-waarde sAMAccountName in de gebruikersnaamclaim heeft.
        - Als u van plan bent deze verificatieconfiguratie te gebruiken met een identiteitspool die LDAP als identiteitenarchief gebruikt, moet u ervoor zorgen dat de toegewezen gebruiker de LDAP-gebruikersnaamwaarde in de gebruikersnaamclaim heeft.

#### Voorbeeld

##### URI

https://myco/api/-/authn-service/auth-configurations/

##### Hoofdtekst van aanvraag (JSON)

```
{
"auth_type": "OIDC",
"iframed_idp_enabled": true,
"oidc": {
	"client_id": "Xxx1hotzhjv4tyCd08",
	"client_secret": "XxXd2NCxY-BiLu_zcIwr2lJZLziT_7sw9Fi6XX3",
	"config_url": "https://admin.okta.com/.well-known/openid-configuration",
	"custom_scope": "",
	"id_claim": "sub",
	"username_claim": "email",
	"client_authentication": "CLIENT_SECRET_BASIC",
	"essential_acr_values": "",
	"voluntary_acr_values": "",
	"prompt": "login,consent",
	"connection_timeout": 100,
	"read_timeout": 100,
	"ignore_domain": false,
	"ignore_jwk": false
	}
}
```

##### Tekst van reactie

_Geen_

### Stap 4: Maak een identiteitspool

Afhankelijk van het identiteitenarchief dat u tijdens de installatie van Tableau Server hebt geconfigureerd, kan de identiteitspool die u maakt slechts één van de volgende combinaties van identiteitenarchief en verificatiemethode hebben:

- AD-identiteitenarchief + OIDC-verificatie
- LDAP-identiteitenarchief + OIDC-verificatie
- Lokaal identiteitenarchief + OIDC-verificatie

Voor de eerste twee combinaties moet de initiële pool (TSM geconfigureerd) geconfigureerd zijn voor het gebruik van AD of LDAP.

**Een identiteitspool creëren**

Met de hieronder beschreven procedure wordt er een identiteitspool gemaakt met de laatste combinatie, "Lokaal identiteitenarchief + OIDC-verificatie".

1. Nadat u OIDC-verificatie hebt geconfigureerd, roept u het [Identiteitspool maken](https://help.tableau.com/current/api/rest_api/nl-nl/REST/TAG/index.html#tag/Identity-Pools-Methods/operation/AuthnService_RegisterIdentityPool)\-eindpunt aan met behulp van de Tableau REST API OpenAPI.
2. Geef in de aanvraag het volgende op:
    
    1. Naam en beschrijving voor de identiteitspool. Zowel de naam als de beschrijving van de identiteitspool zijn voor alle gebruikers op de Tableau Server-startpagina zichtbaar.
    2. Instantie-ID van identiteitenarchief en instantie-ID van verificatietype.
        
        **Opmerkingen:**
        
        - Om de instantie-ID van het identiteitenarchief en de instantie-ID van het verificatietype te verkrijgen, kunt u het [Identiteitenarchief vermelden](https://help.tableau.com/current/api/rest_api/nl-nl/REST/TAG/index.html#tag/Identity-Pools-Methods/operation/AuthnService_ListIdentityStoresTAG)\-eindpunt en het [Verificatieconfiguraties vermelden](https://help.tableau.com/current/api/rest_api/nl-nl/REST/TAG/index.html#tag/Identity-Pools-Methods/operation/AuthnService_ListAuthConfigurations)\-eindpunt aanroepen.
        - Als u een identiteitspool wilt maken die gebruikmaakt van het identiteitenarchief dat u tijdens de installatie van Tableau Server in TSM hebt geconfigureerd, is de waarde van de instantie van het identiteitenarchief altijd `'1'`.
    
    #### Voorbeeld
    
    ##### URI
    
    https://myco/api/-/authn-service/identity-pools/
    
    ##### Hoofdtekst van aanvraag (JSON)
    
    ```
    {
    "name": "MyCo contractors",
    "identity_store_instance": "2",
    "auth_type_instance": "0",
    "is_enabled": true,
    "description": "Sign-in for MyCo contractors"
    }
    ```
    
    #### Voorbeeldtekst van reactie
    
    _Geen_
3. Nadat u de identiteitspool hebt gemaakt, gaat u naar uw IdP-configuraties en stelt u de aanmeldingsomleidings-URI in op `http://<host>/authn-service/authenticate/oidc/<identity_pool_id>/login.`
    
    Bijvoorbeeld: `http://myco/authn-service/authenticate/oidc/XXtgfe21-74d2-3h78-bdg6-g2g6h1234567/login`
    
    **Opmerking:** om de identiteitspool-ID te verkrijgen, kunt u het [Identiteitspools vermelden](https://help.tableau.com/current/api/rest_api/nl-nl/REST/TAG/index.html#tag/Identity-Pools-Methods/operation/AuthnService_ListIdentityPools)\-eindpunt aanroepen.

**Opmerkingen:**

- U kunt zoveel identiteitspools maken als uw organisatie nodig heeft.
- Er worden andere identiteitenarchieftypen en verificatiemethoden ondersteund door de geconfigureerde initiële pool (TSM). Zie [Verificatie](https://help.tableau.com/current/server/nl-nl/security_auth.htm) voor meer informatie.

### Stap 5: Voeg gebruikers aan identiteitspool toe

U kunt Tableau Server rechtstreeks gebruiken om gebruikers aan een identiteitspool toe te voegen. Gebruikers moeten tot de initiële pool (TSM geconfigureerd) behoren of aan een identiteitspool worden toegevoegd om zich bij Tableau Server te kunnen aanmelden. Wanneer u gebruikers toevoegt aan een identiteitspool, kan uw workflow veranderen, afhankelijk van het identiteitenarchief dat met de identiteitspool is geconfigureerd.

**Gebruikers toevoegen**

In de onderstaande procedure wordt beschreven hoe u gebruikers via de gebruikersinterface van Tableau Server aan een identiteit toevoegt. U kunt echter gebruikers aan een identiteitspool toevoegen met behulp van de Tableau REST API door het [Gebruiker toevoegen aan identiteitspool](https://help.tableau.com/current/api/rest_api/nl-nl/REST/rest_api_ref_identity_pools.htm#add_user_to_idpool)\-eindpunt aan te roepen.

1. Meld u als beheerder aan bij Tableau Server UI.
2. Selecteer in het linker navigatiedeelvenster Gebruikers (of Alle sites > Gebruikers voor een Tableau Server met meerdere sites).
3. Klik op de knop Gebruikers toevoegen en selecteer Nieuwe gebruiker maken of Gebruikers uit bestand importeren.
    
    Voor **Nieuwe gebruiker maken**:
    
    1. Selecteer de identiteitspool waaraan u de nieuwe gebruiker wilt toevoegen en klik op Volgende.
        
        1. Als u een identiteitspool hebt geselecteerd die is geconfigureerd met een AD- of LDAP-identiteitenarchief, voert u gebruikersnamen in, en wijst u sitelidmaatschap en siterollen toe. Wanneer u klaar bent, klikt u op de knop Gebruikers importeren.
        2. Als u een identiteitspool hebt geselecteerd die is geconfigureerd met een lokaal identiteitenarchief, voert u de gebruikersnaam in. Het dialoogvenster wordt uitgebreid, zodat u een weergavenaam, een identificatie (in de meeste gevallen) en een e-mailadres kunt toevoegen en de site en siterollen kunt instellen. Wanneer u klaar bent, klikt u op de knop Gebruiker maken.
            
            Zie [Siterollen voor gebruikers instellen](https://help.tableau.com/current/server/nl-nl/users_site_roles.htm) voor meer informatie over gebruikersnamen en hoe u sitelidmaatschap en siterollen toewijst.
            
            **Over gebruikersnamen en identificatiedata in Tableau**
            
            Een gebruikersnaam is de informatie waarmee de systeemgebruiker wordt aangeduid. Een identificatiecode wordt gebruikt als aanvulling op de gebruikersnaaminformatie en kan door externe identiteitenarchieven worden gebruikt als alternatief voor gebruikersnamen.
            
            In Tableau is een gebruikersnaam een onveranderlijke waarde die wordt gebruikt om de gebruiker aan te melden bij Tableau. Identificatoren zijn veranderlijke waarden die worden gebruikt in de identiteitsstructuur van Tableau om gebruikers te koppelen aan hun gebruikersnamen. Met behulp van ID's is Tableau flexibeler, omdat deze kunnen afwijken van de gebruikersnaam. Als er wijzigingen zijn in de gebruikersnaam in het externe identiteitenarchief, kunnen Tableau Server-beheerders de identificatie bijwerken om ervoor te zorgen dat gebruikers aan de juiste gebruikersnamen worden gekoppeld.
            
            Wanneer u een bestaande gebruiker aan een identiteitspool toevoegt, verwacht u misschien dat u een identificatiecode kunt instellen. Als een bestaande gebruiker bijvoorbeeld tot een identiteitspool behoort die is geconfigureerd met een lokaal identiteitenarchief en u wilt de gebruiker toevoegen aan een identiteitspool die is geconfigureerd met een AD-identiteitenarchief, vragen we u om de gebruikersnaam op te geven om te kunnen zoeken naar ID's die aan die gebruiker zijn gekoppeld. Als een bestaande gebruiker daarentegen tot een identiteitspool behoort die is geconfigureerd met een AD-identiteitenarchief en u deze wilt toevoegen aan een identiteitspool die is geconfigureerd met een lokaal identiteitenarchief, vragen wij u om een optionele identificatie op te geven. Een uitzondering hierop is als u een gebruiker wilt toevoegen aan de initiële pool (TSM geconfigureerd) die is geconfigureerd met een lokaal identiteitenarchief en lokale verificatie. U kunt geen identificatie voor die gebruiker instellen.
    
    Voor **Gebruikers uit bestand importeren**:
    
    1. Upload een .csv-bestand met daarin de volgende kolommen in de aangegeven volgorde:
        
        `username, password, display name, license level, admin level, publishing capability, email address, identity pool name, identifier`
        
        **Opmerking:** alleen de kolommen username en password zijn verplicht. Als u echter geen identiteitspoolnaam opgeeft, wordt de gebruiker toegevoegd aan de initiële pool (TSM geconfigureerd). Zie [Richtlijnen voor CSV-importbestand](https://help.tableau.com/current/server/nl-nl/csvguidelines.htm) voor meer informatie.
        
        Stel bijvoorbeeld dat u Henry Wilson en Fred Suzuki wilt toevoegen aan de identiteitspool General Contractors. In uw .csv-bestand kunnen dan de volgende waarden worden opgenomen zijn:
        
        `henryw,henrypassword,Henry Wilson,Viewer,None,yes,hwilson@myco.com,General Contractors,hwilson`  
        `freds,fredpassword,Fred Suzuki,Creator,None,no,fsuzuki@myco.com,General Contractors,fsuzuki`

**Opmerking:** wanneer er een of meer identiteitspools worden gemaakt, wordt de landingspagina van Tableau Server bijgewerkt met aanmeldingsopties voor gebruikers die lid zijn van die identiteitspools. Zie [Gebruikers inrichten en verifiëren met identiteitspools](https://help.tableau.com/current/server/nl-nl/identity_pools.htm) voor meer informatie.

## Identiteitspools testen

Nadat u een identiteitspool hebt ingesteld, raden wij u aan deze te testen door u af te melden bij Tableau Server en u opnieuw aan te melden als een gebruiker die tot de identiteitspool behoort. Zorg ervoor dat u het aanmeldingsproces voltooit om er zeker van te zijn dat OIDC-verificatie juist is geconfigureerd.

**Opmerking:** als u een optionele beschrijving voor de initiële pool (TSM geconfigureerd) hebt geconfigureerd in [Stap 1: Configureer Tableau Server en stel een sessie in](#step1) of een [Serverinstellingen (algemeen en aanpassing)](https://help.tableau.com/current/server/nl-nl/maintenance_set.htm)\-opmerking hebt voor Tableau Server, raden we aan de beschrijving specifiek te maken voor gebruikers die zich aanmelden met behulp van de initiële pool (TSM geconfigureerd) en dat de 'Aanmelding aanpassen'-opmerking van toepassing is op alle gebruikers die zich aanmelden bij Tableau Server.

## Identiteitspools beheren

U kunt de gebruikers in identiteitspools beheren via de pagina Gebruikers op serverniveau en via de pagina Gebruikers op siteniveau. Op de pagina Gebruikers kunt u zien tot welke identiteitspools gebruikers behoren en krijgt u een samenvatting van de identiteitspool.

Voor alle andere taken voor het beheer van identiteitspools, waaronder het bijwerken van een verificatieconfiguratie of identiteitspool en het verwijderen van een lokaal identiteitenarchief of identiteitspool, gebruikt u de Tableau REST API OpenAPI die wordt beschreven in de [Identiteitspoolmethoden](https://help.tableau.com/current/api/rest_api/nl-nl/REST/TAG/index.html#tag/Identity-Pools-Methods).

## Problemen met identiteitspools oplossen

### Beperkingen van identiteitspools

Identiteitspools zijn alleen beschikbaar bij Tableau Server.

**Opmerking:** identiteitspools zijn momenteel alleen beschikbaar voor configuratie op serverniveau. Identiteitspools kunnen niet worden beperkt tot een site.

### Op de landingspagina van Tableau Server staan IdP-fouten

Op de startpagina van Tableau Server kan onder de primaire aanmeldingsoptie naast een aanmeldingsoptie voor een identiteitspool een foutmelding over de IdP worden weergegeven. Dit probleem met OIDC-verificatie kan optreden wanneer een of beide van de volgende situaties van toepassing zijn: 1) Tableau Server is niet geconfigureerd om een externe URL naar de IdP te sturen en 2) de algemene variabelen zijn niet gedeclareerd.

Om dit probleem op te lossen, moet u de procedure voltooien die hierboven wordt beschreven in [Stap 1: Configureer Tableau Server en stel een sessie in](#step1).

### Op de landingspagina van Tableau Server worden geen identiteitspools weergegeven

Als de identiteitspoolfunctie is uitgeschakeld, kunt u deze opnieuw inschakelen met de volgende TSM-opdrachten:

tsm configuration set -k features.IdentityPools -v true

tsm configuration set -k features.NewIdentityMode -v true

tsm configuration set -k wgserver.authentication.legacy\_identity\_mode.enabled -v false

tsm pending-changes apply

**Opmerking:** wanneer u deze opdrachten uitvoert, wordt Tableau Server opnieuw opgestart.

## De fout 'OpenID Connect is niet correct geconfigureerd op de server' bij aanmelding

Als gebruikers zich aanmelden bij Tableau Server, wordt de volgende fout getoond:

_'OpenID Connect is niet correct geconfigureerd op de server. Neem contact op met de Tableau Server-beheerder voor hulp.'_

Als uw organisatie een doorstuurproxy-server gebruikt en Tableau Server op Windows is geïnstalleerd, moet u Tableau Server mogelijk configureren om OIDC-verzoeken naar de IdP via de proxy te routeren. Om dit probleem op te lossen, configureert u de proxy-instellingen voor Tableau Server met behulp van TSM.

1. Open een opdrachtprompt als beheerder op het eerste knooppunt (waar TSM is geïnstalleerd) in het cluster.
2. Voer de volgende opdracht uit om proxy's in te schakelen:
    
    1. `tsm configuration set -k tomcat.useSystemProxies -v true`
3. Voer de volgende opdrachten uit om de proxyhost en -poort in te stellen en Tableau Server opnieuw te starten:
    
    1. `tsm configuration set -k tomcat.http.proxyHost -v <proxy_host>`
    2. `tsm configuration set -k tomcat.http.proxyPort -v <proxy_port>`
    3. `tsm pending-changes apply`
    
    **Opmerkingen:**
    
    - Vervang `<proxy_host>` en `<proxy_port>` met de proxy-informatie voor uw omgeving. Voeg geen 'http://' toe in `<proxy_host>`.
    - Voor HTTPS-proxy's kunt u in plaats hiervan de sleutel-waardeparen `tomcat.https.proxyHost` en `tomcat.https.proxyPort` gebruiken.