---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8ff2da96ea278808f780ff79e80879c9d04b4c7ba0cfb14f1485e58ae1f66ecd
title: Tableau Server - Beheercontroller
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server-linux/server_process_tsm-admin-controller.md
canonical_url: https://help.tableau.com/v0.0/server-linux/nl-nl/server_process_tsm-admin-controller.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3e326a7c81f0f4884bde74a90b6796cf8a4bce765881e68d860a075005a76d5e
description: Understand and manage the Tableau Server Administration Controller (TSM Controller).
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Server - Beheercontroller

Het beheercontrollerproces host de TSM REST API voor het configureren en beheren van uw Tableau Server-implementatie. Er kan slechts één instantie van de beheercontroller in het hele cluster voorkomen.

Dit proces wordt automatisch geconfigureerd op het eerste knooppunt van het cluster tijdens de installatie. Er is geen expliciete configuratie vereist.

De beheercontroller wordt ook wel de _TSM-controller_ en de _TSM-beheercontroller_ genoemd.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Proces</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Administration Controller</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">De status van het proces Administration Controller is zichtbaar op de statuspagina en wordt weergegeven als <span class="uicontrol">TSM-controller</span>. Zie <a href="https://help.tableau.com/v0.0/server-linux/nl-nl/service_viewstatus.htm" class="xref">Serverprocesstatus weergeven</a> voor meer informatie.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Loggen</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Logboeken gegenereerd door het proces  Administration Controller bevinden zich in <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>tabadmincontroller</code>. Zie <a href="https://help.tableau.com/v0.0/server-linux/nl-nl/logs_loc.htm" class="xref">Tableau Server-logboeken en locaties van logboekbestanden</a> voor meer informatie.</td></tr></tbody></table>

## Wat gebeurt er als het beheercontrollerproces mislukt?

Als de beheercontroller uitvalt, zou het Tableau Server-cluster moeten blijven functioneren. TSM-opdrachten en de TSM-gebruikersinterface zijn dan echter niet beschikbaar. U kunt geen wijzigingen of updates aanbrengen in de configuratie of topologie totdat de beheercontroller weer operationeel is. Net als andere TSM-services wordt de beheercontroller automatisch opnieuw opgestart als deze wordt gestopt of uitvalt.

Als de beheercontroller niet opstart op het knooppunt, kunt u proberen de service handmatig te starten door de volgende opdracht uit te voeren:

`sudo su -l tableau`

`systemctl --user start tabadmincontroller_0`

## De beheercontroller verplaatsen

Als het eerste knooppunt uitvalt, moet u de beheercontroller en de licentieverleningsservice naar een ander knooppunt verplaatsen, zodat Tableau Server kan blijven functioneren. Zie [Herstel na het uitvallen van een eerste knooppunt](https://help.tableau.com/v0.0/server-linux/nl-nl/distrib_ha_init_node_fail.htm) om te lezen hoe u dit doet.

## De beheercontroller opnieuw starten

De TSM-beheercontroller opnieuw starten (als _tableau_\-systeemaccount):

`sudo su -l tableau -c "systemctl --user restart tabadmincontroller_0.service"`

**Opmerking:** het kan enkele minuten duren voordat de tabadmincontroller opnieuw is gestart. Als u probeert om in behandeling zijnde wijzigingen toe te passen in de volgende stap voordat de controller volledig opnieuw is opgestart, kan TSM geen verbinding maken met de controller. U kunt controleren of de controller actief is met de opdracht `tsm status -v`. Er moet staan dat de Tableau Server-beheercontroller wordt uitgevoerd.