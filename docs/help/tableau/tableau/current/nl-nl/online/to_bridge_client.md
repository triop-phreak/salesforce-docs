---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ea2a8fbaadc9be1724c4d3fa73d7e46ffd529109637e539fbdad49d009449998
title: Over de Bridge-client
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/to_bridge_client.md
canonical_url: https://help.tableau.com/current/online/nl-nl/to_bridge_client.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 68760668eec58a3b24e9f801c612234522544c2c5703c5107532ceafa3f5f17b
description: Understand the Tableau Bridge client and its requirements for Windows and Linux.
products:
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Over de Bridge-client

In dit onderwerp worden de Bridge-client en de vereisten voor het uitvoeren en gebruik ervan beschreven. In de meeste gevallen is de beheerder van de site verantwoordelijk voor de installatie en het beheer van de client.

**Opmerking**: ondersteuning voor eenmalige vernieuwingstokens (soms ook wel eenmalige vernieuwingstokens, rollende vernieuwingstokens of vernieuwingstokenrotatie genoemd) voor OAuth-verbindingen is toegevoegd aan Tableau Cloud met release 2025.2 (zomer 2025) en aan Tableau Server met release 2025.3, mits de IdP van de databron dit ondersteunt. Deze worden nog niet ondersteund in Tableau Bridge-verbindingen met Tableau Cloud. Als u de externe OAuth-configuratie voor de verbinding gebruikt, raadpleeg dan de [OAuth-configuratie en -gebruiksdocumentatie](https://tableau.github.io/connector-plugin-sdk/docs/oauth "OAuth Config-documenten") in GitHub (in het Engels) voor meer informatie.

## Clientoverzicht voor Linux en Windows

- De Bridge-client is vereist voor connectiviteit tussen Tableau Cloud en privénetwerkdata.
- De optie voor de verbonden client moet zijn ingeschakeld voor de site om Tableau Bridge-clients onbeheerd te laten werken en, indien ingeschakeld, meervoudige verificatie met Tableau-verificatie te ondersteunen.
- Clientsessies worden beheerd door vernieuwingstokens die worden gegenereerd na een succesvolle aanmelding vanaf de Bridge-client bij Tableau Cloud. Als het vernieuwingstoken veertien dagen niet is gebruikt, vervalt deze. Nadat het vernieuwingstoken is verlopen, is er een nieuwe aanmelding bij Tableau Cloud vereist. Als een vernieuwingstoken regelmatig wordt gebruikt, is de vervaldatum afhankelijk van wanneer een site is geactiveerd. Vernieuwingstokens die zijn gegenereerd op sites die in juni 2023 (Tableau 2023.2) of later zijn geactiveerd, verlopen na 180 dagen. Vernieuwingstokens die op alle andere sites zijn gegenereerd, verlopen na een jaar.
- Voor Windows kan er slechts één client op een computer worden geïnstalleerd. Voor Linux kan er slechts één client per container binnen een cluster worden geïnstalleerd.
- Op de computer waarop de client wordt uitgevoerd, moeten de juiste databasestuurprogramma's worden geïnstalleerd.
- Voor extractverbindingen moet de gebruiker die vanaf de client bij Tableau Cloud is aangemeld, Creator, Explorer (kan publiceren) of een van de twee typen sitebeheerdersrollen hebben: Sitebeheerder Creator of Sitebeheerder Explorer. Als de gebruiker geen sitebeheerder is, moet hij of zij de eigenaar van de inhoud zijn.
- Voor liveverbindingen moet de gebruiker die vanaf de client bij Tableau Cloud is aangemeld, een van de twee typen sitebeheerdersrollen hebben: Sitebeheerder Creator of Sitebeheerder Explorer.
- Om liveverbindingen te onderhouden, mogen de databases waarmee de Tableau-inhoud verbinding maakt _niet_ toegankelijk zijn via het openbare internet.

### Over de Linux Bridge-client

U kunt de Tableau Bridge-client implementeren in een container op Linux. Om Bridge op Linux te gebruiken, moet u een aangepaste Docker-image maken, het RPM-pakket installeren en vervolgens Bridge uitvoeren vanuit de containerimage. Zie [Bridge voor Linux voor containers installeren](https://help.tableau.com/current/online/nl-nl/to_bridge_linux_install.htm).

### Over de Windows Bridge-client

Wanneer de client actief is, is deze toegankelijk via het Windows-systeemvak op de computer waarop deze is geïnstalleerd.

![Een Tableau Bridge-verbinding met een online databron.](/tableau/current/nl-nl/online/nl-nl/Img/bridge_client_overview.png)

De client bestaat uit de volgende onderdelen:

1. **Clientnaam**, wat ook de naam is van de computer waarop de client is geïnstalleerd.
2. **Verbindingsstatus** geeft aan of de client verbonden is met Tableau Cloud.
3. **Locatie**: de Tableau Cloud\-site waarop de client is geregistreerd.
4. **Instellingenmenu**, waarin opties staan om foutrapporten mee uit te schakelen en de client van een site los te koppelen.
5. **Databronnen**: standaard wordt in dit gebied een lijst weergegeven met actieve query's die door clients op de site worden verdeeld (of gepoold) via load balancing. In deze lijst kunnen ook databronnen staan die aan deze specifieke client zijn toegewezen met behulp van Bridge-planningen (verouderd).
    
    **Opmerking:** in deze lijst worden geen databronnen of virtuele verbindingen weergegeven die worden vernieuwd met de Bridge-vernieuwingsplanningen. Om databronnen of virtuele verbindingen te zien die zijn vernieuwd met Bridge-vernieuwingsplanningen, gaat u naar de pagina Taken en filtert u op Bridge-vernieuwingen.
6. **Poolingstatus**: dit geeft aan of de databron deel uitmaakt van de clientpool.
    - Live: de status Live geeft aan dat de databron een liveverbinding heeft en deel uitmaakt van de clientpool. **Opmerking:** virtuele verbindingen met liveverbindingen worden niet in deze lijst weergegeven.
    - Leeg: een lege status geeft aan dat de client geen deel uitmaakt van de pool. Dit komt doordat de databron gebruikmaakt van Bridge-planningen (verouderd).
7. **Oudere opties**: deze opties worden weergegeven bij aanwijzen met de muis om verbindingsdata te bewerken of te bekijken, bij het gaan naar de planning en bij handmatige vernieuwing bij aanwijzen met de muis van databronnen die gebruikmaken van Bridge-planningen (verouderd).
8. **Clientmodus** geeft aan of de client wordt uitgevoerd als een Windows-toepassing of -service. Zie het onderstaande gedeelte voor meer informatie.

### Windows-vereisten voor extractverbindingen

- Om extracten te vernieuwen, kan de client als Windows-service of als toepassing worden uitgevoerd.
- Als de client is ingesteld om als toepassing te worden uitgevoerd, worden vernieuwingen alleen uitgevoerd wanneer de computer is ingeschakeld en de Windows-gebruiker is aangemeld en Bridge wordt uitgevoerd.
    
    Als de computer is uitgeschakeld, als de gebruiker zich heeft afgemeld bij Windows of als de gebruiker de client heeft afgesloten, kunnen updates voor de databronnen of virtuele verbindingen die op die client worden uitgevoerd (via de pool of handmatig) de client niet bereiken. Tableau Cloud en de databronnen of virtuele verbindingen worden pas vernieuwd nadat de gebruiker zich opnieuw heeft aangemeld. Gedurende deze tijd ontvangt de eigenaar van de inhoud e-mails met meldingen over mislukte vernieuwingen van Tableau Cloud. Zie [Het actueel houden van data via Bridge stoppen](https://help.tableau.com/current/online/nl-nl/to_sync_signout_unlink.htm) voor meer informatie.
- Om ervoor te zorgen dat het vernieuwen van op bestanden gebaseerde databronnen zonder problemen verloopt, moet een client die is ingesteld om als service te worden uitgevoerd, verwijzen naar het volledige UNC-pad van het bronbestand en niet naar het toegewezen stationspad. Gebruik bijvoorbeeld "\\\\filesrv\\Data\\file.csv" in plaats van "C:\\Data\\file.csv".
    
    Voor een client die is ingesteld om als toepassing te worden uitgevoerd, raden wij ten zeerste aan dat de client ook naar het volledige UNC-pad verwijst. Zie [Het bestandspad van een databron wijzigen](https://help.tableau.com/current/online/nl-nl/to_sync_client_settings.htm#file-path) voor meer informatie.

### Windows-vereisten voor liveverbindingen

- Om live query's uit te voeren, kan de client worden uitgevoerd als Windows-service of als Windows-toepassing.

- Elke Tableau Cloud\-site kan meerdere clients hebben die liveverbindingen onderhouden. Deze clients kunnen ook worden gebruikt om extracten te vernieuwen.
- Als de client is ingesteld om als toepassing te worden uitgevoerd, kunnen live query's alleen worden uitgevoerd wanneer de computer aan staat en de Windows-gebruiker is aangemeld en Bridge uitvoert.
    
    Als de computer is uitgeschakeld, als de gebruiker zich heeft afgemeld bij Windows of als de gebruiker de client heeft afgesloten, kunnen updates van de databronnen of virtuele verbindingen de server niet bereiken. Tableau Cloud en de inhoud kunnen dan niet up-to-date worden gehouden.

### Toepassingsmodus versus servicemodus

Een client kan in een van twee modi werken: de toepassingsmodus of de servicemodus.

In welke modus de client wordt uitgevoerd, is afhankelijk van het Windows-gebruikersaccount waarop de client wordt uitgevoerd, de site-instellingen van Tableau Cloud waarvoor de client is geregistreerd en de algemene behoeften met betrekking tot hoe actueel de data moeten zijn.

- **Toepassing:** als de client is ingesteld om in de toepassingsmodus te worden uitgevoerd, wordt deze uitgevoerd als Windows_\-toepassing_.
    
    In deze modus kan de client live query's en geplande vernieuwingen uitvoeren voor inhoud die verbinding maakt met privénetwerkdata terwijl de speciale gebruiker is aangemeld bij Windows. Als de toegewezen gebruiker zich afmeldt bij Windows, kan de client geen live query's uitvoeren en extracten niet volgens een planning vernieuwen.
- **Service:** als de client is ingesteld om in de servicemodus te worden uitgevoerd, wordt deze uitgevoerd als Windows_\-service_.
    
    In deze modus is de client continu actief, zelfs als de gebruiker is afgemeld bij Windows. Het Windows-gebruikersaccount moet lid zijn van de lokale beheerdersgroep om de client in de servicemodus te kunnen uitvoeren. Het account moet ook kunnen inloggen als gebruiker en de referenties kunnen opslaan. Deze modus wordt aanbevolen voor gepoolde clients waarop de belasting van live query's en geplande vernieuwingen via load balancing in evenwicht moeten worden gebracht. De servicemodus is de standaardmodus.

Richtlijnen voor de modi

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col style="width: 33%;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 33%;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 33%;" class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">&nbsp;</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Verbinding extraheren met geplande vernieuwing</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Liveverbinding</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Toepassingsmodus</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" colspan="2"><ul><li colspan="2">Snel instellen en valideren dat de client de inhoud up-to-date houdt.</li><li colspan="2">Meer controle krijgen over wanneer de client taken uitvoert om data te vernieuwen.</li><li colspan="2">Vereist niet dat de gebruiker lokale beheerder op de computer is.</li><li colspan="2">Vereist dat de gebruiker is aangemeld bij Windows.</li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;" rowspan="2">Servicemodus</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" colspan="2"><ul><li>De client wordt eenmalig ingesteld: als de computer opnieuw moet worden opgestart, maakt de client automatisch opnieuw verbinding met <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span>.</li><li>Vereist dat het Windows-gebruikersaccount lid is van de lokale beheerdersgroep op de computer. Om bestandsgebaseerde databronnen te vernieuwen, moet het account bovendien domeintoegang hebben tot de gedeelde netwerkschijf waarop de bestandsdata worden gehost.</li><li>Vereist niet dat de gebruiker is aangemeld bij Windows.</li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>Aanbevolen voor vernieuwing met load balancing. Zie <a href="https://help.tableau.com/current/online/nl-nl/to_enable_bridge_live_connections.htm" class="xref">Pooling-activiteiten configureren</a> voor meer informatie.</p></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>Aanbevolen voor live query's met load balancing. Zie <a href="https://help.tableau.com/current/online/nl-nl/to_enable_bridge_live_connections.htm" class="xref">Pooling-activiteiten configureren</a> voor meer informatie.</p></td></tr></tbody></table>

### Vereisten voor Windows-clients

Om de client te kunnen uitvoeren en gebruiken, moet aan een aantal specifieke vereisten worden voldaan, evenals aan een aantal aanvullende vereisten die uniek zijn voor de taak van het vernieuwen van data.

### Belangrijkste vereisten

- Microsoft Windows 10 of hoger, 64-bits
- Windows Server 2016, Windows Server 2019, Windows Server 2022
    
    **Opmerking**: Windows Server 2025 wordt nog niet ondersteund. Raadpleeg het kennisartikel [Tableau Server is niet compatibel met Windows Server 2025](https://help.salesforce.com/s/articleView?id=004811287&type=1) over het product voor meer informatie.
- Tableau raadt aan om de Bridge-client op een speciale computer achter uw firewall te installeren.
- De computer waarop de client wordt uitgevoerd, moet zich in hetzelfde Windows-domein bevinden en toegang hebben tot de onderliggende database die is opgegeven in de databron of virtuele verbinding.
- Zowel de computer als de Windows-gebruiker moeten toegang hebben tot de onderliggende data die in de databron of virtuele verbinding zijn opgegeven.
- De optie voor _verbonden clients_ van Tableau Cloud moet ingeschakeld blijven om de client onbeheerd te kunnen laten werken en, indien ingeschakeld, om meervoudige verificatie met Tableau-verificatie te ondersteunen. Zie [Vereiste voor verbonden clients voor Tableau Bridge](https://help.tableau.com/current/online/nl-nl/to_connected_clients.htm#bridge) voor meer informatie over de optie voor verbonden clients.

Zie [Poolingcapaciteit](https://help.tableau.com/current/online/nl-nl/to_bridge_scale.htm#Pooling) voor meer informatie.

### Aanvullende vereisten voor de servicemodus

- Om de client in de **Servicemodus** uit te voeren moet het Windows-gebruikersaccount waarop Bridge wordt uitgevoerd lid zijn van de lokale beheerdersgroep op de computer. De gebruiker hoeft niet te zijn aangemeld bij Windows, maar de computer moet wel zijn ingeschakeld en Windows moet worden uitgevoerd.
- Bij gebruik van de client in de Servicemodus en wanneer er verbinding wordt gemaakt met bestandsdata die op een gedeelde netwerkschijf worden gehost, is het vereist dat het account domeintoegang heeft tot de gedeelde netwerkschijf.

## Een client herstellen die in de servicemodus wordt uitgevoerd

Soms is er iets waardoor verbindingen tussen inhoud en andere inhoud niet meer normaal functioneren. Wanneer dit gebeurt, wordt er een melding weergegeven. Deze melding geeft doorgaans informatie die u naar de oorzaak van het probleem leidt. Als Tableau Cloud echter geen informatie over het oplossen van het probleem geeft en u Tableau Bridge als service uitvoert, kunt u met de reparatie-opdracht proberen om de verbindingen opnieuw in te stellen.

Om een client in de servicemodus te repareren, klikt u met de rechtermuisknop op het Bridge-pictogram in het systeemvak van Windows en selecteert u Repareren. Hiermee stopt en start u de service opnieuw. Dit kan voldoende zijn om het probleem op te lossen.

## Tijdelijke bestanden

De tijdelijke bestanden van Bridge bevinden zich in de map `C:\Users\<username>\AppData\Local\Temp`.

Tijdelijke bestanden worden periodiek verwijderd wanneer u verbinding maakt met Tableau Cloud of nadat u de client hebt afgesloten.

- Na een vernieuwing zijn de `TEMP_*`\-bestanden verwijderd.
- De `hyper_`\-bestanden worden verwijderd nadat de Bridge-client is gesloten.
- De map TableauTemp wordt vanwege systeemvereisten niet verwijderd.

De `cleanUpTempDirOnStartUp` \-clientinstelling bepaalt of de tijdelijke bestanden worden verwijderd wanneer de Bridge-client wordt gestart. Als deze optie op 'false' is ingesteld, worden de tijdelijke bestanden niet verwijderd.