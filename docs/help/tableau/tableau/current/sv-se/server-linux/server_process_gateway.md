---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 67ed681380f32abaee4e1c45cbdbbb75e7696107eeee5942bdebd01ae46683f9
title: Tableau Server-gatewayprocess
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/server_process_gateway.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/server_process_gateway.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 895dedda2c2c11bec4ccc03baa87cbd9cbfba0d284c5abf994ac2660ccc50814
description: Understand the Tableau Server Gateway process based on Apache web server.
---
[Hoppa till huvudinnehåll](#main-content)

# Tableau Server-gatewayprocess

Tableau Server-gatewayprocessen är en Apache-webbserverkomponent (`httpd.exe`).Processens roll är att hantera förfrågningar till servern från alla klienter – Tableau Desktop, mobilenheter, en proxy, en belastningsutjämnare osv.

Servern kör en enda instans av gatewayprocessen. Du kan inte köra mer än en per dator.Gatewayprocessen krävs på alla noder med en VizQL Server- eller Vizportal-instans.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Process</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Gateway</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Statusen för Gateway visas på statussidan.Mer information finns i <a href="https://help.tableau.com/current/server-linux/sv-se/service_viewstatus.htm" class="xref">Visa serverprocesstatus</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Loggning</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Loggar som skapats av lagringsplatsen finns i <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>httpd</code>.Mer information finns i <a href="https://help.tableau.com/current/server-linux/sv-se/logs_loc.htm" class="xref">Tableau-serverloggar och lagringsplatser för loggfiler</a>.</td></tr></tbody></table>

## Porttilldelning

Som standard lyssnar gatewayprocessen efter förfrågningar på port 80 (för HTTP-förfrågningar) och 443 (för SSL-förfrågningar).När du installerar Tableau Server på en dator ser en del av serverkonfigurationen till att porten är öppen i datorns brandvägg.Om datorn kör en annan process som kräver port 80 för HTTP kan du ändra porttilldelningen för gatewayprocessen under installationen.(Du kan inte ändra SSL-/HTTPS-porten.)

![Standardnumret för gatewayporten är 80.](/tableau/current/sv-se/server-linux/sv-se/Img/config_setup_gw.png)

Om du behöver ställa in HTTP-porten efter installationen kör du följande TSM-kommando där _nod_ är nodnumret (till exempel `node1`) och _nn_ är det nya portnumret:

tsm topology set-ports --node-name _node_ --port-name gateway:primary --port-value _nn_

Om du kör Tableau Server med en omvänd proxyserver måste du konfigurera andra port- och värdrelaterade inställningar på Tableau Server.Läs mer i [Konfigurera proxyservrar och belastningsutjämnare för Tableau Server](https://help.tableau.com/current/server-linux/sv-se/proxy.htm).

## Loggfiler för gatewayprocessen

Gatewayprocessen skapar två uppsättningar loggfiler:

- Aktivitetsloggar.Namnet på de här loggfilerna har formatet `access._yy_mm_dd_hh_mm_ss_.log.`
- Felloggar.Alla fel loggas i en enda fil med namnet `error.log`.

Mer information finns i [Ögonblicksbilder av loggfiler (arkivloggar)](https://help.tableau.com/current/server-linux/sv-se/logs_archive.htm).

## Gatewayprocesser i ett kluster

Om din servermiljö är fördelad på flera datorer kan du köra en enda gatewayprocess på varje nod i klustret.Det vanligaste scenariot för att köra en gatewayprocess på flera datorer i klustret är att du har en belastningsutjämnare framför klustret.I det här scenariot fördelar belastningsutjämnaren förfrågningar till en gateway i klustret.Om du behöver stänga av en nod (till exempel för att utföra underhåll på den noden) kan du inaktivera belastningsutjämningens dirigering till den datorn.När underhållet är slutfört kan du återaktivera noden på belastningsutjämnaren.

Du måste köra en gatewayprocess på minst en dator i klustret.Om du tar bort gatewayprocessen från den primära servern måste du se till att en annan dator i klustret kör gatewayprocessen.Du måste också se till att datorn kan nås av klienter.

En instans av gatewayprocessen krävs på någon nod som är konfigurerad för en av dessa processer eller tjänster: VizQL Server, Vizportal eller Tableau Prep Flow Authoring.

Om Tableau Server är konfigurerad att använda SSL måste du se till att certifikatet för SSL-stöd finns på samma plats på varje dator i klustret där gatewayprocessen körs.Mer information om att använda SSL finns i [Konfigurera SSL för extern HTTP-trafik till och från Tableau Server](https://help.tableau.com/current/server-linux/sv-se/ssl_config.htm).

Om serverinstallationen använder en anpassad logotyp måste även logotypen finnas på samma plats på varje dator som kör gatewayprocessen.

Om du behöver ändra det portnummer som gatewayprocessen lyssnar på (som förklarats tidigare) kan du använda konfigurationsdialogrutan eller köra följande kommando för varje arbetsdator som kör gatewayprocessen:

tsm topology set-ports --node-name _node_ --port-name gateway:primary --port-value _nn_

## Ytterligare information

[Konfigurera proxyservrar och belastningsutjämnare för Tableau Server](https://help.tableau.com/current/server-linux/sv-se/proxy.htm)

[Lägga till en belastningsutjämnare](https://help.tableau.com/current/server-linux/sv-se/distrib_lb.htm)