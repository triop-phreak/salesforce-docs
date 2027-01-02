---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d9bd594d3e75333a514ef1a5a0e8615cebda62dca10e33830166785f5be6d850
title: Een vernieuwingsschema instellen voor een privénetwerk
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/to_sync_schedule.md
canonical_url: https://help.tableau.com/current/online/nl-nl/to_sync_schedule.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 87e6d66cec3fb22a4a720b678105c5f05d31529ae4c7a70f174e35751f7e8161
description: Set up a private network refresh schedule using Tableau Bridge.
products:
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Een vernieuwingsschema instellen voor een privénetwerk

In dit onderwerp wordt beschreven hoe een eigenaar van een Tableau-databron vernieuwingsschema's kan instellen en bijwerken voor databronnen die verbinding maken met data in een privénetwerk. Vernieuwingsschema's voor databronnen die verbinding maken met privénetwerkdata, zijn afhankelijk van Tableau Bridge. Bij de taken die in dit onderwerp worden beschreven, wordt ervan uitgegaan dat Bridge is ingesteld en door de beheerder van uw site wordt onderhouden. Er zijn uitzonderingen.

In dit onderwerp wordt niet ingegaan op het instellen van vernieuwingsschema's voor virtuele verbindingen. Voor meer informatie over virtuele verbindingen raadpleegt u [Extractvernieuwingen inplannen voor een virtuele verbinding](https://help.tableau.com/current/online/nl-nl/dm_vconn_extract.htm).

**Opmerkingen:**

