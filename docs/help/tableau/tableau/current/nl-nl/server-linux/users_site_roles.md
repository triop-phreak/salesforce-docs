---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0049decaf96a54433a9acf4aeca706335f0f27871268a17130e2f52f7c00007b
title: Siterollen voor gebruikers instellen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/users_site_roles.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/users_site_roles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 052342cabfe0c254e3f39fdf9c61e699a85ad26fd08a3716ef9893bea97245bc
description: Set users' site roles to determine their level of access on a site.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Siterollen voor gebruikers instellen

Wanneer u gebruikers toevoegt aan een site in Tableau Server, moet u ongeacht hun licentietype een _siterol_ aan hen toewijzen. De siterol bepaalt het maximale toegangsniveau van een gebruiker op de site. De siterol bepaalt samen met inhoudsmachtigingen wie gepubliceerde inhoud kan publiceren, hiermee kan werken of deze alleen kan bekijken of wie de gebruikers van de site en de site zelf kan beheren.

Zoekt u naar Tableau Server in Windows? Zie [Siterollen voor gebruikers instellen](https://help.tableau.com/current/server/nl-nl/users_site_roles.htm "Opent een onderwerp in een nieuw browsertabblad").

## De samenwerking tussen gebruikerslicenties, siterollen en inhoudsmachtigingen

De combinatie van het licentietype, de siterol en de inhoudsmachtigingen van een gebruiker bepaalt het toegangsniveau dat een gebruiker heeft op de Tableau-site.

**Opmerking:** het aantal licentieniveaus bovenaan de koptekst op het tabblad Servergebruikers kan afwijken van het aantal onder het filter Maximale gebruikersrol omdat sommige gebruikers op de verschillende sites diverse rollen hebben.

1. Het licentietype is gekoppeld aan de gebruiker. De siterol die u aan de gebruiker wilt toewijzen, bepaalt welk licentietype hij of zij nodig heeft.
    
    In een omgeving met meerdere sites in Tableau Server is de licentie van een gebruiker van toepassing op alle sites waarvan de gebruiker lid is.
2. De siterol wordt ook op gebruikersniveau ingesteld. In een omgeving met meerdere sites wijst u op elke site siterollen toe. Dezelfde gebruiker kan bijvoorbeeld de siterol Sitebeheerder Creator hebben op de ene site en de siterol Viewer op een andere site.
    
    Met de siterol wordt de maximale functionaliteit bepaald waarover een gebruiker kan beschikken.
3. Of de maximale functionaliteit van de siterol beschikbaar is voor de gebruiker, hangt af van de machtigingen die zijn ingesteld in de inhoudsresources (projecten, databronnen, werkmappen).

Stel bijvoorbeeld dat een gebruiker de volgende toegang tot een site heeft:

- Creator-licentie (vanwege de toegang van de gebruiker op een andere site)
- Explorer-siterol (op deze site)
- De functionaliteit voor de machtiging voor opslaan in een project (op deze site)

In dit scenario biedt de licentie de gebruikers de mogelijkheid om verbinding te maken met databronnen en nieuwe databronnen te maken in de omgeving voor webbewerking of Tableau Desktop. Daarnaast staat een machtigingsregel toe om inhoud in een project op te slaan. Hun siterol staat de gebruiker echter niet toe dat hij of zij inhoud kan opslaan, dus de daadwerkelijke machtigingen omvatten niet de functionaliteit om inhoud op te slaan. De gebruiker kan daarom geen inhoud op de site publiceren.

Zelfs als gebruikers over een Creator-licentie en een Creator-siterol beschikken, kunnen ze niets op de site publiceren als ze niet over de functionaliteit voor het opslaan van inhoud beschikken in ten minste één project.

Zie [Machtigingen](https://help.tableau.com/current/server-linux/nl-nl/permissions.htm) voor meer informatie.

## Een siterol van de gebruiker wijzigen

1. Meld u aan bij de site als een serverbeheerder of sitebeheerder met voldoende mogelijkheden en ga naar het gebied Gebruikers.
    
    Als u een sitebeheerder bent en het gebied Gebruikers wordt niet weergegeven, vraagt u na bij uw serverbeheerder of deze sitebeheerders de functionaliteit voor gebruikersbeheer heeft ontzegd.
2. Selecteer de gebruikers en selecteer vervolgens Acties > Siterol.
    
    ![Een tabel met sitegebruikers met een vervolgkeuzemenu waarin de optie staat om gebruikers te verwijderen.](/tableau/current/nl-nl/server-linux/nl-nl/Img/users_siterole_change.png)
3. Selecteer de nieuwe siterol en klik vervolgens op Siterol wijzigen.
    
    ![Selecteer de nieuwe siterol.](/tableau/current/nl-nl/server-linux/nl-nl/Img/users_siterole_change_select_new.png)
    
    U kunt de cursor over het informatiepictogram bewegen om een matrix weer te geven met het maximumniveau van algemene functionaliteit dat elke siterol toestaat. Ga verder naar [Algemene functionaliteit die bij elke siterol is toegestaan](#site-role-capabilities-summary).

## Algemene functionaliteit die bij elke siterol is toegestaan

In de volgende tabel wordt het volgende weergegeven: de licentietypen, het hoogste niveau van siterol dat bij elk type is toegestaan. Daarnaast geeft het een samenvatting van de maximale functionaliteit die elke siterol toestaat.

### Wat in dit artikel wordt besproken en waar u kunt vinden wat hier niet wordt besproken

- Deze informatie is gericht op _site_rollen en is meer van algemene aard. Zie de matrix op het tabblad [Voor teams en organisaties](https://www.tableau.com/nl-nl/pricing/teams-orgs "Open in een nieuw browservenster de Tableau-prijspagina voor licenties op abonnementsbasis") op de Tableau-prijspagina voor een lijst van veelvoorkomende specifieke taken die beschikbaar zijn per _licentie_rol.
- Als u meer wilt weten over de relatie tussen kerngebaseerde licenties en gebruikersgebaseerde licenties, hoe licenties worden overgedragen of andere specifieke scenario's voor licentietransitie, raadpleegt u de volgende onderwerpen:
    
    [Migreren van kerngebaseerde naar rolgebaseerde licentieverlening](https://help.tableau.com/current/server-linux/nl-nl/licensing_migrate_from_core.htm)
    
    [Problemen met licentieverlening oplossen](https://help.tableau.com/current/server-linux/nl-nl/unlicensed.htm)
    
    [Kerngebaseerd licentiemodel](https://help.tableau.com/current/server-linux/nl-nl/license_product_keys.htm#Core-bas) (inzicht in licentiemodellen en productcodes)

### Tableau-siterollen

<table class="simple-table" style="width: 100%;"><colgroup><col style="width:20%"><col style="width:60%"></colgroup><thead><tr><th style="background-color:#ccc;">Naam van siterol</th><th style="background-color:#ccc;">Maximumfunctionaliteit die deze siterol biedt</th></tr></thead><tbody><tr><th colspan="2" style="background-color:#eaeaea;"><p><strong>Siterollen die gebruikmaken van een <span class="mc-variable Variables.sku-creator variable">Creator</span>-licentie</strong></p></th></tr><tr><td colspan="2"><p>—Gebruikers met deze siterollen hebben toegang tot Tableau-clients, zoals Tableau Prep, <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, Tableau Bridge en Tableau Mobile.</p></td></tr><tr><td><p>Serverbeheerder</p></td><td><p>Alleen beschikbaar op Tableau Server; niet van toepassing op Tableau Cloud.</p><p>Deze siterol beschikt altijd over de hoogste licentie tussen Creator en Explorer die op de server is geactiveerd. Het biedt onbeperkte toegang tot de configuratie-instellingen voor de Tableau Server-browseromgeving, alle sites op de server, gebruikers en groepen, en alle inhoudsassets, zoals flows, projecten, databronnen (waaronder verbindingsgegevens) en werkmappen.</p><p>Verbinding maken met door Tableau gepubliceerde databronnen of externe data vanuit de browser, <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> of Tableau Prep. Nieuwe databronnen maken en publiceren en werkmappen maken en publiceren.</p></td></tr><tr><td><p><span class="mc-variable Variables.siterole-siteadmin-author variable">Sitebeheerder Creator</span></p></td><td><p>Dit is het hoogste toegangsniveau voor Tableau Cloud.</p><p>Onbeperkte toegang tot inhoud zoals hierboven beschreven, maar dan op siteniveau. Verbinding maken met Tableau of externe data in de browser, <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> of Tableau Prep. Nieuwe databronnen maken en inhoud samenstellen en publiceren.</p><p>In Tableau Server kunnen serverbeheerders bepalen of sitebeheerders gebruikers wel of niet mogen beheren en siterollen en sitelidmaatschap mogen toewijzen. Standaard beschikken sitebeheerders in Tableau Server, en altijd in Tableau Cloud, over deze mogelijkheden.</p></td></tr><tr><td><p><span class="mc-variable Variables.siterole-author variable">Creator</span></p></td><td><p>Dit is vergelijkbaar met de voormalige siterol Uitgever, maar bevat nieuwe functies. Deze siterol biedt niet-beheerders het maximale niveau aan <em>inhoud</em>stoegang.</p><p>Verbinding maken met Tableau of externe data in de browser, flows, databronnen en werkmappen maken en publiceren, toegang hebben tot Dashboard Starters en bewerkingsfuncties in gepubliceerde weergaven gebruiken. Kan ook verbinding maken met data uit Tableau Prep of <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> en flows, werkmappen en databronnen publiceren (uploaden/opslaan) en downloaden.</p><p>Aan deze siterol kan een beheerdersprofiel worden toegekend dat specifieke beheermogelijkheden verleent zonder toegang tot alle inhoud.</p></td></tr><tr><th colspan="2" style="background-color:#eaeaea;"><p>Siterollen die gebruikmaken van een <span class="mc-variable Variables.sku-explorer variable">Explorer</span>-licentie</p></th></tr><tr><td colspan="2"><p>—Gebruikers met deze siterollen hebben toegang tot de server vanuit de browser of Tableau Mobile.</p></td></tr><tr><td><p>Serverbeheerder</p></td><td><p>Alleen Tableau Server, niet van toepassing op Tableau Cloud.</p><p>Als Explorer het hoogste licentietype is dat op de server is geactiveerd wanneer een nieuwe serverbeheerder wordt gemaakt, is de siterol van de gebruiker Serverbeheerder. De gebruiker beschikt echter niet over de volledige functionaliteit voor het verbinding maken en publiceren die alleen onderdeel is van de Creator-licentie.</p><p>Met de Explorer-licentie heeft een serverbeheerder onbeperkte toegang tot de configuratie-instellingen voor de Tableau Server-browseromgeving, alle sites op de server, gebruikers en groepen en alle inhoudsassets, zoals projecten, flows, databronnen (waaronder verbindingsgegevens) en werkmappen.</p><p>Met de Explorer-licentie kan een serverbeheerder echter vanuit de browser geen verbinding maken met externe data om een nieuwe databron te maken. Ze kunnen werkmappen en databronnen maken of publiceren vanuit <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>. Wat betreft publiceren beschikken ze over dezelfde functionaliteit als de siterol Explorer (kan publiceren). Ze kunnen geen Tableau Prep-flows publiceren.</p></td></tr><tr><td><p>Sitebeheerder Explorer</p></td><td><p>Dezelfde toegang tot site- en gebruikersconfiguratie als Sitebeheerder Creator, maar kan geen verbinding maken met externe data of virtuele verbindingen vanuit de omgeving voor webbewerking.</p><p>Kan verbinding maken met door Tableau gepubliceerde databronnen om nieuwe werkmappen te maken en bestaande werkmappen te bewerken en op te slaan. Kan bestaande flows niet bewerken en opslaan. Kan geen Tableau Prep-flows publiceren.</p></td></tr><tr><td><p>Explorer (kan publiceren)</p></td><td><p>Kan werkmappen publiceren via internet met behulp van bestaande databronnen, door gepubliceerde weergaven bladeren en hiermee werken en alle bewerkingsfuncties gebruiken.</p><p>Kan in de omgeving voor webbewerking bestaande werkmappen bewerken en opslaan. Kan geen nieuwe zelfstandige databronnen opslaan vanuit dataverbindingen die zijn ingesloten in werkmappen en kan geen verbinding maken met externe data of virtuele verbindingen, of nieuwe databronnen maken. Kan flows uitvoeren als de machtigingen voor <span class="uicontrol">flows uitvoeren</span> zijn verleend. Kan bestaande flows niet bewerken en opslaan.</p><p>Aan deze siterol kan een beheerdersprofiel worden toegekend dat specifieke beheermogelijkheden verleent zonder toegang tot alle inhoud.</p></td></tr><tr><td><p>Explorer</p></td><td><p>Kan door gepubliceerde weergaven bladeren en hiermee werken. Kan zich abonneren op inhoud, datagestuurde meldingen maken, verbinding maken met door Tableau gepubliceerde databronnen en werkmappen openen in de omgeving voor webbewerking voor ad-hocquery's. Kan werkzaamheden echter niet opslaan. Kan geen verbinding maken met een virtuele verbinding. Kan geen Tableau Prep-flows publiceren of uitvoeren, ook niet als de benodigde machtigingen voor <span class="uicontrol">flows uitvoeren</span> zijn verleend. Kan bestaande flows niet bewerken en opslaan.</p><p>Aan deze siterol kan een beheerdersprofiel worden toegekend dat specifieke beheermogelijkheden verleent zonder toegang tot alle inhoud.</p></td></tr><tr><th colspan="2" style="background-color:#eaeaea;"><p>Siterollen die gebruikmaken van een Viewer-licentie</p></th></tr><tr><td><p>Viewer</p></td><td><p>Kan gepubliceerde weergaven van anderen bekijken en de meeste bewerkingsfuncties gebruiken. Kan zich abonneren op weergaven en deze downloaden als afbeeldingen of beknopte data. Kan geen verbinding maken met data; geen inhoud maken, bewerken of publiceren, of datameldingen instellen; of een beheerdersprofiel toegewezen krijgen.</p><p>Zie de <strong>Viewer</strong>-kolom in de matrix op de <a alt="Link opens the Tableau license pricing page in a new browser tab" href="https://www.tableau.com/nl-nl/pricing/teams-orgs" target="_blank" title="Met de link opent u de pagina met prijzen voor Tableau-licenties in een nieuw browsertabblad">Tableau-prijspagina</a> voor een lijst met specifieke mogelijkheden.</p></td></tr><tr><th colspan="2" style="background-color:#eaeaea;"><p>Andere siterollen</p></th></tr><tr><td><p>Zonder licentie</p></td><td><p>Gebruikers zonder licentie kunnen zich niet aanmelden bij <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> of <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span>. Gebruikers krijgen de rol 'Zonder licentie' toegewezen in de volgende omstandigheden:</p><ul><li><p>U importeert gebruikers uit een CSV-bestand en hun licentieniveau is ingesteld op Zonder licentie.</p></li><li><p>Het aantal beschikbare licenties is bereikt op het moment dat u gebruikers toevoegt of importeert.</p></li><li><p>U verwijdert een gebruiker die eigenaar is van inhoud op de site. De gebruiker is nog steeds eigenaar van de inhoud, maar kan hier niets mee doen.</p></li><li><p>Een of meerdere productcodes zijn verlopen. Zie <a href="https://help.tableau.com/current/server-linux/nl-nl/license_refresh.htm" class="xref">Vervaldatum en kenmerken voor de productcode vernieuwen</a>.</p></li></ul><p></p></td></tr></tbody></table>

## Wie mogen inhoud publiceren?

De volgende siterollen bieden het opgegeven niveau van toegang voor publiceren.

- Serverbeheerder (alleen Tableau Server), Sitebeheerder-Creator en Creator hebben volledige controle over het maken van verbindingen en publiceren.
    
    Dit omvat het verbinding maken met data en het publiceren van nieuwe flows, nieuwe werkmappen en nieuwe databronnen vanuit Tableau Desktop en de omgeving voor webbewerking. Met de siterollen kunt u ook gepubliceerde werkmappen bewerken en opslaan of updates naar databronnen publiceren.
- Explorer (kan publiceren) en Sitebeheerder Explorer beschikken over beperkte publicatiefunctionaliteit, zoals wordt beschreven in [Algemene functionaliteit die bij elke siterol is toegestaan](#site-role-capabilities-summary).
- Met Explorer, Viewer, Alleen-lezen en Zonder licentie kunt u niet publiceren.

## Siterollen en importeren uit of synchroniseren met Active Directory

Wanneer u gebruikers importeert vanuit een externe directory, zoals Active Directory, kunt u de siterol opgeven. Als een gebruiker nog geen lid is van een site op de server, wordt de gebruiker aan de site toegevoegd met de toegewezen rol. Wanneer u groepen synchroniseert vanuit een externe directory, wordt de siterol toegepast via de instelling Minimale siterol op de pagina Groepen - Details.

**Opmerking:** in de context van gebruikers- en groepssynchronisatie is Tableau Server geconfigureerd met LDAP-identiteitenarchief gelijk aan Active Directory. Active Directory-synchronisatiefuncties in Tableau Server werken naadloos met correct geconfigureerde LDAP-directoryoplossingen.

Als een gebruiker al bestaat op een Tableau Server\-site, dan wordt de siterol toegepast tijdens het importeren of synchroniseren als deze de gebruiker meer toegang tot een site geeft. Door AD-gebruikers en -groepen te importeren of te synchroniseren, kan de siterol van een gebruiker worden gepromoveerd, maar niet worden gedegradeerd.

Als een gebruiker al kan publiceren, blijft die functionaliteit behouden.

In de onderstaande matrix worden de regels vermeld die worden toegepast voor siterollen bij het importeren.

**Opmerking:** de afgekorte kopteksten voor de rij **Siterol importeren** geven de siterol aan die is opgegeven voor het importeren. De kolomkoppen voor **Huidige siterol** geven de huidige gebruikerssiterol weer. De tabelwaarden geven de afgekorte resulterende siterol weer.

- Sitebeheerder: SA (Site Administrator)
- Sitebeheerder Creator: SC (Site Administrator Creator)
- Sitebeheerder Explorer: SE (Site Administrator Explorer)
- Creator: C
- Explorer: E
- Explorer (kan publiceren): EP
- Viewer: V
- Zonder licentie: U (Unlicensed)

<table class="simple-table" style="width: 100%;"><colgroup><col style="width: 30%;"><col style="width: 10%;"><col style="width: 5%;"><col style="width: 5%;"><col style="width: 5%;"><col style="width: 10%;"><col style="width: 10%;"><col style="width: 10%;"></colgroup><thead><tr><th style="background-color: #ffffff;padding-left: 5px;padding-right: 5px;padding-top: 5px;padding-bottom: 5px;border-right-style: solid;border-right-width: 1px;border-right-color: #000000;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #000000;">&nbsp;</th><th colspan="7" style="text-align: center;background-color: #808080;padding-left: 5px;padding-right: 5px;padding-top: 5px;padding-bottom: 5px;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #000000;">Huidige siterol</th></tr></thead><thead><tr><th style="background-color: #808080;padding-left: 5px;padding-right: 5px;padding-top: 5px;padding-bottom: 5px;border-right-style: solid;border-right-width: 1px;border-right-color: #000000;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #000000;">Siterol importeren</th><th style="background-color: #dcdcdc;"><p>SC</p></th><th style="background-color: #dcdcdc;"><p>C</p></th><th style="background-color: #dcdcdc;"><p>SE</p></th><th style="background-color: #dcdcdc;"><p>EP</p></th><th style="background-color: #dcdcdc;"><p>E</p></th><th style="background-color: #dcdcdc;"><p>V</p></th><th style="background-color: #dcdcdc;"><p>U</p></th></tr></thead><tbody><tr><td style="background-color: #dcdcdc;font-weight: bold;"><p>Sitebeheerder Creator</p><p>(SC)</p></td><td>SC</td><td>SC</td><td>SC</td><td>SC</td><td>SC</td><td>SC</td><td>SC</td></tr><tr><td style="background-color: #dcdcdc;font-weight: bold;"><p>Sitebeheerder Explorer</p><p>(SE)</p></td><td>SC</td><td>SE</td><td>SE</td><td>SE</td><td>SE</td><td>SE</td><td>SE</td></tr><tr><td style="background-color: #dcdcdc;font-weight: bold;"><p>Creator</p><p>(C)</p></td><td>SC</td><td>C</td><td>SE</td><td>C</td><td>C</td><td>C</td><td>C</td></tr><tr><td style="background-color: #dcdcdc;font-weight: bold;"><p>Explorer (kan publiceren)</p><p>(EP)</p></td><td>SC</td><td>C</td><td>SE</td><td>EP</td><td>EP</td><td>EP</td><td>EP</td></tr><tr><td style="background-color: #dcdcdc;font-weight: bold;"><p>Explorer</p><p>(E)</p></td><td>SC</td><td>C</td><td>SE</td><td>EP</td><td>E</td><td>E</td><td>E</td></tr><tr><td style="background-color: #dcdcdc;font-weight: bold;"><p>Viewer</p><p>(V)</p></td><td>SC</td><td>C</td><td>SE</td><td>EP</td><td>E</td><td>V</td><td>V</td></tr><tr><td style="background-color: #dcdcdc;font-weight: bold;"><p>Zonder licentie</p><p>(U)</p></td><td>SC</td><td>C</td><td>SE</td><td>EP</td><td>E</td><td>V</td><td>U</td></tr></tbody></table>