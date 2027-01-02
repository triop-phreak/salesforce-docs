---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c8b94ce8bdb7a4cd99bf07a8d27a76b75b01aa734adb1f4218554c1b6718e5c5
title: SAML-tjänst för Tableau Server
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/server_process_saml-service.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/server_process_saml-service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fa875b0df048a374c7937998619ffff36b725a587c0b9a174b7624c73de6d453
description: Understand the Tableau Server SAML Service for site-specific SAML.
---
[Hoppa till huvudinnehåll](#main-content)

# SAML-tjänst för Tableau Server

Tableau Server-installationer som har platsspecifik SAML aktiverat kommer att ha en SAML Service-instans som körs på varje nod som är konfigurerad med applikationsservern. Den här tjänsten konfigureras automatiskt när platsspecifik SAML har aktiverats på servern.

- I version 2023.1.x och senare visas inte SAML-tjänsten på Tableau Server förrän plats-SAML har aktiverats.
- I version 2022.3.x och tidigare visas SAML-tjänsten på Tableau Server som stoppad om inte plats-SAML har aktiverats.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Process</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> SAML Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Status för processen  SAML Service visas inte på statussidan. Använd TSM CLI för att visa statusen. Mer information finns i <a href="https://help.tableau.com/current/server-linux/sv-se/service_viewstatus.htm" class="xref">Visa serverprocesstatus</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Loggning</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Loggar som genererats av processen  SAML Service finns i <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>samlservice</code>. Mer information finns i <a href="https://help.tableau.com/current/server-linux/sv-se/logs_loc.htm" class="xref">Tableau-serverloggar och lagringsplatser för loggfiler</a>.</td></tr></tbody></table>

Om processen misslyckas kommer användarna inte att kunna logga in på Tableau Server om begäran dirigeras till en applikationsserver på den här noden. Den misslyckade processen bör automatiskt starta om inom några sekunder, liksom andra processer när en nod som innehåller SAML-tjänsten misslyckas.