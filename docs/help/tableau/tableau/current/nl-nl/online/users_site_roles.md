---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fe0761e802a7afedaf1264cde2bc715410fdaa63606837ca5b5a4f3334344264
title: Siterollen voor gebruikers instellen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/users_site_roles.md
canonical_url: https://help.tableau.com/current/online/nl-nl/users_site_roles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 96fddee376ffa9bb4ac8dbae52b5a7695d0191c4006be4c2d5c6982cbeb5828b
description: Set users' site roles to determine their level of access on a site.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Siterollen voor gebruikers instellen

Wanneer u gebruikers toevoegt aan een site in Tableau Cloud, moet u ongeacht hun licentietype een _siterol_ aan hen toewijzen. De siterol bepaalt het maximale toegangsniveau van een gebruiker op de site. De siterol bepaalt samen met inhoudsmachtigingen wie gepubliceerde inhoud kan publiceren, hiermee kan werken of deze alleen kan bekijken of wie de gebruikers van de site en de site zelf kan beheren.

## De samenwerking tussen gebruikerslicenties, siterollen en inhoudsmachtigingen

De combinatie van het licentietype, de siterol en de inhoudsmachtigingen van een gebruiker bepaalt het toegangsniveau dat een gebruiker heeft op de Tableau-site.

1. Het licentietype is gekoppeld aan de gebruiker. De siterol die u aan de gebruiker wilt toewijzen, bepaalt welk licentietype hij of zij nodig heeft.
    
    Als een gebruiker lid is van meerdere Tableau Cloud-sites, moet de gebruiker voor elke site waartoe hij of zij behoort een licentie hebben.
2. De siterol wordt ook op gebruikersniveau ingesteld. Als een gebruiker lid is van meerdere Tableau Cloud-sites, heeft hij of zij onafhankelijke siterollen. Zo kan dezelfde gebruiker op de ene site de siterol Sitebeheerder Creator hebben en op de andere site de siterol Viewer.
    
    Met de siterol wordt de maximale functionaliteit bepaald waarover een gebruiker kan beschikken.
3. Of de maximale functionaliteit van de siterol beschikbaar is voor de gebruiker, hangt af van de machtigingen die zijn ingesteld in de inhoudsresources (projecten, databronnen, werkmappen).

Stel bijvoorbeeld dat een gebruiker de volgende toegang tot een site heeft:

- Creator-licentie
- Explorer-siterol
- De functionaliteit voor de machtiging voor opslaan in een project

In dit scenario biedt de licentie de gebruikers de mogelijkheid om verbinding te maken met databronnen en nieuwe databronnen te maken in de omgeving voor webbewerking of Tableau Desktop. Daarnaast staat een machtigingsregel toe om inhoud in een project op te slaan. Hun siterol staat de gebruiker echter niet toe dat hij of zij inhoud kan opslaan, dus de daadwerkelijke machtigingen omvatten niet de functionaliteit om inhoud op te slaan. De gebruiker kan daarom geen inhoud op de site publiceren.

Zelfs als gebruikers over een Creator-licentie en een Creator-siterol beschikken, kunnen ze niets op de site publiceren als ze niet over de functionaliteit voor het opslaan van inhoud beschikken in ten minste één project.

