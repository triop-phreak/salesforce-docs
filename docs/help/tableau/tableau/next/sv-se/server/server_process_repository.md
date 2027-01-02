---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f8d49cdb5225772a6be2bec3b30691de3e3e194e011d9ff6b11d8e521a86b525
title: Tableau Server-lagringsplats
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server/server_process_repository.md
canonical_url: https://help.tableau.com/v0.0/server/sv-se/server_process_repository.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dc0e10725af3550c47daa9cde0dc31182d60b6c1cc89c9c3e5a5d69aeac26f90
description: Understand the Tableau Server Repository PostgreSQL database.
---
[Hoppa till huvudinnehåll](#main-content)

# Tableau Server-lagringsplats

Tableau Server-lagringsplats en databas som lagrar serverdata. I dessa data ingår bland annat Tableau Server-relaterad information om användare, grupper, grupptilldelningar, behörigheter, projekt, datakällor, arbetsböcker, extraktmetadata och uppdateringsinformation.

Lagringsplats kallas även _PostgreSQL_\-lagringsplats eller -databas.

**Viktigt:** Ändra inte lagringsplatsen direkt. Om du gör det kan Tableau Server sluta fungera. Alla kundändringar av lagringsplatsen gör att installationen inte kan stödjas av Tableau.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Process</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Lagringsplats</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Lagringsplatsens status visas på statussidan. Mer information finns i <a href="https://help.tableau.com/v0.0/server/sv-se/service_viewstatus.htm" class="xref">Visa serverprocesstatus</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Loggning</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Loggar som skapats av lagringsplatsen finns i <code><code>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\</code>pgsql</code>. Mer information finns i <a href="https://help.tableau.com/v0.0/server/sv-se/logs_loc.htm" class="xref">Tableau-serverloggar och lagringsplatser för loggfiler</a>.</td></tr></tbody></table>

## Önskat aktivt centrallager

När du konfigurerar Tableau Server har du möjlighet att ange en nod som den föredragna aktiva lagringsplatsen. När Tableau Server är konfigurerad för reservomkoppling av lagringsplatser är den föredragna aktiva lagringsplatsnoden den som används för den aktiva lagringsplatsen. Detta är ett valfritt steg och om du inte anger en föredragen aktiv lagringsplatsnod väljer Tableau Server den aktiva vid uppstart.

Använd kommandot `tsm configuration set` för att konfigurera alternativet `pgsql.preferred_host` för att ställa in den föredragna aktiva lagringsplatsen:

`tsm configuration set -k pgsql.preferred_host -v "<host_name>"`

**Obs!** `host_name` är skiftlägeskänsligt och måste matcha nodens namn som visas i utmatningen från `tsm status -v`.

Konfigurera en föredragen aktiv lagringsplatsnod om du vill att Tableau Server ska välja en specifik nod vid uppstart. Du kanske vill göra detta om du har en viss server du vill använda för din aktiva lagringsplats (såsom en dator med mer diskutrymme eller minne) eller om du använder anpassade administratörsvyer. Anpassade administratörsvyer har inbäddad anslutningsinformation som hänvisar till lagringsplats som vyerna skapades för. Se [Samla in data med Tableau Server-lagringsplatsen](https://help.tableau.com/v0.0/server/sv-se/perf_collect_server_repo.htm) för mer information om att ansluta till Tableau Server-lagringsplatsen.

## Kommandot failoverrepository

Om reservomkoppling sker och den passiva lagringsplatsen blir den aktiva, så förblir den aktiv tills Tableau Server startas om eller tills du använder kommandot `tsm topology failover-repository` för att växla tillbaka. Ange den lagringsplats som ska vara aktiv eller ange att den önskade aktiva lagringsplatsen (om en sådan har konfigurerats) ska bli aktiv igen. Mer information finns i [tsm topology failover-repository](https://help.tableau.com/v0.0/server/sv-se/cli_topology_tsm.htm#TSMFailoverRepository).

## Andra artiklar i det här avsnittet