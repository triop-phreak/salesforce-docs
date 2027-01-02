---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: efb5ebcc892017d5bcaa8a283bb6519c2e18d2be98dffef3b858d0af450917a3
title: Machtigingsmogelijkheden en sjablonen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/permissions_capabilities.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/permissions_capabilities.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 04b80c2a2b5838abd9c6f9cf6a442c294b57d63337c8f467f19495daa6a75f24
description: Understand permission capabilities and templates for assigning content access.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Machtigingsmogelijkheden en sjablonen

Machtigingen bestaan uit mogelijkheden of de mogelijkheid om een bepaalde actie uit te voeren op een stuk inhoud, zoals weergeven, filteren, downloaden of verwijderen. Elke rij in het gebied Machtigingsregels van het dialoogvenster is een _machtigingsregel_. Machtigingsregels zijn de instellingen voor elke mogelijkheid (toegestaan, geweigerd of niet-gespecificeerd) voor de groep of gebruiker in die rij. Machtigingsregels hebben _sjablonen_ beschikbaar die het gemakkelijker maken om snel mogelijkheden toe te wijzen. Machtigingsregels kunnen ook worden gekopieerd en geplakt.

**Opmerking**: in het machtigingsdialoogvenster voor projecten zijn er tabbladen voor elk inhoudstype: Projecten, Werkmappen, Databronnen, enz. Wanneer een machtigingsregel wordt toegevoegd, geldt de standaardinstelling Niet-gespecificeerd voor alle mogelijkheden in alle inhoudstypen. Ga in het machtigingsdialoogvenster naar elk tabblad om de mogelijkheden voor elk inhoudstype toe te staan of te weigeren. Hiermee wordt het patroon ingesteld voor alle inhoud van dat type in het project (zoals alle werkmappen). In het machtigingsvenster voor een specifiek stukje inhoud zijn er geen tabbladen en zijn de machtigingsregels alleen van toepassing op dat stukje inhoud.

## Sjablonen

Sjablonen groeperen sets van mogelijkheden die vaak aan elkaar worden toegewezen op basis van veelvoorkomende gebruikersscenario's, Weergeven, Verkennen, Publiceren, en Beheren. Wanneer u een sjabloon toewijst, worden de meegeleverde mogelijkheden ingesteld op Toegestaan, terwijl de rest als Niet gespecificeerd wordt gelaten. De sjablonen zijn cumulatief. Het Verkennen-sjabloon bevat dus alles van het Weergeven-sjabloon, plus extra mogelijkheden. Alle inhoud heeft ook een sjabloon voor **Geen** (waarmee alle mogelijkheden op niet-gespecificeerd worden gezet) en **Geweigerd** (waarmee alle mogelijkheden op geweigerd worden gezet).

Sjablonen zijn bedoeld als startpunt en kunnen na toepassing worden aangepast. Mogelijkheden kunnen ook worden toegekend of geweigerd zonder dat er een sjabloon wordt gebruikt. In beide gevallen wordt in de sjabloonkolom vervolgens Aangepast weergegeven.

## Machtigingen voor kopiëren en plakken

Als er een machtigingsregel aan meerdere groepen of gebruikers moet worden toegewezen, kunt u deze kopiëren en plakken van de ene regel naar de andere. U kunt niet kopiëren of plakken in een regel die betrekking heeft op de status van Projectleider.

1. Open het actiemenu (...) voor de bestaande regel waarvan u wilt kopiëren en selecteer Machtigingen kopiëren. Dit is alleen beschikbaar als de regel zich niet in de bewerkingsmodus bevindt.
2. Selecteer een bestaande regel waar u overeen wilt plakken. U kunt ook een nieuwe regel maken door te klikken op Regel voor groep/gebruiker toevoegen en een groep of gebruiker te selecteren.
3. Open het actiemenu (...) en selecteer Machtigingen plakken.

## Geldende machtigingen