- Bridge ondersteunt het actueel houden van data voor databronnen die in werkmappen zijn ingesloten. Zie [Ingesloten databronnen gebruiken](https://help.tableau.com/current/online/nl-nl/to_bridge_eds.htm).
- Voor het instellen en configureren van vernieuwingsschema's voor op een privécloud gebaseerde databronnen raadpleegt u [Verbinding maken met privéclouddata](https://help.tableau.com/current/online/nl-nl/to_bridge_vpc.htm).

## Bridge-vernieuwingsplanningen en verouderde Bridge-planningen

Voor databronnen die zijn ingesteld om extractverbindingen te gebruiken, gebruikt Bridge vernieuwingsschema's om de data actueel te houden.

U kunt twee typen vernieuwingsschema's configureren voor gebruik door Bridge: 

- Bridge-vernieuwingsplanningen
- Verouderde Bridge-planningen: om klanten meer tijd te geven vanaf verouderde planningen te migreren, is de afschaffing van verouderde Bridge-planningen uitgesteld tot release 2025.2. Tot die tijd worden oudere planningen nog steeds door Tableau ondersteund. Zie het onderstaande gedeelte [Migreren van oudere Bridge-planningen naar Bridge-vernieuwingsplanningen](#migrate) voor meer informatie over hoe u kunt migreren naar Bridge-vernieuwingsplanningen.  
    **Opmerking:** Verouderde Bridge-schema's ondersteunen geen vernieuwingen voor virtuele verbindingen.

Welke planning u gebruikt, hangt af van een aantal factoren, zoals de versie waarin de oorspronkelijke planning is gemaakt en het type onderliggende data waarmee de databron verbinding maakt. Samengevat: Bridge-vernieuwingsplanningen zijn ontworpen om clientbeheertaken over te laten aan de sitebeheerder, zodat u al uw taken voor databronbeheer rechtstreeks op Tableau Cloud kunt uitvoeren.

#### Versie

Vanaf Bridge 2021.4.3 kunnen extractvernieuwingen voor bestandsgebaseerde gepubliceerde databronnen gebruikmaken van Bridge-vernieuwingsplanningen. Voor Bridge-vernieuwingsplanningen voor bestandsgebaseerde databronnen is het vereist dat uw sitebeheerder minimaal één Bridge 2021.4.3-client (of later) heeft ingesteld en aan de clientpool heeft toegevoegd.

Vanaf Bridge 2024.2.1 kunnen extractvernieuwingen voor bestandsgebaseerde ingesloten databronnen gebruikmaken van Bridge-vernieuwingsplanningen. Voor Bridge-vernieuwingsplanningen voor bestandsgebaseerde ingesloten databronnen is het vereist dat uw sitebeheerder minimaal één Bridge 2024.2.1-client (of later) heeft ingesteld en aan een benoemde pool heeft toegevoegd.

Standaard maken planningen die zijn gemaakt voor bestandsgebaseerde databronnen die vóór Bridge 2021.4.3 zijn gemaakt, gebruik van verouderde Bridge-planningen. Verouderde Bridge-planningen kunnen worden omgezet naar Bridge-vernieuwingsplanningen.

### Planningen vergelijken

In de volgende tabel worden de verschillen tussen Bridge-vernieuwingsplanningen en verouderde Bridge-planningen beschreven.

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr><td style="font-weight: bold;">&nbsp;</td><th style="font-weight: bold;">Bridge-vernieuwingsplanning</th><th style="font-weight: bold;">Verouderde Bridge-planning</th></tr><tr><td><strong>Ondersteunde datatypen</strong></td><td><p>Relationele data</p><p>Bestandsdata</p><p>On-premise data</p><p>Privéclouddata</p></td><td><p>Relationele data</p><p>Bestandsdata</p><p>On-premise data</p></td></tr><tr><td><strong>Ondersteunde datatypen</strong></td><td><p>Gepubliceerde databronnen</p><p>Live en extracten</p><p>Ingesloten databronnen</p><p>Virtuele verbindingen</p><p>Incrementele vernieuwing</p></td><td><p>Gepubliceerde databronnen</p><p>Live en extracten</p></td></tr><tr><td><strong>Planningbeheer</strong></td><td><p>Databronpagina</p><p>Werkmap (alleen liveverbindingen)</p><p>Gedistribueerd planningbeheer</p><p>Geïntegreerd in Tableau Cloud-planningen voor meer controle en gedeelde zichtbaarheid</p></td><td><p>Databronpagina</p><p>Alleen toegankelijk voor gebruikers die zijn aangemeld bij de Bridge-client</p></td></tr><tr><td><strong>Extra ondersteuning voor functies</strong></td><td><p>Ondersteunt pooling om werkbelastingen in evenwicht te brengen</p><p>Monitoring beschikbaar: <a href="https://help.tableau.com/current/online/nl-nl/server_backgrounder_job_management.htm" target="_blank">Taken</a>, <a href="https://help.tableau.com/current/online/nl-nl/adminview_insights.htm" target="_blank">Beheerdersinzichten</a> en <a href="https://help.tableau.com/current/online/nl-nl/adminview_backgrnd.htm">Beheerdersweergaven</a>.</p><p>REST-API:&nbsp;<a href="https://help.tableau.com/current/api/rest_api/nl-nl/REST/rest_api_ref.htm#run_extract_refresh_task" target="_blank">Nu extractvernieuwing uitvoeren</a></p><p>REST-API: <a href="https://help.tableau.com/current/api/rest_api/nl-nl/REST/rest_api_ref.htm#update_data_source_now" target="_blank">Nu databron bijwerken</a></p></td><td>Niet ondersteund</td></tr></tbody></table>

## Planningen beheren

De planningstaken zijn precies hetzelfde, maar er zijn twee primaire toegangspunten voor het instellen van een Bridge-vernieuwingsplanning voor een databron die verbinding maakt met privénetwerkdata. Het eerste toegangspunt is tijdens het publicatieproces van de databron, vanuit Tableau Desktop. Het tweede toegangspunt kan op elk gewenst moment na het publicatieproces van de databron plaatsvinden.

### Planning instellen

In de meeste gevallen stelt u een planning in wanneer u uw databron publiceert vanuit Tableau Desktop.

**Opmerking**: geplande extracten van gepubliceerde databronnen ondersteunen geen meerdere pools. Meerdere pools kunnen nodig zijn wanneer u in één databron een verbinding hebt met databronnen die zich op twee of meer netwerklocaties bevinden.

1. Maak uw databron in Tableau Desktop.
2. Selecteer Server > Databron publiceren om het publicatieproces te starten. Als u nog niet bij Tableau Cloud bent aangemeld, wordt u gevraagd dit alsnog te doen.
3. Configureer in het dialoogvenster Databron publiceren in Tableau Cloud de verschillende opties voor uw databron en klik vervolgens op de knop Publiceren. Hiermee wordt een browservenster naar Tableau Cloud geopend.
    
    **Opmerking:** afhankelijk van de data waarmee de databron is verbonden of van de manier waarop u de databron hebt geconfigureerd, kan het dialoogvenster standaard een liveverbinding publiceren of u de optie geven om een liveverbinding of extract te publiceren. Als u opties hebt, selecteert u de optie voor publicatie van een extract.
4. Klik in het dialoogvenster Publiceren voltooid op de knop Extractvernieuwing inplannen.
    
    ![Een dialoogvenster waarin wordt bevestigd dat de data zijn gepubliceerd en waarin u wordt gevraagd een vernieuwing van het extract te plannen.](/tableau/current/nl-nl/online/nl-nl/Img/bridge_online_publish_done_schedule.png)
5. Configureer in het dialoogvenster Extractvernieuwing maken een planning voor de vernieuwing. Zie [Vernieuwingen in Tableau Cloud plannen](https://help.tableau.com/current/online/nl-nl/schedule_add.htm) voor meer informatie over het configureren van de planning.
    
    ![Een dialoogvenster voor het maken van een extract, met de mogelijkheid om het vernieuwingstype, de frequentie en de tijdzone te selecteren.](/tableau/current/nl-nl/online/nl-nl/Img/bridge_schedule_integ.png)
6. Klik op de knop Maken.

### Een bestaande planning toevoegen of bijwerken

Als u om welke reden dan ook tijdens het publiceren van de databron geen vernieuwing kunt plannen, kunt u op elk gewenst moment daarna een nieuwe planning toevoegen of er een bijwerken.

1. Meld u aan bij Tableau Cloud en ga naar uw databron.
2. Klik op de databronpagina op het tabblad Extractvernieuwingen.
3. Voer een van de volgende handelingen uit:
    
    1. Als u een nieuwe planning wilt instellen, klikt u op Nieuwe extractvernieuwing en configureert u een planning voor de vernieuwing.
    2. Als u een bestaande planning wilt bijwerken, schakelt u het selectievakje naast de planning in, klikt u op het menu Acties en selecteert u Frequentie wijzigen om de planning voor de vernieuwing opnieuw te configureren.
4. Klik op de knop Maken.

### Verbindingstype voor vernieuwingen wijzigen

Tableau Cloud gebruikt standaard Bridge wanneer een gepubliceerde databron ten minste één openbare cloud en één verbinding op locatie heeft.

Voor meer informatie over het bewerken van het verbindingstype raadpleegt u [Het verbindingstype van een vernieuwing wijzigen om Tableau Cloud te gebruiken](https://help.tableau.com/current/online/nl-nl/to_sync_signout_unlink.htm#use_cloud).

## Alternatief: verouderde Bridge-planningen beheren

U kunt de verouderde Bridge-planning gebruiken om uw data actueel te houden.

**Opmerkingen:**

- **Belangrijk:** ondersteuning voor verouderde Bridge-schema's wordt verwijderd in versie 2025.2. Voor een soepele overgang raden we u aan Bridge-vernieuwingsschema's te gebruiken. Zie [Migreren van oudere Bridge-planningen naar Bridge-vernieuwingsplanningen](#migrate) voor meer informatie.
- Bridge-vernieuwingsplanningen zijn flexibeler, ondersteunen meer typen databronnen en maken het beheer van Tableau Bridge veel eenvoudiger.
- Verouderde Bridge-planningen kunnen alleen succesvol worden voltooid als u uw databasereferenties insluit in de verbinding via de Bridge-client. Voor meer informatie raadpleegt u [Databasereferenties insluiten of bijwerken](https://help.tableau.com/current/online/nl-nl/to_sync_client_settings.htm#embed-credentials).
- Wanneer u een verouderde Bridge-planning gebruikt, komen de tijd die op de client wordt weergegeven en de tijd die op Tableau Cloud wordt weergegeven, overeen met de tijdzone van de machine waarop de client wordt uitgevoerd.

### Migreren van oudere Bridge-planningen naar Bridge-vernieuwingsplanningen

Vernieuwingsplanningen voor bestandsgebaseerde databronnen die vóór Bridge 2021.4.3 zijn gemaakt, maken standaard gebruik van verouderde Bridge-planningen. U kunt verouderde Bridge-planningen migreren naar Bridge-vernieuwingsplanningen om uw data actueel te houden. Bridge-vernieuwingsplanningen worden uitgevoerd op Bridge-clients die door uw sitebeheerder worden beheerd, en maken gebruik van pools van beschikbare clients om de vernieuwingen uit te voeren.

1. Zorg ervoor dat u een benoemde pool hebt waaraan minimaal één client is toegewezen. Pools worden gebruikt om taken voor het vernieuwen van data te verdelen (load balancing) over de beschikbare clients. Met pools kunt u bovendien clients toewijzen die specifieke data actueel houden en de beveiliging centraal beheren.
2. Geef in die pool de domeinen op van de privénetwerklocaties die u namens Tableau Cloud toegankelijk wilt maken voor Bridge. Zie [Pooling configureren](https://help.tableau.com/current/online/nl-nl/to_enable_bridge_live_connections.htm#configure-pooling) voor meer informatie.
3. Controleer of de client is geconfigureerd om in de servicemodus te worden uitgevoerd en niet in de toepassingsmodus. (Meer informatie: [Linux](https://help.tableau.com/current/online/nl-nl/to_bridge_linux_install.htm#troubleshooting) | [Windows](https://help.tableau.com/current/online/nl-nl/to_bridge_client.htm#application--versus-service-mode)).
4. Ga in de oude planning naar de gepubliceerde databron en klik op het tabblad Extractvernieuwingen om Verouderde Bridge-planning weer te geven.
    
    ![](/tableau/current/nl-nl/online/nl-nl/Img/bridge_legacy_convert.png)
5. Gebruik het actiemenu om alle verouderde planningen te verwijderen.
    
    ![](/tableau/current/nl-nl/online/nl-nl/Img/bridge_extract_legacy.png)
6. Klik op het tabblad Verbindingen op Verbinding bewerken en voer vervolgens de gebruikersnaam en het wachtwoord voor de verbinding in.
    
    ![](/tableau/current/nl-nl/online/nl-nl/Img/bridge_edit_conn_legacy.png)
7. Voor alle gepubliceerde databronnen moeten Ingesloten wachtwoord in verbinding en Privénetwerk zijn ingeschakeld.
    
    ![](/tableau/current/nl-nl/online/nl-nl/Img/bridge_embed_legacy.png)
8. Klik op het tabblad Extractvernieuwingen op Nieuwe extractvernieuwing om een vernieuwing voor de benoemde pool te plannen.
    
    ![](/tableau/current/nl-nl/online/nl-nl/Img/bridge_new_legacy.png)
9. Klik op Maken om de vervangende geplande vernieuwing toe te voegen. De nieuwe planning staat vermeld als Planning in plaats van Verouderde Bridge-planning.
10. Herhaal dit proces voor alle verouderde Bridge-planningen die op uw site actief zijn. U kunt een lijst met alle huidige verouderde Bridge-planningen vinden door u aan te melden bij de Bridge-client op de clientcomputer. Alle actieve verouderde Bridge-planningen worden op de client weergegeven.

### Een verouderde Bridge-planning instellen

**Belangrijk:** ondersteuning voor verouderde Bridge-schema's wordt verwijderd in versie 2025.2. Voor een soepele overgang raden we u aan Bridge-vernieuwingsschema's te gebruiken. Zie [Migreren van oudere Bridge-planningen naar Bridge-vernieuwingsplanningen](#migrate) voor meer informatie.

Net als bij de workflow voor Bridge-vernieuwingsplanningen stelt u in de meeste gevallen een verouderde Bridge-planning in wanneer u uw databron vanuit Tableau Desktop publiceert.

1. Maak uw databron in Tableau Desktop.
2. Selecteer Server > Databron publiceren om het publicatieproces te starten. Als u nog niet bij Tableau Cloud bent aangemeld, wordt u gevraagd dit alsnog te doen.
3. Configureer in het dialoogvenster Databron publiceren in Tableau Cloud de verschillende opties voor uw databron en klik vervolgens op de knop Publiceren. Hiermee wordt een browservenster naar Tableau Cloud geopend.
4. Klik in het dialoogvenster Publiceren voltooid op de knop Extractvernieuwing inplannen. Het dialoogvenster Extractvernieuwing maken wordt weergegeven, waarin u de verouderde Bridge-planning kunt configureren.
5. Volg in het dialoogvenster Extractvernieuwing maken elke stap voor het configureren van de planning.
    
    ![Vervolgkeuzemenu van Tableau Bridge met de optie om te plannen met Bridge.](/tableau/current/nl-nl/online/nl-nl/Img/bridge_schedule_leg_moved.png)
    
    **Opmerkingen:** 
    
    - **Als u data wilt vernieuwen gedurende een specifieke tijdsperiode op geselecteerde dagen:** Selecteer Per uur, geef het tijdsbestek voor de dag op via de vervolgkeuzelijsten Van en Tot en selecteer vervolgens de dagen van de week.
        
        Om de prestaties op de server te optimaliseren, worden vernieuwingstaken verspreid over een periode van maximaal vijf minuten vanaf het tijdstip dat u opgeeft. Als u bijvoorbeeld een schema per uur instelt, kan de gebeurtenis die is ingesteld om precies om 01:00 uur te worden uitgevoerd, op een bepaald moment tussen 01:00 en 01:05 uur worden uitgevoerd.
    - **Volledige of incrementele vernieuwing:** Indien beschikbaar, geeft u aan of u een volledige of incrementele vernieuwing wilt. Standaard voert Tableau Cloud een volledige vernieuwing uit. Incrementele vernieuwing is alleen beschikbaar als u de databron voor een incrementele vernieuwing in Tableau Desktop hebt geconfigureerd vóór publicatie. Zie [Extracten vernieuwen](https://help.tableau.com/current/pro/desktop/nl-nl/extracting_refresh.htm) in Tableau Help voor meer informatie.
6. Klik op de knop Maken.

### Een nieuwe verouderde Bridge-planning toevoegen of een bestaande bijwerken

**Belangrijk:** ondersteuning voor verouderde Bridge-schema's wordt verwijderd in versie 2025.2. Voor een soepele overgang raden we u aan Bridge-vernieuwingsschema's te gebruiken. Zie [Migreren van oudere Bridge-planningen naar Bridge-vernieuwingsplanningen](#migrate) voor meer informatie.

Als u tijdens het publiceren van de databron geen vernieuwing kunt plannen, kunt u op elk gewenst moment daarna een nieuwe planning toevoegen of een verouderde Bridge-planning bijwerken. Nieuw (voor sites die zijn gemigreerd)

1. Meld u aan bij Tableau Cloud en ga naar uw databron.
2. Klik op de databronpagina op het tabblad Extractvernieuwingen.
3. Voer een van de volgende handelingen uit:
    
    1. Als u een nieuwe verouderde Bridge-planning wilt instellen, selecteert u in het actiemenu van de databron Plannen met verouderde Bridge, configureert u de planning en klikt u vervolgens op de knop Vernieuwing inplannen.
        
        ![In een vervolgkeuzemenu vindt u opties voor een product van Neil.](/tableau/current/nl-nl/online/nl-nl/Img/bridge_schedule_leg_menu.png)
    2. Als u een bestaande verouderde Bridge-planning wilt bijwerken, schakelt u het selectievakje naast de bestaande planning in, klikt u op het actiemenu van de databron en selecteert u Planning wijzigen. In deze workflow kunt u de client die de vernieuwing uitvoert, niet wijzigen. Als u de client die de vernieuwing uitvoert, moet wijzigen, raadpleegt u [Wijzigen welke client de verouderde Bridge-planning uitvoert](#change-computer). Klik op de knop Planning wijzigen als u gereed bent.

### Andere taken voor het beheer van verouderde Bridge-planningen

#### Een nieuwe planning toevoegen of een bestaande planning van de klant bijwerken

Als u, en niet uw sitebeheerder, de 'benoemde' clients beheert, kunt u een nieuwe verouderde Bridge-planning toevoegen of een bestaande verouderde Bridge-planning rechtstreeks vanuit de Bridge-client bijwerken.

1. Open het Windows-systeemvak en klik op het Bridge-pictogram om de client te openen.
2. Beweeg de muis over de databron en klik op het pictogram Planning. Hiermee wordt een browservenster naar de pagina met de databron geopend in Tableau Cloud.
3. Herhaal stap 2--3 van de bovenstaande sectie [Een nieuwe verouderde Bridge-planning toevoegen of een bestaande bijwerken](#Add) om de planning in te stellen.

#### Een nieuwe computer (client) toevoegen om een geplande vernieuwing uit te voeren

Als onderdeel van het planningsproces moet u in het planningsdialoogvenster een machine opgeven. De machine die u opgeeft, is de Bridge-client die de vernieuwing uitvoert.

In de verouderde Bridge-planning worden de clients weergegeven waarop u bent aangemeld.

![Tableau Bridge-databron vernieuwen met een vervolgkeuzelijst om een computer in uw netwerk te selecteren waarop een Bridge-client is geïnstalleerd.](/tableau/current/nl-nl/online/nl-nl/Img/bridge_schedule_leg_client.png)

Als de client die u wilt selecteren, in de vervolgkeuzelijst niet beschikbaar is, kan dit een van de volgende redenen hebben: 

- U bent niet aangemeld bij de client.
- De klant is niet correct geregistreerd of verbonden met de site. Open de client en controleer of deze de groene status of de status Verbonden heeft.
- Uw sitebeheerder beheert alle klanten in uw organisatie. Bij gebruik van verouderde Bridge-planningen moeten de eigenaar van de databron en de gebruiker die bij de client is aangemeld, dezelfde zijn. Als uw sitebeheerder bij de client is aangemeld, moet deze de eigendom van de databron opnieuw aan zichzelf toewijzen om een vernieuwing te kunnen plannen.

#### Een lopende vernieuwing annuleren

In sommige gevallen kan het nodig zijn om een lopende vernieuwing te annuleren. U kunt alleen vernieuwingen annuleren voor databronnen die de verouderde Bridge-planning gebruiken.

1. Open het Windows-systeemvak en klik op het Bridge-pictogram om de client te openen.
2. Klik op de knop Vernieuwingsactie annuleren. Met deze actie wordt de lopende vernieuwing geannuleerd.
    
    ![Een Tableau Bridge-venster met opties voor site, bestellingen en modus.](/tableau/current/nl-nl/online/nl-nl/Img/bridge_cancelrefresh.png)

**Opmerking:** een client kan één verouderde Bridge-vernieuwing tegelijk uitvoeren. Als u meer dan één verouderde Bridge-vernieuwing tegelijkertijd moet uitvoeren, overleg dan met uw sitebeheerder over het instellen van extra clients op verschillende machines om de extractvernieuwingen uit te voeren.

#### Wijzigen welke client de verouderde Bridge-planning uitvoert

Als u met een verouderde Bridge-planning werkt en de locatie of machine wilt wijzigen waarop de vernieuwing wordt uitgevoerd, moet u een nieuw vernieuwingsschema instellen. U kunt alleen een vernieuwing plannen via een client waarop u bent aangemeld.

Als u een nieuwe verouderde Bridge-planning wilt instellen, raadpleegt u [Een verouderde Bridge-planning instellen](#Set). Wanneer u gereed bent met het instellen van een nieuw vernieuwingsschema, vergeet dan niet de vorige planning te verwijderen die identiek is aan de nieuwe planning.

**Belangrijk:** als de databron databasereferenties nodig heeft om toegang te krijgen tot de onderliggende data, moet u naar de client teruggaan en de verbindingsdata bewerken om de databasereferenties opnieuw in te sluiten. U kunt de optie Testverbinding in de client gebruiken om te controleren of de databron toegang tot de onderliggende data heeft.

#### Een client van een site verwijderen

Nadat u de client hebt gewijzigd die de verouderde Bridge-planning uitvoert, kunt u overwegen om de client permanent van de site te verwijderen als deze niet meer wordt gebruikt voor andere datavernieuwingstaken.

1. Meld u aan bij Tableau Cloud.
2. Klik in de rechterbovenhoek van de browser op uw profielafbeelding of initialen en selecteer Mijn accountinstellingen.
3. Klik onder Verbonden clients op Verwijderen naast de client die u van de site wilt verwijderen.

## Een vorige of toekomstige vernieuwing controleren

U kunt controleren wanneer een vorige vernieuwing heeft plaatsgevonden, of wanneer de volgende vernieuwing zal plaatsvinden.

1. Meld u aan bij Tableau Cloud en ga naar uw databron.
2. Klik op de databronpagina op het tabblad Extractvernieuwingen.
3. Bekijk naast de planning de bijwerkkolommen Laatste update en Volgende update.

## Een vernieuwingsschema verwijderen

1. Meld u aan bij Tableau Cloud en ga naar de databron waarvan u het vernieuwingsschema wilt verwijderen.
2. Klik op de databronpagina op het tabblad Extractvernieuwingen.
3. Schakel het selectievakje in naast de planning die u wilt verwijderen en selecteer Acties > Verwijderen.