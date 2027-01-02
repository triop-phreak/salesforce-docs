---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d214082836d9dd8c1b89f457eb041dfae27f4446d4dc25fe85d757218933dcf1
title: Lightning-webcomponenten en eenmalige aanmelding configureren met tokenverificatie voor meer informatie
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/lwc_seamless_auth.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/lwc_seamless_auth.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bb9e2c37529dcaaadb314710edcb55bca34507e8dc99f1c97ec2f5262e1883cf
description: Configure Tableau Lightning web components and SSO with token authentication.
products:
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Lightning-webcomponenten en eenmalige aanmelding configureren met tokenverificatie voor meer informatie

Met Tableau Lightning-webcomponenten (LWC) kunnen Salesforce-klanten Tableau-weergaven en Tableau Pulse-statistieken naar Salesforce Lightning-pagina's slepen.

- Met het Tableau View-component kunt u ingesloten weergaven toevoegen vanuit Tableau Cloud of Tableau Server.
- Met het Tableau Pulse-component kunt u ingesloten Tableau Pulse-statistieken toevoegen vanuit Tableau Cloud.

Met de naadloze verificatie van Tableau LWC kunt u Tableau-inhoud bekijken met behulp van vertrouwde tokens voor verbonden apps, zonder dat u zich hoeft aan te melden. Naadloze verificatie is optioneel voor Tableau View LWC en vereist voor Tableau Pulse LWC.

