---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 70bb799afce1b1d014f4c001ec54d2ed4cdaf0da9015f4622b7e0f0e80c0b391
title: Langzame weergave
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server/rmt-incidents-slow-view.md
canonical_url: https://help.tableau.com/v0.0/server/nl-nl/rmt-incidents-slow-view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 81c6040b46c741ef84999e3c103d2bbcb397acc9872f1cf22fcfa963793879a8
description: Understand and configure slow view incidents in the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Incidenten door langzame weergaven

_Incidenten door langzame weergaven_ ontstaan wanneer het te lang duurt om een dataquery te voltooien.

Standaard activeert een incident met een langzame weergave een waarschuwing als het laden van een weergaveverzoek minstens 1 minuut duurt.

## Drempelwaarden configureren voor incidenten door langzame weergaven

Om de drempelwaarden voor incidenten door langzame weergaven in te stellen, selecteert u **Configuratie** in het menu **Beheer**. Ga dan naar het tabblad **Incidenten**.

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>Sleutel</th><th>Vereist?</th><th>Beschrijving</th></tr></thead><tbody><tr><td><b>Ernst</b></td><td>Vereist</td><td><p>Zie <a href="https://help.tableau.com/v0.0/server/nl-nl/rmt-incidents-index-incidents.htm#incident-severity-levels">Ernstniveaus van incidenten</a>.</p></td></tr><tr><td><b>Duur</b></td><td>Vereist</td><td>De minimale duur voor een query om als langzaam te worden beschouwd. Waarden zijn in seconden.</td></tr><tr><td><b>Tableau-gebruikers</b></td><td>Vereist</td><td><p>Deze drempelwaarde kan worden toegepast op specifieke gebruikers wanneer ze een weergaveverzoek indienen, of op alle gebruikers. De standaardwaarde is <b>Alle gebruikers</b>.</p></td></tr><tr><td><b>Inhoud</b></td><td>Vereist</td><td><p>De inhoud bestaat uit werkboeken en weergaven. Deze drempelwaarde kan worden toegepast op één weergave of op alle weergaven. Als een werkmap is opgegeven, wordt de drempelwaarde toegepast op alle weergaven in die werkmap. Om een weergave op te geven, gebruikt u de URL voor delen. Zie <a href="https://help.tableau.com/current/pro/desktop/nl-nl/embed_structure.htm">Hoe weergave-URL's worden gestructureerd</a> voor meer informatie.<br>U kunt ook bepaalde weergaven of werkmappen uitsluiten door uitzonderingen op te geven.</p><p>De standaardwaarde is <b>Alle weergaven</b>.</p></td></tr></tbody></table>

Per weergaveverzoek wordt maximaal één incident gemaakt. De Resource Monitoring Tool evalueert alle activeringen voor incidenten. Als meerdere activeringen overeenkomen met een specifiek weergaveverzoek, worden de activeringen gerangschikt op prioriteit en specificiteit. De activering met de hoogste rangorde wordt gebruikt om het incident te maken.

Een activering met ernstniveau 'Kritiek' krijgt bijvoorbeeld een hogere rang dan een activering met ernstniveau 'Waarschuwing'.