---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 69d029cd453a807d071d8360dd620cdca7391964299271713af99ea46c143ec8
title: Tableau Server Administration Controller
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/server_process_tsm-admin-controller.md
canonical_url: https://help.tableau.com/current/server/sv-se/server_process_tsm-admin-controller.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1a77b674937d1212d45ba7c2cc9db7aff6a2066ed8009adc1ab80a28c524cb0b
description: Understand and manage the Tableau Server Administration Controller (TSM Controller).
---
[Hoppa till huvudinnehåll](#main-content)

# Tableau Server Administration Controller

Administrationsstyrenheten är värd för TSM REST API för att konfigurera och hantera din Tableau Server-driftsättning. Det kan bara finnas en enda instans av administrationsstyrenheten i hela klustret.

Den här processen konfigureras automatiskt på den ursprungliga noden i klustret under installationen – det behövs ingen särskild konfiguration.

Administrationsstyrenheten kallas även _TSM-styrenhet_ och _TSM-administrationsstyrenhet_.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Process</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Administration Controller</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Statusen för processen  Administration Controller visas på statussidan som <span class="uicontrol">TSM-styrenhet</span>. Mer information finns i <a href="https://help.tableau.com/current/server/sv-se/service_viewstatus.htm" class="xref">Visa serverprocesstatus</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Loggning</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Loggar som genereras av processen  Administration Controller finns i <code><code>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\</code>tabadmincontroller</code>. Mer information finns i <a href="https://help.tableau.com/current/server/sv-se/logs_loc.htm" class="xref">Tableau-serverloggar och lagringsplatser för loggfiler</a>.</td></tr></tbody></table>

## Vad händer när processen för administrationsstyrenheten slutar fungera?

Om det blir fel på administrationsstyrenheten bör Tableau Server-klustret fortsätta att fungera, men tsm-kommandon och TSM-webbgränssnittet kommer inte vara tillgängliga. Du kommer inte att kunna göra några ändringar eller uppdateringar av konfigurationen eller topologin förrän administrationsstyrenheten är igång igen. Precis som andra TSM-tjänster startas administrationsstyrenheten automatiskt om den stoppas eller ett fel uppstår.

Om administrationsstyrenheten inte startar på noden kan du försöka starta tjänsten manuellt genom att köra följande kommando:

`sc start tabadmincontroller_0`

## Flytta administrationsstyrenheten

Om fel uppstår på den ursprungliga noden måste du flytta administrationsstyrenheten och licensieringstjänsten till en annan nod så att Tableau Server kan fortsätta att fungera. Mer information om hur detta går till finns i [Återställa från ett fel på den ursprungliga noden](https://help.tableau.com/current/server/sv-se/distrib_ha_init_node_fail.htm).

## Starta om administrationsstyrenheten

Starta om TSM- administrationsstyrenheten:

`net stop tabadmincontroller_0`

`net start tabadmincontroller_0`

**Obs!** Du måste köra de här kommandona som administratör från en kommandotolk. Beroende på hur din dator har konfigurerats kan du behöva köra dem i mappen `C:\Windows\System32`.

**Obs!** Det kan ta några minuter för tabadmincontroller att starta om. Om du försöker tillämpa väntande ändringar i nästa steg innan styrenheten har startats om helt och hållet, kan TSM inte ansluta till styrenheten. Du kan verifiera att styrenheten körs med kommandot `tsm status -v`. Tableau Server-administrationsstyrenheten ska anges som ”körs”.