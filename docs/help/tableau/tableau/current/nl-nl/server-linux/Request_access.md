---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: be660dd1eebc8233bdda471411fd095b0065edd42f02b309e5da49bd7b94cb50
title: Gebruikers toestaan om toegang tot inhoud en projecten aan te vragen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/Request_access.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/Request_access.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 75f4e8b88ec4a6ea77e422369d2334792aae325683abbe3d410b2c8fe587cbf4
description: Let site users request access to content and projects they don't have permission for.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Sitegebruikers toestaan om toegang tot inhoud aan te vragen

Machtigingen bepalen of een gebruiker een werkmap, databron of andere inhoud in een project kan weergeven. Als een gebruiker op inhoud of een project klikt waartoe hij/zij geen toegang heeft, kan de gebruiker een verzoek om toegang verzenden naar de eigenaar die de machtigingen voor die inhoud beheert.

![Dialoogvenster Toegang aanvragen](/tableau/current/nl-nl/server-linux/nl-nl/Img/request_access.png)

Wanneer iemand toegang aanvraagt, ontvangt de eigenaar die de machtigingen voor die inhoud beheert (op project- of werkmapniveau), een e-mail met de naam en het e-mailadres van de aanvrager, de aangevraagde inhoud of het aangevraagde project en een link om toegang tot de inhoud te verlenen. In Tableau Server-versie 2022.3 en eerder ontvangt de eigenaar een link naar de inhoud om machtigingen te beheren in plaats van een link om rechtstreeks toegang te verlenen.

1. Selecteer Toegang verlenen in de e-mail.
2. Selecteer in het dialoogvenster dat wordt geopend Toegang verlenen om weergavemachtigingen te verlenen. Om andere machtigingen dan de weergavesjabloon te verlenen, selecteert u Machtigingen beheren.
    
    ![Dialoogvenster Toegang verlenen](/tableau/current/nl-nl/server-linux/nl-nl/Img/grant_access.png)

Als een gebruiker toegang tot een werkmap aanvraagt en de inhoudsmachtigingen voor het project vergrendeld zijn, ontvangt de projecteigenaar de aanvraag. Als een gebruiker toegang tot een werkmap aanvraagt en de projectmachtigingen worden door de eigenaar van de werkmap beheerd, ontvangt de eigenaar van de werkmap de aanvraag.

Nadat toestemming is verleend, kan de eigenaar de aanvrager een e-mail sturen om hem of haar te laten weten dat hij of zij het project of de werkmap mag bekijken.

## Standaardinstellingen

De instelling Toegang aanvragen is op een nieuwe site standaard ingeschakeld. Een instelling inschakelen als deze is uitgeschakeld:

1. Ga naar het tabblad Algemeen van de pagina Instellingen voor uw site.
    - Als u één site hebt, klikt u op de navigatie aan de zijkant op Instellingen en Algemeen.
    - Als u meerdere sites hebt, selecteert u de site die u wilt configureren en klikt u op Instellingen en Algemeen.
2. Scrol op het tabblad Algemeen naar beneden naar Toegang aanvragen en selecteer Gebruikers mogen toegang verzoeken tot projecten, werkmappen en weergaven.
3. Klik op Opslaan.

## Projectmachtigingen configureren

U bepaalt wie de aanvraag om toegang ontvangt door de inhoudsmachtigingen van het project aan te passen. Het volgende geldt voor inhoudsmachtigingen:

- Aan het project gekoppelde machtigingen: de projecteigenaar ontvangt de aanvraag.
- Aanpasbaar: de eigenaar van de werkmap ontvangt de aanvraag.

