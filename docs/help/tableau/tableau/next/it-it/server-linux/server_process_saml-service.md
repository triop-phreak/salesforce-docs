---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c722014612dea29de32d01a81ee82ad86e69649c2f592f7309cd4f789087c570
title: Servizio SAML di Tableau Server
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/server-linux/server_process_saml-service.md
canonical_url: https://help.tableau.com/v0.0/server-linux/it-it/server_process_saml-service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 675ba5d0d1d640e131d887f1314620691deaec06fc97dc3d7fbe5b99a556849a
description: Understand the Tableau Server SAML Service for site-specific SAML.
---
[Passa al contenuto principale](#main-content)

# Servizio SAML di Tableau Server

Per le installazioni di Tableau Server in cui è attivo SAML specifico per il sito, sarà inoltre in esecuzione un’istanza del servizio SAML su ogni nodo configurato con Server applicazioni. Questo servizio viene configurato automaticamente quando è abilitato nel server SAML specifico del sito.

- Nella versione 2023.1.x e successive, il servizio SAML in Tableau Server non viene visualizzato finché SAML del sito non è abilitato.
- Nella versione 2022.3.x e precedenti, il servizio SAML in Tableau Server risulta arrestato, a meno che SAML del sito non sia abilitato.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Processo</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> SAML Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Stato</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Lo stato del processo  SAML Service non è visibile nella pagina di stato. Utilizza la CLI di TSM per visualizzare lo stato. Per maggiori informazioni, consulta <a href="https://help.tableau.com/v0.0/server-linux/it-it/service_viewstatus.htm" class="xref">Visualizzazione dello stato del processo del server</a></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registrazione</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">I log generati dal processo  SAML Service si trovano in <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>samlservice</code>. Per maggiori informazioni, consulta <a href="https://help.tableau.com/v0.0/server-linux/it-it/logs_loc.htm" class="xref">Log di Tableau Server e percorsi dei file di log</a></td></tr></tbody></table>

Se questo processo passa in uno stato di errore, gli utenti non potranno accedere a Tableau Server se la richiesta dell’utente viene inoltrata a un server applicazioni in questo nodo. Analogamente ad altri processi, quando un nodo contenente il servizio SAML ha esito negativo, il processo non riuscito deve essere riavviato automaticamente entro pochi secondi.