---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2130118e913869d94cefd6731bf090c10d746f44125ca40ab2cef37ddbe01218
title: Expressies met analyse-uitbreidingen doorgeven
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/r_connection_manage.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/r_connection_manage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 607fd88f26a40a5c87488975024443e8512536a144975d6b1acd6cac0537a0aa
description: Configure analytics extensions and pass expressions using SCRIPT functions.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Expressies met analyse-uitbreidingen doorgeven

Vanaf versie 2021.2 kunt u meerdere verbindingen voor analyse-uitbreidingen maken voor een site. Versies vóór 2021.2 zijn beperkt tot één enkele analyse-uitbreiding per site.

Nadat u een verbinding met een analyse-uitbreiding hebt gemaakt, kunt u via berekende velden communiceren met uw externe service. Elk berekend veld gebruikt de [SCRIPT-functies voor expressies](#SCRIPT), die als een tabelberekening functioneert.

**Belangrijk:** vanaf versie 2026.3.0 zijn nieuwe Rserve-verbindingen standaard ingesteld op HTTP in plaats van TCP.U kunt Rserve-verbindingen nog steeds via TCP configureren en hoewel er momenteel geen datum is waarop TCP-verbindingen buiten gebruik worden gesteld, zullen deze _uiteindelijk_ verouderd raken.

Als dat eenmaal het geval is, is HTTP vereist voor alle verbindingen met Rserve.We raden u aan uw bestaande Rserve TCP-verbindingen vóór de buitengebruikstelling naar HTTP te migreren.Als u dit nu doet, hoeft u geen aanvullende wijzigingen meer door te voeren als Rserve TCP eenmaal volledig is verouderd.Meer informatie over de manier waarop u een bestaande Rserve-verbinding van TCP wijzigt in HTTP vindt u in Rserve-verbindingen migreren van TCP naar HTTP in de documentatie van [Tableau Cloud](https://help.tableau.com/current/online/nl-nl/rserve_tcp_to_http.htm) of Tableau Server ([Windows](https://help.tableau.com/current/server/nl-nl/rserve_tcp_to_http.htm) | [Linux](https://help.tableau.com/current/server-linux/nl-nl/rserve_tcp_to_http.htm)).

## Een analyse-uitbreiding configureren

Tableau biedt ondersteuning voor verbindingen met analyse-uitbreidingen via een set SCRIPT-functies. Voordat u SCRIPT-functies aan uw analyse-uitbreiding kunt doorgeven, moet u uw verbinding met de service configureren.

1. Klik in Tableau Desktop op het menu Help en selecteer vervolgens Instellingen en prestaties > Verbindingen van analyse-uitbreiding beheren. Selecteer de analyse-uitbreiding waarmee u verbinding wilt maken. MATLAB\-verbindingen worden beheerd door de API voor analyse-uitbreiding.
    
    ![Een dialoogvenster met mogelijke verbindingstypen, waaronder tabpy, Einstein Discovery, Rserve en Analytics Extension API](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/external_analytics_01.png)
2. Selecteer en configureer uw analyseservice.
    
    <table style="width: 100%;"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td>Als u gebruikmaakt van <span class="uicontrol">Einstein Discovery</span>, selecteert u Inschakelen. Uw standaardbrowser wordt geopend, zodat u de verbinding met Salesforce kunt autoriseren. Ga na het verbinden naar de sectie <a href="#Einstein" class="xref">Einstein Discovery</a> van dit hulponderwerp om verder te gaan.</td><td>Voor alle andere services (Tabpy, Matlab en Rserve) verschijnt een van de volgende dialoogvensters. Houd er rekening mee dat Rserve-verbindingen vanaf versie 2026.3.0 standaard HTTP gebruiken, maar u de optie bieden om het oudere TCP te gebruiken.</td></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/nl-nl/Img/external_analytics_05.png" alt="Een dialoogvenster met een bericht om verbinding te maken met Einstein Discovery."></td><td><img src="https://help.tableau.com/current/pro/desktop/nl-nl/Img/external_analytics_04.png" alt="Formulier voor het beheren van Analytics-uitbreidingen."></td></tr></tbody></table>
3. Voer een servernaam in of selecteer een servernaam met behulp van een domein of een IP-adres.
    
    Als uw server SSL-versleuteling gebruikt, selecteert u de optie SSL vereisen. Tableau leest certificaten die in de sleutelopslag van het besturingssysteem zijn geïnstalleerd om de beveiligde verbinding tot stand te brengen.
    
    Opmerking: Tableau ondersteunt alleen PEM\-gecodeerde certificaten wanneer er verbinding wordt gemaakt met TabPy of Rserve.
4. Specificeert een poort.
    - Poort 6311 is de standaardpoort voor platte tekst Rserve-servers.
    - Poort 4912 is de standaardpoort voor via SSL versleutelde Rserve-servers.
    - Poort 9004 is de standaardpoort voor TabPy.
5. Klik op Verbinding testen.
6. Klik op Opslaan.

Als er geen verbinding tot stand kan worden gebracht, wordt er een foutbericht weergegeven. Klik op Details tonen in het bericht om eventuele diagnostische informatie te bekijken die door de server is geretourneerd.

### Analyse-uitbreidingen configureren bij webauthoring

Als u Tableau Cloud webauthoring gebruikt, selecteert u Analyse \> Analytics-uitbreiding > Verbinding beheren....

Selecteer het verbindingstype dat u wilt maken en vul vervolgens de vereiste verbindingsgegevens in.

![Het dialoogvenster Verbinding bewerken voor tabpy](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/analytics-extensions-edit-connection.png)

- Zie Verbindingen met analyse-uitbreidingen configureren ([Windows](https://help.tableau.com/current/server/nl-nl/config_r_tabpy.htm) | [Linux](https://help.tableau.com/current/server-linux/nl-nl/config_r_tabpy.htm)) voor Tableau Server.

### Analyse-uitbreidingen gebruiken bij webauthoring

Als u een analyse-uitbreiding wilt gebruiken, selecteert u Analyse \> Analyse-uitbreiding > Verkenner voor aangepaste functies... en kiest u vervolgens de analyse-uitbreiding die u voor de werkmap wilt gebruiken. Er kan slechts één analyse-uitbreiding per werkmap worden gebruikt.

![Het dialoogvenster Verbindingen voor analyse-uitbreidingen toont een tabpy-verbinding die wordt gekozen](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/analytics-extensions-choose-connection.png)

## SCRIPT-functies voor expressies

Er is een serie van vier SCRIPT-functies beschikbaar voor het doorgeven van expressies aan analyse-uitbreidingen en het verkrijgen van een resultaat. De functies zijn:

- `SCRIPT_BOOL`
- `SCRIPT_INT`
- `SCRIPT_REAL`
- `SCRIPT_STR`

Zie [SCRIPT\_-functies](https://help.tableau.com/current/pro/desktop/nl-nl/functions_functions_tablecalculation.htm#SCRIPTfunc) voor details en voorbeelden.

Omdat verbinding maken met een analyse-uitbreiding wat netwerk-overhead met zich meebrengt, is het vaak efficiënter om data in één keer door te geven in plaats van, indien mogelijk, als afzonderlijke rijwaarden. Als u bijvoorbeeld adressering instelt op Cel (bijvoorbeeld door op het veld in de weergave te klikken en Samen berekenen > Cel te kiezen), zal Tableau per rij (gemaakt door elke markering in de visualisatie) een afzonderlijke oproep doen naar de analyse-uitbreiding. Afhankelijk van de omvang van de data kan dit resulteren in een zeer groot aantal individuele oproepen.

**Opmerking:** De oproep verwacht dat er één kolom wordt geretourneerd met hetzelfde aantal rijen als er aan de functie zijn doorgegeven.

De eenvoudigste manier om ervoor te zorgen dat er efficiënte oproepen naar de analyse-uitbreiding worden gedaan, is te navigeren naar Tabelberekening bewerken en Specifieke dimensies te selecteren en vervolgens het vakje naast elke dimensie aan te vinken om die dimensie in de adressering te zetten. Hiermee wordt één enkele oproep naar de analyse-uitbreiding gegenereerd voor de volledige visualisatie. Elke dimensie die niet is aangevinkt, wordt gepartitioneerd, waardoor voor elk lid in de visualisatie een afzonderlijke oproep wordt gegenereerd. Als er veel markeringen in de visualisatie staan, kan het gunstiger zijn om Automatische updates onderbreken te kiezen bij het selecteren van dimensies om te voorkomen dat de berekening vaak wordt uitgevoerd voordat deze correct is berekend.

![](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/r_extentions_IMG.png)

## Rechtstreeks externe analysemodellen opvragen

Een reeks van vier functies kan rechtstreeks een geïmplementeerd model in uw analyse-uitbreiding opvragen. Hiermee voorkomt u dat u lange berekeningen in een script-functie moet schrijven. Gezamenlijk worden deze de `MODEL_EXTENSION`\-functies genoemd, en net als bij de hierboven genoemde script-functies zijn er vier iteraties:

- `MODEL_EXTENSION_BOOL`
- `MODEL_EXTENSION_INT`
- `MODEL_EXTENSION_REAL`
- `MODEL_EXTENSION_STR`

De vier functies verschillen alleen in de waarden die ze retourneren. Een `MODEL_EXTENSION_BOOL`\-functie retourneert bijvoorbeeld een booleaanse waarde. Om de MODEL\_EXTENSION-functies te kunnen gebruiken, moet u een geïmplementeerd model in uw externe analyseservice hebben. Bovendien moet de externe analyseservice directe query's op dat model toestaan.

Opmerking: Momenteel ondersteunen alleen TabPy\-modellen de MODEL\_EXTENSION-functies.

### Onderdelen van de MODEL\_EXTENSION-functie

![](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/r_extentions_IMG_4.png)

**A.** Het model dat u aanroept. De modelnaam moet overeenkomen met het geïmplementeerde model.  
**B.** De invoeren van het model. Neem contact op met uw beheerder om te weten te komen welke invoeren worden verwacht door het model dat u gebruikt.  
**C.** De waarden die van Tableau naar het model worden doorgegeven.

Zie [Tabelberekeningsfuncties](https://help.tableau.com/current/pro/desktop/nl-nl/functions_functions_tablecalculation.htm) voor details en voorbeelden.

Omdat deze SCRIPT-functies tabelberekeningen zijn, zijn de concepten van adressering en partitionering van toepassing. (Zie [De basis: adressering en partitionering](https://help.tableau.com/current/pro/desktop/nl-nl/calculations_tablecalculations.htm#Basics) voor een uitleg van deze concepten.) Tableau roept per partitie één keer een analyse-uitbreiding op. Dit betekent dat voor elke dimensie waarop de berekening wordt gepartitioneerd, één oproep wordt gedaan voor elk lid van die dimensie dat in de visualisatie aanwezig is. Om deze reden wordt aanbevolen om dimensies aan de adressering toe te voegen, tenzij partitionering noodzakelijk is.

## TabPy

Python is een veelgebruikte, hoogwaardige programmeertaal voor algemene programmering. Door Python-opdrachten naar een analyse-uitbreiding te sturen, kunt u bijvoorbeeld het klantverloop voorspellen of sentiment-analyses uitvoeren.

Tableau Python Server (TabPy) is onderdeel van het groeiende aanbod uitbreidbaarheidsopties van Tableau. Bezoek deze [GitHub-pagina](https://github.com/tableau/TabPy) om TabPy te installeren. Zie [Geavanceerde analysetoepassingen bouwen met TabPy](https://www.tableau.com/nl-nl/about/blog/2017/1/building-advanced-analytics-applications-tabpy-64916) voor meer informatie over de mogelijkheden van Python in Tableau.

### Aangepaste functiesverkenner voor geïmplementeerde modellen

Geïmplementeerde modellen kunnen schema-informatie bevatten, zoals een beschrijving, het type argumenten dat ze gebruiken, wat hun uitvoer is, en vergelijkbare documentatie. De Aangepaste functieverkenner kan dat schema lezen en actuele documentatie leveren voor degenen die het model gebruiken.

Een geïmplementeerd model, bijvoorbeeld `translateToEnglish`, kan er zo uitzien:

"translateToEnglish": {
			"description": "Translates a given input to English",
			"type": "model",
			"version": 2,
			"dependencies": \[\],
			"target": null,
			"creation\_time": 1726765000,
			"last\_modified\_time": 1726777904,
			"schema": "{'input': {'type': 'object', 
				'properties': {'phrase': {'type': 'string', 'description': 'phrase which we would like to translate'}}, 
				'required': \['phrase'\]}, 
				'sample': {'phrase': 'Danke'}, 
				'output': {'type': 'string', 'description': 'translated phrase'}}",
		"is\_public": true

De Aangepaste functiesverkenner geeft die informatie weer en laat de gebruiker precies zien waar het model voor bedoeld is en wat er moet worden bijgewerkt om de data binnen te halen.

![De Aangepaste functiesverkenner toont de beschrijving, invoer, uitvoer en syntaxis van een geïmplementeerd model](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/custom_function_explorer.png)

#### De Aangepaste functiesverkenner gebruiken

Afhankelijk van uw huidige configuratie moet u mogelijk enkele of alle van deze stappen uitvoeren:

1. Implementeer een TabPy-server. Zie de [TabPy-documentatie op GitHub](https://github.com/tableau/TabPy/blob/master/docs/tabpy-tools.md#deploying-a-function) voor meer informatie.
    - **Opmerking**: Voor de Aangepaste functiesverkenner is TabPy versie 2.12.2 of hoger vereist. Om uw TabPy-versie bij te werken, raadpleegt u de [GitHub-documentatie](https://github.com/tableau/TabPy/blob/master/docs/server-install.md).
2. Start een Tabpy-server met een geïmplementeerd model.
3. In Tableau schakelt u de verbinding met analyse-uitbreiding in.
    - In Tableau Desktop: menu Help > Instellingen en prestaties > Verbindingen met analyse-uitbreiding beheren...
    - Op het web: menu Analyse > Analyse-uitbreidingen > Aangepaste functiesverkenner
4. Ga naar **Hostnaam** en **Poort**.

Zodra u zich in een werkmap bevindt met een dataverbinding en analyse-uitbreidingen die zijn verbonden met een actieve TabPy-instantie, kunt u de Aangepaste functiesverkenner gebruiken:

1. Ga op een werkblad met de databron die al is verbonden naar het menu-item Analyse > Analyse-uitbreiding Aangepaste functieverkenner (op het web gaat u naar Analyse > Analyse > Analyse-uitbreidingen > Aangepaste functiesverkenner...).
2. Selecteer de optie van uw keuze en klik op de knop Naar klembord kopiëren.

- Alleen modellen met de parameter `is_public=True` worden in de lijst weergegeven. Deze parameter is standaard False. Modellen met `is_public=False` zijn wel beschikbaar voor gebruik als modeluitbreidingsberekeningen, maar worden niet weergegeven in de Aangepaste functieverkenner.
- Als de Aangepaste functieverkenner leeg lijkt of geen geïmplementeerd model heeft dat u wilt gebruiken, controleer dan of `is_public` is ingesteld op True voor het geïmplementeerde model. Zie de [TabPy-documentatie op GitHub](https://github.com/tableau/TabPy/blob/master/docs/tabpy-tools.md#deploying-a-function) voor meer informatie.
- Als een geïmplementeerd model geen schema heeft, is de Aangepaste functieverkenner minder nuttig, maar heeft deze nog wel de functie **Naar klembord kopiëren**.

4. Maak een nieuwe berekening en plak de syntaxis die u naar het klembord hebt gekopieerd in de functie.
5. Vervang alle tijdelijke **Invoerveld**\-aanduidingen door het veld in uw databron dat u in het model wilt gebruiken.
    - Houd er rekening mee dat u, net als bij alle tabelberekeningen, de invoer moet aggregeren. Voor tekenreeksen zijn MIN, MAX en ATTR mogelijke aggregaties.

Einstein Discovery

Einstein Discovery is een krachtige analysetool in Salesforce die gebruikmaakt van machine learning om inzichten en voorspellingen te bieden. Voor Einstein Discovery hebt u de Einstein Analytics Plus-licentie, Tableau CRM Plus-licentie of de Einstein-voorspellingenlicentie nodig. Deze zijn tegen extra kosten verkrijgbaar. Zie [Vereisten voor toegang](https://help.tableau.com/current/pro/desktop/nl-nl/einstein_discovery_predictions.htm#Requirem) voor gerelateerde informatie.

Zie [Aan de slag met Discovery](http://pages.mail.salesforce.com/gettingstarted/analytics-cloud/einstein-data-discovery/) en [Uitleggen, voorspellen en actie ondernemen met Einstein Discovery](https://help.tableau.com/current/pro/desktop/nl-nl/%3Chttp://Explain, Predict, and Take Action with Einstein Discovery in Salesforce>) in de hulpsectie van Salesforce voor meer informatie over Einstein Discovery. U kunt uw kennis ook uitbreiden met het pad [Inzicht krijgen met Einstein Discovery](https://trailhead.salesforce.com/en/content/learn/trails/wave_analytics_einstein_discovery) in [Trailhead](https://trailhead.salesforce.com/en/home).

**Opmerking**: Einstein Discovery in Tableau wordt aangestuurd door [salesforce.com](https://www.salesforce.com/). Bekijk uw overeenkomst met [salesforce.com](https://www.salesforce.com/) voor de toepasselijke voorwaarden.

### Einstein Discovery-modellen integreren in Tableau

Als Tableau is verbonden met de analyse-uitbreiding van Einstein Discovery, kunt u voorspellingen rechtstreeks in berekende velden en in Tableau-tabeluitbreidingen insluiten. Gebruik in Salesforce de modelmanager om automatisch een Tableau-tabelberekeningsscript te genereren en plak dat script vervolgens in een berekend veld voor gebruik in een Tableau-werkmap. Het tabelberekeningsscript heeft toegang tot prognosemodellen die in Salesforce zijn geïmplementeerd door de voorspellings-ID aan te roepen en de vereiste data voor het model door te geven.

**Opmerking**: U kunt desgewenst extra parameters opnemen in het script dat door modelmanager is gegenereerd voor gebruik met tabelberekeningen of Tableau-tabeluitbreidingen. Zie [Optionele parameters toevoegen aan het script dat door modelmanager is gegenereerd](#OptionalParams) voor meer informatie.

#### Een voorspelling insluiten in een berekening

1. Open uw Einstein Discovery Salesforce-account en ga naar de Modelmanager. Selecteer een model om te integreren in Tableau. Selecteer op het tabblad Model de optie Instellingen bewerken \> Tableau-tabelberekening maken.
    
    ![Voorspellingsinstellingen voor een model met de naam 'Tijdige levering maximaliseren' met een contextmenu dat is uitgevouwen om de optie Tabelberekening maken weer te geven.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/EDpredictions_calcscript_modelmgr.png)
    
    Modelmanager genereert een script met de ID van de voorspellingsdefinitie die u wilt gebruiken, de velden (variabelen) die in het model worden gebruikt en de bijbehorende bronvelden in Tableau.
    
    ![Een Tableau-tabelberekeningsvenster met een codefragment.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/EDpredictions_calcscript.png)
2. Klik op Naar klembord kopiëren.
3. Selecteer Analyse \> Berekend veld maken in een Tableau-werkmap en plak het gegenereerde script vervolgens in de editor berekeningen.
    
    Vervang de veldnamen in elke ATTR- of SUM-functie door de naam van het overeenkomende veld in uw Tableau-data en sla vervolgens het berekende veld op.
    
    ![Een codefragment dat een script weergeeft dat een voorspellingsmodel voor tijdige levering definieert.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/EDpredictions_calcfieldscript.png)
    
    De berekening kan net als elke andere Tableau-berekening worden gebruikt. Zie [SCRIPT-functies voor expressies](#SCRIPT) hieronder voor meer informatie.
    
    Wanneer het script wordt uitgevoerd, wordt er een voorspellingsverzoek (met de invoerdata) verzonden naar de voorspellingsdefinitie in Salesforce. Einstein Discovery stuurt de resultaten terug naar Tableau, waar ze in uw werkblad of dashboard worden weergegeven.

#### Een voorspelling insluiten in een Tableau-tabeluitbreiding

Het script dat door modelmanager wordt gegenereerd, kan ook worden gebruikt om een Tableau-tabeluitbreiding te maken. Als u een script wilt gebruiken voor een tabeluitbreiding dat door modelmanager is gegenereerd, verwijdert u het gedeelte SCRIPT\_REAL uit het script en neemt u alleen de aanvraagtekst op die tussen de accolades staat.

#### Optionele parameters toevoegen aan het script dat door modelmanager is gegenereerd

U kunt desgewenst extra parameters opnemen in het script dat door modelmanager is gegenereerd. Deze parameters zijn volledig optioneel; het script werkt met of zonder deze parameters. Deze optionele parameters kunnen worden gebruikt met een berekend veld of met een tabeluitbreiding.

<table style="width: 100%; margin-left: 0; margin-right: auto;"><colgroup><col style="width: 20%"><col style="width: 30%"><col style="width: 50%"></colgroup><thead><tr><th>Optionele parameters</th><th><p>Syntaxis</p></th><th>Beschrijving</th></tr></thead><tbody><tr><td>maxMiddleValues</td><td><code>"maxMiddleValues": integer</code></td><td><p>Geeft het aantal belangrijkste voorspellers op dat in het antwoord moet worden geretourneerd.</p><p>Stel dit in op een geheel getal.</p><p>Kan alleen worden gebruikt met regressie- en binaire classificatiemodellen.</p></td></tr><tr><td>maxPrescriptions</td><td><code>"maxPrescriptions": integer</code></td><td><p>Geeft het maximumaantal verbeteringen aan dat in het antwoord moet worden geretourneerd.</p><p>Stel dit in op een geheel getal.</p><p>Kan alleen worden gebruikt met regressie- en binaire classificatiemodellen.</p></td></tr><tr><td>showMultiClassProbabilities</td><td><code>"showMultiClassProbabilities": boolean</code></td><td><p>Kies of u de waarschijnlijkheden voor een classificatiemodel met meerdere klassen wilt tonen.</p><p>Stel dit in op waar of onwaar.</p><p>Kan alleen worden gebruikt met classificatiemodellen met meerdere klassen.</p></td></tr></tbody></table>

Het volgende voorbeeldscript laat zien hoe u deze optionele parameters in een script voor een berekend veld kunt gebruiken.

SCRIPT\_REAL(  
'{ "modelOrPredictionDefinitionId": "1ORB0000000HC3KOAW",  
"columns": \["Postal\_Code", "City", "Ship\_Mode", "Row\_ID", "Profit", "Category", "Sub\_Category", "Order\_Date", 
     "Quantity", "Ship\_Date", "Region", "Sales", "State", "Segment"\],  
"maxMiddleValues": 3,  
"maxPrescriptions": 5,  
"showMultiClassProbabilities": false }',  
SUM(\[Postal Code\]), ATTR(\[City\]), ATTR(\[Ship Mode\]), SUM(\[Row ID\]), SUM(\[Profit\]), ATTR(\[Category\]), ATTR(\[Sub-Category\]), 
     ATTR(\[Order Date\]), SUM(\[Quantity\]), ATTR(\[Ship Date\]), ATTR(\[Region\]), SUM(\[Sales\]), ATTR(\[State\]), ATTR(\[Segment\])  
)

![Voorbeeld van SCRIPT\_REAL-functie met script voor Einstein Discovery-voorspellingsmodel toegevoegd aan een Tableau-berekening als een analyse-uitbreiding, waarbij het gebruik van optionele parameters wordt getoond](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/EDpredictions_optionalparams.png)

Het volgende voorbeeld laat zien hoe dit script wordt gebruikt met een tabeluitbreiding. Voor een tabeluitbreiding neemt u alleen het script op tussen de accolades. Neem de SCRIPT\_REAL-functie en -kenmerken buiten de accolades niet op.

{  
"modelOrPredictionDefinitionId": "1ORB0000000HC3KOAW",  
"columns": \["Postal\_Code", "City", "Ship\_Mode", "Row\_ID", "Profit", "Category", "Sub\_Category", "Order\_Date", 
     "Quantity", "Ship\_Date", "Region", "Sales", "State", "Segment"\],  
"maxMiddleValues": 3,  
"maxPrescriptions": 5,  
"showMultiClassProbabilities": false  
}

![Voorbeeld van script voor Einstein Discovery-voorspellingsmodel toegevoegd aan een Tableau-tabeluitbreiding waarin het gebruik van optionele parameters wordt getoond](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/EDpredictions_optionalparams_tte_sm.png)

## Rserve

R is een opensource-softwareprogrammeertaal en een softwareomgeving voor statistische berekeningen en grafieken.

**Belangrijk:** vanaf versie 2026.3.0 zijn nieuwe Rserve-verbindingen standaard ingesteld op HTTP in plaats van TCP.U kunt Rserve-verbindingen nog steeds via TCP configureren en hoewel er momenteel geen datum is waarop TCP-verbindingen buiten gebruik worden gesteld, zullen deze _uiteindelijk_ verouderd raken.

Als dat eenmaal het geval is, is HTTP vereist voor alle verbindingen met Rserve.We raden u aan uw bestaande Rserve TCP-verbindingen vóór de buitengebruikstelling naar HTTP te migreren.Als u dit nu doet, hoeft u geen aanvullende wijzigingen meer door te voeren als Rserve TCP eenmaal volledig is verouderd.Meer informatie over de manier waarop u een bestaande Rserve-verbinding van TCP wijzigt in HTTP vindt u in Rserve-verbindingen migreren van TCP naar HTTP in de documentatie van [Tableau Cloud](https://help.tableau.com/current/online/nl-nl/rserve_tcp_to_http.htm) of Tableau Server ([Windows](https://help.tableau.com/current/server/nl-nl/rserve_tcp_to_http.htm) | [Linux](https://help.tableau.com/current/server-linux/nl-nl/rserve_tcp_to_http.htm)).

### Rserve-verbindingen implementeren

Tableau Desktop kan verbinding maken met R via platte tekst of SSL-versleuteld verkeer. Raadpleeg uw systeembeheerder voor instructies over welk type u moet gebruiken.

### Tussenliggende certificaatketen voor Rserve-analyse-uitbreiding

**Opmerking:** gebruikers hoeven Tableau Server niet te gebruiken om Tableau Desktop te verbinden met Rserve.

U moet een volledige certificaatketen installeren op Tableau Desktop\-computers (Windows en Mac) die verbinding maken met een externe RServe-verbinding via Tableau Server. Deze vereiste is het gevolg van de manier waarop Rserve de handshake op beveiligde verbindingen beheert.

Het is niet voldoende om een root-certificaat op Tableau Desktop te importeren. De volledige certificaatketen moet op de clientcomputer worden geïmporteerd.

## MATLAB

MATLAB is een taal op hoog niveau die verbinding maakt via de API voor analyse-uitbreiding waarmee u rekenintensieve taken sneller kunt uitvoeren dan met traditionele programmeertalen zoals C, C++ en Fortran. U kunt MATLAB gebruiken in een breed scala aan toepassingen, waaronder signaal- en beeldverwerking, communicatie, regelontwerp, testen en meten, financiële modellering en analyse, en computerbiologie. Neem contact op met [MATLAB-ondersteuning](mailto:EISupport_Tableau@mathworks.com) voor informatie over het configureren van uw MATLAB-server om met Tableau te werken.

Zie [Zet uw MATLAB-modellen en -algoritmen aan het werk in Tableau](https://www.tableau.com/nl-nl/about/blog/2017/8/put-your-matlab-models-and-algorithms-work-tableau-74016) voor meer informatie over de mogelijkheden van MATLAB in Tableau.

## Een werkmap delen waarvoor een verbinding met analyse-uitbreiding nodig is

Mogelijk moet u een werkmap met functionaliteit van een analyse-uitbreiding versturen naar andere gebruikers die mogelijk verschillende exemplaren van Tableau Desktop op andere computers gebruiken. Gebruikers kunnen ook een werkmap van Tableau Server downloaden die de functionaliteit van een analyse-uitbreiding bevat. Als u uw werkmap met iemand deelt, moet diegene verbindingen voor de analyse-uitbreidingen op hun computer configureren.

## Een werkmap publiceren waarvoor een verbinding met analyse-uitbreiding nodig is

- Zie Verbindingen met analyse-uitbreidingen configureren ([Windows](https://help.tableau.com/current/server/nl-nl/config_r_tabpy.htm) | [Linux](https://help.tableau.com/current/server-linux/nl-nl/config_r_tabpy.htm)) voor Tableau Server.

Nadat u de werkmap hebt gepubliceerd, moet u selecteren welke van de geconfigureerde analyse-uitbreidingen u aan de werkmap wilt koppelen.

![Een melding die wordt weergegeven wanneer er geen connector voor de werkmap is gekozen.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/R_extentions_IMG_2_500x430.png)

## Andere artikelen in deze sectie