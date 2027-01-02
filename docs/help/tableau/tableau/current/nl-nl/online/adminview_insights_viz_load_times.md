---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 550d7bbf6e013640e774be85114cac2a91eb5415ff0a0b96213487d559b693ff
title: Databron Visualisatie van laadtijden
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/adminview_insights_viz_load_times.md
canonical_url: https://help.tableau.com/current/online/nl-nl/adminview_insights_viz_load_times.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 491a08ec6ce735f13ad246b7b668f859fadc81990936e26a7c9b44ce855112a9
description: Build custom views from the Viz Load Times data source to analyze how long site views take to load.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Databron Visualisatie van laadtijden

Visualisatie van laadtijden bevat de laadtijdinformatie voor weergaven op uw site, zodat auteurs van inhoud meer inzicht krijgen in de gebruikerservaring bij het laden van weergaven.

## Aangepaste weergaven maken

Als u een sitebeheerder bent of iemand aan wie toegang is verleend tot het Beheerdersinzichten-project, hebt u rechtstreeks toegang tot de Beheerdersinzichten-databronnen vanuit Tableau Cloud met webauthoring of via Tableau Desktop om aangepaste weergaven samen te stellen. Zie [Beheerdersinzichten gebruiken om aangepaste weergaven te maken](https://help.tableau.com/current/online/nl-nl/adminview_insights.htm) voor meer informatie over verbinding maken met de databronnen Beheerdersinzichten.

### Voorbeeld: Bij welke weergaven duurt het laden het langst?

Maak aan de hand van de volgende stappen een weergave die laadtijden weergeeft, zodat u kunt bepalen welke weergaven het langst nodig hebben om te laden.

1. Maak verbinding met de databron Visualisatie van laadtijden.
2. Sleep vanuit het deelvenster Data de optie Itemnaam naar de container Rijen en de optie Duur naar de container Kolommen.
3. Sleep vanuit het deelvenster Data de optie Statuscodetype naar de container Filters en schakel het selectievakje Gelukt in.
4. Klik in de container Kolommen met de rechtermuisknop op Dimensies en selecteer Meetwaarde (aantal) > Mediaan.

## Doe meer met uw data

Met Tableau Prep kunt u een join maken van Visualisatie van laadtijden met andere Beheerdersinzichten-databronnen op de volgende velden om meer inzicht te krijgen in uw site. Als u data van meerdere Tableau Cloud-sites analyseert, moet u ook een join maken voor "Site-LUID = Site-LUID".

- Maak een join van Visualisatie van laadtijden met TS-gebeurtenissen en Site-inhoud voor "Opslagplaats-URL van item = Opslagplaats-URL van item"
- Maak een join van Visualisatie van laadtijden met TS-gebeurtenissen en Site-inhoud voor "Itemtype = Itemtype"

Zie [Data aggregeren, er een join van maken of ze verenigen](https://help.tableau.com/current/prep/nl-nl/prep_combine.htm) in de Help van Tableau Prep voor meer informatie.

## Dataschema

In de volgende tabel worden de velden weergegeven die deel uitmaken van de databron Visualisatie van laadtijden. Elke rij met data komt overeen met een verzoek om een inhoudsitem en de laadduur, gemeten in seconden.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>Map</th><th>Veldnaam</th><th>Type</th><th>Beschrijving</th></tr><tr><td rowspan="6">Item</td><td>Item Hyperlink</td><td>Tekenreeks</td><td>Volledige URL van het item op de site</td></tr><tr><td>Item Luid</td><td>Tekenreeks</td><td>LUID van het item (databron of weergave) dat is opgevraagd.</td></tr><tr><td>Item Name</td><td>Tekenreeks</td><td>Weergavenaam van het item</td></tr><tr><td>Item Owner Email</td><td>Tekenreeks</td><td>E-mailadres van de eigenaar van het item</td></tr><tr><td>Item Repository URL</td><td>Tekenreeks</td><td>Een unieke naam voor het item (databron of weergave) waarop de aanvraag betrekking heeft, afgeleid van de ASCII-tekens in de naam die kunnen worden gebruikt in URL's om ernaar te verwijzen.</td></tr><tr><td>Item Type</td><td>Tekenreeks</td><td>Het type item, ofwel een databron of een weergave.</td></tr><tr><td rowspan="2">Project</td><td>Project Name</td><td>Tekenreeks</td><td><p>De naam van het project dat het item bevat</p></td></tr><tr><td>Project Owner User Name</td><td>Tekenreeks</td><td>E-mailadres van de eigenaar van het project</td></tr><tr><td rowspan="7">Request</td><td>HTTP Request URI</td><td>Tekenreeks</td><td>De URI van het verzoek</td></tr><tr><td>HTTP User Agent</td><td>Tekenreeks</td><td>De agent-tekenreeks die door de client is geleverd</td></tr><tr><td>Request ID</td><td>Tekenreeks</td><td>Primaire sleutel voor het verzoek</td></tr><tr><td>Request Time</td><td>Datum-tijd</td><td>De datum en tijd waarop het verzoek is gestart, in UTC.</td></tr><tr><td>Request Time (local)</td><td>Datum-tijd</td><td>De datum en tijd waarop het verzoek is gestart, aangepast met de parameter Tijdzone.</td></tr><tr><td>Status Code</td><td>Getal</td><td>De status die is geretourneerd naar de client</td></tr><tr><td>Status Code Type</td><td>Tekenreeks</td><td>Het type statuscode. De waarde 1 = Informatief antwoord, 2 = Gelukt, 3 = Omleiding, 4 = Clientfout en 5 = Serverfout.</td></tr><tr><td rowspan="2">Workbook</td><td>Workbook Name</td><td>Tekenreeks</td><td>Voor weergaven: de naam van de bovenliggende werkmap die het gewenste item bevat.</td></tr><tr><td>Workbook Owner User Name</td><td>Tekenreeks</td><td>Voor weergaven: het e-mailadres van de eigenaar van de bovenliggende werkmap die het gewenste item bevat.</td></tr><tr><td rowspan="2">-</td><td>Admin Insights Published At</td><td>Datum-tijd</td><td>Datum en tijd in UTC waarop de databron Beheerdersinzichten voor het laatst is gepubliceerd</td></tr><tr><td>Timezone</td><td>Tekenreeks</td><td>Geeft de tijdzone op waarin de datums worden weergegeven. Dit veld vertegenwoordigt een geheel getal dat wordt gebruikt om het aantal uren te bepalen dat moet worden verschoven ten opzichte van UTC. Er wordt geen rekening gehouden met de zomertijd.</td></tr></tbody></table>