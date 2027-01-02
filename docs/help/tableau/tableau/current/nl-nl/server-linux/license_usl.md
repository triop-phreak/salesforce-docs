---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 47ab6272827feb854436f4699400d8f8173cea637b4017d5fb4c5fe6c0a46212
title: Bijwerkbare abonnementslicentiëring
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/license_usl.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/license_usl.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 385fc0babab36f9853d3e9cb0de4c5c1b67f593666a8ae4278e70638f8eea7db
description: Use Updatable Subscription Licensing (USL) to manage Tableau Server with a single key.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Bijwerkbare abonnementslicentiëring (USL)

Met bijwerkbare abonnementslicentieverlening worden de vereisten voor licentiebeheer voor Tableau Server vereenvoudigd. U hoeft namelijk niet langer meerdere afzonderlijke productcodes te beheren voor verschillende producttypen, capaciteiten of abonnementsperioden.

## Inzicht in de basisprincipes van USL

Met USL worden alle gelicentieerde functies en kenmerken van uw Tableau-implementatie (de 'licentierechten') ingericht als één uniforme productcode.

Bovendien consolideert USL de levering van daaropvolgende licentieverlengingen, add-ons en rechtenwijzigingen in updates die in de loop van de tijd worden doorgevoerd in die ene, bijwerkbare productcode. Zo wordt consistent het volledige licentierecht voor de aangewezen implementatie weergegeven.

U kunt elke update zien als het toevoegen van een laag nieuwe kenmerken voor uw bestaande productcode. Deze gelaagde updates hebben elk een unieke bijbehorende activerings-ID. Wanneer u uw Server-installatie synchroniseert met de licentieservice van Tableau (door uw productcode te activeren of te vernieuwen), wordt de meest recente activerings-ID opgehaald in uw lokale serverinstallatie om de bijgewerkte licentierechten van uw implementatie weer te geven.

Het proces dat nodig is om de laatste activerings-ID van uw productcode op te halen, verschilt afhankelijk van de internetverbinding van uw implementatie.

## USL activeren in online of verbonden omgevingen

In online of verbonden omgevingen blijft de USL-productcode die wordt gebruikt om de licentierechten voor uw implementatie te activeren en ontgrendelen, in de loop van de tijd constant.

- Door de originele USL-productcode (weergegeven als de 'codenaam' in het Tableau-klantenportaal) te activeren of te vernieuwen, haalt een verbonden omgeving automatisch de meest recente activerings-ID op die beschikbaar is voor uw licentierecht, gefaciliteerd door de livecommunicatie met de gehoste licentieservices van Tableau.
- Voor serverinstallaties die zijn geconfigureerd voor gebruik van de Authorization to Run (ATR)-licentieservice van Tableau, worden deze updates stilzwijgend op de achtergrond gedownload tijdens periodieke servercheck-ins met de ATR-service.

## USL activeren in offline of niet-verbonden omgevingen

In offline of niet-verbonden omgevingen is er geen directe communicatie tussen Server en de gehoste licentieservices van Tableau. Daarom kan de USL-productcode niet worden gebruikt om automatisch nieuwe updates voor activerings-ID's op te halen.

- In plaats daarvan moeten beheerders de nieuwste activerings-ID rechtstreeks activeren via het offline activeringsproces van Tableau om updates in de licentierechten van de implementatie weer te geven.
- Nadat een nieuwe activerings-ID aan uw licentierecht is toegevoegd, kunnen eerdere activerings-ID's niet meer worden gebruikt voor activering. Deze zijn dan niet meer functioneel.
- Hiervoor wordt de meest recente activerings-ID altijd weergegeven in het Tableau-klantenportaal als de 'Offline activerings-ID', die u kunt vinden in de licentiedetailweergave voor uw USL-productcode.
- Omdat er voor elke update van uw licentierecht nieuwe activerings-ID's worden gegenereerd, zal de offline activerings-ID in de loop van de tijd herhaaldelijk veranderen.

> [!IMPORTANT]
> 
> **Belangrijk:** Voor offline activering van Tableau is het noodzakelijk dat klanten de meest recente offline activerings-ID gebruiken om een nieuwe installatie van de software te activeren.

### Updates van licentierechten in offline-omgevingen beheren

Gezien de vereiste om de meest recente offline activerings-ID te gebruiken bij het activeren van uw USL-productcode in een niet-verbonden omgeving, is het belangrijk om uw huidige offline activerings-ID op te halen bij het Tableau-klantenportaal voordat u probeert een nieuwe of bestaande installatie van Tableau Server te activeren. Deze komt mogelijk niet overeen met de laatste die u hebt gebruikt.

De provisioningsystemen van Salesforce worden periodiek gesynchroniseerd om volledige en nauwkeurige uitvoering te garanderen. Dit kan een nieuwe offline activerings-ID voor uw licentierecht genereren, die niet gerelateerd is aan een specifieke aankoop of verlenging van het abonnement. Controleer het Klantenportaal _voorafgaand aan_ elke wijziging in de actieve licenties van uw implementatie, ook voorafgaand aan de implementatie van nieuwe installaties van Server-software, om de huidige offline activerings-ID te bevestigen en een succesvolle activering te garanderen.