Zie [Projecten gebruiken om toegang tot inhoud te beheren](https://help.tableau.com/current/server-linux/nl-nl/projects.htm) en [Machtigingen](https://help.tableau.com/current/server-linux/nl-nl/permissions.htm#lock-project-permissions) voor het beheren van de toegang tot inhoud met behulp van projecten.

Zie [Machtigingen](https://help.tableau.com/current/server-linux/nl-nl/permissions.htm#evaluate-permission-rules): machtigingsregels evalueren voor meer informatie over de evaluatie van machtigingsregels.

## Projectmachtigingen wijzigen

_Voor beheerders en projectleiders_

U kunt op projectniveau machtigingen instellen voor het project zelf en voor alle inhoud in het project. Als werkmapmachtigingen bijvoorbeeld op projectniveau zijn geconfigureerd, krijgen alle werkmappen die in dat project worden gepubliceerd, die standaardmachtigingen. De Creator kan er echter voor kiezen om de machtigingen te wijzigen tijdens het publiceren, of bepaalde gebruikers kunnen de machtigingen voor gepubliceerde inhoud wijzigen. Om de op projectniveau vastgestelde machtigingen af te dwingen, kunnen **Inhoudsmachtigingen** aan het project worden gekoppeld. Zie [Assetmachtigingen vergrendelen](https://help.tableau.com/current/server-linux/nl-nl/permissions_projects.htm#LockProject) voor meer informatie.

Machtigingen instellen op projectniveau:

1. Ga naar het project.
2. Open het menu Acties (...) en klik op **Machtigingen**. Het dialoogvenster Machtigingen wordt geopend.

Dit dialoogvenster heeft twee hoofdgebieden: machtigingsregels bovenaan en het raster effectieve machtigingen onderaan. Gebruik de tabbladen om tussen de verschillende soorten inhoud te navigeren.

![Het venster Projectmachtigingen met de rij Groep gemarkeerd.](/tableau/current/nl-nl/server-linux/nl-nl/Img/perms_projectwrkbkperms.png)

Als er bovenaan een rij is geselecteerd, wordt het raster effectieve machtigingen gevuld. Gebruik dit om machtigingen te verifiëren. Als u een mogelijkheidsindicator aanwijst met de muis, krijgt u informatie over waarom de mogelijkheid voor die specifieke gebruiker is toegestaan of geweigerd.

6. Als u een bestaande machtigingsregel wilt wijzigen, selecteert u de regel en klikt u op de vakjes voor de mogelijkheden om te schakelen tussen toegestaan/geweigerd/niet-gespecificeerd.
7. Om een nieuwe regel te maken
    1. Selecteert u \+ Regel voor groep/gebruiker toevoegen.
    2. Selecteer een groep of gebruiker in de vervolgkeuzelijst. Hierdoor wordt een rij gemaakt waarin u de machtigingsregel kunt configureren.
8. In de rij voor de machtigingsregel,
    1. Kiest u een bestaande sjabloon voor machtigingsrollen uit de vervolgkeuzelijst voor elk tabblad met inhoudstypen.
    
    ![Het venster Machtigingsregels met de optie Verkennen geselecteerd in het menu Aangepaste sjabloon.](/tableau/current/nl-nl/server-linux/nl-nl/Img/perms_projwkbk_templates.png)
    
    3. Of maakt u een aangepaste regel door naar een tabblad met inhoudstypen te gaan en op de mogelijkheden te klikken. Met één keer klikken wordt de mogelijkheid ingesteld als **Toegestaan**, met twee keer klikken als **Geweigerd** en drie keer klikken wist de selectie (**Niet-gespecificeerd**).
9. Wanneer u klaar bent, klikt u op **Opslaan**.

## Inhoudsmachtigingen wijzigen

_Voor beheerders, projectleiders en inhoudseigenaren_

Als de projectmachtigingen aanpasbaar zijn, kunnen de machtigingen voor afzonderlijke delen van de inhoud worden gewijzigd.

> [!WARNING]
> 
> **Waarschuwing**: Tableau raadt aan om machtigingen voor het project te vergrendelen. Deze stappen zijn alleen relevant voor inhoud in projecten waarbij machtigingen aanpasbaar.

### Machtigingen instellen voor inhoud

1. Navigeer naar de inhoud (werkmap, databron, flow, datarol)
2. Open het menu Acties (...) en klik op **Machtigingen**. Het dialoogvenster Machtigingen wordt geopend.

Dit dialoogvenster heeft twee hoofdgebieden: machtigingsregels bovenaan en het raster effectieve machtigingen onderaan.

![Tabel met gebruikersmachtigingen en siterollen.](/tableau/current/nl-nl/server-linux/nl-nl/Img/perms_workbook_siteroles.png)

Als er bovenaan een rij is geselecteerd, wordt het raster effectieve machtigingen gevuld. Gebruik dit om machtigingen te verifiëren. Als u een mogelijkheidsvierkant aanwijst met de muis, krijgt u informatie over waarom de mogelijkheid voor die specifieke gebruiker is toegestaan of geweigerd.

6. Om een bestaande machtigingsregel te wijzigen, opent u het menu Acties (...) voor die rij en klikt u op **Bewerken**.
7. Om een nieuwe regel te maken
    1. selecteert u \+ Een gebruikers- of groepsrol toevoegen.
    2. Gebruik indien nodig de vervolgkeuzelijst aan de rechterkant om tussen groepen en gebruikers te wisselen.
    3. Selecteer een groep of gebruiker in de vervolgkeuzelijst. Hierdoor wordt een rij gemaakt waarin u de machtigingsregel kunt configureren.
8. Kies in de rij van de machtigingsregel een bestaande machtigingsrolsjabloon in de vervolgkeuzelijst of maak een aangepaste regel door op de mogelijkheden te klikken.

Met één keer klikken wordt de mogelijkheid ingesteld als **Toegestaan**, met twee keer klikken als **Geweigerd** en drie keer klikken wist de selectie (**Niet-gespecificeerd**).

10. Wanneer u klaar bent, klikt u op **Opslaan**.

### Machtigingen instellen voor een weergave

In sommige situaties kan het waardevol zijn om machtigingen voor een weergave op te geven, onafhankelijk van de werkmap waarin de weergave zich bevindt. Als u machtigingen voor een gepubliceerde weergave wilt instellen, navigeert u naar de weergave in een gepubliceerde werkmap en volgt u de bovenstaande stappen.

> [!WARNING]
> 
> **Waarschuwing**: Hoewel het mogelijk is om machtigingen op weergaveniveau in te stellen binnen een werkmap, raden we u ten zeerste aan de machtigingen zoveel mogelijk op projectniveau (of werkmapniveau) te beheren. Om weergaven machtigingen te laten overnemen, moet het project zijn vergrendeld of moet de werkmap zijn gepubliceerd met **Werkbladen als tabbladen tonen**. Zie [Sitegebruikers toestaan om toegang tot inhoud aan te vragen](#sheettabs) voor meer informatie.