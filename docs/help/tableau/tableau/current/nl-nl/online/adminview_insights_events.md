---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 66c161ccf7a3d3374327ffbdfd3425078ead5a9672968611f7d3c9fb22ac9212
title: Databron TS-gebeurtenissen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/adminview_insights_events.md
canonical_url: https://help.tableau.com/current/online/nl-nl/adminview_insights_events.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 543d3a760198422e2722687274c4edf807862e2ad5d6dc2391924251ef59da41
description: Build custom views from the TS Events audit data source covering sign-in, publishing, and view access.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Databron TS-gebeurtenissen

TS-gebeurtenissen functioneert als een primaire auditdatabron. Deze databron bevat data over de verschillende gebeurtenissen die op uw site plaatsvinden, waaronder aanmeldingen, publicaties en geopende weergaven.

## Aangepaste weergaven maken

Als u een sitebeheerder bent of iemand aan wie toegang is verleend tot het Beheerdersinzichten-project, hebt u rechtstreeks toegang tot de Beheerdersinzichten-databronnen vanuit Tableau Cloud met webauthoring of via Tableau Desktop om aangepaste weergaven samen te stellen. Zie [Beheerdersinzichten gebruiken om aangepaste weergaven te maken](https://help.tableau.com/current/online/nl-nl/adminview_insights.htm) voor meer informatie over verbinding maken met de databronnen Beheerdersinzichten.

### Voorbeeld: Wat zijn de meest populaire weergaven?

Gebruik de volgende stappen om een weergave te maken die de populairste weergaven op de site weergeeft.

1. Maak verbinding met de databron TS-gebeurtenissen.
2. Sleep vanaf het venster Data Item Name naar de container Rijen en Aantal gebeurtenissen naar de container Kolommen.
3. Sleep vanaf het venster Data Item Type naar de container Filters en schakel het selectievakje Weergave in.

## Doe meer met uw data

Met Tableau Prep kunt u TS Events koppelen aan andere Beheerdersinzichten-databronnen op de volgende velden om meer inzicht te krijgen in uw site. Als u data van meerdere Tableau Cloud-sites analyseert, moet u ook een join maken voor "Site-LUID = Site-LUID".

- Maak een join van TS-gebeurtenissen met TS-gebruikers op "Gebruikers-ID actor = Gebruikers-ID"
- Maak een join van TS-gebeurtenissen met Site-inhoud op "Item-ID = Item-ID" en "Item Type = Item Type"

Zie [Data aggregeren, er een join van maken of ze verenigen](https://help.tableau.com/current/prep/nl-nl/prep_combine.htm) in de Help van Tableau Prep voor meer informatie.

## Dataschema

In de volgende tabel worden de velden weergegeven die deel uitmaken van de databron TS Events. Elke rij met data correleert met één gebeurtenis die plaatsvindt op de Tableau Cloud-site.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>Map</th><th>Veldnaam</th><th>Type</th><th>Beschrijving</th></tr><tr><td rowspan="5">Who Acted</td><td>Actor License Role</td><td>Tekenreeks</td><td>De licentierol voor de gebruiker die de gebeurtenis heeft geïnitieerd, dat wil zeggen Creator, Explorer of Viewer.</td></tr><tr><td>Actor Site Role</td><td>Tekenreeks</td><td>De siterol van de gebruiker die de gebeurtenis heeft geïnitieerd</td></tr><tr><td>Actor User Id</td><td>Getal</td><td>De gebruikers-id van de gebruiker die de gebeurtenis heeft geïnitieerd.</td></tr><tr><td>Actor User Name</td><td>Tekenreeks</td><td>Het e-mailadres van de gebruiker die de gebeurtenis heeft geïnitieerd</td></tr><tr><td>Target User Id</td><td>Getal</td><td>De gebruikers-ID van de gebruiker die het doel was van de gebeurtenis.</td></tr><tr><td rowspan="14">What Was Acted Upon</td><td>Historical Item Name</td><td>Tekenreeks</td><td>De naam van de databron of werkmap waarvoor de gebeurtenis is uitgevoerd, op het moment dat de gebeurtenis werd uitgevoerd.</td></tr><tr><td>Historical Item Repository Url</td><td>Tekenreeks</td><td><p>Een uniek pad in URL-stijl naar de databron, werkmap of weergave waarvoor de gebeurtenis is uitgevoerd.</p><p>Met deze waarde behoudt u het historische pad van een item op het moment waarop de gebeurtenis werd uitgevoerd.</p></td></tr><tr><td>Historical Project Name</td><td>Tekenreeks</td><td>De naam van het project waarbinnen de gebeurtenis plaatsvond en die gold ten tijde van de gebeurtenis.</td></tr><tr><td>Item Id</td><td>Getal</td><td>De ID van de databron, werkmap of weergave waarvoor de gebeurtenis is uitgevoerd.</td></tr><tr><td>Item LUID</td><td>Tekenreeks</td><td>De LUID van de databron, werkmap of weergave waarvoor de gebeurtenissen zijn uitgevoerd.</td></tr><tr><td>Item Type</td><td>Tekenreeks</td><td>Als de gebeurtenis is uitgevoerd voor inhoud, is de waarde Databron, Werkmap of Weergave. Het itemtype is NULL als de gebeurtenis niet is uitgevoerd voor inhoud.</td></tr><tr><td>Item Name</td><td>Tekenreeks</td><td><p>Weergavenaam van het item dat in het abonnement is opgenomen.</p><p>De huidige naam van de databron of werkmap waarvoor de gebeurtenis is uitgevoerd.</p></td></tr><tr><td>Item Owner Email</td><td>Tekenreeks</td><td><p>Het e-mailadres van de eigenaar van het item.</p><p>Het e-mailadres van de gebruiker die momenteel eigenaar is van de weergave, databron of werkmap waarvoor de gebeurtenis is uitgevoerd.</p></td></tr><tr><td>Item Owner Id</td><td>Getal</td><td>De ID van de gebruiker die momenteel eigenaar is van de weergave, databron of werkmap waarvoor de gebeurtenis is uitgevoerd.</td></tr><tr><td>Item Repository Url</td><td>Tekenreeks</td><td><p>Een uniek pad in URL-stijl naar de databron, werkmap of weergave waarvoor de gebeurtenis is uitgevoerd.</p><p>Deze waarde beschrijft het HUIDIGE pad waar een item beschikbaar is. De waarde is NULL als de gebeurtenis niet is uitgevoerd voor een van de drie hierboven genoemde items, of als het item inmiddels is verwijderd.</p></td></tr><tr><td>Project Name</td><td>Tekenreeks</td><td>De huidige naam van het project waarin de gebeurtenis plaatsvond, als het werd uitgevoerd voor inhoud.</td></tr><tr><td>Site Luid</td><td>Tekenreeks</td><td>De Luid van de site waar de gebeurtenis plaatsvond</td></tr><tr><td>Site Name</td><td>Tekenreeks</td><td>De naam van de site waar de gebeurtenis plaatsvond</td></tr><tr><td>Workbook Name</td><td>Tekenreeks</td><td>De naam van de werkmap waarvoor de gebeurtenis is uitgevoerd, op het moment dat de gebeurtenis werd uitgevoerd.</td></tr><tr><td rowspan="5">What Action Was Taken</td><td>Event Date</td><td>Datum-tijd</td><td>De datum en tijd waarop de desbetreffende gebeurtenis plaatsvond, in UTC.</td></tr><tr><td>Event Date (local)</td><td>Datum-tijd</td><td><p>De datum en tijd waarop de desbetreffende gebeurtenis plaatsvond, aangepast met de door u ingestelde parameter Tijdzone.</p><p><b>Opmerking:</b> Voor oudere data is deze eenvoudige aanpassing niet nauwkeurig als uw tijdzone zomertijd hanteert.</p></td></tr><tr><td>Event Id</td><td>Getal</td><td>Unieke identificatiecode voor de gebeurtenis.</td></tr><tr><td>Event Name</td><td>Tekenreeks</td><td>De naam van de specifieke gebeurtenis die heeft plaatsgevonden.</td></tr><tr><td>Event Type</td><td>Tekenreeks</td><td>Gebeurtenissen worden gegroepeerd in actietypen, zoals Maken, Openen, Bijwerken en Verwijderen.</td></tr><tr><td rowspan="3">-</td><td>Admin Insights Published At</td><td>Datum-tijd</td><td>Datum en tijd in UTC waarop de databron Beheerdersinzichten voor het laatst is gepubliceerd</td></tr><tr><td>Count of Distinct Actors</td><td>Berekend veld</td><td>Meetwaarde voor het aantal unieke actors (gebruikers die de gebeurtenissen initiëren).</td></tr><tr><td>Number of Events</td><td>Berekend veld</td><td>Meetwaarde die het totale aantal gebeurtenissen weergeeft</td></tr></tbody></table>