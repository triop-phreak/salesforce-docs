---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bda8da50a08a21aa79f21d9fe019d79dec415d9b17e0c4fd602e90b794eae5cd
title: Licentieverleningstaken automatiseren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/license_automating.md
canonical_url: https://help.tableau.com/current/server/nl-nl/license_automating.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 585376e95e10aac1f0a077c373f6177c21ac0a6cb257d587cc812172473e3dfa
description: Automate Tableau Server licensing tasks using command line tools and scripts.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Licentieverleningstaken automatiseren

Met diverse opdrachtregelopties kunt u algemene licentieverleningstaken voor Tableau Server uitvoeren met behulp van geautomatiseerde scripts.

Raadpleeg [Tableau Desktop implementeren](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_automate.htm) als u deze aan licentieverlening gerelateerde taken voor Tableau Desktop wilt uitvoeren met behulp van geautomatiseerde scripts.

## Opties voor opdrachtregeltools en betere scriptautomatisering

U kunt een hulpprogramma genaamd `tabinstallck.exe` gebruiken om de activering, vernieuwing en deactivering van serverproductcodes te scripten.`tabinstallck.exe` is geïnstalleerd in de Tableau Server \\bin directory op het eerste knooppunt.Standaard is dit:

`C:\Program Files\Tableau\Tableau Server\packages\bin.<version_code>`

