---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3dbbbb5193ad0ac17b7a611c8645abd9477809c5c9951646e61698afe9c27fa6
title: Pools beheren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/to_bridge_manage.md
canonical_url: https://help.tableau.com/current/online/nl-nl/to_bridge_manage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 46a160285383b8c0e14843a9392eba3d2bf0ad11e48f5714f474a4876a3b16c4
description: Manage and monitor pooled Tableau Bridge clients.
products:
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Pools beheren

Er zijn enkele manieren waarop u uw gepoolde Bridge-clients kunt beheren.

## Taken voor het monitoren van de nieuwheid van data

U kunt de activiteiten van clients monitoren met een combinatie van de pagina Taken en ingebouwde beheerweergaven.

### Live query's

Als u live queryactiviteit wilt monitoren, kunt u daarvoor de weergave [Verkeer naar met Bridge verbonden databronnen](https://help.tableau.com/current/online/nl-nl/adminview_bridge_datasources.htm) gebruiken.

### Vernieuwingstaken

Als u vernieuwingstaken wilt monitoren, kunt u de volgende bronnen gebruiken:

- De pagina **Taken**: op de pagina Taken kunt u de voltooide, lopende, in behandeling zijnde, geannuleerde en opgeschorte Bridge-vernieuwingstaken zien die gebruikmaken van Bridge-vernieuwingsplanningen. Zie [Bridge-vernieuwingsjobs](https://help.tableau.com/current/online/nl-nl/server_backgrounder_job_management.htm#bridge) voor meer informatie.
- De beheerweergave **Achtergrondtaken voor niet-extracten**: na het filteren op Extracten vernieuwen via Bridge worden in deze beheerweergave Bridge-vernieuwingstaken weergegeven die gebruikmaken van vernieuwingsplanningen. Zie [Achtergrondtaken voor niet-extracten](https://help.tableau.com/current/online/nl-nl/adminview_backgrnd_nonextract.htm) voor meer informatie.
- De beheerweergave **Bridge-extracten**: in deze beheerweergave worden Bridge-vernieuwingstaken weergegeven die zowel Bridge-vernieuwingsplanningen als oude Bridge-planningen gebruiken. Zie [Bridge-extracten](https://help.tableau.com/current/online/nl-nl/adminview_bridge_extract.htm) voor meer informatie over deze weergave.
- **Een databron of weergave maken met behulp van clientlogboeken:** met behulp van JSON-logboekbestanden die door een client zijn gegenereerd, kunt u uw eigen databronnen en weergaven maken om vernieuwingstaken te monitoren. Zie het gedeelte [Vernieuwingstaken per client](#json) hieronder voor meer informatie.

### Meerdere verbindingsscenario's

Voor verbindingen ten behoeve van Bridge-extractvernieuwingen die ingesloten databronnen bevatten, kunt u verbinding maken met meer dan één Bridge-client. Zo kunt u data uit meerdere bronnen combineren en openen alsof het één bron betreft. Dit gedrag is anders dan bij gepubliceerde databronnen.

Er moeten meerdere gepubliceerde databronverbindingen aan één Bridge-client worden toegewezen. Pooltoewijzingen met conflicterende verbindingen worden niet ondersteund.

**Scenario 1**

Databron 1: ingesloten databron voor Snowflake met directe verbinding via Tableau Cloud met een databron.

Databron 2: gepubliceerde databron voor Snowflake die een verbinding heeft met on-premise databases van Union.

**Pooltoewijzing**

- Voeg voor de ingesloten databronnen de Snowflake niet toe aan Toelatingslijst van privénetwerk. Bewerk het verbindingstype vanaf het tabblad Verbindingen en stel het netwerktype in op Tableau Cloud.

**Opmerking**: u hoeft Bridge niet te gebruiken als de databron rechtstreeks toegang heeft tot Tableau Cloud.

- Voor de gepubliceerde Snowflake-databronnen die Union-verbindingen hebben met on-premise databases, voegt u de verbinding toe aan Toelatingslijst van privénetwerk, bewerkt u het verbindingstype op het tabblad Verbindingen en stelt u het netwerktype in op Privénetwerk.

**Scenario 2: _wordt niet ondersteund_**

- Gepubliceerde databron met twee verbindingen: verbinding één is toegewezen aan pool1 en verbinding twee is toegewezen aan pool2.

Een gedeelde gepubliceerde databron wordt strikt op basis van het eigen project gerouteerd. Daarom kunnen verschillende werkmappen in verschillende projecten die hiermee verbinding maken, niet naar verschillende pools worden gerouteerd. Om afzonderlijk over verschillende pools te routeren, publiceert u een kopie van de databron rechtstreeks in het project van elke werkmap. Zie het gedeelte 'Gedeelde databronnen' in [Routeringsregels beheren](https://help.tableau.com/current/online/nl-nl/routing_rules.htm) voor meer details.

### Vernieuwingstaken per client

Als alternatief voor het monitoren van vernieuwingstaken met behulp van de hierboven genoemde beheerweergaven, kunt u eventueel uw eigen databronnen en weergaven maken om de vernieuwingen te monitoren die door een Bridge-client worden uitgevoerd. U kunt dit doen door met Tableau Desktop verbinding te maken met de JSON-logboekbestanden van een client op de computer waarop de client wordt uitgevoerd.

**Opmerking:** de JSON-logboekbestanden van een client leggen geen vernieuwingen vast voor virtuele verbindingen.

De JSON-logboekbestanden bestaan uit de objecten “k” en “v”. De “k”-objecten leggen vernieuwingstaken vast en de “v”-objecten leggen vernieuwingsdetails vast. De vernieuwingen en hun details bestaan uit:

- Planningtype - Bridge vernieuwen of verouderde Bridge
- Databrontype en -naam
- Vernieuw de start- en eindtijd, duur, tijd om te uploaden en te publiceren
- Fouten

#### LiveQueryMetrics

Bridge-clients leggen livequery-activiteiten vast in afzonderlijke `LiveQueryMetrics`\-logboekbestanden:

- Elke logboekvermelding komt overeen met één aanvraag voor livequery's en extractvernieuwingen van ingesloten databronnen (EDS).
- Extractvernieuwingen van gepubliceerde databronnen (PDS) worden hier niet weergegeven; deze worden uitsluitend vastgelegd in `ExtractRefreshMetrics` en de velden tussen deze twee logboektypen komen niet één op één overeen.
- De duur omvat de wachttijd van de aanvraag in de lokale wachtrij van de Bridge-client.
- `ProcessingTime` meet alleen de actieve uitvoeringstijd nadat de aanvraag de wachtrij heeft verlaten en wordt uitgevoerd.
- Het veld `Timed-out` wordt nooit ingesteld op true.
- Gebruikers- en site-id's worden uit deze logboeken weggelaten.

#### Stap 1: Voordat u begint

Als u een weergave wilt maken op basis van de data van één logboekbestand, kunt u doorgaan naar **Stap 2**.

Als de data voor een client zich in meerdere logboekbestanden bevinden, moet u de bestanden samenvoegen. U kunt een script maken om de logboekbestanden lokaal samen te voegen of Tableau Desktop gebruiken om het samenvoegen uit te voeren zoals beschreven in de onderstaande procedure.

**Opmerkingen:**

- In de hieronder beschreven procedure wordt ervan uitgegaan dat u Tableau Desktop op dezelfde computer uitvoert als de client.
- Als u met meerdere logboekbestanden van verschillende clients in een pool werkt, kunt u naast het samenvoegen van meerdere logboekbestanden voor een client, ook de logboekbestanden van meerdere clients samenvoegen om vernieuwingen in een pool te monitoren.
- Rechtstreeks verbinding maken met JSON-bestanden vanuit Tableau Cloud\-webauthoring wordt momenteel niet ondersteund. Zie [Creators: verbinding maken met data op het web](https://help.tableau.com/current/pro/desktop/nl-nl/creator_connect.htm#open-the-connect-to-data-page) voor meer informatie.

#### Stap 2: maak verbinding met JSON-logboeken

Als u een databron en weergave wilt maken, moet u met behulp van Tableau Desktop verbinding maken met de logboekbestanden van een client.

1. Start Tableau Desktop en selecteer onder Verbinding maken de optie JSON-bestand. Doe het volgende:
    
    1. Selecteer in het dialoogvenster Schemaniveaus selecteren het schema op het hoogste niveau om 'k'-objectdetails op te nemen en selecteer optioneel het schema op niveau 'v' om 'v'-objectdetails op te nemen. Klik vervolgens op OK.
    2. Navigeer naar het logboekbestand waarmee u verbinding wilt maken (bijvoorbeeld C:\\Users\\jsmith\\Documents\\My Tableau Bridge Repository\\Logs), selecteer dit en klik vervolgens op Openen.
2. (Optioneel) Klik met de rechtermuisknop op de logboekbestanden op de pagina met de databron en klik op Converteren naar vereniging om een samenvoeging te maken. Doe het volgende:
    
    1. Selecteer het tabblad Joker (automatisch).
    2. Controleer naast Zoeken in of in het pad de map naar het logboekbestand van de client wordt weergegeven.
    3. Voer onder Overeenkomend patroon het volgende in: ExtractRefreshMetrics\_\* en klik op OK.
3. Selecteer het tabblad Werkblad om de analyse te starten en de weergave te maken.
4. Wanneer u klaar bent, publiceert u de databron en weergave afzonderlijk naar Tableau Cloud. Om ervoor te zorgen dat uw databron up-to-date blijft, kunt u een Bridge-planning (verouderd) voor de databron instellen na publicatie.

Houd er rekening mee dat de databronnen en weergaven die u maakt, zonder waarschuwing kunnen worden gewijzigd, omdat er nieuwe logboekbestanden kunnen worden gegenereerd en oude logboekbestanden kunnen worden verwijderd nadat bepaalde logboekspecifieke limieten zijn bereikt. Zie [De Bridge client-instellingen wijzigen](https://help.tableau.com/current/online/nl-nl/to_sync_change_computer_site.htm) voor meer informatie over deze limieten en hoe u deze kunt aanpassen.

## Pools en clients beheren

In het gedeelte Pooling kunt u maximaal vijf tabellen met pooling- en clientgerelateerde informatie in uw Bridge-implementatie bekijken.

**Over pools**

De eerste tabel bestaat uit clients die op de site zijn geregistreerd, geordend op basis van de pools waaraan zij zijn toegewezen.

![Het dialoogvenster Pooling met de optie om een nieuwe pool en tabel toe te voegen met de poolnaam, clients in de pool, actieve clients en de poolstatus. ](/tableau/current/nl-nl/online/nl-nl/Img/bridge_pools_extended.png)

In de tweede tabel, Niet-toegewezen clients, staan clients die niet aan een pool zijn toegewezen. In de meeste gevallen moeten deze clients aan een pool worden toegewezen voordat ze live query's via load balancing kunnen verdelen en vernieuwingstaken kunnen extraheren. In andere gevallen kunnen clients in deze tabel zijn toegewezen aan het vernieuwen van databronnen met behulp van Bridge-planningen (verouderd).

![In een tabel worden niet-toegewezen clients weergegeven, waaronder de computernaam, eigenaar, versie, verbindingsstatus en datum van de laatste verbinding.](/tableau/current/nl-nl/online/nl-nl/Img/bridge_pools_unassigned.png)

In de derde tabel, Standaardpool, staan de clients in de standaardpool. Clients die vóór Bridge 2021.4 zijn geconfigureerd voor pooling, zijn standaard in deze pool opgenomen. Omdat het domein van de standaardpool niet kan worden geconfigureerd voor toegang tot een specifiek privénetwerk, raden we aan het toegangsbereik te beperken door nieuwe pools te maken en deze toe te wijzen aan specifieke domeinen.

![Een standaardpooltabel waarop computernamen, eigenaren, versies, verbindingsstatus en de laatste verbindingstijd worden weergegeven.](/tableau/current/nl-nl/online/nl-nl/Img/bridge_pools_default.png)

De clients die u in de eerste drie tabellen ziet, kunnen u de volgende informatie geven:

- De clientnaam, ook wel de computernaam genoemd, is de naam van de computer waarop de client is geïnstalleerd en waarop deze wordt uitgevoerd.
- Naam van de eigenaar, in de meeste gevallen die van een sitebeheerder. Dit is de gebruiker die vanaf de client is geverifieerd (aangemeld) bij Tableau Cloud.
- De poolstatus is alleen van toepassing op de eerste tabel en kan aangeven 1) of er toegewezen clients in de pool zijn, 2) of clients verbonden zijn en beschikbaar zijn om datavernieuwingstaken uit te voeren, of 3) of de pool offline is omdat alle clients in de pool zijn losgekoppeld.
- Clientversie:
    
    - Er wordt een meldingspictogram (![Een geel vierkant met een uitroepteken.](/tableau/current/nl-nl/online/nl-nl/Img/bridge_settings_version_warning.png)) in deze kolom weergegeven wanneer de client niet de nieuwste versie van Bridge gebruikt. Hoewel het niet verplicht is, raden wij ten zeerste aan om te upgraden zodat u kunt profiteren van de nieuwste beveiligings- en functie-updates. Ga om de nieuwste versie van Bridge te downloaden naar de pagina [Downloads](https://www.tableau.nl/support/releases/bridge) op de Tableau-website.
        
        **Opmerking:** het waarschuwingspictogram wordt alleen weergegeven wanneer er een nieuwere client beschikbaar is om te downloaden. Het waarschuwingspictogram geeft niet aan dat er problemen zijn met de client of gerelateerde Bridge-databronnen of virtuele verbindingen.
- Verbindingsstatus: zie de [Status van clientverbinding](#status) hieronder voor meer informatie.
- Laatst verbonden: geeft de dag en tijd weer waarop Tableau Cloud voor het laatst de client kon bereiken.

#### Routeringsregels beheren

Routeringsregels bepalen welke pool livequery's en extractvernieuwingen verwerkt voor een domein en, optioneel, voor een of meer projecten. Routeringsregels vervangen de toelatingslijst voor privénetwerken. De bestaande vermeldingen op de toelatingslijst zijn omgezet in Toestaan-regels die naar dezelfde pools verwijzen. U kunt deze beheren via **Instellingen** > **Routeringsregels** voor de site.

#### Routeringsregels beheren met pools

**Regeltypen:**

- Een Toestaan-regel stuurt overeenkomend verkeer naar een gekozen pool.
- Een Blokkeren-regel zorgt dat Bridge overeenkomend verkeer helemaal niet routeert. Aan een blokkeringsregel is geen pool toegewezen. Een blokkeringsregel is van toepassing op de hele site (u kunt een domein niet alleen voor specifieke projecten blokkeren).

**Regeldefinitie en uniciteit:**

- Elke regel bestaat uit een domein (of IP-adres) plus een optionele set projecten, inclusief geneste subprojecten. Als u projecten leeg laat, komt dit overeen met alle projecten op de site.
- Elke combinatie van domein en project moet uniek zijn. Dankzij deze uniciteit kunnen verschillende pools hetzelfde domein voor verschillende projecten bedienen.
- Een duplicaatregel kan niet worden opgeslagen. Er wordt een meldingspictogram in de interface weergegeven totdat u de combinatie uniek maakt.

**Poolvereisten:**

- Zorg ervoor dat er ten minste één benoemde pool bestaat voordat u een Toestaan-regel toevoegt. De standaardpool blijft beschikbaar voor compatibiliteit met eerdere versies, maar het gebruik van benoemde pools is de aanbevolen aanpak.

**Weergeven en ordenen:**

- Gebruik de vervolgkeuzelijst **Weergeven op** om regels te groeperen op Routeringsregels, Domeinen, Pools of Regeltype.
- Een waarschuwing in de kolom **Status** geeft configuratieproblemen aan (zoals een project waarnaar wordt verwezen dat is verwijderd). Bewerk de regel om het probleem op te lossen.

**Evaluatiescope:**

- Bij projectgebaseerde routering wordt het project geëvalueerd dat de gepubliceerde databron of virtuele verbinding bevat die wordt opgevraagd, niet het project van de werkmap of flow die er toegang toe heeft.
- Op het web gemaakte inhoud komt alleen overeen op basis van domein.

Zie [Routeringsregels beheren](https://help.tableau.com/current/online/nl-nl/routing_rules.htm) voor stappen en details.

## Status van clientverbinding

Waar clients vermeld staan, geven de gekleurde vierkanten en statuslabels de _beschikbaarheid_ van de client weer ter ondersteuning van taken met betrekking tot de nieuwheid van data.

- Groen of "verbonden": een groene status of de status Verbonden geeft aan dat de client verbonden is en _beschikbaar_ is om live query's te ondersteunen en vernieuwingen uit te voeren.
- Rood of "niet verbonden": een rode status of de status Niet verbonden kan een van de weinige omstandigheden aangeven die de client tijdelijk in een niet-verbonden status heeft gebracht. Het meest voorkomende scenario is als de client niet actief is of geen communicatie met de client tot stand kon brengen nadat Tableau Cloud werd gestart. U kunt met de muis over de status bewegen om knopinfo te zien die de toestand beschrijft.
    
    **Opmerkingen:** wanneer de client zich in een niet-verbonden toestand bevindt, kunnen live query's mogelijk worden verstoord. In dergelijke gevallen worden weergaven die afhankelijk zijn van databronnen of virtuele verbindingen met live query's mogelijk niet goed weergegeven tot het probleem is opgelost.

De hierboven beschreven statussen komen overeen met de status die u in de client ziet.

![In een Tableau Bridge-venster wordt de verbindingsstatus 'Verbonden' weergegeven, met opties voor 'Batters (TestV1)' en 'Mariners Only (Batters—TestV1)'.](/tableau/current/nl-nl/online/nl-nl/Img/bridge_client_status.png)

### Statuscontroles en statusrapportage

- **Statusrapporten**: nieuwere Bridge-clients verzenden elke 5 seconden een statusupdate, die Tableau Cloud 5 seconden in cache plaatst.
- **Time-out van statuscontrole**: als de cache verloopt zonder een nieuwe update, activeert Cloud een controle met een time-out van 4 seconden. Als de client niet op tijd reageert, markeert Cloud deze als Niet verbonden. Geen van beide waarden is configureerbaar.
- **WebSocket live houden**: de WebSocket-ping van 20 seconden houdt alleen de verbinding open. Dit dient niet als statuscontrole.

#### Gedrag van niet-verbonden clients

- **Poollidmaatschap**: losgekoppelde clients blijven in hun pool maar ontvangen geen nieuwe aanvragen.
- **Automatisch herstel**: clients keren automatisch terug wanneer ze opnieuw verbinding maken, de status rapporteren of een statuscontrole beantwoorden.
- **Vertragingen bij de overdracht van grote resultaten**: statusantwoorden kunnen vertraging oplopen wanneer een client grote resultaten verzendt (die via één verbinding in blokken van 8 MB als afzonderlijke aanvragen worden gestreamd). Hierdoor wordt tijdelijk de status Niet verbonden geactiveerd.

#### Verbinding vernieuwen

- **Periodieke vernieuwing**: Bridge vernieuwt de WebSocket-verbinding periodiek.
- **Correcte overgang**: de oude verbinding wordt gemarkeerd als verbroken (niet de client zelf). De oude verbinding blijft de lopende aanvragen maximaal 2 uur verwerken, terwijl de nieuwe verbinding direct nieuwe aanvragen accepteert.