---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5079849ed69664df81025a09ce5eabec9d4effce0bd7cf5bd5cbd0da760dd0a8
title: Geldende machtigingen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/permission_effective.md
canonical_url: https://help.tableau.com/current/online/nl-nl/permission_effective.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5b7b1b791536dfe917395905a5d4590bca7889db65b535f2e65aa36e12ff11ae
description: Understand how effective permissions are evaluated across rules, roles, and ownership.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Geldende machtigingen

Een machtigingsregel bepaalt wie erdoor wordt beïnvloed (een groepsset, groep of gebruiker) en welke [Mogelijkheden](https://help.tableau.com/current/online/nl-nl/permissions_capabilities.htm#Capabili) voor deze personen worden **Toegestaan**, **Geweigerd**, of **Niet gespecificeerd**. Hoewel het eenvoudig lijkt om gewoon een machtigingsregel in te stellen en die te laten gelden als het hele verhaal, kan het onduidelijk zijn of een gebruiker over een bepaalde mogelijkheid beschikt vanwege het lidmaatschap van meerdere groepen en de wisselwerking tussen siterollen en eigenaarschap met machtigingsregels.

Meerdere factoren worden in een specifieke volgorde geëvalueerd, wat resulteert in _geldende machtigingen_ op een stukje inhoud.

> [!TIP]
> 
> om de zaken zo eenvoudig mogelijk te houden, raden we aan om (1) machtigingsregels in te stellen voor groepen in plaats van voor gebruikers, (2) machtigingen te beheren die op projectniveau zijn vergrendeld in plaats van machtigingen in te stellen voor individuele inhoud, en (3) de machtigingsregel van de groep Alle gebruikers te verwijderen of alle mogelijkheden in te stellen op Geen.

Een mogelijkheid is alleen toegestaan voor een gebruiker als aan de volgende drie voorwaarden is voldaan:

- De mogelijkheid valt binnen de scope van de siterol van de gebruiker.
- De gebruiker heeft die mogelijkheid:
    - op basis van een specifiek gebruikersscenario (zoals de eigenaar van de inhoud of een projectleider zijn, of een beheerdersrol op de site hebben),  
        OR
    - omdat hij of zij als gebruiker de mogelijkheid is gegeven,  
        OR
    - omdat de gebruiker deel uitmaakt van een groep waaraan de mogelijkheid is toegestaan en waarvoor er geen regels zijn die de gebruiker de mogelijkheid ontzegt als gebruiker of lid van een andere groep.
- Er zijn geen conflicterende machtigingsinstellingen op een ander inhoudsniveau die voorrang hebben.

In elke andere situatie wordt de gebruiker de mogelijkheid ontzegd.

Wanneer u de muisaanwijzer op een mogelijkheid plaatst, verschijnt er knopinfo met uitleg over de geldende machtiging. Hier volgen enkele veelvoorkomende voorbeelden van waarom geldende machtigingen (wat de gebruiker in werkelijkheid wel of niet kan doen) er anders uit kunnen zien dan wat een bepaalde machtigingsregel aangeeft:

- Het kan zijn dat een gebruiker een mogelijkheid heeft die hem of haar in een machtigingsregel is ontzegd omdat zijn of haar siterol deze mogelijkheid bevat (beheerders).
- Het kan zijn dat een gebruiker een mogelijkheid heeft die hem of haar wordt ontzegd in een machtigingsregel, omdat het gebruikersscenario deze toestaat (omdat hij of zij eigenaar is van de inhoud of een projecteigenaar of -leider is).
- Het kan zijn dat een gebruiker een mogelijkheid mist die hem of haar is toegestaan in een machtigingsregel, omdat zijn of haar siterol dit niet toestaat.
- Het kan zijn dat een gebruiker een bepaalde mogelijkheid mist die hij of zij volgens een machtigingsregel wel heeft, omdat een conflicterende groep of gebruikersregel deze bevoegdheid heeft ontzegd.
- Het kan zijn dat een gebruiker een bepaalde mogelijkheid mist die hij of zij volgens een machtigingsregel op een bepaald inhoudsniveau (zoals een werkmap) mag gebruiken, omdat een ander inhoudsniveau deze mogelijkheid heeft ontzegd (zoals een weergave).

## Machtigingsregels evalueren

De machtigingen in Tableau zijn beperkend. Tenzij een gebruiker een mogelijkheid krijgt toegekend, wordt hem/haar de toestemming ontzegd. De volgende logica evalueert of een mogelijkheid voor een individu wordt toegestaan of geweigerd:

![Stroomdiagram van de regels voor hoe machtigingen worden geëvalueerd](/tableau/current/nl-nl/online/nl-nl/Img/perms_evalflow_basic.png)

1. **Siterol:** als een siterol een bepaalde mogelijkheid niet toestaat, wordt deze voor de gebruiker geweigerd. Als de siterol van de gebruiker de mogelijkheid toestaat, worden specifieke gebruikersscenario's geëvalueerd.
    - Een siterol Viewer kan bijvoorbeeld geen webbewerking uitvoeren. Zie [Algemene functionaliteit die bij elke siterol is toegestaan](https://help.tableau.com/current/online/nl-nl/users_site_roles.htm#site-role-capabilities-summary) voor meer informatie over wat elke siterol kan doen.
2. **Specifieke gebruikersscenario's:** 
    
    - Als de gebruiker een beheerder is, heeft hij/zij alle mogelijkheden voor alle inhoud.
    - Als de gebruiker een projecteigenaar of projectleider is, heeft hij/zij alle mogelijkheden voor alle inhoud in zijn/haar projecten.
    - Als de gebruiker de eigenaar van de inhoud is, heeft hij/zij alle mogelijkheden\* voor zijn/haar inhoud.
    - Als deze scenario's niet op de gebruiker van toepassing zijn, worden de gebruikersregels geëvalueerd.
    
    \*Uitzondering: inhoudseigenaren hebben niet de mogelijkheid **Machtigingen instellen** in projecten waarbij machtigingen zijn vergrendeld. Alleen beheerders, projecteigenaren en projectleiders kunnen machtigingsregels instellen voor vergrendelde projecten.
3. **Gebruikersregels:** als de gebruiker een mogelijkheid wordt ontzegd, wordt deze mogelijkheid ontzegd. Als de gebruiker een bepaalde mogelijkheid krijgt, dan is die mogelijkheid toegestaan. Als een mogelijkheid niet is gespecificeerd, worden groepsregels geëvalueerd.
4. **Groepsregels:** als de gebruiker zich in _een_ groep bevindt die een mogelijkheid wordt ontzegd, wordt deze ontzegd. Als de gebruiker zich in een groep bevindt waarvoor een bepaalde mogelijkheid is toegestaan (en niet in een groep zit waarvoor die mogelijkheid is ontzegd), is deze toegestaan.
    - Dat wil zeggen, als een gebruiker lid is van twee groepen en voor de ene groep wordt een bepaalde mogelijkheid toegestaan en voor de andere groep wordt diezelfde mogelijkheid ontzegd, dan heeft de weigering voorrang voor die gebruiker en wordt diegene de mogelijkheid ontzegd.
5. **Groepensetregels:** als een gebruiker lid is van een groep in een groepenset, wordt elke groep in de groepenset waarvoor een mogelijkheid wordt geweigerd, ook geweigerd.
6. Als geen van de bovenstaande voorwaarden van toepassing zijn, wordt die mogelijkheid geweigerd voor de gebruiker. Dit betekent feitelijk dat als u de mogelijkheden niet specificeert, deze worden geweigerd.

Een definitieve effectieve machtiging van **Toegestaan** komt dus voor in drie omstandigheden:

- Toegestaan door siterol (Serverbeheerder, Sitebeheerder Creator, Sitebeheerder Explorer)
- Toegestaan omdat de gebruiker de eigenaar van de inhoud, projecteigenaar of projectleider is
- Toegestaan door een groep, groepenset of gebruikersregel (en niet geweigerd door een regel met hogere prioriteit)

**Geweigerd** komt voor in drie omstandigheden:

- Geweigerd door siterol
- Geweigerd door een regel (en niet toegestaan door een regel met hogere prioriteit)
- Niet toegekend door een regel

## Machtigingen evalueren die op meerdere niveaus zijn ingesteld

Als Assetmachtigingen zijn ingesteld op Aanpasbaar, is het mogelijk om machtigingsregels op meerdere plaatsen te configureren. Er zijn specifieke regels die bepalen welke machtigingen op de inhoud worden toegepast.

- Als er geneste projecten zijn, hebben de machtigingen die op het onderliggende niveau zijn ingesteld voorrang op de machtigingen die op het bovenliggende niveau zijn ingesteld.
- Wijzigingen in machtigingen op projectniveau worden niet afgedwongen voor bestaande inhoud.
- Als er tijdens of na de publicatie machtigingen zijn ingesteld voor inhoud (werkmap, databron of stroom), hebben deze voorrang op regels die op projectniveau zijn ingesteld.
- Als een werkmap geen tabbladen voor navigatiebladen weergeeft, worden alle wijzigingen in de machtigingen die op werkmapniveau worden doorgevoerd, _niet_ overgenomen door de weergaven en eventuele wijzigingen in de machtigingen moeten op de weergave zelf worden doorgevoerd.
- Als u de werkmap configureert om tabbladen voor navigatiebladen weer te geven, worden bestaande machtigingen op weergaveniveau overschreven en gesynchroniseerd met de machtigingen op werkmapniveau. Zien [Tabbladen in werkblad weergeven of verbergen](https://help.tableau.com/current/online/nl-nl/permissions.htm#sheettabs).

![Stroomdiagram van de regels voor hoe machtigingen worden geëvalueerd met geneste projecten](/tableau/current/nl-nl/online/nl-nl/Img/perms_evalflow_total.png)

Deze afbeelding laat zien hoe mogelijkheden worden geëvalueerd op verschillende niveaus van inhoud.

## Machtigingen op weergaven

In een werkmap die zich niet in een vergrendeld project bevindt en geen bladen als tabbladen voor navigatie weergeeft, nemen weergaven (bladen, dashboards, verhalen) de werkmapmachtigingen over bij publicatie. Wijzigingen in de machtigingsregels moeten echter in afzonderlijke weergaven worden aangebracht. De weergavemogelijkheden zijn hetzelfde als die voor werkmappen, behalve **Overschrijven**, **Werkmap downloaden/een kopie opslaan** en **Verplaatsen** die alleen beschikbaar zijn op werkmapniveau.

Wij raden u aan om waar mogelijk tabbladen voor navigatiebladen weer te geven, zodat weergaven de machtigingen van de werkmap blijven overnemen. Zie [Tabbladen in werkblad weergeven of verbergen](https://help.tableau.com/current/online/nl-nl/permissions.htm#sheettabs) voor meer informatie.

## Geldende machtigingen en on-demand toegang

Wanneer on-demand toegang is ingeschakeld voor een groep, ziet u een inline melding. On-demand toegang betekent dat wanneer machtigingen voor Tableau-inhoud afhankelijk zijn van de groep, er mogelijk gebruikers zijn die niet op de site zijn ingericht en die toch toegang hebben tot de inhoud. Gebruikers die mogelijk toegang hebben tot de inhoud, zijn niet ingericht op de site en beschikken niet over geldende machtigingen. Deze gebruikers worden daarom niet weergegeven in het gedeelte Effectieve machtigingen. Zie voor meer informatie [On-demand toegang via verbonden apps met directe vertrouwensrelatie](https://help.tableau.com/current/online/nl-nl/connected_apps_direct.htm#ondemand) of [On-demand toegang via verbonden apps met OAuth 2.0-vertrouwensrelatie](https://help.tableau.com/current/online/nl-nl/connected_apps_eas.htm#ondemand).