---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 97f3aac5a5f8925c52affab7e110bfdeb7269884c4b9b8bd50edec52d23af541
title: Databron Groepen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/adminview_insights_groups.md
canonical_url: https://help.tableau.com/current/online/nl-nl/adminview_insights_groups.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ecfa4b1f7a06bc58e1e06ff2272448a05b210688b9bf643a5cc35ca8e02fe973
description: Build custom views from the Groups data source to analyze group membership on your site.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Databron Groepen

De databron Groepen identificeert het groepslidmaatschap van gebruikers op de site. Er is één rij met data voor elke unieke combinatie van groeps- en gebruikerskoppeling. Groepen zonder leden en gebruikers die niet in een groep zitten, worden opgenomen als een rij met data waarbij null-waarden worden weergegeven als 'NULL'.

## Aangepaste weergaven maken

Als u een sitebeheerder bent of iemand aan wie toegang is verleend tot het Beheerdersinzichten-project, hebt u rechtstreeks toegang tot de Beheerdersinzichten-databronnen vanuit Tableau Cloud met webauthoring of via Tableau Desktop om aangepaste weergaven samen te stellen. Zie [Beheerdersinzichten gebruiken om aangepaste weergaven te maken](https://help.tableau.com/current/online/nl-nl/adminview_insights.htm) voor meer informatie over verbinding maken met de databronnen Beheerdersinzichten.

### Voorbeeld: Welke gebruikers bevinden zich in een bepaalde groep?

Maak als volgt een weergave waarin de gebruikers in een groep worden weergegeven.

1. Maak verbinding maken met de databron Groepen.
2. Sleep vanaf het venster Data Groepsnaam naar de container Rijen.
3. (Optioneel) Selecteer in de weergave de groepen die u wilt verkennen en selecteer vervolgens Alleen deze behouden.
4. Sleep vanaf het venster Data E-mailadres van gebruiker naar de container Rijen en plaats deze rechts van het veld Groepsnaam.

## Doe meer met uw data

Met Tableau Prep kunt u groepen samenvoegen met andere Beheerdersinzichten-databronnen op de volgende velden om meer inzicht te krijgen in uw site. Als u data van meerdere Tableau Cloud-sites analyseert, moet u ook een join maken voor "Site-LUID = Site-LUID".

- Maak een join van TS-gebruikers net "Gebruikers-LUID = Gebruikers-LUID"

Zie [Data aggregeren, er een join van maken of ze verenigen](https://help.tableau.com/current/prep/nl-nl/prep_combine.htm) in de Help van Tableau Prep voor meer informatie.

## Dataschema

In de volgende tabel worden de velden weergegeven die deel uitmaken van de databron Groepen. Elke rij met data komt overeen met een unieke combinatie van een groeps- en gebruikerskoppeling.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>Map</th><th>Veldnaam</th><th>Type</th><th>Beschrijving</th></tr><tr><td rowspan="4">Group</td><td>Group Is Licensed On Site</td><td>Booleaanse waarde</td><td>Of Licentie verlenen bij aanmelding al dan niet is ingeschakeld</td></tr><tr><td>Group LUID</td><td>Tekenreeks</td><td>LUID van de groep die aan de gebruiker is gekoppeld. Vooral handig voor het verwijzen naar een groep in de REST API.</td></tr><tr><td>Group Minimum Site Role</td><td>Tekenreeks</td><td>Minimale siterol die bij de groep hoort. Is null als Licentie verlenen bij aanmelding niet is ingeschakeld.</td></tr><tr><td>Group Name</td><td>Tekenreeks</td><td>Naam van de groep</td></tr><tr><td rowspan="2">Site</td><td>Site LUID</td><td>Tekenreeks</td><td>LUID van de site die aan de gebruiker is gekoppeld. Vooral handig voor het verwijzen naar een site in de REST API.</td></tr><tr><td>Site Name</td><td>Tekenreeks</td><td>Naam van de site die aan de gebruiker is gekoppeld</td></tr><tr><td rowspan="2">User</td><td>User Email</td><td>Tekenreeks</td><td><p>E-mailadres dat is gekoppeld aan het account van de gebruiker</p></td></tr><tr><td>User LUID</td><td>Tekenreeks</td><td>LUID van de gebruiker. Vooral handig voor het verwijzen naar gebruikers in de REST API</td></tr><tr><td rowspan="3">-</td><td>Admin Insights Published At</td><td>Datum-tijd</td><td>Datum en tijd in UTC waarop de databron Beheerdersinzichten voor het laatst is gepubliceerd</td></tr><tr><td>Count of Distinct Groups</td><td>Getal</td><td>Aantal unieke groepen op de site</td></tr><tr><td>Count of Distinct Users</td><td>Getal</td><td>Uniek aantal gebruikers op de site</td></tr></tbody></table>