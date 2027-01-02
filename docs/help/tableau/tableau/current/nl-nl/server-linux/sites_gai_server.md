---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d0f547e4fdd5557c9c5a120f0b090f5c3e60e1c61f650d27321ad492f706f0ce
title: AI in Tableau inschakelen voor uw site
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/sites_gai_server.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/sites_gai_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6f430832df6f609d2b159581751834728ea9b7dd617e707d6cdd616a6f04178c
description: Turn on AI in Tableau for your Tableau Server site.
products:
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# AI inschakelen in uw Tableau Server-site

_Ondersteund in Tableau Server versie 2025.3 en hoger._

**Opmerking**: Bij gebruik van Tableau Agent in Tableau Server is geen extra capaciteit voor kerngebaseerde omgevingen vereist.

Zie [AI inschakelen in uw Tableau Cloud-site](https://help.tableau.com/current/online/nl-nl/setup_tabAI_site_setting.htm) voor meer informatie over hoe u Tableau Agent voor Tableau Cloud kunt configureren.

Als Tableau Server-beheerder kunt u generatieve AI-mogelijkheden voor uw site configureren.Door AI in Tableau in te schakelen, kunnen gebruikers met Tableau Agent communiceren via webauthoring, Tableau Prep en Dashboards (versie 2026.3 en later) om data-analyses te vereenvoudigen, berekeningen te maken, meer te weten te komen over hun dashboard, inzichten te krijgen en vragen te stellen over hun data.

Vanaf versie 2025.3 ondersteunt Tableau Server rechtstreeks verbinding met AI-modellen. Vanaf versie 2026.3 kunt u verzoeken ook via een aangepaste gateway (bèta) routeren.

Raadpleeg de volgende bronnen voor meer informatie over het gebruik van Tableau Agent:

- [Weergaven maken en data verkennen met Tableau Agent](https://help.tableau.com/current/pro/desktop/nl-nl/desktop_einstein.htm)
- [Tableau Prep-flows maken met Tableau Agent](https://help.tableau.com/current/prep/nl-nl/prep_einstein.htm)
- [Tableau Agent in dashboards (bèta)](https://help.tableau.com/current/pro/desktop/nl-nl/dashboard_narratives_overview.htm)

## Overwegingen

AI in Tableau in Tableau Server is afhankelijk van een verbinding met en het gebruik van uw eigen LLM-provider.Houd bij het configureren van AI in Tableau voor Tableau Server rekening met het volgende:

### PII en databeveiliging

In tegenstelling tot Tableau Cloud maakt AI in Tableau in Tableau Server rechtstreeks verbinding vanuit uw Tableau Server-implementatie naar de geselecteerde LLM-provider of via een aangepaste gateway (versie 2026.3 en later).Voor uw aanvragen wordt geen gebruikgemaakt van de Einstein Vertrouwenslaag en de daaraan gekoppelde functies voor datagovernance, zoals ingebouwde PII-maskering.Tableau stuurt uw gebruikersvraag en een klein, aselect voorbeeld van waarden per veld naar uw LLM-provideraccount.Zie [AI in Tableau en vertrouwen](https://help.tableau.com/current/tableau/nl-nl/tableau_gai_einstein_trust.htm) voor meer informatie.

### Facturatie

Wanneer u verbinding maakt met Tableau Agent in Tableau Server, gebruikt u uw eigen LLM-providerinstantie.Uw data worden verzonden via deze toegewijde verbinding en niet via de Einstein Vertrouwenslaag. Daarom worden hiervoor geen kosten in rekening gebracht.Uw verbruik wordt rechtstreeks gefactureerd conform uw specifieke LLM-providerovereenkomst.

### Naleving voor ondernemingen

In plaats van rechtstreeks verbinding te maken met uw LLM-provider kunt u vanaf Tableau Server versie 2026.3 een aangepaste gateway (bèta) configureren.Hiermee kunt u AI-verkeer naar het model van uw keuze routeren en beleid afdwingen, zoals aangepaste logboekregistratie, snelheidsbeperkingen en netwerkbeleid zonder vertrouwen.

Ter ondersteuning van het volgen en controleren van gebruik stuurt Tableau de identiteit van de aanvragende gebruiker naar uw gateway als aangepaste HTTP-kopteksten op elke `/chat/completions`\- en `/embeddings`\-aanvraag, zodat u het gebruik en de populatie actieve gebruikers rechtstreeks kunt meten op basis van wat de gateway ontvangt, zonder afhankelijk te zijn van Tableau Server-logboeken.

**Opmerkingen:** de identiteit staat in de aanvraagkopteksten, niet in de hoofdtekst.In deze bèta gebruikt de aanvraagtekst een aangepaste API-specificatie die geen gebruikersveld heeft.Aggregeer uw logboeken op basis van de kopteksten, niet op de payload.

Voor de bètaversie moet u een tussenliggende gateway toevoegen die voldoet aan de bèta-API-specificaties, zodat uw LLM-gateway verzoeken van Tableau Agent kan verwerken.Zie [https://github.com/tableau/rest-api-samples/tree/master/llm-open-connector-beta](https://github.com/tableau/rest-api-samples/tree/master/llm-open-connector-beta) voor meer informatie.

Tableau bevat de volgende kopteksten voor aanvragen van gebruikersidentiteit:

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><td><b>Koptekst van aanvraag</b></td><td><b>Beschrijving</b></td></tr><tr><td><code>Tableau-User</code> uit</td><td>De weergavenaam van de gebruiker</td></tr><tr><td><code>Tableau-UserEmail</code> uit</td><td>Het e-mailadres van de gebruiker</td></tr><tr><td>T<code>ableau-SiteName</code></td><td>De Tableau-sitenaam</td></tr><tr><td><code>Tableau-LLMModel</code> uit</td><td>Het model dat wordt aangeroepen</td></tr></tbody></table>

**Zoekopdracht naar beste vermogen**: voor tracking is een succesvolle zoekopdracht vereist.Bijvoorbeeld: `Tableau-UserEmail` is een zoekopdracht naar beste vermogen.Als deze koptekst niet aanwezig is en wordt weggelaten op basis van uw serverconfiguratie, mislukt het opzoeken, maar de aanvraag slaagt nog steeds.Voor nauwkeurige tracking kunt u uw statistieken voor gebruik/actieve gebruiker opbouwen met behulp van een koptekst die altijd aanwezig is, zoals: `Tableau-User`.

## Vereisten voor het inschakelen van AI in Tableau Server

Om Tableau Agent voor Tableau Server te configureren en in te schakelen, hebt u het volgende nodig:

- Tableau Server-beheerdersrol.De AI-instelling in Tableau is sitespecifiek. Wanneer u deze optie inschakelt, kunnen alle gebruikers met toegang tot de site de AI-functie gebruiken.
- Actief LLM-provideraccount of aangepast gateway-eindpunt.Afhankelijk van onze verificatiemethode, een actieve implementatie met API-sleutels, eindpunt-URL's of OAuth-referenties
- Uw API-sleutel.U hebt dit nodig om Tableau Server te verbinden met uw OpenAI, Azure OpenAI LLM-provider of met uw aangepaste gateway wanneer u de verificatiemodus voor API-sleutels gebruikt.Wij adviseren u de standaardbeveiligingspraktijken te volgen en de API-sleutel regelmatig te roteren.
- Als u Azure OpenAI gebruikt, een geïmplementeerd model voor chatten/aanvullen en insluiten in Azure.
- De LLM-modellen waarvan u wilt dat Tableau Agent ze gebruikt om taken uit te voeren, zoals het begrijpen van gebruikersaanvragen en het retourneren van relevante uitvoer.Vanaf versie 2026.3 kunt u de voorgestelde standaardinstellingen accepteren als u een directe OpenAI-verbinding gebruikt.U kunt ook uw eigen modellen selecteren.Als u Azure OpenAI of een aangepaste gatewayverbinding gebruikt, moet u uw modellen selecteren.
    
    Tableau beveelt de volgende modellen aan voor de beste resultaten:
    
    - Gebruikersaanvragen begrijpen (model voor kleine/snelle taken): gpt-4o-mini of hoger
    - Analytische taken uitvoeren (complexe redeneringen of groot model): gpt-4o of hoger of Claude Sonnet 4.6 of hoger
    - Datacontext verwerken (insluitingsmodel): text-embedding-3-small of een vergelijkbaar klein insluitingsmodel dat wordt ondersteund door uw LLM-provider.
- Als u een doorstuurproxy met Tableau Server gebruikt, moet u deze configureren voor communicatie met de LLM.Zie [Een doorstuurproxy configureren](#configure_fwd_proxy) hieronder voor meer informatie.

## Ondersteunde verbindingen

<table style="width: 100%;"><colgroup><col><col><col></colgroup><tbody><tr><td><b>Verbindingstype</b></td><td><b>Ondersteunde host/provider</b></td><td><b>Ondersteunde verificatiemodi</b></td></tr><tr><td><b>OpenAI</b></td><td>OpenAI API</td><td>API-sleutel</td></tr><tr><td><b>Azure OpenAI</b> (Tableau Server-versie 2026.2 en later)</td><td>Microsoft Azure OpenAI Service</td><td>API-sleutel</td></tr><tr><td><b>Aangepaste gateway (bèta)</b> (Tableau Server-versie 2026.3 en later)</td><td>Elk model</td><td>Geen verificatie, API-sleutel, OAuth</td></tr></tbody></table>

## Beschikbare functies

De volgende AI in Tableau-functies zijn beschikbaar in Tableau Server:

- Tableau Web in Authoring: maakt visualisaties of voert taken voor u uit met behulp van een conversationele gebruikersinterface zodat gebruikers data kunnen verkennen, visualisaties en berekeningen kunnen maken en inzichten krijgen met behulp van Tableau Agent in Tableau Server-webauthoring en in Tableau Desktop (versie 2025.3 en later).Zie [Uw data verkennen met Tableau Agent](https://help.tableau.com/current/online/nl-nl/web_author_einstein.htm) voor meer informatie over Tableau Agent.
- Tableau Agent in Dashboards (bèta):Vereist Tableau Server+.Niet beschikbaar bij gebruik van een aangepaste gateway met OAuth-verificatie.U dient u aan te melden voor de bèta voordat u deze functie kunt inschakelen.Geef Dashboard-gebruikers en -auteurs de mogelijkheid om snel een overzicht te krijgen van hun dashboard of inzicht te krijgen in de visualisaties in hun dashboard.Ze kunnen ook vragen stellen over hun data via de vraag-en-antwoordfunctie van het dashboard.Als dashboardauteur kunt u elke mogelijkheid in- of uitschakelen op dashboardniveau.U kunt de dashboardinzichten ook zo configureren dat bepaalde werkbladen wel of juist niet worden opgenomen, of dat het zich alleen op bepaalde soorten inzichten richt.Zie [Tableau Agent in Dashboards (bèta)](https://help.tableau.com/current/pro/desktop/nl-nl/dashboard_narratives_overview.htm) voor meer informatie.
    
    **Opmerking**: Tableau Agent in Dashboards vereist dat gebruikers over de machtigingsmogelijkheden AI-toegang en Volledige dataquery beschikken voor alle werkmappen waarmee ze Tableau Agent willen gebruiken.De machtiging Volledige dataquery geeft Tableau Agent toegang tot de onderliggende data die nodig zijn om te functioneren.Zie [Machtigingen](https://help.tableau.com/current/online/nl-nl/permissions.htm#DashboardAgent) voor meer informatie.
- Tableau Agent in Tableau Prep: biedt suggesties voor stappen om uw data op te schonen en te transformeren: hiermee kunnen gebruikers hun data opschonen, berekende velden maken en flows opstellen met behulp van Tableau Agent.Deze functie is beschikbaar in Tableau Prep-webauthoring in Tableau Server in Tableau Prep Builder (versie 2025.3 en later).Zie [Tableau Prep-flows ontwikkelen met Tableau Agent](https://help.tableau.com/current/prep/nl-nl/prep_einstein.htm) voor meer informatie over Tableau Agent in Tableau Prep.

## AI in Tableau configureren

De stappen voor het configureren van AI in Tableau en de informatie die u moet invoeren, verschillen afhankelijk van de LLM-provider die u selecteert.Het configureren van verschillende LLM-providers per site wordt ondersteund.

### Stap 1: Maak verbinding met uw LLM-provider of aangepaste gateway

1. Meld u aan bij Tableau Server als serverbeheerder.
2. Selecteer Instellingen op de site waarop u generatieve AI-functies wilt inschakelen.
3. Klik onder AI in Tableau op Verbinding maken.
    
    ![De Tableau Server-site-instelling om verbinding te maken met een LLM-provider.](/tableau/current/nl-nl/server-linux/nl-nl/Img/tab_gai_server_connect_264.png)
4. Ga naar het dialoogvenster Verbinding maken met LLM en selecteer uw provider in de vervolgkeuzelijst LLM-provider.
    
    ![Het dialoogvenster Verbinding maken met LLM in Tableau Server met de opties voor de LLM-modelprovider.](/tableau/current/nl-nl/server-linux/nl-nl/Img/tab_gai_server_connect_dropdown_264.png)
5. Op basis van uw selectie gaat u als volgt te werk:
    
    - OpenAI: voer uw API-sleutel in.
    - Azure OpenAI: voer uw API-sleutel en Resourcenaam in.
        
        **Opmerking**: u kunt uw resourcenaam vinden in uw Azure OpenAI-portal in de URL van uw Azure OpenAI-eindpunt.Als uw URL bijvoorbeeld 'https://acme-jsmith.openai.azure.com/' is, dan is uw resourcenaam 'acme-jsmith'.Voor hulp bij het oplossen van problemen raadpleegt u [Problemen met de Azure OpenAI-integratie oplossen](#Troubleshoot).
    - Aangepaste gateway (bèta): accepteer de disclaimer om u aan te melden voor de bètaversie.
        
        - Voer de Aangepaste gateway-URL in (bijvoorbeeld: https://gateway.example.com/v1).
            
            **Opmerking**: zorg dat u de juiste versie gebruikt voor uw aangepaste gateway-URL.
        - Selecteer de Verificatiemodus.
            
            - Geen verificatie: selecteer dit wanneer de gateway is beveiligd via interne netwerkregels (bijvoorbeeld IP-toelatingslijsten of een VPC/VPN-perimeter).
            - API-sleutel: voer het token/de sleutel in die wordt vereist door uw interne API-gateway.
            - OAuth: geef de vereiste OAuth-clientgegevens op:
                
                - Client-ID en clientgeheim: toepassingsreferenties gegenereerd door uw identiteitsprovider.
                - Omleidings-URL: het callback-eindpunt dat wordt vereist door Tableau Server.Voer een geldige URL in die eindigt op `/auth/add_oauth_token` (voorbeeld: `https://<your-server-name>/auth/add_oauth_token`).Als u HTTP gebruikt in plaats van HTTPS, moet de domeinnaam `localhost` zijn.
                - OAuth-configuratiebestand: upload een aangepast XML-configuratiebestand dat voor uw IDP is geconfigureerd.Zie [XML-elementen](https://tableau.github.io/connector-plugin-sdk/docs/oauth#xml-elements) in de Tableau-connector-SDK voor meer informatie.
6. Klik op Verbinding maken.

### Stap 2: Configureer de modelinstellingen

Als u OpenAI gebruikt, selecteert u de aanbevolen modellen (standaard geselecteerd) en klikt u op Toepassen.Tableau raadt deze modellen aan voor optimale prestaties.De modellen worden automatisch bijgewerkt wanneer Tableau het aanbevolen model wijzigt.

Als u Azure OpenAI of een aangepaste gateway gebruikt, moet u uw modellen selecteren.Voor Azure OpenAI moeten de modellen die u selecteert eerst worden geïmplementeerd en benoemd.De naam die u voor het geïmplementeerde model gebruikt, is dezelfde naam die u in de modelvelden typt.Vervolgens kunt u die naam in het veld invoeren.

Handmatig geselecteerde modellen moeten ook door u worden onderhouden. Wanneer modellen niet meer worden ondersteund, moet de instelling worden bijgewerkt om te voorkomen dat gebruikers de toegang tot Tableau Agent verliezen.

1. Klik op Modellen bewerken.
2. Ga naar het dialoogvenster Modelinstellingen en selecteer de specifieke model-ID's die u van uw LLM-host of gateway hebt gekregen, of voer deze in:
    
    - Gebruikersaanvragen begrijpen: selecteer of voer de kleine model-ID in (bijvoorbeeld gpt-4o-mini of hoger).
    - Visualisaties, berekende velden maken en flows maken: selecteer of voer de ID van het primaire redeneringsmodel in (bijvoorbeeld gpt-4o of claude Sonnet 4.6).
    - Datacontext verwerken: selecteer of voer de ID van het insluitingsmodel in (bijvoorbeeld text-embedding-3-small).
        
        ![Dialoogvenster Modelinstellingen voor Tableau Server.](/tableau/current/nl-nl/server-linux/nl-nl/Img/tab_gai_server_models_264.png)
3. Klik op Toepassen.

### Stap 3: Schakel AI-functies in voor gebruikers

**Opmerking**: Tableau Agent in Dashboards vereist Tableau Server versie 2026.3 of hoger, Tableau Server+, en is niet beschikbaar bij gebruik van een aangepaste gateway met OAuth-verificatie.

1. Klik onder AI-instellingen per functie op Inschakelen voor elke mogelijkheid die u op deze site beschikbaar wilt stellen aan gebruikers (Tableau Agent in webauthoring, Tableau Agent in Tableau Prep, Tableau Agent in Dashboards (bèta)).
2. Klik op Opslaan bovenaan de pagina Instellingen.
    
    ![De site-instelling AI in Tableau voor Tableau Server.](/tableau/current/nl-nl/server-linux/nl-nl/Img/tab_gai_server_AI_site_setting_264.png)

## Verificatie-ervaring voor eindgebruikers (OAuth-gateways)

Wanneer een aangepaste gateway wordt geconfigureerd met OAuth, wordt eindgebruikers die toegang hebben tot Tableau Agent, gevraagd zich aan te melden bij de LLM-gateway en toegang tot Tableau Agent toe te staan.

1. Wanneer u Tableau Agent opent in een werkmap of een authoringsessie, wordt na het typen van een vraag het agentdeelvenster Aanmelden naar LLM-gateway weergegeven.
2. Als u op Aanmelden klikt, wordt het inlogscherm van de OAuth-/identiteitsprovider van uw organisatie in een apart browservenster geopend.
3. Zodra de gebruiker is geverifieerd, wordt deze teruggeleid naar Tableau om aan de slag te gaan met Tableau Agent.

## Een doorstuurproxy configureren

Als Tableau Server geconfigureerd is voor het gebruik van een doorstuurproxy om verbinding te maken met internet, kunt u Tableau Server zodanig configureren dat de proxyhost- en poortinstellingen worden gebruikt om contact te leggen met het LLM.

Gebruik de opdracht [tsm configuration set](https://help.tableau.com/current/server/nl-nl/cli_configuration_tsm.htm#TSMSet) om de wijzigingen aan te brengen.

- Gebruik de volgende sleutel-waardeparen voor HTTPS-proxyhosts:
    
    `-k tomcat.https.proxyHost -v host.domain` uit
    
    `-k tomcat.https.proxyPort -v port_number` uit
    
    Als uw proxyserver bijvoorbeeld op https://proxy.example.lan:8443 staat, voer dan de volgende opdrachten uit:
    
    `tsm configuration set -k tomcat.https.proxyHost -v proxy.example.lan` uit
    
    `tsm configuration set -k tomcat.https.proxyPort -v 8443` uit
    
    `tsm pending-changes apply` uit
    
    Hiermee wordt Tableau Server opnieuw gestart.Houd hier rekening mee wanneer u uw productieomgeving configureert.
- Gebruik de volgende sleutel-waardeparen voor HTTP-proxyhosts:
    
    `-k tomcat.http.proxyHost -v host.domain` uit
    
    `-k tomcat.http.proxyPort -v port_number` uit
    
    Nadat u deze sleutels hebt ingesteld, voert u
    
    `tsm pending-changes apply` uit
    
    Hiermee wordt Tableau Server opnieuw gestart.Houd hier rekening mee wanneer u uw productieomgeving configureert.

## Problemen met de Azure OpenAI-integratie oplossen

Als u fouten tegenkomt bij het configureren van of verbinding maken met Azure OpenAI voor Tableau Agent, voert u de volgende stappen uit om de netwerktoegang te testen, implementatienamen te verifiëren en veelvoorkomende API-foutcodes op te lossen.

### Netwerkconnectiviteit en API-toegang verifiëren

Voer curl-opdrachten rechtstreeks uit vanaf een terminal of opdrachtprompt op de Tableau Server-hostcomputer om te controleren of het netwerkbeveiligingsbeleid, de proxy's en certificaten uitgaande communicatie naar Azure toestaan.

#### Modeldetectie testen

Gebruik de volgende curl-opdracht om te controleren of Tableau Server uw Azure-resource-eindpunt kan bereiken en modellen kan weergeven:

**Opmerking**: u kunt uw resourcenaam vinden in uw Azure OpenAI-portal in de URL van uw Azure OpenAI-eindpunt.Als uw URL bijvoorbeeld 'https://acme-jsmith.openai.azure.com/' is, dan is uw resourcenaam 'acme-jsmith'.

**Windows**

PowerShell-opdracht:

$env:RESOURCE\_NAME ="<RESOURCE\_NAME>"
$env:API\_KEY ="<YOUR\_API\_KEY>"

curl.exe -sS -i "https://$env:RESOURCE\_NAME.openai.azure.com/openai/v1/models"\`
-H "api-key: $env:API\_KEY" 

**MacOS**

curl -sS -i
"https://<RESOURCE\_NAME>.openai.azure.com/openai/v1/models" \\
	-H "api-key: <YOUR\_API\_KEY>"

#### Chatvoltooiingen testen (inferentie)

Gebruik de volgende curl-opdracht om te controleren of uw specifieke implementatie reacties kan genereren:

**Windows**

PowerShell-opdracht:

$env:RESOURCE\_NAME ="<RESOURCE\_NAME>"
$env:API\_KEY ="<YOUR\_API\_KEY>"
$env:DEPLOYMENT\_NAME ="<DEPLOYMENT\_NAME>

curl.exe -sS -i -X POST
"https://$env:RESOURCE\_NAME.openai.azure.com/openai/v1/chat/completions" \`
-H "Content-Type: application/json" \`
-H "api-key: $env:API\_KEY"	\`		
--% -d "{\\"model\\": \\"%DEPLOYMENT\_NAME%\\", \\"messages\\": \[{\\"role\\": \\"user\\", \\"content\\": \\"Test connection\\"}\], \\"max\_completion\_tokens\\": 100}"

**MacOS**

curl -sS -i -X POST
"https://<RESOURCE\_NAME>.openai.azure.com/openai/v1/chat/completions" \\
	-H "Content-Type: application/json" \\
	-H "api-key: <YOUR\_API\_KEY>" \\
	-d '{
		"model": "<DEPLOYMENT\_NAME>",
		"messages: \[
		  {"role": "user", "content": "Test connection"}
		\],
		"max\_completion\_tokens": 100
	  }'

### Naam van implementatie versus naam van basismodel bevestigen

Een veelgemaakte configuratiefout is het invoeren van de naam van het basismodel (bijvoorbeeld gpt-4o) in de site-instellingen van Tableau in plaats van de naam van de aangepaste Azure-implementatie (bijvoorbeeld tableau-gpt-4o).

- **Naam basismodel**: het onderliggende LLM-model van OpenAI (bijv. gpt-4o, text-embedding-3-large).
- **Naam van Azure-implementatie**: de aangepaste alias die aan het model is toegewezen tijdens het maken in Azure OpenAI Studio of Azure AI Foundry.

> [!IMPORTANT]
> 
> **Belangrijk**: voer in de site-instellingen van Tableau altijd de exacte implementatienaam in voor zowel chat- als insluitmodellen.Controleer of de modelversie die is toegewezen aan de implementatie wordt ondersteund door Tableau Server.

### Veelvoorkomende foutcodes en oplossingen

Vind oplossingen voor veelvoorkomende fouten.

- **HTTP 500 / UNKNOWN\_ERROR**: kan modellen niet ophalen
    
    - **Waarschijnlijke oorzaak**: probleem met netwerktoegang, onjuist geconfigureerd eindpunt of certificaatblokkering op de hostcomputer.
    - **Actie**: voer vanaf de Tableau Server-host de curl-opdracht uit die wordt beschreven in de sectie [Modeldetectie testen](#Test_model_discovery).Controleer de proxy-/firewallinstellingen en inspecteer de tsm-uitvoer en de back-endlogboeken van de server.
        
        **Aanvullende bronnen**:
        
        - [tsm security](https://help.tableau.com/current/server/nl-nl/cli_security_tsm.htm)
        - [Tableau Server - Inhoudsverkenningsservice](https://help.tableau.com/current/server/nl-nl/server_process_content-exploration.htm)
- **HTTP 404**: DeploymentNotFound
    
    - **Waarschijnlijke oorzaak**: de naam van de implementatie die in de instellingen is opgegeven, bestaat niet in uw Azure-resource.
    - **Actie**: controleer of u de aangepaste Azure-implementatienaam gebruikt (bijvoorbeeld: tableau-gpt-4o) in plaats van de naam van het basismodel (bijvoorbeeld: gpt-4o).
- **HTTP 401 / 403**: Niet toegestaan / Verboden
    
    - **Waarschijnlijke oorzaak**: de API-sleutel is niet geldig of er ontbreken Azure RBAC-rolmachtigingen.
    - **Actie**: controleer de API-sleutel in de Site-instellingen van Tableau Server.Zorg ervoor dat de sleutel of beheerde identiteit actieve machtigingen heeft voor de Azure OpenAI-resource.