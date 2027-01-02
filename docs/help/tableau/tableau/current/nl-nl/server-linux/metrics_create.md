---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: da775c025be360dd206cb27d36792fc6b145a8d66189de82104286359fcb9b29
title: Statistieken maken en problemen met statistieken oplossen (buiten gebruik gesteld)
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/metrics_create.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/metrics_create.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7214126ff2a62552e3430959225316d552e588d8200081c592c6a9b9f299ffe3
description: Create and troubleshoot the retired legacy metrics feature.
products:
  - Tableau Server
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Statistieken maken en problemen met statistieken oplossen (buiten gebruik gesteld)

## Beëindiging van oude statistieken

Dit artikel behandelt de verouderde functie Statistieken van Tableau. Deze is in februari 2024 buiten gebruik gesteld in Tableau Cloud en in Tableau Server versie 2024.2. In oktober 2023 heeft Tableau de mogelijkheid buiten gebruik gesteld om verouderde statistieken in Tableau Cloud en Tableau Server versie 2023.3 in te sluiten.

Tableau Pulse introduceert een nieuwe manier om statistieken bij te houden. Met Tableau Pulse worden de door u gemaakte statistieken gebruikt om inzicht te krijgen in uw data. Deze data-inzichten worden rechtstreeks naar gebruikers verzonden die de statistieken volgen, zodat ze op de hoogte zijn van wijzigingen in hun data tijdens hun werk. Zie [Statistieken maken met Tableau Pulse](https://help.tableau.com/current/online/nl-nl/pulse_create_metrics.htm) voor meer informatie.

Als u oudere statistieken wilt behouden, noteert u de databron, de meetwaarde en de tijdsdimensie voor die statistieken en maakt u ze opnieuw in Tableau Pulse. Oude statistieken worden niet automatisch naar Tableau Pulse gemigreerd.

Met statistieken blijft u snel op de hoogte van uw data. Omdat statistieken automatisch worden bijgewerkt en hun actuele waarde in de raster- en lijstweergave van uw inhoud worden weergegeven, kunt u binnen enkele seconden alle belangrijke cijfers controleren.

![Raster van winststatistieken met goede en slechte statussen](/tableau/current/nl-nl/server-linux/nl-nl/Img/metrics_grid.png)

Op het meest basale niveau geven statistieken de waarde weer van een geaggregeerde meetwaarde, zoals de som van de verkopen. Complexere statistieken kunnen tijdlijnen, vergelijkingen en statussen omvatten die een eenvoudig te begrijpen indicator bieden van hoe u presteert ten opzichte van een eerder tijdstip of een waarde die u hebt gedefinieerd.

Als u een aantal dashboards hebt die u regelmatig controleert, kunt u statistieken maken voor de cijfers die u wilt bewaken. Vervolgens kunt u deze op één plek bijhouden door ze toe te voegen aan uw favorieten of een verzameling, of door ze in hetzelfde project te maken. Op die manier hoeft u de dashboards niet te laden en te filteren, tenzij u dieper in uw data wilt duiken.

## Statistieken zoeken op uw site

Er zijn een paar manieren om naar statistieken op uw Tableau-site te zoeken. Om alle statistieken te bekijken waarvoor u gemachtigd bent, gaat u naar de pagina Verkennen en selecteert u Alle statistieken vanuit het menu Inhoudstype.

Als u op zoek bent naar statistieken die betrekking hebben op een bepaalde weergave of werkmap, controleer dan de gekoppelde statistieken voor die inhoud. Om verbonden metrische gegevens voor een weergave te bekijken, opent u de weergave en klikt u in de weergavewerkbalk vervolgens op Bekijken > Statistieken. De weergegeven statistieken zijn gesorteerd van de nieuwste aanmaakdatum naar de oudste.

![Weergavewerkbalk en statistieken die aan de weergave zijn gekoppeld](/tableau/current/nl-nl/server-linux/nl-nl/Img/metrics_connected_view.png)

Als u de verbonden statistieken voor alle weergaven in een werkmap wilt bekijken, gaat u naar de werkmap en klikt u op het tabblad Verbonden metrische gegevens. U kunt deze statistieken sorteren via het menu Sorteren op.

![Werkmappagina en statistieken die aan de werkmap zijn gekoppeld](/tableau/current/nl-nl/server-linux/nl-nl/Img/metrics_connected_workbook.png)

## Componenten van statistieken

De enige data die nodig zijn om statistieken te definiëren, zijn geaggregeerde meetwaarden. Statistieken worden gemaakt op basis van een markering in een weergave. De statistiek die aan die markering is gekoppeld, definieert de statistiek. De meetwaarde moet geaggregeerd zijn, omdat een niet-geaggregeerd cijfer in de loop van de tijd niet verandert. Zie [Dimensies en meetwaarden, blauw en groen](https://help.tableau.com/current/pro/desktop/nl-nl/datafields_typesandroles.htm) voor informatie over dimensies en meetwaarden in Tableau.

Een statistiek kan optioneel worden gedefinieerd door een datumdimensie en u kunt een vergelijking en een status voor uw statistiek configureren. Elk van deze componenten voegt context toe aan de data die op de statistische kaart worden weergegeven.

Statistieken die alleen door een meetwaarde worden gedefinieerd, worden als één getal weergegeven. Dit getal wordt bijgewerkt wanneer de data worden bijgewerkt, maar de kaart bevat geen tijdlijn.

![Een enkelvoudige statistische waarde](/tableau/current/nl-nl/server-linux/nl-nl/Img/metrics_single_number.png)

### Tijdlijn

Wanneer u een markering selecteert om een statistiek te definiëren, en er is een datumdimensie aan de markering gekoppeld, wordt die dimensie onderdeel van de statistiekdefinitie. Statistieken met een datumdimensie tonen een tijdlijn en u kunt de historische vergelijking voor de statistiek configureren. Standaard wordt de historische vergelijking gemaakt met de vorige markering.

Wanneer u de detailpagina van een statistiek opent, toont de tijdlijn de waarde van de meetwaarde op basis van het detailniveau van de datumdimensie, bijvoorbeeld dagelijkse verkopen of maandelijkse gebruikers. Beweeg de cursor over de punten op de tijdlijn om de historische waarden te zien.

![Tijdlijn van maandelijkse verkoopwaarden](/tableau/current/nl-nl/server-linux/nl-nl/Img/metrics_timeline.gif)

### Vergelijking

U kunt twee typen vergelijkingen voor statistieken configureren: historische vergelijkingen en constante vergelijkingen. U kunt een historische vergelijking alleen configureren als aan een statistiek een datumdimensie is gekoppeld. Maar u kunt voor elk type statistiek constante vergelijkingen toevoegen.

Een historische vergelijking is een relatieve vergelijking tussen de huidige waarde en een bepaald aantal uren, dagen of een andere, vorige tijdseenheid. U kunt bijvoorbeeld een vergelijking maken tussen de huidige waarde voor de maandelijkse verkoop en de waarde van 12 maanden geleden. Elke keer dat er data aan een statistiek worden toegevoegd, wordt de historische vergelijking aangepast op basis van de datum of tijd van de nieuwe data.

![Statistiek 20% omhoog ten opzichte van de vergelijkingsperiode](/tableau/current/nl-nl/server-linux/nl-nl/Img/metrics_historical_comp.png)

Constante vergelijkingen worden gemaakt met één enkele waarde die niet verandert als er nieuwe data worden toegevoegd. U kunt een vergelijking instellen die een drempelwaarde vertegenwoordigt waarboven u moet blijven, bijvoorbeeld als u een leveringspercentage van 90% op tijd wilt handhaven. U kunt ook een cumulatief doel definiëren waar u naartoe werkt, bijvoorbeeld een maandelijkse verkoopdoelstelling.

![Statistiek $ 4.640 boven vergelijkingswaarde](/tableau/current/nl-nl/server-linux/nl-nl/Img/metrics_constant_comp.png)

### Status

Voor statistieken met een constante vergelijking kunt u definiëren of het goed, slecht of neutraal is om boven, onder of op de vergelijkingswaarde te liggen. Bij een statistiek met de status ‘goed’ wordt een vinkje weergegeven naast de vergelijkingswaarde en de statistiekkaart heeft bovenin een groene band. Bij een metriek met de status ‘slecht’ wordt er een X weergegeven naast de vergelijkingswaarde en de statistiekkaart heeft bovenin een rode band. Statistieken met een 'neutrale' status worden op dezelfde manier weergegeven als statistieken zonder statusindicator. Er is geen pictogram of kleur op de kaart toegepast.

![Statistieken met neutrale, slechte en goede statussen](/tableau/current/nl-nl/server-linux/nl-nl/Img/metrics_status.png)

## Een metriek maken vanuit een weergave

Als u de siterol Creator of Explorer (kan publiceren) hebt en u beschikt over de mogelijkheid Statistiek maken/vernieuwen voor de relevante werkmap, kunt u statistieken maken in Tableau Cloud of Tableau Server.

Voordat u een statistiek maakt, controleert u de gekoppelde statistieken voor de weergave om er zeker van te zijn dat de statistiek die u wilt maken, nog niet bestaat. In plaats van een dubbele statistiek te maken, opent u de bestaande statistiek en voegt u deze toe als favoriet.

### De markering selecteren om uw statistiek te maken

1. Ga naar de weergave waarvan u een statistiek wilt maken.
2. Selecteer op de weergavewerkbalk Bekijken > Statistieken.
    
    ![Weergavewerkbalk met gemarkeerde knop Statistieken](/tableau/current/nl-nl/server-linux/nl-nl/Img/metrics_toolbar.png)
    
    Het deelvenster Statistieken wordt geopend.
3. Als het deelvenster verbonden metrische gegevens toont, selecteert u de knop Maken om de modus Authoring te openen.
4. Een markering selecteren. Zie [Wanneer u geen statistiek kunt maken](#when-you-cant) als u een fout ondervindt.
    
    ![Een markering selecteren in een weergave met meerdere grafieken](/tableau/current/nl-nl/server-linux/nl-nl/Img/metrics_mark_selection.png)
    
    De meetwaarde die aan deze markering is gekoppeld, definieert uw statistiek. Alle filters die u op de markering toepast, worden ook op uw statistiek toegepast. Als aan deze markering een datumdimensie is gekoppeld, definieert die datumdimensie ook uw statistiek en wordt er een tijdlijn weergegeven in uw statistiek.
    
    In het deelvenster Statistieken ziet u een voorbeeld van uw statistiek. De waarde in het voorbeeld is de meest recente waarde voor de statistiek. Deze kan afwijken van de waarde van de door u geselecteerde markering als dit niet de meest recente waarde in de tijdreeks was. Het voorbeeld wordt bijgewerkt terwijl u verschillende configuraties uitprobeert.
    
    ![Voorbeeld van statistische configuraties](/tableau/current/nl-nl/server-linux/nl-nl/Img/metrics_preview.gif)

### Uw statistiek beschrijven en configureren

De opties die u hebt om uw statistiek te configureren, zijn afhankelijk van de markering die u selecteert en het type vergelijking dat u kiest.

1. Het veld Naam wordt vooraf ingevuld op basis van de markering die u selecteert. U kunt de statistiek een andere naam geven. Een statistiek moet een unieke naam hebben binnen het project waartoe deze behoort.
2. Voer onder Beschrijving eventueel een bericht in om anderen te helpen uw statistiek te begrijpen. Beschrijf bijvoorbeeld welke filters op de statistiek zijn toegepast of geef aan welke databron door de statistiek is gebruikt.
3. Voor het Datumbereik (alleen voor statistieken met een datumdimensie) selecteert u een van de standaardopties of stelt u een aangepast bereik in. Als uw statistiek een groot aantal markeringen heeft, kunt u de tijdlijn gemakkelijker lezen door het datumbereik te beperken.
4. Selecteer het Vergelijkingstype voor de statistiek: historisch of constant.
5. Voor Historische vergelijkingen:
    
    - Geef aan hoe ver terug u wilt vergelijken. De tijdseenheid voor de vergelijking is gelijk aan het detailniveau van uw data, bijvoorbeeld uren of maanden.
    - Selecteer Vergelijkingslijn tonen om een tweede regel voor de vergelijkingsperiode op de tijdlijn op te nemen.
6. Voor Constante vergelijkingen:
    
    - Voer de waarde in waarmee u wilt vergelijken. Gebruik geen komma's of symbolen in dit veld. Om een percentage in te voeren, typt u eenvoudigweg het getal zonder het procentteken. Voer bijvoorbeeld 25 in, in plaats van 0,25, voor een doel van 25%. Wanneer u een geldige doelwaarde invoert, wordt het voorbeeld bijgewerkt en wordt weergegeven hoe ver de huidige waarde boven of onder de doelwaarde ligt.
    - Stel de Status in, zodat de vergelijking aangeeft of het goed, slecht of neutraal is om boven, op of onder de waarde te liggen. De status is standaard ingesteld op neutraal. Bekijk het statistische voorbeeld om te zien hoe verschillende statussen uw statistiek beïnvloeden.
7. Selecteer onder Definitie > Meetwaarde in de vervolgkeuzelijst de meetwaarde. die u voor uw definitie wilt gebruiken. Deze optie wordt alleen getoond als aan de geselecteerde markering meer dan één meetwaarde is gekoppeld.

![Meetwaarde selecteren uit vervolgkeuzelijst](/tableau/current/nl-nl/server-linux/nl-nl/Img/metrics_disambiguate.png)

### Uw statistiek afronden

1. Selecteer onder Project Locatie wijzigen om een ander project voor de meerwaarde te kiezen. Standaard wordt uw statistiek toegevoegd aan hetzelfde project waartoe de weergave behoort.
    
    Elke statistiek in een project moet een unieke naam hebben. Omdat de naam en het project van een statistiek aanvankelijk worden ingesteld op basis van de markering die u selecteert, kan er een conflict ontstaan wanneer u uw statistiek probeert op te slaan als een andere gebruiker al een statistiek heeft gemaakt op basis van dat cijfer. Kies een ander project of een andere naam voor uw statistiek of zie [Een statistiek overschrijven](#overwrite) als u de bestaande statistiek wilt overschrijven.
2. Klik op de knop Maken.
    
    Er wordt een bericht getoond met een koppeling naar de statistiek in het project waaraan u deze hebt toegevoegd.
    
    ![Bericht Gelukt](/tableau/current/nl-nl/server-linux/nl-nl/Img/metrics_success.png)
3. Controleer of de machtigingen voor uw statistiek correct zijn volgens de richtlijnen in [Machtigingen instellen](https://help.tableau.com/current/server/nl-nl/permissions.htm#set-permissions).
    
    Standaard neemt een statistiek de machtigingen over van het project waarin deze is gemaakt. Iedereen met toegang tot uw statistiek kan de data van de statistiek zien. Zelfs als ze geen machtiging hebben voor toegang tot de verbonden weergave of databron.

Nu u een statistiek hebt gemaakt, kunt u deze op dezelfde manier beheren als andere onafhankelijke stukken inhoud op uw Tableau-site. Hoewel statistieken worden gemaakt op basis van een weergave, bestaan ze onafhankelijk van die weergave, in tegenstelling tot via data gestuurde meldingen of abonnementen. U kunt de statistiek naar een ander project verplaatsen zonder de verbonden weergave te verplaatsen. Zie [Webinhoud beheren](https://help.tableau.com/current/pro/desktop/nl-nl/qs_content_page.htm) voor informatie over het beheren van inhoud op uw Tableau-site.

### Een statistiek overschrijven

Nadat een statistiek is gemaakt, kunt u de naam, beschrijving en configuratie van de statistiek wijzigen. Maar u kunt niet wijzigen hoe de statistiek is gedefinieerd. Als u de data wilt wijzigen die de statistiek gebruikt, moet u deze overschrijven. Om een statistiek te kunnen overschrijven, moet u de eigenaar van de statistiek zijn of over de juiste machtigingen beschikken.

1. Als u een statistiek wilt overschrijven, maakt u een statistiek met dezelfde naam in hetzelfde project als de statistiek die u wilt overschrijven.
    
    Het dialoogvenster Statistiek overschrijven wordt weergegeven.
2. Klik op de knop Overschrijven.

Wanneer u een statistiek overschrijft, blijft de statistiek zichtbaar voor degenen die deze aan hun favorieten hebben toegevoegd. Eventuele wijzigingen in de machtigingen voor de vorige statistiek worden ook toegepast op de nieuwe statistiek.

### Wanneer u geen statistiek kunt maken

Als u een markering selecteert in een grafiek die geen statistieken ondersteunt, krijgt u een foutmelding waarin wordt uitgelegd waarom u geen statistieken kunt maken. In de onderstaande tabel worden deze scenario's samengevat.

<table class="table--plain"><colgroup><col style="width: 34%;"><col></colgroup><thead><tr><th>Reden</th><th>Scenario's</th></tr></thead><tbody><tr><td>U beschikt niet over de juiste machtigingen.</td><td><ul><li>De eigenaar van de werkmap of een beheerder heeft de mogelijkheid afgewezen om Metrische data te maken/vernieuwen. Zie <a href="https://help.tableau.com/current/server/nl-nl/permissions.htm">Machtigingen</a> voor meer informatie.</li></ul></td></tr><tr><td>U hebt geen toegang tot de volledige data.</td><td><ul><li>Beveiliging op rijniveau of gebruikersfilters beperken de data die u kunt zien. Zie <a href="https://help.tableau.com/current/pro/desktop/nl-nl/publish_userfilters.htm">Toegang beperken op datarijniveau</a> voor meer informatie.</li></ul></td></tr><tr><td>Het wachtwoord voor de databron van de werkmap is niet ingesloten of niet langer geldig.</td><td><ul><li>De werkmap vraagt om een wachtwoord. Zie <a href="https://help.tableau.com/current/pro/desktop/nl-nl/publishing_sharing_authentication.htm">Referenties instellen voor toegang tot uw gepubliceerde data</a> voor meer informatie.</li></ul></td></tr><tr><td>De data hebben niet het juiste detailniveau.</td><td><ul><li>De data in de grafiek zijn niet samengevoegd. Statistieken maken gebruik van aggregaties, zoals som of gemiddelde. Zie <a href="https://help.tableau.com/current/pro/desktop/nl-nl/calculations_aggregation.htm">Data-aggregatie in Tableau</a> voor meer informatie.</li><li>Er zijn meerdere waarden per cel met data: een resultaat van het combineren van data. Zie <a href="https://help.tableau.com/current/pro/desktop/nl-nl/multipleconnections_troubleshooting.htm">Problemen met Datacombinatie oplossen</a> voor meer informatie.</li></ul></td></tr><tr><td>De datumdimensie wordt niet ondersteund.</td><td><ul><li>De grafiek bevat zowel datumonderdelen als -waarden. Zie <a href="https://help.tableau.com/current/pro/desktop/nl-nl/dates_levels.htm">Datumniveaus wijzigen</a> voor meer informatie.</li><li>Voor de datumdimensie wordt de ISO 8601-kalender gebruikt in plaats van de standaard Gregoriaanse kalender. Zie <a href="https://help.tableau.com/current/pro/desktop/nl-nl/dates_calendar.htm">ISO-8601 kalender op weekbasis</a> voor meer informatie.</li><li>De datumdimensie wordt geaggregeerd op het aangepaste niveau Maand/Jaar of Maand/Dag/Jaar. Zie <a href="https://help.tableau.com/current/pro/desktop/nl-nl/dates_custom.htm">Aangepaste datums</a> voor meer informatie.</li></ul></td></tr></tbody></table>

## De configuratie van een statistiek bewerken

Vanaf 2022.2 kunt u de configuratie voor een statistiek wijzigen. De configuratie van een statistiek omvat de vergelijking, het datumbereik en de statusindicator. Welke configuratie-opties beschikbaar zijn, is afhankelijk van het type statistiek. Bij statistieken met een tijdlijn kunt u een historische vergelijking of een constante vergelijking instellen. Een statistiek met een enkel getal ondersteunt alleen een constante vergelijking.

De configuratie van een statistiek omvat de definitie van de statistiek niet (de meetwaarde en datumdimensie die de statistische waarde genereren). Als u de definitie wilt wijzigen, overschrijft u de statistiek met een nieuwe statistiek.

Om de configuratie van een statistiek te kunnen bewerken, moet u de statistiek kunnen overschrijven.

1. Open de pagina met details van de statistiek voor de statistische data die u wilt bewerken.
2. Beweeg de cursor over het configuratiegedeelte. Klik ergens in de sectie om de bewerkingsmodus te openen.
    
    ![Sectie met configuratie van statistiek bij cursorbeweging](/tableau/current/nl-nl/server-linux/nl-nl/Img/metrics_edit_config.png)
3. Voor een statistiek met een tijdlijn stelt u het datumbereik in dat op de kaart van de statistiek en details moet worden weergegeven.
4. Selecteer het type vergelijking. Voor een constante vergelijking stelt u een vergelijkingswaarde en -status in. Voor een historische vergelijking stelt u in hoe ver terug u wilt vergelijken en kiest u of u een vergelijkingslijn op de tijdlijn wilt weergeven.
5. Klik op Opslaan. Uw configuratiewijzigingen zijn zichtbaar voor iedereen die de statistiek bekijkt.

## Hoe statistieken worden vernieuwd

Wanneer een statistiek wordt vernieuwd, wordt er gecontroleerd of er nieuwe data in de gekoppelde weergave (de weergave waaruit de statistiek is gemaakt) staan. Bij een vernieuwing wordt de waarde van een statistiek niet per se bijgewerkt, omdat er mogelijk geen wijzigingen in de data zijn.

Statistieken worden vernieuwd met een frequentie die gebaseerd is op het vernieuwingsschema van een extract of, bij live data, elke 60 minuten. Het tijdstip van de laatste vernieuwing wordt in de statistiek weergegeven.

## Mislukte vernieuwingen herstellen

Als een statistiek geen toegang heeft tot de verbonden weergave of de onderliggende data, mislukt de vernieuwing. Als de vernieuwing van uw statistiek mislukt, ontvangt u een melding waarin het tijdstip van de mislukking en de getroffen statistiek worden vermeld.

Het vernieuwen van statistische data kan om een van de volgende redenen mislukken.

- De verbonden weergave is verwijderd of gewijzigd.
- Machtigingen zijn gewijzigd voor de verbonden weergave.
- Het wachtwoord voor de databron is niet meer ingesloten of niet meer geldig.
- De eigenaar van de statistiek beschikt niet over de vereiste siterol om de statistiek te vernieuwen. De siterol Creator of Explorer (kan publiceren) is vereist.
- Er was een tijdelijk verbindingsprobleem. Dit probleem zal zichzelf oplossen.

Om de oorzaak van de storing te achterhalen, bekijkt u de statistische data. Zorg dat de eigenaar van de statistiek de vereiste siterol heeft om de statistiek te vernieuwen. Inspecteer vervolgens de Verbonden weergave.

![Verbonden statistische weergave gemarkeerd onder Details van statistiek](/tableau/current/nl-nl/server-linux/nl-nl/Img/metric_details.png)

### Als de verbonden weergave nog steeds wordt weergegeven

Open de weergave om de oorzaak van de storing te onderzoeken.

Als de weergave wordt geladen, controleert u of de meetwaarde en (optionele) datumdimensie die de statistiek definiëren, nog steeds in de weergave aanwezig zijn.

- Als de weergave ongewijzigd lijkt, hebt u mogelijk geen machtiging meer om de statistieken ervan te vernieuwen. De eigenaar van de inhoud of een Tableau-beheerder kan de mogelijkheid wijzigen voor de machtiging Metrische data maken/vernieuwen. Zie [Machtigingen](https://help.tableau.com/current/server/nl-nl/permissions.htm) voor meer informatie.
- Als de meetwaarde niet meer aanwezig is, is de weergave aangepast en kan de statistiek geen verbinding maken met de data die nodig zijn voor vernieuwing. De eigenaar van de inhoud of een Tableau-beheerder kan de revisiegeschiedenis controleren en eerdere versies herstellen. Zie [Revisiegeschiedenis bekijken...](https://help.tableau.com/current/pro/desktop/nl-nl/qs_revision_history.htm#view-revision-history) voor meer informatie.

Als de weergave niet wordt geladen, maar in plaats daarvan om een wachtwoord wordt gevraagd of een foutmelding wordt weergegeven bij het verbinden met de databron, is het wachtwoord voor de databron niet ingesloten of niet langer geldig. De eigenaar van de inhoud of een Tableau-beheerder kan de verbinding met de databron bewerken om het wachtwoord in te sluiten. Zie [Verbindingen bewerken](https://help.tableau.com/current/online/nl-nl/to_connections_modify.htm) voor meer informatie.

### Als geen verbonden weergave wordt vermeld

De weergave is verwijderd of u hebt geen toegang meer tot de weergave. Neem contact op met uw Tableau-beheerder voor hulp.

## Onderbroken vernieuwingen hervatten

Als een vernieuwing te vaak mislukt, wordt deze stopgezet. U ontvangt een melding als de vernieuwing van uw statistiek is opgeschort.

Wanneer het vernieuwen van een statistische waarde wordt onderbroken, probeert Tableau geen nieuwe data meer op te halen voor de statistische waarde. Statistieken met onderbroken vernieuwingen blijven historische data weergeven.

Als de oorzaak van de fout is opgelost, kunt u het vernieuwen hervatten.

1. Open de betreffende statistiek.
2. Klik in het waarschuwingsbericht op Vernieuwen hervatten.

Tableau probeert de vernieuwing uit te voeren. Als deze poging slaagt, ontvangt u een melding en wordt de vernieuwing volgens schema hervat. Als de poging niet slaagt, blijft uw vernieuwing opgeschort.

Probeer de statistiek te overschrijven als de verbonden weergave nog beschikbaar is. Zie [Een statistiek overschrijven](#overwrite) voor meer informatie. Anders kunt u statistiek behouden om te verwijzen naar eerdere data, of de statistiek verwijderen.

**Opmerking:** als het vernieuwen van de statistische data wordt opgeschort omdat u niet over de vereiste siterol beschikt om de data te vernieuwen, kunt u het vernieuwen niet hervatten of de statistische data verwijderen.

## Statistieken worden weergegeven in Tableau Catalog

Vanaf 2019.3 is Tableau Catalog beschikbaar met Databeheer in Tableau Cloud en Tableau Server. Wanneer de Tableau Catalog in uw omgeving is ingeschakeld, kunt u statistische data bekijken in de Catalogus-tool Herkomst. Bij statistische data die worden beïnvloed door datakwaliteitswaarschuwingen, worden die waarschuwingen weergegeven. Zie 'Over Tableau Catalog' in de Help van [Tableau Server](https://help.tableau.com/current/server/nl-nl/dm_catalog_overview.htm) of [Tableau Cloud](https://help.tableau.com/current/online/nl-nl/dm_catalog_overview.htm) voor meer informatie over Tableau Catalog.

Wanneer u statistieken hebt gedefinieerd voor de getallen die u wilt bewaken, is het belangrijk om te weten of dit op enigerlei wijze gevolgen heeft voor de data waarop de statistieken zijn gebaseerd. U kunt Catalog op een aantal manieren gebruiken om dit te weten te komen. Ten eerste worden datakwaliteitswaarschuwingen die zijn ingesteld voor de data waarop uw statistiek is gebaseerd, weergegeven in de statistiek. Deze waarschuwingen worden getoond wanneer u een statistiek opent in Tableau Mobile, en in Tableau Server en Tableau Cloud wanneer u de cursor op een statistiek plaatst in de rasterweergave en op de pagina met Details van statistiek, zoals hieronder weergegeven:

![Statistiek met datakwaliteitswaarschuwing](/tableau/current/nl-nl/server-linux/nl-nl/Img/dm_dqw_metrics.png)

Zie 'Een datakwaliteitswaarschuwing instellen' in de Help bij [Tableau Server](https://help.tableau.com/current/server/nl-nl/dm_dqw.htm) of [Tableau Cloud](https://help.tableau.com/current/online/nl-nl/dm_dqw.htm) voor meer informatie.

U kunt de tool Herkomst in Tableau Catalog ook gebruiken om de upstreambronnen te bekijken waarop uw statistiek is gebaseerd. Wanneer u een impactanalyse uitvoert, kunt u zien welke statistieken worden beïnvloed als een bepaalde kolom of tabel wordt gewijzigd of beëindigd, of als bepaalde werkmappen worden verwijderd. Door statistieken in de herkomst op te nemen, geeft Catalog een volledig beeld van de impact die wijzigingen kunnen hebben op de assets in uw omgeving.

![Impact op herkomst bij filteren op een veld](/tableau/current/nl-nl/server-linux/nl-nl/Img/dm_lineage_filter.png)

Zie ’Herkomst gebruiken voor impactanalyse’ in de Help bij [Tableau Server](https://help.tableau.com/current/server/nl-nl/dm_lineage.htm) of [Tableau Cloud](https://help.tableau.com/current/online/nl-nl/dm_lineage.htm) voor meer informatie.