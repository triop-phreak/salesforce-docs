---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7307ba463102b4fed0950a1eabb8117c5b3a1f23f41fb34e924bfdb0d4d66ffc
title: Databron Machtigingen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/adminview_insights_permissions.md
canonical_url: https://help.tableau.com/current/online/nl-nl/adminview_insights_permissions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 37b1e4bde0bdf68fb5f657a3e3ac2e48e2886fd259456631c7c0da3895dadf07
description: Build custom views from the Permissions data source to audit user and content access on your site.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Databron Machtigingen

Machtigingen bevat de expliciete machtigingen voor alle gebruikers en inhoud op de site. Beheerders kunnen de databron gebruiken om gaten in de machtigingsbeveiliging te identificeren en ervoor te zorgen dat alleen de juiste gebruikers toegang hebben tot inhoudsitems.

**Opmerking:** siterollen bepalen de maximale mogelijkheden die een gebruiker kan hebben. Een Viewer kan bijvoorbeeld geen webbewerkingen uitvoeren, zelfs niet als dit is toegestaan in een gebruikers- of groepsregel. Op basis van de volgorde waarin machtigingen worden geëvalueerd, kunnen gebruikers over andere mogelijkheden beschikken dan vermeld in de databron. Zie [Geldende machtigingen](https://help.tableau.com/current/online/nl-nl/permission_effective.htm) voor meer informatie.

## Aangepaste weergaven maken

Als u een sitebeheerder bent of iemand aan wie toegang is verleend tot het Beheerdersinzichten-project, hebt u rechtstreeks toegang tot de Beheerdersinzichten-databronnen vanuit Tableau Cloud met webauthoring of via Tableau Desktop om aangepaste weergaven samen te stellen. Zie [Beheerdersinzichten gebruiken om aangepaste weergaven te maken](https://help.tableau.com/current/online/nl-nl/adminview_insights.htm) voor meer informatie over verbinding maken met de databronnen Beheerdersinzichten.

### Voorbeeld: Welke gebruikers en groepen hebben toegang tot inhoud?

Voer de volgende stappen uit om een weergave te maken met de gebruikers en groepen die toegang tot inhoud hebben.

1. Maak verbinding met de databron Machtigingen.
2. Sleep vanuit het deelvenster Data de opties Item Type, Item Name, Projectnaam bovenliggend item en Projectnaam voor beheren machtigingen naar de container Rijen. Hierdoor ontstaat een hiërarchische weergave van de inhoud van uw site en wordt weergegeven hoe machtigingen worden bepaald, bijvoorbeeld of machtigingen worden ingesteld op projectniveau of op afzonderlijke items van de inhoud.
3. Sleep vanaf het venster Data Naam subsidieontvanger en Type subsidieontvanger naar de container Rijen. Door deze dimensies toe te voegen worden de gebruikers en groepen weergegeven die toegang hebben tot de inhoud.
4. Sleep vanaf het venster Data Type mogelijkheid naar de container Rijen. De mogelijkheden voor gebruikers en groepen worden weergegeven.

## Vergrendelde projecten en overgenomen machtigingen

Wanneer een project is vergrendeld, nemen de inhoudsitems binnen het project hun machtigingen van dat project over. Deze items omvatten werkmappen, databronnen en Prep-flows. De items hebben geen eigen expliciete machtigingsregels.

In de databron Machtigingen worden inhoudsitems in een vergrendeld project weergegeven als één rij. Hierin hebben de opties Grantee Name (Naam subsidieontvanger) en het Capacility Type (Type mogelijkheid) de waarde null. De null-waarden betekenen dat het item zijn machtigingen overneemt van het controlerende project. Dit wordt aangeduid door het veld Controlling Permissions Project Name (Projectnaam voor beheren machtigingen). De null-waarden duiden niet op een hiaat in de data of dat er geen toegang is.

Volg deze stappen om de machtigingen te vinden die van toepassing zijn op een inhoudsitem:

1. Maak verbinding met de databron Machtigingen.
2. Sleep vanuit het deelvenster Data de opties voor Itemnaam, Itemtype, Controlling Permissions Project Name (Projectnaam voor beheren machtigingen), Grantee Name (Naam subsidieontvanger) en Capability Type (Type mogelijkheid) naar de container Rijen.
3. Vanuit het deelvenster Data sleept u Itemnaam naar de container Filters en selecteert u een inhoudsitem van een vergrendeld project. Het item verschijnt met null-waarden voor Grantee Name (Naam subsidieontvanger) en Capability Type (Type mogelijkheid).
4. Bewerk het filter Itemnaam en filter vervolgens op de projectnaam uit het veld Projectnaam voor beheren machtigingen. In de weergave worden de ontvangers en mogelijkheden weergegeven die van toepassing zijn op het inhoudsitem.

## Doe meer met uw data

Met Tableau Prep kunt u een join maken van Machtigingen met andere Beheerdersinzichten-databronnen op de volgende velden om meer inzicht te krijgen in uw site. Als u data van meerdere Tableau Cloud-sites analyseert, moet u ook een join maken voor "Site-LUID = Site-LUID".

- Voeg Site-inhoud toe aan Machtigingen op "Item-LUID = Item-LUID" (join links)
- Voeg Machtigingen toe aan TS-gebruikers op "Gebruikers-LUID = Gebruikers-LUID"
- Voeg Machtigingen toe aan Groepen op "Ontvangers-LUID = Groeps-LUID" (join rechts)

> [!TIP]
> 
> om de analyse te stroomlijnen, verwijdert u de groepsregel Alle gebruikers of bewerkt u de regel om machtigingen te verwijderen.

Zie [Data aggregeren, er een join van maken of ze verenigen](https://help.tableau.com/current/prep/nl-nl/prep_combine.htm) in de Help van Tableau Prep voor meer informatie.

## Dataschema

In de volgende tabel worden de velden weergegeven die deel uitmaken van de databron Machtigingen. Elke rij met data komt overeen met een combinatie van gebruiker, inhoudsitem en machtigingsmogelijkheid.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>Map</th><th>Veldnaam</th><th>Type</th><th>Beschrijving</th></tr><tr><td rowspan="3">Capabilities</td><td>Capability Type</td><td>Tekenreeks</td><td>De mogelijkheid om een bepaalde actie op het item uit te voeren. Tot de opties behoren onder andere weergeven, filteren, downloaden of verwijderen en deze zijn uniek voor het itemtype. Deze waarde is null voor inhoudsitems in een vergrendeld project.</td></tr><tr><td>Permissions Description</td><td>Tekenreeks</td><td>Een beschrijving van de waarde van de machtiging.</td></tr><tr><td>Permission Value</td><td>Getal</td><td>Een numerieke weergave van de expliciete machtigingen voor een inhoudsitem. Lagere waarden wijzen op prioriteit. Het weigeren van een mogelijkheid aan een groep (8) wordt bijvoorbeeld overschreven door het toestaan van die mogelijkheid aan een gebruiker in de groep (7).</td></tr><tr><td rowspan="3">Grantees</td><td>Grantee LUID</td><td>Tekenreeks</td><td>De LUID van de ontvanger. De gebruikers-LUID of de groeps-LUID. Wordt voornamelijk gebruikt om naar inhoud te verwijzen via de REST API.</td></tr><tr><td>Grantee Name</td><td>Tekenreeks</td><td>De naam van de ontvanger. Het e-mailadres of de groepsnaam van de gebruiker. Deze waarde is null voor inhoudsitems in een vergrendeld project.</td></tr><tr><td>Grantee Type</td><td>Tekenreeks</td><td>Het type van de ontvanger. Hetzij gebruiker, hetzij groep.</td></tr><tr><td rowspan="7">Items</td><td>Controlling Permissions Project Name</td><td>Tekenreeks</td><td>De naam van het project dat de machtigingen voor het geneste project beheert. Voor inhoudsitems in een vergrendeld project identificeert dit veld het project waarvan het item de machtigingen overneemt. Zie <a href="#locked-projects" class="xref">Vergrendelde projecten en overgenomen machtigingen</a> voor meer informatie.</td></tr><tr><td>Item Hyperlink</td><td>Tekenreeks</td><td>Volledige URL naar het item op de site. Handig voor het maken van hyperlinks op een dashboard.</td></tr><tr><td>Item LUID</td><td>Tekenreeks</td><td>De LUID van het item. De LUID is uniek binnen elk itemtype en elke site. Wordt voornamelijk gebruikt om naar inhoud te verwijzen via de REST API.</td></tr><tr><td>Item Name</td><td>Tekenreeks</td><td>Weergavenaam van het item.</td></tr><tr><td>Item Parent Project Name</td><td>Tekenreeks</td><td>De naam van het bovenliggende project van het item.</td></tr><tr><td>Item Type</td><td>Tekenreeks</td><td>Het type inhoudsitem. Zoals een databron, voorbereidingsflow, project of werkmap.</td></tr><tr><td>Top Parent Project Name</td><td>Tekenreeks</td><td>De naam van het meest bovenliggende project van het item.</td></tr><tr><td rowspan="2">Site</td><td>Site LUID</td><td>Tekenreeks</td><td>De LUID van de Tableau Cloud-site. Wordt voornamelijk gebruikt om naar inhoud te verwijzen via de REST API.</td></tr><tr><td>Site Name</td><td>Tekenreeks</td><td>De naam van de Tableau Cloud-site.</td></tr><tr><td rowspan="5">-</td><td>Admin Insights Published At</td><td>Datum-tijd</td><td>Datum en tijd in UTC waarop de databron Beheerdersinzichten voor het laatst is gepubliceerd.</td></tr><tr><td>User Email</td><td>Tekenreeks</td><td>Het e-mailadres van de gebruiker met de expliciete machtiging.</td></tr><tr><td>User LUID</td><td>Tekenreeks</td><td>De LUID van de gebruiker met de expliciete machtiging.</td></tr><tr><td>User Site Role</td><td>Tekenreeks</td><td>De siterol van de gebruiker.</td></tr><tr><td>Has Permission?</td><td>Berekend veld</td><td>Geeft aan of de ontvanger toegang heeft tot een item. Houdt geen rekening met de mogelijkheid Sitebeheerder. Sitebeheerders hebben meer machtigingen dan waar de 'Heeft-machtiging'-formule betrekking op heeft.</td></tr></tbody></table>