U kunt ook gebruikmaken van `tsm licenses` om serverlicentietaken te beheren, zoals het activeren of deactiveren van een Tableau Server\-productcode online of offline, en het verkrijgen van bijbehorende bestanden voor offline activering of deactivering.Tableau Server moet echter al geïmplementeerd en geconfigureerd zijn.U kunt deze licentieverleningstaken automatiseren met behulp van de [API voor Tableau Services Manager](http://onlinehelp.tableau.com/v0.0/api/tsm_api/nl-nl/index.htm).Daarnaast biedt `tabinstallck.exe` een manier om de licentieverleningsstap te scripten voor een nieuwe Tableau Server\-installatie die niet volledig geconfigureerd is.

Als u `tabinstallck.exe` wilt gebruiken, moet u de opdrachten of het script uitvoeren als beheerder op het primaire Tableau Server\-knooppunt.

**Opmerking**: `tabinstallck.exe` ondersteunt geen offline activering en deactivering.Zie [Tableau Server offline activeren](https://help.tableau.com/current/server/nl-nl/activate_off.htm) voor meer informatie.

## Productcodebewerkingen met doorstuurproxyservers

Als de computer waarop Tableau Server draait, is geconfigureerd om verbinding te maken met internet via een doorstuurproxy, volg dan de procedure in het onderwerp [Productcodebewerkingen configureren met forward-proxy](https://help.tableau.com/current/server/nl-nl/activate_proxy.htm) voordat u productcodes probeert te activeren, vernieuwen of deactiveren.

## Activeren

Activeer een Tableau Server\-licentie met behulp van de optie `-activate`:

start/wait tabinstallck.exe -activate <product\_key>

## Vernieuwen

Vernieuw een Tableau Server\-licentie met behulp van de optie `-refresh`:

start/wait tabinstallck.exe -refresh <product\_key>

## Deactiveren

Deactiveer een Tableau Server\-licentie met behulp van de optie `-return`:

start/wait tabinstallck.exe -return <product\_key>

## Voorbeeld

Een voorbeeld van een script om Tableau Server te activeren zou er zo uit kunnen zien:

@echo off
start/wait tabinstallck.exe -activate <product\_key>
if %errorlevel% EQU 0 (ECHO SUCCESS) ELSE (ECHO FAILED)

## Foutafhandeling

Wanneer u `tabinstallck.exe` gebruikt om Tableau Server\-licentieverleningstaken te automatiseren, wordt statusinformatie geretourneerd als een afsluitcode in de omgevingsvariabele ERRORLEVEL.Als de activering is gelukt, is de afsluitcode `0` (nul).In de onderstaande tabel vindt u de afsluitcodes van het activeringsproces en hun betekenis.De foutinformatie kunt u ook vinden in het bestand `tabinstallck.log`.Dit logbestand bevindt zich in de map Tableau Server \\logs, standaard:

`C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\`

De map ProgramData is standaard verborgen.

Het volgende voorbeeldscript laat zien hoe u Tableau Server activeert en op specifieke fouten kunt controleren, zoals een ongeldige productcode (536871018) en algemene licentieverleningsproblemen (536871012).

@echo off
start/wait tabinstallck.exe -activate  _<product\_key>_
if %errorlevel% EQU 536871018 (ECHO TABLEAU\_ERROR\_LICENSING\_INVALID\_KEY)
if %errorlevel% EQU 536871012 (ECHO TABLEAU\_ERROR\_LICENCING\_GENERAL)
if %errorlevel% EQU 0 (ECHO SUCCESS)

<table class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr><th>Afsluitcode</th><th>Bericht</th><th>Waarde</th></tr><tr><td><code>536871012</code></td><td><code>TABLEAU_ERROR_LICENSING_GENERAL</code></td><td>Er is een onbekende fout opgetreden bij de licentieverlening.</td></tr><tr><td><code>536871013</code></td><td><code>TABLEAU_ERROR_LICENSING_INTERNAL</code></td><td>Het product kan niet worden gestart vanwege een interne licentiefout.</td></tr><tr><td><code>536871014</code></td><td><code>TABLEAU_ERROR_LICENSING_SETUP</code></td><td>Het product kan niet worden gestart vanwege een interne licentiefout.</td></tr><tr><td><code>536871015</code></td><td><code>TABLEAU_ERROR_LICENSING_CONNECT</code></td><td>Er is een fout opgetreden bij het contact maken met de Tableau-licentieserver.</td></tr><tr><td><code>536871017</code></td><td><code>TABLEAU_ERROR_LICENSING_ACTIVATION_ASR</code></td><td>Er is een fout opgetreden tijdens het activeren van de ASR.</td></tr><tr><td><code>536871016</code></td><td><code>TABLEAU_ERROR_LICENSING_ACTIVATION_GENERAL</code></td><td>Activering mislukt. Probeer het opnieuw.</td></tr><tr><td><code>536871018</code></td><td><code>TABLEAU_ERROR_LICENSING_ACTIVATION_INVALID_KEY</code></td><td>Ongeldige productcode.</td></tr><tr><td><code>536871019</code></td><td><code>TABLEAU_ERROR_LICENSING_ACTIVATION_OFFLINE</code></td><td>Kan de offline activering niet voltooien.</td></tr><tr><td><code>536871020</code></td><td><code>TABLEAU_ERROR_LICENSING_ACTIVATION_INVALID_MODEL</code></td><td>Er is een fout geretourneerd door de licentieserver.Bekijk het Tableau-logboek voor meer informatie.</td></tr><tr><td><code>536871021</code></td><td><code>TABLEAU_ERROR_LICENSING_ACTIVATION_MAX_REHOSTS</code></td><td>Het deactiveren van de licentie is mislukt omdat u de deactiveringslimiet voor deze licentie hebt bereikt.</td></tr><tr><td><code>536871033</code></td><td><code>TABLEAU_ERROR_LICENSING_ACTIVATION_MAX_EXTRA_ACTIVATIONS</code></td><td>Het activeren van de licentie is mislukt omdat u de activeringslimiet voor deze licentie hebt bereikt.</td></tr><tr><td><code>536871022</code></td><td><code>TABLEAU_ERROR_LICENSING_UNLICENSED_GENERAL</code></td><td>Er is een onbekende fout opgetreden bij het verwijderen van de licentie.Controleer uw productcode of neem contact op met de ondersteuning.</td></tr><tr><td><code>536871023</code></td><td><code>TABLEAU_ERROR_LICENSING_UNLICENSED_NONE_FOUND</code></td><td>Geen licenties gevonden.</td></tr><tr><td><code>536871024</code></td><td><code>TABLEAU_ERROR_LICENSING_UNLICENSED_EXPIRED</code></td><td>Er zijn alleen verlopen productcodes gevonden.</td></tr><tr><td><code>536871025</code></td><td><code>TABLEAU_ERROR_LICENSING_UNLICENSED_EXPIRED_TRIAL</code></td><td>Uw proefversie voor deze versie is geëindigd.</td></tr><tr><td><code>536871026</code></td><td><code>TABLEAU_ERROR_LICENSING_UNLICENSED_EXPIRED_SUBSCRIPTION</code></td><td>De productcode is verlopen.</td></tr><tr><td><code>536871027</code></td><td><code>TABLEAU_ERROR_LICENSING_UNLICENSED_EXPIRED_MAINTENANCE</code></td><td>Onderhoud is verlopen.</td></tr><tr><td><code>536871028</code></td><td><code>TABLEAU_ERROR_LICENSING_RESYNC_GENERAL</code></td><td>Uw productcodes konden niet gesynchroniseerd worden.</td></tr><tr><td><code>536871029</code></td><td><code>TABLEAU_ERROR_LICENSING_REGISTRATION_GENERAL</code></td><td>Er is een fout opgetreden tijdens de productregistratie.</td></tr><tr><td><code>536871030</code></td><td><code>TABLEAU_ERROR_LICENSING_SERVICE_INSTALL</code></td><td>Er is een onbekende fout opgetreden bij de licentieverlening.</td></tr><tr><td><code>536871031</code></td><td><code>TABLEAU_ERROR_LICENSING_SERVICE_UNINSTALL</code></td><td>Er is een onbekende fout opgetreden bij de licentieverlening.</td></tr><tr><td><code>536871032</code></td><td><code>TABLEAU_ERROR_LICENSING_SERVICE_NOT_PRESENT</code></td><td>De FLEXNet-licentieverleningsservice is niet aanwezig op het systeem.</td></tr></tbody></table>