Hieronder volgen enkele belangrijke punten met betrekking tot de levenscyclus van de offline activerings-ID:

- Succesvolle activering _vereist altijd het volgende_:
    
    1. Deactivering van de eerdere offline activerings-ID; en
    2. Activering van de huidige offline activerings-ID.
    
    Voor Server-installaties die zijn geconfigureerd voor gebruik van ATR (offline), wordt de deactivering van de eerdere offline activerings-ID automatisch verwerkt.
- De uitgifte van een nieuwe offline activerings-ID _voorkomt dat er nieuwe_ activeringen plaatsvinden met een eerdere offline activerings-ID.
    
    Raadpleeg daarom altijd eerst het Klantenportaal voordat u een licentie-update uitvoert in uw implementatie.
- Een nieuwe offline activerings-ID _is niet van invloed_ op Server-omgevingen waar u eerder uw USL-productcode hebt geactiveerd.
    
    - Deze installaties weerspiegelen uw bijgewerkte licentierechten pas nadat de nieuwe offline activerings-ID rechtstreeks is toegepast.

### Instructies voor offline activering met USL

**Opmerking**: Wanneer u ATR gebruikt en een USL-licentie voor Tableau Server activeert, kunt u de naam van de **productcode** of de **offline activerings-ID** gebruiken. Wij raden aan om de productcode te gebruiken, omdat u dan de offline activerings-ID niet hoeft te bepalen.

Om USL te activeren in een offline of niet-verbonden omgeving:

1. Identificeer de huidige productcodes. of offline activerings-ID voor uw Tableau Server-implementatie.
    
    U kunt de offline activerings-ID vinden in het Tableau-klantenportaal door te navigeren naar het venster Licenties en te klikken op uw USL-productcode om de weergave Licentiedetails te openen. De 20-cijferige reeks heeft het label 'Offline activerings-ID'. Zie het Knowledgebase-artikel [De juiste code voor offline activeren vinden op Tableau Server](https://kb.tableau.com/articles/HowTo/Find-the-Correct-Key-to-Offline-Activate-on-Tableau-Server?lang=nl-nl) (in het Engels) voor meer informatie.
2. Activeer de productcode of offline activerings-ID op Tableau Server, afhankelijk van uw activeringsmethode.
    
    Volg de stappen om Tableau Server offline te activeren (van toepassing op zowel USL- als pre-USL-productcodes) in [Tableau Server offline activeren](https://help.tableau.com/current/server-linux/nl-nl/activate_off.htm).

### Updates voor offline licentierechten voor USL

De stappen die nodig zijn om wijzigingen in uw licentierechten in een offline omgeving door te voeren, zijn afhankelijk van uw activeringsmethode (ATR of verouderde FNO) en uw versie van Tableau Server.

- ATR _en_ versie 2023.1.0 of hoger:
    
    Offline activering voor licentiewijzigingen met ATR wordt niet ondersteund. Licenties moeten lokaal uit de Tableau Server-installatie worden verwijderd en de ondersteuning moet de licentie handmatig deactiveren. Lees het kennisartikel[Tableau Server 2023.1+: Offline licentiedeactivering met ATR niet beschikbaar](https://help.salesforce.com/s/articleView?id=001534333&type=1) voor meer informatie.
- Verouderde FNO-activering _of_ alle versies vóór 2023.1.0:
    
    1. Haal de huidige offline activerings-ID uit het klantenportaal
    2. Tableau Server stoppen:
        
        tsm stop
    3. Start een offline deactivering van de bestaande, geactiveerde code op de server. Deze offline activerings-ID is nu verouderd in uw omgeving. Bij offline deactivering wordt een retourverzoekbestand aangemaakt. Sla dit bestand op. U hebt het nodig voor een volgende stap.
    4. Start een offline activeringsverzoek voor de nieuwe offline activerings-ID. Dit genereert een activeringsverzoek. Sla dit bestand op voor de volgende stap.
    5. Breng zowel het retourverzoekbestand als het activeringsverzoekbestand over naar een computer met internettoegang.
    6. Navigeer naar [Offline activeringspagina](https://www.tableau.com/nl-nl/support/activation) (in het Engels) en start twee verzoeken in deze volgorde:
        
        1. Upload het retourverzoekbestand en download het responsbestand. Sla het op en ga verder.
        2. Upload het activeringsverzoekbestand en download het responsbestand. Sla het op en ga verder.
    7. Breng zowel het retourresponsbestand als het activeringsresponsbestand over naar de losgekoppelde Tableau Server-computer.
    8. Pas het retourresponsbestand toe.
    9. Pas het activeringsresponsbestand toe.
    10. Tableau Server starten:
        
        tsm start