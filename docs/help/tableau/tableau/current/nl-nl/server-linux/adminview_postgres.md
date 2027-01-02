---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b8b9acc2187dd7331474243493189448f83fbb225a2c45c0351c567aa3f95d8e
title: Aangepaste beheerweergaven maken
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/adminview_postgres.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/adminview_postgres.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c97de730bebc53676268d34d62ef2f25fa1ff0ab2bd0ad42429c2e52f45cfa9e
description: Build custom administrative views by connecting Tableau Desktop to the Tableau Server repository.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Aangepaste beheerweergaven maken

Naast de vooraf gebouwde beheerweergaven die beschikbaar zijn op de pagina Onderhoud op de Server, kunt u Tableau Desktop gebruiken om uw eigen analyses van serveractiviteit op te vragen en op te bouwen. Om dit te doen, kunt u verbinding maken met en query's opstellen voor weergaven in de Tableau Server-opslagplaats met behulp van een van de twee ingebouwde gebruikers: de 'tableau'- of 'readonly'-gebruiker.

Zie [Data verzamelen met de Tableau Server-opslagplaats](https://help.tableau.com/current/server-linux/nl-nl/perf_collect_server_repo.htm) om verbinding te maken met de Tableau Server-opslagplaats.

- De **Tableau**\-gebruiker: de Tableau-gebruiker heeft toegang tot speciale weergaven en een subset van tabellen in de database van de opslagplaats. Deze weergaven en tabellen worden aangeboden zodat beheerders aangepaste beheerweergaven kunnen maken. Tableau zet zich in om wijzigingen in deze tabellen en weergaven te beperken, zodat aangepaste weergaven die erop zijn gebaseerd niet worden onderbroken.
- De **readonly**\-gebruiker: de readonly-gebruiker heeft toegang tot een groot aantal opslagplaatstabellen met meer data over het servergebruik. Beheerders kunnen deze ook gebruiken om aangepaste beheerweergaven te maken, maar veel van de tabellen zijn voornamelijk bedoeld om de werking van Tableau Server te ondersteunen en kunnen zonder waarschuwing worden gewijzigd of verwijderd. Dit betekent dat weergaven die op basis van deze tabellen zijn gemaakt, kunnen worden onderbroken als de databasestructuur wordt gewijzigd.

Zie de [Tableau Community](https://help.tableau.com/current/server-linux/nl-nl/%3Chttps://community.tableau.com/s/global-search/%40uri#q=custom admin views&t=All&f:content-type-facet=[Community]>) voor voorbeelden van aangepaste beheerweergaven. U kunt ook de tijdelijke werkmap gebruiken die wordt gegenereerd wanneer u de ingebouwde beheerweergaven bekijkt.

Voordat u verbinding kunt maken met een van de ingebouwde gebruikers, moet u toegang tot de Tableau Server-database inschakelen. Daarna kunt u Tableau Desktop gebruiken om verbinding te maken met de database en er query's voor op te stellen als tableau-gebruiker of readonly-gebruiker.

De optie `tsm configuration set` [auditing.enabled](https://help.tableau.com/current/server-linux/nl-nl/cli_configuration-set_tsm.htm#auditing) bepaalt of Tableau Server historische gebruikersactiviteiten en andere informatie in de opslagplaats verzamelt. Deze is standaard ingeschakeld. Houd er rekening mee dat het verzamelen van historische gebeurtenissen invloed heeft op de grootte van het back-upbestand van Tableau Server (.tsbak).

- Alle tabellen `hist_` worden beheerd door de optie `tsm configuration set` [wgserver.audit\_history\_expiration\_days](https://help.tableau.com/current/server-linux/nl-nl/cli_configuration-set_tsm.htm#wgserver), die bepaalt hoeveel dagen aan gebeurtenisgeschiedenis in de opslagplaats worden bewaard en een standaardwaarde van 183 dagen heeft.
- De tabel `_http_requests` schoont tijdens het uitvoeren van [tsm maintenance cleanup](https://help.tableau.com/current/server-linux/nl-nl/cli_maintenance_tsm.htm#cleanup) met de optie `--http-requests-table` alle gegevens op die ouder zijn dan zeven dagen. Zie [Overbodige bestanden verwijderen](https://help.tableau.com/current/server-linux/nl-nl/maintenance_cleanup.htm) voor meer informatie.
- De tabel `_background_tasks` wordt automatisch opgeschoond en bewaart de gegevens van de afgelopen 30 dagen.
- Alle andere tabellen met namen die beginnen met een voorvoegsel '\_' bevatten huidige gegevens.

Zie [Datawoordenboek voor werkgroepdatabase](https://tableau.github.io/tableau-data-dictionary/2023.1/data_dictionary.htm) voor meer informatie over de tabellen in de Tableau Server-opslagplaats.