Het feit dat een mogelijkheid aan een gebruiker is toegewezen in een bepaalde regel, betekent niet dat deze ook de mogelijkheid heeft om die actie uit te voeren. Er gelden siterollimieten voor wat een gebruiker kan doen (zie [Machtigingen, siterollen en licenties](https://help.tableau.com/current/server-linux/nl-nl/permission_license_siterole.htm)) en meerdere machtigingsregels moeten mogelijk worden vergeleken om de uiteindelijke mogelijkheden voor een bepaalde gebruiker te evalueren (zie [Geldende machtigingen](https://help.tableau.com/current/server-linux/nl-nl/permission_effective.htm)).

## Mogelijkheden

Elk inhoudstype heeft specifieke mogelijkheden:

### Projecten

Projecten hebben slechts twee mogelijkheden en twee sjablonen. Voor meer informatie over projectleiders en hoe u ze kunt toewijzen, zie [Projectbeheer](https://help.tableau.com/current/server-linux/nl-nl/permissions_projects.htm#projectpermissions).

#### Sjabloon weergeven

![Het pictogram Weergave.](/tableau/current/nl-nl/server-linux/nl-nl/Img/perms_view_icon.png)Met **Weergeven** kan een gebruiker het project zien. Als een gebruiker niet de mogelijkheid heeft om het project te bekijken, is het project niet zichtbaar voor deze gebruiker. Wanneer de weergavemogelijkheid voor een project wordt toegekend, betekent dit niet dat een gebruiker de inhoud van het project kan zien. Het betekent alleen dat het project zelf bestaat.

#### Sjabloon publiceren

![Het pictogram Opslaan.](/tableau/current/nl-nl/server-linux/nl-nl/Img/perms_save_icon.png)Met **Publiceren** kan een gebruiker inhoud publiceren naar het project van Tableau Desktop of Tableau Prep Builder. De publicatiemogelijkheid is ook vereist om inhoud naar het project te verplaatsen of inhoud vanuit webauthoring in het project op te slaan.

### Werkmappen

#### Sjabloon weergeven

![Het pictogram Weergave.](/tableau/current/nl-nl/server-linux/nl-nl/Img/perms_view_icon.png)Met **Weergeven** kan een gebruiker de werkmap of weergave bekijken. Als een gebruiker niet de mogelijkheid heeft om de werkmap te bekijken, is de werkmap niet zichtbaar voor hem of haar.

![Pictogram Filter.](/tableau/current/nl-nl/server-linux/nl-nl/Img/perms_filter_icon.png)Met **Filteren** kan een gebruiker met filters in de weergave werken, inclusief de filters Alleen deze behouden en Uitsluiten. Gebruikers die deze mogelijkheid niet hebben, zien geen filterbesturingselementen in de weergave.

![Pictogram Opmerkingen weergeven.](/tableau/current/nl-nl/server-linux/nl-nl/Img/perms_viewcomments_icon.png)Met **Opmerkingen weergeven** kan een gebruiker de opmerkingen bekijken die zijn gekoppeld aan de weergaven in een werkmap.

![Pictogram Opmerkingen toevoegen.](/tableau/current/nl-nl/server-linux/nl-nl/Img/perms_addcomments_icon.png)Met **Opmerkingen toevoegen** kan een gebruiker opmerkingen toevoegen aan weergaven in een werkmap.

![Pictogram Volledige data downloaden.](/tableau/current/nl-nl/server-linux/nl-nl/Img/perms_downloadimage_icon.png)Met **Afbeelding/PDF downloaden** kan een gebruiker elke weergave downloaden als PNG, pdf of PowerPoint.

![Pictogram Som-data downloaden.](/tableau/current/nl-nl/server-linux/nl-nl/Img/perms_downloadsumdata_icon.png)Met **Beknopte data downloaden** kan een gebruiker de geaggregeerde data bekijken in een weergave of in de markeringen die hij of zij heeft geselecteerd, en die data downloaden (als een CSV).

#### Sjabloon verkennen

![Pictogram Aangepaste delen.](/tableau/current/nl-nl/server-linux/nl-nl/Img/perms_sharecustomized_icon.png)Met **Aangepaste delen** kunnen gebruikers hun aangepaste weergaven toevoegen aan de lijst met Andere weergaven die zichtbaar zijn in een werkmap.

- Wanneer deze mogelijkheid wordt geweigerd, zien gebruikers de optie Zichtbaar maken voor anderen niet wanneer ze een aangepaste weergave maken. Zie [Aangepaste weergaven gebruiken](https://help.tableau.com/current/pro/desktop/nl-nl/customview.htm) voor meer informatie. Deze mogelijkheid heeft geen invloed op de mogelijkheid om een aangepaste weergave te delen via het deelvenster of door de koppeling te kopiëren.

![Pictogram Volledige data downloaden.](/tableau/current/nl-nl/server-linux/nl-nl/Img/perms_downloadfulldata_icon.png)Met **Volledige data downloaden** kan een gebruiker de volledige data in een weergave of in de door hem of haar geselecteerde markeringen bekijken en die data downloaden (als een CSV).

- Volledige data downloaden is niet hetzelfde als de functie voor volledige dataquery's, die namens de gebruiker door API's worden gebruikt.

![Het pictogram Webbewerking.](/tableau/current/nl-nl/server-linux/nl-nl/Img/perms_webedit_icon.png)Met **Webbewerking** kan een gebruiker de weergave bewerken in een browsergebaseerde authoringomgeving.

- Als u nieuwe inhoud maakt in de browser of weergaven opslaat via de webbewerkingsinterface, is een specifieke combinatie van mogelijkheden vereist. Zie [Webbewerking en webauthoring](https://help.tableau.com/current/server-linux/nl-nl/permissions.htm#webauthor) voor meer informatie.
- De functie Webbewerking moet ook voor de hele site worden ingeschakeld, anders kunnen zelfs gebruikers die deze mogelijkheid hebben, geen webbewerking uitvoeren. Zie [De webauthoringtoegang van een site instellen](https://help.tableau.com/current/server/nl-nl/web_author_enable.htm) voor meer informatie.

![](/tableau/current/nl-nl/server-linux/nl-nl/Img/perms_explain_data_icon.png)Met **Data uitleggen uitvoeren** kan een gebruiker Data uitleggen uitvoeren op markeringen in de bewerkings- en weergavemodus.

- Als u Data uitleggen wilt weergeven als optie wanneer een gebruiker een markering selecteert in een werkmap, moet de functie ook als site-instelling worden ingeschakeld. Om Data uitleggen beschikbaar te maken in de weergavemodus, moet de auteur de functie ook toestaan in de instellingen voor Data uitleggen van een werkmap. Zie [Toegang tot Data uitleggen beheren](https://help.tableau.com/current/pro/desktop/nl-nl/explain_data_control_access.htm) voor meer informatie.

![Volledige dataquery](/tableau/current/nl-nl/server-linux/nl-nl/Img/perms_full_data_query.png) **Volledige dataquery** biedt een API of agent toegang tot de onderliggende data in een werkmapdatabron.

- De functie Volledige dataquery is niet hetzelfde als Volledige data downloaden. Volledige dataquery biedt een pass-through-machtiging die samenwerkt met API- of AI-toegang, zodat een API of een agent namens de gebruiker query's kan uitvoeren op de data van de werkmap.
- Volledige dataquery garandeert dat gebruikersfilters alleen worden afgedwongen als het databronfilters zijn en geen filters op werkmap- of werkbladniveau. Beveiliging op rijniveau met gebruikersfilters moet worden ingesteld als databronfilters.
- Bij interactie tussen de VizQL-dataservice en de data van de werkmap zijn beide machtigingen vereist, zowel Volledige dataquery als API-toegang.
- Als Volledige dataquery niet is toegestaan, heeft Tableau Agent in Dashboards alleen toegang tot samenvattingsdata en beschikt het dus over beperkte mogelijkheden om diepere inzichten en analyses te ontdekken. U hebt Volledige dataquery nodig voor de volledige functionaliteit van Tableau Agent.

#### Sjabloon publiceren

![Het pictogram Werkmap downloaden en opslaan als.](/tableau/current/nl-nl/server-linux/nl-nl/Img/perms_downloadwkbksaveas_icon.png)Met **Werkmap downloaden/Een kopie opslaan** kan een gebruiker een werkmappakket downloaden (als een TWBX). Hiermee kan een gebruiker een kopie van de webbewerkingsinterface opslaan (publiceren) als een nieuwe werkmap.

![Het pictogram Opslaan.](/tableau/current/nl-nl/server-linux/nl-nl/Img/perms_save_icon.png)Met **Overschrijven** kan een gebruiker de inhoud of asset op de server overschrijven (opslaan).

- Als dit is toegestaan, kan de gebruiker een werkmap, databron of flow opnieuw publiceren, of een werkmap of flow opslaan in webauthoring. Op die manier wordt hij of zij de eigenaar en krijgt hij of zij toegang tot alle machtigingen. Na deze eigendomswijziging wordt de toegang van de oorspronkelijke eigenaar tot de werkmap bepaald door zijn of haar machtigingen, net als bij elke andere gebruiker.

![Pictogram API-toegang.](/tableau/current/nl-nl/server-linux/nl-nl/Img/perms_api_access_icon.png)**API-toegang** staat toe dat een gebruiker de databron van een werkmap raadpleegt met de VizQL Data Service. Zie [VizQL Data Service](https://help.tableau.com/current/api/vizql-data-service/nl-nl/index.html) voor meer informatie.

![](/tableau/current/nl-nl/server-linux/nl-nl/Img/perms_ai_access.png)Met **AI-toegang** kan een gebruiker Tableau Agent in Dashboards gebruiken, waaronder Dashboardoverzicht, Dashboardinzichten en de vraag-en-antwoordfunctie van het dashboard.

- Verleen ook toegang tot Volledige dataquery, zodat de AI-tool toegang heeft tot meer dan alleen de samenvattingsdata in de visualisaties.

![](/tableau/current/nl-nl/server-linux/nl-nl/Img/perms_metrics_icon.png)Met **Statistieken maken/vernieuwen** kan een gebruiker statistieken maken voor de weergaven in een werkmap en kunnen alle statistieken die een gebruiker vanuit die weergaven maakt, worden vernieuwd. De verouderde functie Statistieken is in februari 2024 buiten gebruik gesteld voor Tableau Cloud en in Tableau Server versie 2024.2. Zie [Statistieken maken en problemen met statistieken oplossen (buiten gebruik gesteld)](https://help.tableau.com/current/online/nl-nl/metrics_create.htm) voor meer informatie.

#### Sjabloon beheren

![Het pictogram Verplaatsen.](/tableau/current/nl-nl/server-linux/nl-nl/Img/perms_move_icon.png)Met **Verplaatsen** kan een gebruiker werkmappen tussen projecten verplaatsen. Zie [Inhoud verplaatsen](https://help.tableau.com/current/server-linux/nl-nl/permissions.htm#MoveContent) voor meer informatie.

![Pictogram Verwijderen.](/tableau/current/nl-nl/server-linux/nl-nl/Img/perms_delete_icon.png)Met **Verwijderen** kan een gebruiker de werkmap verwijderen.

![Het pictogram Machtigingen instellen.](/tableau/current/nl-nl/server-linux/nl-nl/Img/perms_setperms_icon.png)Met **Machtigingen instellen** kan een gebruiker machtigingsregels voor de werkmap maken.

![pictogram voor de mogelijkheid om de extractvernieuwingsmachtiging te gebruiken](/tableau/current/nl-nl/server-linux/nl-nl/Img/perms_extract_refresh.jpg)**Extracten vernieuwen** Hiermee kan een gebruiker een extractvernieuwing voor die werkmap activeren.

### Weergaven

In een werkmap die zich niet in een vergrendeld project bevindt en geen bladen als tabbladen voor navigatie weergeeft, nemen weergaven (bladen, dashboards, verhalen) de werkmapmachtigingen over bij publicatie. Wijzigingen in de machtigingsregels moeten echter in afzonderlijke weergaven worden aangebracht. De weergavemogelijkheden zijn hetzelfde als die voor werkmappen, behalve **Overschrijven**, **Werkmap downloaden/een kopie opslaan** en **Verplaatsen** die alleen beschikbaar zijn op werkmapniveau.

Wij raden u aan om waar mogelijk tabbladen voor navigatiebladen weer te geven, zodat weergaven de machtigingen van de werkmap blijven overnemen.

### Databronnen

#### Sjabloon weergeven

![Het pictogram Weergave.](/tableau/current/nl-nl/server-linux/nl-nl/Img/perms_view_icon.png)Met **Weergeven** kan een gebruiker de databron op de server zien.

![Het pictogram Verbinding maken.](/tableau/current/nl-nl/server-linux/nl-nl/Img/perms_connect_icon.png)Met **Verbinden** kan een gebruiker verbinding maken met een databron in Tableau Desktop, Tableau Prep Builder, Data opvragen of webbewerking.

- Als een auteur van een werkmap zijn of haar referenties voor een gepubliceerde databron in een gepubliceerde werkmap insluit, sluit deze auteur in feite de referenties in de mogelijkheid **Verbinden** in. Daarom kunnen gebruikers de data in de werkmap zien, ongeacht hun eigen mogelijkheid **Verbinden** voor die databron. Als de werkmapauteur zijn of haar referenties niet in de gepubliceerde databron invoegt, heeft de gebruiker zijn eigen mogelijkheid **Verbinden** nodig voor de databron om de werkmap te gebruiken. Zie [Datatoegang voor gepubliceerde Tableau-databronnen](https://help.tableau.com/current/server-linux/nl-nl/permissions.htm#PublishedData) voor meer informatie.
- Een gebruiker moet de mogelijkheid **Verbinden** hebben voor een databron om Data opvragen te gebruiken en Data opvragen-lenzen te maken. Zie [Data opvragen inschakelen voor sites en databronnen](https://help.tableau.com/current/pro/desktop/nl-nl/ask_data_enable.htm#ensure-that-users-can-access-a-data-source) voor meer informatie.

#### Sjabloon verkennen

![Pictogram Databron downloaden](/tableau/current/nl-nl/server-linux/nl-nl/Img/perms_downloaddatasource_icon.png)Met **Databron downloaden** kan een gebruiker de databron van de server downloaden (als een TDSX).

- Kubusdatabronnen, zoals die voor Microsoft Analysis Services/ of Oracle Essbase-verbindingen, moeten lokaal worden gebruikt. Om de gepubliceerde databron naar Tableau Desktop te downloaden, moet de gebruiker over de mogelijkheid Downloaden beschikken. Zie [Kubusdatabronnen](https://help.tableau.com/current/server-linux/nl-nl/datasource_cube.htm) meer informatie.

#### Sjabloon publiceren

![Het pictogram Opslaan.](/tableau/current/nl-nl/server-linux/nl-nl/Img/perms_save_icon.png)Met **Overschrijven** kan een gebruiker een databron op de server publiceren en de databron op de server overschrijven.

![](/tableau/current/nl-nl/server-linux/nl-nl/Img/perms_api_access_icon.png)**API-toegang** Hiermee kan een gebruiker de databron raadplegen met de VizQL Data Service. Zie [VizQL Data Service](https://help.tableau.com/current/api/vizql-data-service/nl-nl/index.html) voor meer informatie.

![Pictogram voor het maken van statistiekdefinities](/tableau/current/nl-nl/server-linux/nl-nl/Img/perms_pulse_metric_icon.png) **Statistiekdefinities maken -** Hiermee kan een gebruiker verbinding maken met een databron om Tableau Pulse-statistiekdefinities te maken. Zie [Statistieken maken met Tableau Pulse](https://help.tableau.com/current/online/nl-nl/pulse_create_metrics.htm) voor meer informatie.

#### Sjabloon beheren

![Pictogram Verwijderen.](/tableau/current/nl-nl/server-linux/nl-nl/Img/perms_delete_icon.png)Met **Verwijderen** kan een gebruiker de databron verwijderen.

![Het pictogram Machtigingen instellen.](/tableau/current/nl-nl/server-linux/nl-nl/Img/perms_setperms_icon.png)Met **Machtigingen instellen** kan een gebruiker machtigingsregels voor de databron maken en bewerken.

![pictogram voor de mogelijkheid om de extractvernieuwingsmachtiging te gebruiken](/tableau/current/nl-nl/server-linux/nl-nl/Img/perms_extract_refresh.jpg)Met **Extracten vernieuwen** kan een gebruiker een extractvernieuwing voor de databron activeren.

### Andere soorten assets

<table class="table--plain" style="width: 100%;"><colgroup><col><col style="width: 22%;"><col style="width: 22%;"><col style="width: 22%;"><col style="width: 22%;"></colgroup><tbody><tr><td>&nbsp;</td><td>Sjabloon weergeven</td><td>Sjabloon verkennen</td><td>Sjabloon publiceren</td><td>Sjabloon beheren</td></tr><tr><td>Flows</td><td><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/perms_view_icon.png" alt="Het pictogram Weergave.">Met <b>Weergeven</b> kan een gebruiker de flow bekijken.</td><td><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/perms_downloaddatasource_icon.png" alt="Pictogram Databron downloaden">Met <b>Flow downloaden</b> kan een gebruiker de flow downloaden (als een TFLX).</td><td><p><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/perms_connect_icon.png" alt="Het pictogram Verbinding maken.">Met <b>Uitvoeren</b> laat een gebruiker de flow uitvoeren.</p><p><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/perms_save_icon.png" alt="Het pictogram Opslaan.">Met <b>Overschrijven</b> kan een gebruiker een flow publiceren en de gepubliceerde flow overschrijven.</p></td><td rowspan="7"><p><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/perms_move_icon.png" alt="Het pictogram Verplaatsen.">Met <b>Verplaatsen</b> kan een gebruiker assets tussen projecten verplaatsen. Zie <a href="https://help.tableau.com/current/server-linux/nl-nl/permissions.htm#MoveContent" class="xref">Inhoud verplaatsen</a> voor meer informatie.</p><p><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/perms_delete_icon.png" alt="Pictogram Verwijderen.">Met <b>Verwijderen</b> kan een gebruiker de asset verwijderen.</p><p><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/perms_setperms_icon.png" alt="Het pictogram Machtigingen instellen.">Met <b>Machtigingen instellen</b> kan een gebruiker machtigingsregels voor de asset maken.</p><p>&nbsp;</p></td></tr><tr><td>Datarollen</td><td><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/perms_view_icon.png" alt="Het pictogram Weergave.">Met <b>Weergeven</b> kan een gebruiker datarollen bekijken.</td><td>N.v.t.</td><td><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/perms_save_icon.png" alt="Het pictogram Opslaan.">Met <b>Overschrijven</b> kan een gebruiker datarollen publiceren, gepubliceerde datarollen overschrijven en synoniemen van gepubliceerde datarollen bewerken.</td></tr><tr><td>Statistieken (buiten gebruik gesteld)</td><td><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/perms_view_icon.png" alt="Het pictogram Weergave.">Met <b>Weergeven</b> kan een gebruiker statistieken bekijken.</td><td>N.v.t.</td><td><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/perms_save_icon.png" alt="Het pictogram Opslaan.">Met <b>Overschrijven</b> kan een gebruiker <span>een statistiek overschrijven en de details van een statistiek bewerken. </span></td></tr><tr><td>Data opvragen-lenzen</td><td><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/perms_view_icon.png" alt="Het pictogram Weergave.">Met <b>Weergeven</b> kan de gebruiker de lens zien.</td><td>N.v.t.</td><td><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/perms_save_icon.png" alt="Het pictogram Opslaan.">Met <b>Overschrijven</b> kan een gebruiker de lens bewerken.</td></tr><tr><td>Virtuele verbindingen</td><td><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/perms_view_icon.png" alt="Het pictogram Weergave.">Met <b>Weergave</b> kan een gebruiker de virtuele verbinding zien. <p><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/perms_connect_icon.png" alt="Het pictogram Verbinding maken.">Met <b>Verbinden</b>* kan een gebruiker verbinding maken met data via een virtuele verbinding.</p></td><td>N.v.t.</td><td><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/perms_save_icon.png" alt="Het pictogram Opslaan.">Met <b>Overschrijven</b> kan een gebruiker de virtuele verbinding bewerken.</td></tr><tr><td>Databases</td><td><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/perms_view_icon.png" alt="Het pictogram Weergave.">Met <b>Weergeven</b> kan een gebruiker de database zien.</td><td>N.v.t.</td><td><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/perms_save_icon.png" alt="Het pictogram Opslaan.">Met <b>Overschrijven</b> kan een gebruiker de metadata voor de database bewerken.</td></tr><tr><td>Tabellen</td><td><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/perms_view_icon.png" alt="Het pictogram Weergave.">Met <b>Weergeven</b> kan een gebruiker de tabel zien.</td><td>N.v.t.</td><td><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/perms_save_icon.png" alt="Het pictogram Opslaan.">Met <b>Overschrijven</b> kan een gebruiker de metadata voor de tabel bewerken.</td></tr><tr><td>Verzamelingen</td><td><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/perms_view_icon.png" alt="Het pictogram Weergave.">Met <b>Weergeven</b> kan een gebruiker verzamelingen bekijken.</td><td>N.v.t.</td><td>N.v.t.</td><td>N.v.t.</td></tr></tbody></table>

\*Standaard hebben virtuele verbindingen een aangepaste sjabloon waarmee de mogelijkheid Weergeven wordt ingesteld op Toegestaan, maar niet de mogelijkheid Verbinden. Zorg ervoor dat u de mogelijkheid Verbinden instelt op Toegestaan, zodat gebruikers verbinding kunnen maken via de virtuele verbinding.