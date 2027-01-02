---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cddbe6d96b6f1a79ebd7f3760dbf095e72e02f2dac436626d691cda08d6610d2
title: Tableau Server-opslagplaats
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/server_process_repository.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/server_process_repository.htm
source_site: help.tableau.com
content_type: documentation
content_hash: caf6a7c0d2d08399f4c8d39511bb1a18cde1201c6c702b3d8824100a42175e00
description: Understand the Tableau Server Repository PostgreSQL database.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Server-opslagplaats

Tableau Server-Repository is een-database die serverdata opslaat. Deze data bevatten informatie over Tableau Server met betrekking tot de gebruikers, groepen en groepstoewijzingen, machtigingen, projecten, databronnen, werkmappen en metadata en vernieuwingsinformatie van extracten.

De Repository wordt ook wel de _PostgreSQL_\-opslagplaats of -database genoemd.

**Belangrijk:** Wijzig de opslagplaats niet rechtstreeks. Dit kan Tableau Server onbruikbaar maken. Eventuele wijzigingen die de klant aanbrengt in de opslagplaats zorgen ervoor dat uw installatie niet meer wordt ondersteund door Tableau.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Proces</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Opslagplaats</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Status van de opslagplaats is zichtbaar op de statuspagina. Zie <a href="https://help.tableau.com/current/server-linux/nl-nl/service_viewstatus.htm" class="xref">Serverprocesstatus weergeven</a> voor meer informatie.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Loggen</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Logboeken gegenereerd door de opslagplaats bevinden zich in <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>pgsql</code>. Zie <a href="https://help.tableau.com/current/server-linux/nl-nl/logs_loc.htm" class="xref">Tableau Server-logboeken en locaties van logboekbestanden</a> voor meer informatie.</td></tr></tbody></table>

## Gewenste actieve opslagplaats

Wanneer u Tableau Server configureert, hebt u de mogelijkheid om een knooppunt op te geven als de gewenste actieve opslagplaats. Wanneer Tableau Server is geconfigureerd voor failover voor opslagplaats, is het knooppunt voor de gewenste actieve opslagplaats het knooppunt dat voor de actieve repository wordt gebruikt. Dit is een optionele stap. Als u geen knooppunt voor de gewenste actieve opslagplaats opgeeft, selecteert Tableau Server bij het opstarten het knooppunt voor de actieve opslagplaats.

Om de gewenste actieve opslagplaats te configureren, gebruikt u de opdracht `tsm configuration set` om de optie `pgsql.preferred_host` te configureren:

`tsm configuration set -k pgsql.preferred_host -v "<host_name>"`

**Opmerking:** De `host_name` is hoofdlettergevoelig en moet overeenkomen met de knooppuntnaam die in de uitvoer van `tsm status -v` wordt weergegeven.

Configureer een knooppunt voor de gewenste actieve opslagplaats als u wilt dat Tableau Server bij het opstarten een specifiek knooppunt selecteert. Dit kan handig zijn als u een specifieke server wilt gebruiken voor uw actieve opslagplaats (bijvoorbeeld een computer met meer schijfruimte of geheugen) of als u aangepaste beheerweergaven gebruikt. Aangepaste beheerweergaven bevatten ingesloten verbindingsinformatie die verwijst naar de opslagplaats waarvoor u de weergaven hebt gemaakt. Zie [Data verzamelen met de Tableau Server-opslagplaats](https://help.tableau.com/current/server-linux/nl-nl/perf_collect_server_repo.htm) voor meer informatie over verbinding maken met de Tableau Server-opslagplaats.

## De opdracht failover-opslagplaats

Als er een failover optreedt en uw passieve opslagplaats de actieve opslagplaats wordt, blijft dit de actieve opslagplaats totdat Tableau Server opnieuw wordt opgestart of u de opdracht `tsm topology failover-repository` gebruikt om de opslagplaats terug te zetten. Geef op welke opslagplaats de actieve moet zijn, of geef aan dat de actieve opslagplaats (indien geconfigureerd) van uw voorkeur weer actief moet worden gemaakt. Zie [tsm topology failover-repository](https://help.tableau.com/current/server-linux/nl-nl/cli_topology_tsm.htm#TSMFailoverRepository) voor meer informatie.

## Andere artikelen in deze sectie