> [!IMPORTANT]
> 
> **Belangrijk**:  
> • [Salesforce-console](https://help.salesforce.com/s/articleView?id=sf.console2_about.htm&type=5)\-apps bieden geen ondersteuning voor het gebruik van Tableau Lightning-webcomponenten.  
> • Case Record-pagina's bieden geen ondersteuning voor het gebruik van Tableau Lightning-webcomponenten met Chatter-e-mails.

## Vertrouwde URL toevoegen

De Tableau-weergave of Pulse-URL die u aan uw Lightning-pagina wilt toevoegen, moet worden toegevoegd als een vertrouwde URL.

1. Selecteer rechtsboven in uw Salesforce-app het tandwiel en selecteer vervolgens Configuratie.
2. Voer in het linker navigatiedeelvenster Vertrouwde URL's in in de zoekbalk Snel zoeken.
3. Selecteer de instellingenpagina voor Vertrouwde URL's.
4. Selecteer Nieuwe vertrouwde URL.
5. Voer een API-naam en URL in en volg de instructies op de instellingenpagina. **Opmerking**: de URL moet beginnen met https://
6. Selecteer voor CSP-context Alles.
7. Vink voor CSP-richtlijnen alle vakjes aan.
8. Selecteer Opslaan.

## Naadloze verificatie inschakelen voor Tableau LWC's

Tableau View en Tableau Pulse LWC's zijn beschikbaar in de Lightning-app-builder zonder dat u enige configuratie hoeft te verrichten. Voor een goede werking van Tableau Pulse LWC is echter tokenverificatie vereist.

### Salesforce-instellingen configureren

De volgende stappen hoeven slechts één keer door een Salesforce\-beheerder te worden uitgevoerd:

1. Selecteer rechtsboven in uw Salesforce\-app het tandwiel en selecteer vervolgens Configuratie.
2. Voer in het linker navigatiedeelvenster Tableau in in de zoekbalk Snel zoeken.
3. Selecteer de instellingenpagina voor Tableau Embedding.
4. Selecteer het selectievakje voor Tokengebaseerde verificatie met eenmalige aanmelding inschakelen.
    
    **Opmerking**: Dit vakje moet worden aangevinkt om de Tableau Pulse LWC te configureren. Voor de Tableau View LWC kunt u ervoor kiezen om geen tokenverificatie in te stellen en u in plaats daarvan handmatig aan te melden wanneer het component wordt geladen.  
      
    Om Tableau View LWC op mobiel te gebruiken, moet u tokengebaseerde verificatie inschakelen en naadloze verificatie instellen.
5. Voor Het veld Tableau-gebruikersidentiteit selecteren, stelt u een gebruikersveld op organisatieniveau in om de gebruiker in Tableau te verifiëren. U moet het Salesforce-gebruikersveld selecteren dat overeenkomt met de Tableau-gebruikersnaam. In de vervolgkeuzelijst wordt de veldwaarde voor de huidige gebruiker weergegeven, of null als er geen waarde is gedefinieerd. Als geen van de gebruikersvelden overeenkomt met de Tableau-gebruikersnaam, selecteert u een leeg veld (bijvoorbeeld Federatie-ID of een aangepast veld). Vul vervolgens het lege veld in met de Tableau-gebruikersnaam van uw gebruikers.
    
    **Opmerking**: de instelling voor het veld Tableau-gebruikersidentiteit geldt voor alle gebruikers en hoeft niet per individu te worden ingesteld.
6. Sla uw wijzigingen op.
7. Als u de Tableau-beheerder bent, houdt u het Salesforce-instellingentabblad Tableau Embedding open terwijl u in de volgende sectie de Tableau-instellingen configureert. Als u niet de beheerder bent, deel dan de Probleem-URL en JWKS-URI met uw Tableau-beheerder.

> [!TIP]
> 
> de instelling voor het veld Tableau-gebruikersidentiteit geldt voor alle gebruikers en hoeft niet per individu te worden ingesteld.

### Tableau-instellingen configureren

Open in één tabblad de instellingenpagina voor Tableau Embedding in uw Salesforce\-organisatie. Ga in een ander tabblad naar uw Tableau-site en volg deze instructies om de verbonden app in te stellen.

Volg voor Tableau Server deze stappen:

1. Meld u als Tableau Server-beheerder aan bij de webinterface van Tableau Services Manager (TSM).
2. Navigeer naar Gebruikersidentiteit en toegang en selecteer vervolgens het tabblad Autorisatieserver.
3. Schakel het selectievakje OAuth-toegang inschakelen voor ingesloten inhoud in.
4. Ga naar de Probleem-URL en JWKS-URI, die u kunt vinden op de instellingenpagina voor Tableau Embedding in uw Salesforce-organisatie. Gebruik de knop Kopiëren op de instellingenpagina voor de Salesforce-organisatie om de waarde van de Uitgever-URL te kopiëren en deze vervolgens in de TSM-webinterface te plakken. Herhaal dit proces voor de JWKS URI-waarde.

**Opmerking**: het JWKS URI-veld is gemarkeerd als optioneel in de TSM-webinterface, maar deze waarde is vereist om naadloze verificatie in Tableau LWC te gebruiken. Tableau Server moet de JWKS-URI kunnen bereiken om een naadloze authenticatie te laten slagen.

6. Selecteer Lopende wijzigingen opslaan.
7. Selecteer rechtsboven op de pagina Lopende wijzigingen en vervolgens Wijzigingen toepassen en opnieuw opstarten om Tableau Server te stoppen en opnieuw op te starten.

Zie [Uw EAS registreren met Tableau Server](https://help.tableau.com/current/server/nl-nl/connected_apps_eas.htm#step-2-register-your-eas-with--tableau-server) voor meer informatie.

Volg voor Tableau Cloud deze stappen:

1. Open de pagina Instellingen van Tableau en kies vervolgens het tabblad Verbonden apps.
2. Selecteer in de vervolgkeuzelijst Nieuwe verbonden app OAuth 2.0-vertrouwensrelatie.
3. Voer in het dialoogvenster Verbonden app maken de Probleem-URL en JWKS-URI in, die u kunt vinden op de instellingenpagina voor Tableau View-insluiting in uw Salesforce\-organisatie. Gebruik de knop Kopiëren op de instellingenpagina voor de Salesforce\-organisatie om de waarde van de Uitgever-URL te kopiëren en deze vervolgens in de Tableau-instellingenpagina te plakken. Herhaal dit proces voor de JWKS URI-waarde.

> [!IMPORTANT]
> 
> **Belangrijk:** in het dialoogvenster Verbonden app maken wordt het veld JWKS URI als optioneel aangemerkt. Deze waarde is echter vereist om naadloze verificatie via Tableau LWC te gebruiken.

5. Schakel het selectievakje Verbonden app inschakelen in.
6. Selecteer Maken.

**Opmerking:** de verbonden app heet Externe autorisatieserver.

Zie [Uw EAS registreren met Tableau Cloud](https://help.tableau.com/current/online/nl-nl/connected_apps_eas.htm?_gl=1*1rfpjn7*_ga*NDAxMzE5Mi4xNjg5ODczMzE5*_ga_8YLN0SNXVS*TmVlZHMgR1RNIENvbmZpZ3VyYXRpb24uMi4xLjE2ODk4ODkwMDAuMC4wLjA.#step-2-register-your-eas-with--tableau-cloud) voor meer informatie.

Als u een hosttoewijzing voor deze site wilt maken, laat u het tabblad Verbonden apps open. U kunt de URL voor deze pagina en de knop Site-ID kopiëren gebruiken om de hosttoewijzingsvelden in de volgende sectie in te vullen.

## Toestaan dat gebruikerskenmerken worden vastgelegd (alleen Tableau Cloud)

Als u [gebruikerskenmerkfuncties](https://help.tableau.com/current/online/nl-nl/lwc_uaf.htm) met Tableau LWC's wilt benutten, dient u toegang in te schakelen in verificatieworkflows.

1. Open de pagina Instellingen van Tableau en kies vervolgens het tabblad Verificatie.
2. Navigeer naar de sectie Gebruikerstoegang beheren in verificatieworkflows.
3. Schakel het selectievakje Vastleggen van gebruikerskenmerken in verificatieworkflows mogelijk maken in.

## Hosttoewijzing instellen of bewerken

Bij het instellen van Tableau LWC is het belangrijk om te begrijpen hoe hosttoewijzing en site-ID's werken, en hoe verificatieopties de configuratie beïnvloeden.

Hosttoewijzing is optioneel, maar het is een handige functie voor nieuwe gebruikers, omdat gebruikers hiermee kunnen voorkomen dat ze een site-ID moeten invoeren in het deelvenster met componenten. In wezen wordt een specifieke Tableau-site toegewezen aan de bijbehorende site-ID. Wanneer iemand dus een weergave van een site met een bestaande hosttoewijzing insluit, hoeft de site-ID niet handmatig te worden ingevoerd. Wanneer zowel hosttoewijzing als een site-ID zijn opgegeven, heeft hosttoewijzing voorrang.

Voor verificatie:

- **Tableau-verificatie voor de hele server** mag niet automatisch een site-ID toevoegen.
- **Tableau-verificatie voor de hele site** moet een site-ID toevoegen om een juiste toegang te garanderen.

Volg deze stappen om een hosttoewijzing te maken of te bewerken.

### Een nieuwe hosttoewijzing maken

1. Selecteer rechtsboven in uw Salesforce-app het tandwiel en selecteer vervolgens Configuratie.
2. Voer in het linker navigatiedeelvenster Tableau in in de zoekbalk Snel zoeken.
3. Selecteer de instellingenpagina voor Tableau Embedding.
4. Selecteer in de sectie Tableau-hosttoewijzing Nieuwe maken.
5. Vul de gegevens van de hosttoewijzing in:
    
    1. **Tableau-site-URL**: voer een URL in voor de Tableau-site die u wilt toewijzen. De URL moet de sitenaam bevatten, tenzij het een installatie op locatie betreft die gebruikmaakt van de standaardsite.
        
        Tableau-site-URL's moeten er als volgt uitzien:
        
        - `https://<CloudPOD>.online.tableau.com/#/site/SITENAME/`
        - `https://<CloudPOD>.online.tableau.com/#/site/SITENAME/Home`
        - `https://<CloudPOD>.online.tableau.com/#/site/SITESAML/connectedApplications`
    2. **Tableau-site-ID**: voer de site-ID in voor de Tableau-site die u wilt toewijzen. U kunt de knop Site-ID kopiëren op de instellingenpagina voor verbonden apps of in het dialoogvenster Delen gebruiken.
    3. **Hosttype Tableau-site**: selecteer Tableau Cloud, Tableau Server (EAS op siteniveau) of Tableau Server (serverbrede EAS).
    
    **Opmerking**: als u een hosttoewijzing voor deze site wilt maken, laat u het tabblad Verbonden apps open. U kunt de URL voor deze pagina en de knop Site-ID kopiëren gebruiken om de hosttoewijzingsvelden in de volgende sectie in te vullen.
6. Selecteer Opslaan. Of, als u wilt terugkeren naar de instellingenpagina van Tableau Embedding zonder op te slaan, selecteert u Annuleren.

### Een hosttoewijzing bewerken

**Opmerking**: Als u hosttoewijzingen van vóór versie 254.10 hebt opgeslagen, moet u het hosttype van Tableau bijwerken. Zie [Het hosttype bijwerken voor opgeslagen Tableau-hosttoewijzingen](#Update) voor meer informatie en herstelinstructies.

U kunt de site-ID en het hosttype voor een bestaande toewijzing bijwerken. Als u de site-URL moet wijzigen, verwijdert u de bestaande toewijzing en maakt u vervolgens een nieuwe toewijzing met de juiste URL.

1. Selecteer op de instellingenpagina van Tableau Embedding in de Salesforce-app Bewerken naast een bestaande hosttoewijzing.
2. Bewerk de velden Tableau-site-ID of Hosttype Tableau-site indien nodig.
3. Selecteer Opslaan. Of, als u wilt terugkeren naar de instellingenpagina van Tableau Embedding zonder op te slaan, selecteert u Annuleren.

## Claimdefinities voor gebruikerskenmerken maken

U kunt gebruikerskenmerkfuncties (User Attribute Functions, ofwel UAF) gebruiken met uw Tableau View- en Pulse Lightning-webcomponenten (LWC) om specifieke data weer te geven op basis van de kenmerken van de gebruiker die een visualisatie bekijkt. Zie [Gebruikerskenmerkfuncties (UAF) benutten met Tableau Lightning-webcomponenten](https://help.tableau.com/current/online/nl-nl/lwc_uaf.htm) voor meer informatie.

## Tableau LWC's toevoegen aan een Lightning-pagina met behulp van Lightning-appsamensteller

Tableau LWC's zijn alleen beschikbaar op de pagina's App, Startpagina en Record Lightning. Zie Lightning-appsamensteller in de hulpsectie van Salesforce voor meer informatie over Lightning-paginatypen en het gebruik van de Lightning-appsamensteller.

**Opmerking:** Case Record-pagina's bieden geen ondersteuning voor het gebruik van Tableau Lightning-webcomponenten met Chatter-e-mails.

Volg deze stappen om een Tableau View of Tableau Pulse LWC toe te voegen aan een bestaande Lightning-pagina:

1. Navigeer naar de Lightning-pagina die u wilt bewerken.
2. Selecteer het tandwielpictogram rechtsboven.
3. Selecteer Pagina bewerken.
4. Ga naar de sectie **Een Tableau LWC toevoegen aan een Lightning-pagina** hieronder.

Volg deze stappen om een Tableau View of Tableau Pulse LWC toe te voegen aan een nieuwe Lightning-pagina:

1. Selecteer rechtsboven in uw Salesforce-app het tandwiel en selecteer vervolgens Configuratie.
2. Voer in het linker navigatiedeelvenster Lightning-appsamensteller in in de zoekbalk Snel zoeken.
3. Selecteer de configuratiepagina Lightning-appsamensteller.
4. Selecteer Nieuwe.
5. Selecteer het paginatype dat u wilt maken. Tableau LWC's zijn beschikbaar op de pagina's App, Startpagina en Record.
6. Selecteer Volgende.
7. Voer een naam in, selecteer een opmaak voor de nieuwe pagina en selecteer vervolgens Gereed.

### Een Tableau LWC toevoegen aan een Lightning-pagina

1. Sleep vanuit de lijst Componenten aan de linkerkant van de pagina het Tableau View- of Tableau Pulse-component naar de pagina.
2. De LWC configureren:
    - [Een Tableau View Lightning-webcomponent configureren](https://help.tableau.com/current/online/nl-nl/lwc_tableau_view.htm)
    - [Een Tableau Pulse Lightning-webcomponent configureren](https://help.tableau.com/current/online/nl-nl/lwc_tableau_pulse.htm)

### De pagina opslaan en activeren

1. Wanneer u klaar bent met het toevoegen en configureren van een Tableau View of Tableau Pulse LWC, selecteert u Opslaan.
2. Als u een nieuwe pagina hebt gemaakt, wordt u gevraagd de pagina te activeren, zodat deze zichtbaar is voor gebruikers. Selecteer Activeren.
3. Op het tabblad Pagina-instellingen van de pagina Activering voert u een naam in, kiest u een pictogram en selecteert u uw zichtbaarheidsvoorkeur.
4. (Optioneel) Op het tabblad Lightning Experience van de pagina Activering kunt u de pagina toevoegen aan verschillende Lightning Experience-apps.
5. (Optioneel) Op het tabblad Mobiele navigatie van de pagina Activering kunt u de pagina toevoegen aan het mobiele navigatiemenu.
6. Selecteer Opslaan.

## Tableau Lightning-webcomponent samenstellen

De Tableau Lightning-webcomponent kan nu worden samengesteld, waardoor deze kan worden ingesloten in aangepaste Lightning-webcomponenten en flexibelere paginalay-outs.

Hierdoor kunnen ontwikkelaars Tableau-visualisaties opnemen als onderdeel van grotere, op maat gemaakte ervaringen in Salesforce, in plaats van beperkt te zijn tot zelfstandige plaatsing op een pagina. De component kan binnen andere LWC's worden gebruikt en dynamisch worden gerenderd op basis van toepassingslogica.

Wanneer u de Tableau LWC in een samengestelde context gebruikt, moet u ervoor zorgen dat alle vereiste configuraties voor naadloze verificatie nog steeds aanwezig zijn, waaronder de volgende:

- Configuratie voor verbonden app
- Vertrouwde URL's
- JWT-verificatie-instellingen
- Hosttoewijzing en configuratie van UAF-functie voor gebruikerskenmerken

Voor samengesteld gebruik gelden dezelfde verificatie- en datatoegangspatronen als voor standaardgebruik.

## Meerdere Tableau-weergaven insluiten

U kunt meer dan één Tableau-weergave op een Salesforce Lightning-pagina insluiten, zolang alle weergaven van dezelfde site afkomstig zijn. Tableau ondersteunt slechts één sessie en die sessie is specifiek voor de site. De meest recent toegekende sessie zal de vorige tenietdoen.

Als u Tableau-weergaven van meerdere sites wilt insluiten, moet u een afzonderlijke Lightning-pagina maken die sitespecifiek is.

## Eenmalige Tableau LWC-aanmelding inschakelen voor een mobiel apparaat

**Opmerking:** Tableau View en Tableau Pulse LWC's zijn beschikbaar op iOS 17.2.1 en hoger.

Houd rekening met de volgende best practices om problemen voor mobiele gebruikers te voorkomen:

- Type Lightning-pagina: mobiele gebruikers hebben toegang tot de pagina's App en Record, maar niet tot Startpagina.  
    
    **Opmerking:** recordpagina's moeten aan een specifiek recordtype worden gekoppeld.
- Als u dezelfde pagina voor zowel desktop- als mobiele gebruikers gebruikt, selecteert u Activering om te controleren of de Lightning-pagina is ingesteld als de standaardinstelling voor de organisatie, zowel voor desktop- als telefoonvormfactoren.
- Overweeg om aparte Lightning-pagina's voor desktop en mobiel te maken om een op maat gemaakte visuele ervaring te bieden. De hoogte voor het Tableau View-component staat vast en wordt niet dynamisch aangepast aan verschillende schermformaten.
- Om een schuifbalk aan een weergave toe te voegen, selecteert u Werkbalk tonen in het eigenschappenvenster van het Tableau View-component.
- Selecteer voor het paginatype App Activering en vervolgens het tabblad Lightning Experience. Voeg uw pagina toe aan de LightningBolt-lijst, zodat deze gemakkelijker te vinden is op mobiele apparaten.
- Op mobiele apparaten blokkeert iOS standaard verkeer tussen websites. Open uw mobiele instellingen, selecteer Salesforce-instellingen en schakel vervolgens Tracking tussen websites toestaan in. Zie [Tracking tussen websites inschakelen](https://help.salesforce.com/s/articleView?id=sf.branded_apps_cross_site_tracking.htm&type=5) voor meer informatie.

## Problemen oplossen met Tableau LWC SSO met tokenverificatie

### Het hosttype bijwerken voor opgeslagen Tableau-hosttoewijzingen

Als u hosttoewijzingen van vóór versie 254.10 hebt opgeslagen, moet u het hosttype van Tableau bijwerken.

1. Controleer op de instellingenpagina Tableau-insluiting of uw opgeslagen hosttoewijzingen een van de volgende Tableau-hosttypen hebben: Tableau Cloud, Tableau Server (serverbrede EAS) of Tableau Server (EAS op siteniveau).
2. Als de toewijzing een ander Tableau-hosttype heeft (bijvoorbeeld TABLEAU\_CLOUD of TABLEAU\_SERVER), selecteert u Bewerken om de hosttoewijzing te bewerken.
3. Selecteer op de pagina Tableau-hosttoewijzing bewerken de juiste instelling in de vervolgkeuzelijst Hosttype Tableau-site en selecteer vervolgens Opslaan.
4. Herhaal stap 1-3 waar nodig voor alle opgeslagen toewijzingen.

### De Salesforce- en Tableau-configuratie verifiëren

1. Verifieer of de waarden Uitgever-URL en JWKS-URI overeenkomen in zowel de Salesforce- als Tableau-instellingen en dat de JWKS-URI eindigt op ID/codes.
    
    - Voor Tableau Cloud opent u de Salesforce-instellingenpagina voor Tableau Embedding in één tabblad. Open in een ander tabblad de Tableau-instellingen van de verbonden apps. Selecteer op het tabblad Verbonden apps Externe autorisatieserver en vervolgens Bewerken. Verifieer of de waarden Uitgever-URL en JWKS-URI overeenkomen en dat de JWKS-URI eindigt op ID/codes.
    - Voor Tableau Server opent u de Salesforce-instellingenpagina voor Tableau Embedding in één tabblad. Meld u vervolgens aan bij de webinterface van Tableau Services Manager (TSM), navigeer naar Gebruikersidentiteit en toegang en open het tabblad Autorisatieserver.
2. Hosttoewijzing verifiëren: als u een hosttoewijzing hebt opgeslagen, verifieert u of deze de juiste site-ID en het juiste hosttype heeft.

### Het JWT-token verifiëren

Selecteer in de eigenschappenbewerker van het Tableau View Lightning-webcomponent de Foutopsporingsmodus om te verifiëren of het JWT-token werkt zoals verwacht.

1. Open de consolelogboeken en kopieer het token.
2. Ga naar de website [jwt.io](https://jwt.io/) en plak het token in het veld Gecodeerd.
3. Verifieer het volgende:

- Het onderwerp ('sub') komt overeen met de Tableau-gebruikersnaam.
- Voor Tableau Cloud en Tableau Server (EAS op siteniveau) is 'tableau: {site-ID}' de doelgroep ('aud').  
    Voor Tableau Server (serverbrede EAS) is 'tableau' de doelgroep ('aud').
- Het bereik ('scp') omvat zowel tableau:views:embed als tableau:insights:embed.
- De EAS-server van de uitgever ('iss') is juist.

### Pagina-activering verifiëren

Soms maakt een gebruiker een Lightning-pagina, maar is deze nog nergens geactiveerd of toegewezen, waardoor gebruikers deze niet kunnen vinden. Selecteer Activering om te verifiëren of de Lightning-pagina is ingesteld als de organisatiestandaard voor de gewenste vormfactoren.

> [!TIP]
> 
> Bij het opsporen van fouten is het handig om een RTF-tekstcomponent naar uw pagina te slepen. Voeg een korte beschrijving toe van het paginatype en de weergave-URL die u probeert in te sluiten. Zo weet u zeker dat de pagina die de eindgebruiker bekijkt ook de pagina is die de beheerder bewerkt.

### Bevestigen dat Tableau View LWC werkt zonder naadloze verificatie (alleen Tableau View LWC)

1. Schakel in het Tableau View-deelvenster op uw Lightning-pagina het selectievakje uit voor Eenmalige aanmelding inschakelen en sla de wijzigingen op.
2. Voor Tableau Server controleert of het veld Site-ID leeg is.
3. Als u via een ander tabblad bent aangemeld bij Tableau, meldt u zich af. Zorg ervoor dat u door naar de URL voor weergave te navigeren, wordt doorgestuurd naar de aanmeldingspagina van Tableau. Meld u niet aan.
4. Navigeer naar de Lightning-pagina. De Tableau View LWC zou een knop Aanmelden bij Tableau moeten weergeven.
5. Selecteer Aanmelden bij Tableau en voer vervolgens uw Tableau-referenties in om u aan te melden.  
    **Opmerking**: als de weergave niet wordt geladen, duidt dit op een groter probleem met de authenticatie bij Tableau.

### Fout: LWC-componentversie wordt niet meer ondersteund (alleen Tableau View LWC)

Om deze fout op te lossen, volgt u deze stappen:

1. Zoek in de lijst Componenten naar Tableau en sleep vervolgens een nieuw Tableau View\-component naar de pagina.
2. Kopieer alle eigenschappen van het Tableau View-venster voor het oude component naar het nieuwe component.
3. Selecteer het verwijderpictogram op het oude component.

### Fout: Neem contact op met uw Salesforce-beheerder om naadloze verificatie voor Tableau te configureren (alleen Tableau Pulse LWC) om Tableau Pulse LWC in te schakelen.

Om deze fout op te lossen, volgt u de stappen op deze pagina om **naadloze verificatie in te schakelen voor Tableau LWC's**.

## Zie ook

[Problemen met verbonden apps oplossen](https://help.tableau.com/current/online/nl-nl/connected_apps_troubleshoot.htm#)

[EAS registreren om SSO voor ingesloten inhoud in te schakelen](https://help.tableau.com/current/server/nl-nl/connected_apps_eas.htm)