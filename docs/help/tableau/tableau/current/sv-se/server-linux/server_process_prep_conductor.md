---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0870572b3c1f082a070e816b252aae7a25c9e85fa82041667e499ad7da5d3eea
title: Tableau Prep Conductor
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/server_process_prep_conductor.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/server_process_prep_conductor.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 39d68ff43eff6165e62c611417ba2b749cfc7d6a97cc3a09efbc1fb70df99dbb
description: Understand the Tableau Prep Conductor process that runs flows.
---
[Hoppa till huvudinnehåll](#main-content)

# Tableau Prep Conductor

Tableau Prep Conductor-processen kör och bearbetat flöden för inhämtning av datakatalogen. Den nyttjar schemaläggnings- och spårningsfunktionen i Tableau Server så att du kan automatisera körning av flöden för att uppdatera flödesutdata. Från och med version 2020.4 krävs Data Management endast för att schemalägga flöden som ska köras i Tableau Server. Du hittar mer information i [Tableau Prep Conductor](https://help.tableau.com/current/server-linux/sv-se/prep_publishserver_overview.htm).

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Process</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Tableau Prep Conductor</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Statusen för processen Tableau Prep Conductor visas på statussidan. Mer information finns i <a href="https://help.tableau.com/current/server-linux/sv-se/service_viewstatus.htm" class="xref">Visa serverprocesstatus</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Loggning</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Loggar som genereras av processen Tableau Prep Conductor finns i <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>flowprocessor</code>. Mer information finns i <a href="https://help.tableau.com/current/server-linux/sv-se/logs_loc.htm" class="xref">Tableau-serverloggar och lagringsplatser för loggfiler</a>.</td></tr></tbody></table>

Följande komponenter används för att köra flöden med Tableau Prep Conductor:

- **Bakgrundsprocessor:** Processer i Bakgrundsprocessorn används för att köra flöden i Tableau Prep Conductor. Bakgrundsprocessorn har en enkel tråd, vilket innebär att varje processinstans som körs på noderna går att köra ett flöde i taget. Om du lägger till flera bakgrundsprocessorer för noden går det att utöka antalet flöden som kan köras parallellt på den noden. Processerna i Bakgrundsprocessorn kan utgöra upp till hälften av nodens fysiska kärnor.
- **Kopplingar:** I Prep Conductor används Tableau-datakopplingar med stöd för att ansluta till data. I [Kopplingar som stöds](https://www.tableau.com/sv-se/products/techspecs) finns en lista över de kopplingar som stöds.
- **Datamotor:** De dataändringar eller omvandlingssteg som utförs i flödet som inte går att vidarebefordra till den underliggande datakällan bearbetas med datamotorsprocessen. SQL Server saknar t.ex. inbyggt stöd för reguljära uttryck. Det går att ange reguljära uttrycksberäkningar med Tableau Prep vid anslutning till SQL Server. Tableau Prep Conductor omfattar en datamotor som tillfälligt överför data och sedan utför reguljära uttryck.

## Rekommendationer för prestanda och skala

- **Isolera flöden för separata noder:** Om du kör Tableau Prep Conductor på separata noder isoleras flödena från andra Tableau-arbetsflöden. Vi rekommenderar detta starkt eftersom Prep-flöden är CPU- och RAM-intensiva.
- **Hantera flödesscheman:** Skapa flödesscheman för att styra hur flödena körs. Med dessa scheman kan du styra när flöden ska köras och hur ofta, prioriteringar i schemat och om objekten ska köras seriellt eller parallellt.
- **Lägg till resurser:** Vi rekommenderar att du skalar upp din Tableau Prep Conductor-miljö till åtta fysiska kärnboxar per nod som kör upp till fyra bakgrundsprocessorer på varje. Vi rekommenderar att du lägger till fler noder i servermiljön om du behöver fler resurser.

Det går att övervaka användaraktivitet och flödesprestanda i de administrativa vyerna. Mer information finns i [Övervaka flödets status och prestanda](https://help.tableau.com/current/server-linux/sv-se/prep_conductor_monitor_flow.htm).

## Topologi och konfiguration

Som standard aktiveras Tableau Prep Conductor automatiskt på en nod där bakgrundsprocessorn är aktiverad. Om nodrollen är inställd på att exkludera flöden installeras inte Tableau Prep Conductor på den noden. Mer information finns i [Hantera arbetsbelastning via nodroller](https://help.tableau.com/current/server-linux/sv-se/server_node_roles.htm).

Vi rekommenderar att du aktivera Tableau Prep Conductor på dedikerade noder för att köra flöden. Mer information finns i följande avsnitt:

- Se [Steg 1 (ny installation): Installera Tableau Server med Tableau Prep Conductor](https://help.tableau.com/current/server-linux/sv-se/prep_conductor_new_install.htm) för nya Tableau Server-installationer.
- Se [Steg 1 (befintlig installation): Aktivera Tableau Prep Conductor](https://help.tableau.com/current/server-linux/sv-se/prep_conductor_add_to_existing_install.htm) för aktivering av Tableau Prep Conductor i befintlig Tableau Server-installation.