Zie [Machtigingen](https://help.tableau.com/current/online/nl-nl/permissions.htm) voor meer informatie.

## Een siterol van de gebruiker wijzigen

1. Meld u aan bij de site als sitebeheerder en ga naar het gebied Gebruikers.
2. Selecteer de gebruikers en selecteer vervolgens Acties > Siterol.
    
    ![Een tabel met sitegebruikers met een vervolgkeuzemenu waarin de optie staat om gebruikers te verwijderen.](/tableau/current/nl-nl/online/nl-nl/Img/users_siterole_change.png)
3. Selecteer de nieuwe siterol en klik vervolgens op Siterol wijzigen.
    
    ![Selecteer de nieuwe siterol.](/tableau/current/nl-nl/online/nl-nl/Img/users_siterole_change_select_new.png)
    
    U kunt de cursor over het informatiepictogram bewegen om een matrix weer te geven met het maximumniveau van algemene functionaliteit dat elke siterol toestaat. Ga verder naar [Algemene functionaliteit die bij elke siterol is toegestaan](#site-role-capabilities-summary).

## Algemene functionaliteit die bij elke siterol is toegestaan

**Opmerking:** deze informatie is gericht op _site_rollen en is meer van algemene aard. Zie de matrix op het tabblad [Voor teams en organisaties](https://www.tableau.com/nl-nl/pricing/teams-orgs "Open in een nieuw browservenster de Tableau-prijspagina voor licenties op abonnementsbasis") op de Tableau-prijspagina voor een lijst van veelvoorkomende specifieke taken die beschikbaar zijn per _licentie_rol.

### Tableau-siterollen

<table class="simple-table" style="width: 100%;"><colgroup><col style="width:35%"><col style="width:65%"></colgroup><thead><tr><th style="background-color:#ccc;">Naam van siterol</th><th style="background-color:#ccc;">Maximumfunctionaliteit die deze siterol biedt</th></tr></thead><tbody><tr><td colspan="2" style="background-color: #eaeaea;"><p><strong>Tenantrollen die geen licentie gebruiken</strong></p></td></tr><tr><td colspan="2">— Gebruikers met deze rol hebben toegang tot Tableau Cloud Manager.</td></tr><tr><td>Cloudbeheerder</td><td><p>Alleen beschikbaar op Tableau Cloud Manager; niet toewijsbaar op Tableau Cloud-sites.</p><p>Deze rol is het hoogste beheerniveau binnen Tableau Cloud en zorgt ervoor dat u op tenantniveau sites kunt maken, gebruikers kunt beheren en licenties kunt toewijzen binnen uw organisatie.</p><p>Cloudbeheerders verbruiken geen licenties en hebben alleen toegang tot Tableau Cloud Manager. Om toegang tot een site te krijgen, kunnen cloudbeheerders zichzelf een siterol toewijzen via Tableau Cloud Manager. Zo krijgen ze toegang tot elke site binnen de tenant. Zie <a href="https://help.tableau.com/current/online/nl-nl/cloud_manager_intro.htm" class="xref">Tableau Cloud Manager gebruiken</a> voor meer informatie.</p></td></tr><tr><th colspan="2" style="background-color:#eaeaea;"><p><strong>Siterollen die gebruikmaken van een <span class="mc-variable Variables.sku-creator variable">Creator</span>-licentie</strong></p></th></tr><tr><td colspan="2"><p>—Gebruikers met deze siterollen hebben toegang tot Tableau-clients, zoals Tableau Prep, <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, Tableau Bridge en Tableau Mobile.</p></td></tr><tr><td><p><span class="mc-variable Variables.siterole-siteadmin-author variable">Sitebeheerder Creator</span></p></td><td><p>Dit is het hoogste toegangsniveau voor Tableau Cloud-site.</p><p>Onbeperkte toegang tot inhoud zoals hierboven beschreven, maar dan op siteniveau. Verbinding maken met Tableau of externe data in de browser, <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> of Tableau Prep. Nieuwe databronnen maken en inhoud samenstellen en publiceren.</p><p>In Tableau Server kunnen serverbeheerders bepalen of sitebeheerders gebruikers wel of niet mogen beheren en siterollen en sitelidmaatschap mogen toewijzen. Standaard beschikken sitebeheerders in Tableau Server, en altijd in Tableau Cloud, over deze mogelijkheden.</p></td></tr><tr><td><p><span class="mc-variable Variables.siterole-author variable">Creator</span></p></td><td><p>Dit is vergelijkbaar met de voormalige siterol Uitgever, maar bevat nieuwe functies. Deze siterol biedt niet-beheerders het maximale niveau aan <em>inhoud</em>stoegang.</p><p>Verbinding maken met Tableau of externe data in de browser, flows, databronnen en werkmappen maken en publiceren, toegang hebben tot Dashboard Starters en bewerkingsfuncties in gepubliceerde weergaven gebruiken. Kan ook verbinding maken met data uit Tableau Prep of <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> en flows, werkmappen en databronnen publiceren (uploaden/opslaan) en downloaden.</p></td></tr><tr><th colspan="2" style="background-color:#eaeaea;"><p>Siterollen die gebruikmaken van een <span class="mc-variable Variables.sku-explorer variable">Explorer</span>-licentie</p></th></tr><tr><td colspan="2"><p>—Gebruikers met deze siterollen hebben toegang tot de server vanuit de browser of Tableau Mobile.</p></td></tr><tr><td><p>Sitebeheerder Explorer</p></td><td><p>Dezelfde toegang tot site- en gebruikersconfiguratie als Sitebeheerder Creator, maar kan geen verbinding maken met externe data of virtuele verbindingen vanuit de omgeving voor webbewerking.</p><p>Kan verbinding maken met door Tableau gepubliceerde databronnen om nieuwe werkmappen te maken en bestaande werkmappen te bewerken en op te slaan. Kan bestaande flows niet bewerken en opslaan. Kan geen Tableau Prep-flows publiceren.</p></td></tr><tr><td><p>Explorer (kan publiceren)</p></td><td><p>Kan werkmappen publiceren via internet met behulp van bestaande databronnen, door gepubliceerde weergaven bladeren en hiermee werken en alle bewerkingsfuncties gebruiken.</p><p>Kan in de omgeving voor webbewerking bestaande werkmappen bewerken en opslaan. Kan Tableau Prep-flows uitvoeren als de machtigingen voor <span class="uicontrol">flows uitvoeren</span> zijn verleend. Kan geen nieuwe zelfstandige databronnen opslaan vanuit dataverbindingen die zijn ingesloten in werkmappen en kan geen verbinding maken met externe data of virtuele verbindingen, of nieuwe databronnen maken. Kan bestaande flows niet bewerken en opslaan. Kan geen Tableau Prep-flows publiceren.</p></td></tr><tr><td><p>Explorer</p></td><td><p>Kan door gepubliceerde weergaven bladeren en hiermee werken. Kan zich abonneren op inhoud, datagestuurde meldingen maken, verbinding maken met door Tableau gepubliceerde databronnen en werkmappen openen in de omgeving voor webbewerking voor ad-hocquery's. Kan werkzaamheden echter niet opslaan. Kan geen verbinding maken met een virtuele verbinding. Kan bestaande flows niet bewerken en opslaan. Kan Tableau Prep-flows niet publiceren of uitvoeren.</p></td></tr><tr><th colspan="2" style="background-color:#eaeaea;"><p><a name="viewer"></a>Siterollen die gebruikmaken van een Viewer-licentie</p></th></tr><tr><td><p>Viewer</p></td><td><p>Kan gepubliceerde weergaven van anderen bekijken en de meeste bewerkingsfuncties gebruiken. Kan zich abonneren op weergaven en deze downloaden als afbeeldingen of beknopte data. Kan geen verbinding maken met data, geen inhoud maken, bewerken of publiceren, of datameldingen instellen.</p><p>Zie de <strong>Viewer</strong>-kolom in de matrix op de <a alt="Link opens the Tableau license pricing page in a new browser tab" href="https://www.tableau.com/nl-nl/pricing/teams-orgs" target="_blank" title="Met de link opent u de pagina met prijzen voor Tableau-licenties in een nieuw browsertabblad">Tableau-prijspagina</a> voor een lijst met specifieke mogelijkheden.</p><p><strong>Opmerking:</strong>&nbsp;hoewel de Viewer-siterol al in eerdere versies voorkwam, beschikt de nieuwe Viewer-siterol over extra functionaliteit.</p></td></tr><tr><th colspan="2" style="background-color:#eaeaea;"><p>Andere siterollen</p></th></tr><tr><td><p>Zonder licentie</p></td><td><p>Gebruikers zonder licentie kunnen zich niet aanmelden bij Tableau Server of Tableau Cloud. Gebruikers krijgen de rol 'Zonder licentie' toegewezen in de volgende omstandigheden:</p><ul><li><p>U importeert gebruikers uit een CSV-bestand en hun licentieniveau is ingesteld op Zonder licentie.</p></li><li><p>Het aantal beschikbare licenties is bereikt op het moment dat u gebruikers toevoegt of importeert.</p></li><li><p>U verwijdert een gebruiker die eigenaar is van inhoud op de site. De gebruiker is nog steeds eigenaar van de inhoud, maar kan hier niets mee doen.</p></li></ul><p></p></td></tr></tbody></table>

## Wie mogen inhoud publiceren?

De volgende siterollen bieden het opgegeven niveau van toegang voor publiceren.

- Sitebeheerder Creator en Creator bieden volledige toegang voor het verbinding maken en publiceren.
    
    Dit omvat het verbinding maken met data en het publiceren van nieuwe flows, nieuwe werkmappen en nieuwe databronnen vanuit Tableau Desktop en de omgeving voor webbewerking. Met de siterollen kunt u ook gepubliceerde werkmappen bewerken en opslaan of updates naar databronnen publiceren.
- Explorer (kan publiceren) en Sitebeheerder Explorer beschikken over beperkte publicatiefunctionaliteit, zoals wordt beschreven in [Algemene functionaliteit die bij elke siterol is toegestaan](#site-role-capabilities-summary).
- Met Explorer, Viewer, Alleen-lezen en Zonder licentie kunt u niet publiceren.