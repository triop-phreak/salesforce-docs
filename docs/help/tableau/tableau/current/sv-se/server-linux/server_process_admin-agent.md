---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 77523983eca17a279dbe48d64c0e162e1adec0f3b73a04fb4722c08fbf02d458
title: Tableau Server Administration Agent
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/server_process_admin-agent.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/server_process_admin-agent.htm
source_site: help.tableau.com
content_type: documentation
content_hash: eb359cf777221842d35bba9f89fe6af5ebf484608ccf3d4cc96d7aae278902ca
description: Understand the Tableau Server Administration Agent process.
---
[Hoppa till huvudinnehåll](#main-content)

# Tableau Server Administration Agent

Administration Agent övervakar Coordination Service för att identifiera ändringar i konfiguration eller topologi och leverera nya konfigurationer till varje tjänst (konfiguration) eller distribuera nya tjänster och ta bort gamla (topologi). Administration Agent kontrollerar också status för var och en av tjänsterna och rapporterar tillbaka till Coordination Service. Den här processen konfigureras automatiskt på varje nod i klustret under installationen – ingen uttrycklig konfiguration vare sig krävs eller är möjlig.

Administration Agent kan även kallas för _TSM Administration Agent._

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Process</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Administration Agent</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Status för processen  Administration Agent visas inte på statussidan. Använd TSM CLI för att visa statusen. Mer information finns i <a href="https://help.tableau.com/current/server-linux/sv-se/service_viewstatus.htm" class="xref">Visa serverprocesstatus</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Loggning</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Loggar som genererats av processen  Administration Agent finns i <code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code><code>tabadminagent</code>. Mer information finns i <a href="https://help.tableau.com/current/server-linux/sv-se/logs_loc.htm" class="xref">Tableau-serverloggar och lagringsplatser för loggfiler</a>.</td></tr></tbody></table>

Vad händer om en Administration Agent-process misslyckas? Alla andra Tableau Server-processer som körs på samma nod kommer att visas som ”otillgängliga” på TSM-statussidan. Tableau Server kommer att fortsätta fungera som förväntat men du kommer inte att kunna utföra konfigurations-/topologiändringar på klustret. Misslyckade Administration Agent-processer startar automatiskt om så länge själva datorn är felfri i övrigt. Om Administration Agent inte startar på noden kan du försöka starta tjänsten manuellt genom att köra följande kommando:

`sudo su -l tableau`

`systemctl --user start tabadminagent_0`