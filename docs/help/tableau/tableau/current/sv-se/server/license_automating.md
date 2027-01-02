---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 17a6e7a9e5d647fa52d2f43e909b708637096c4e5c04d22d8127be6f0cfc6078
title: Automatisera licensieringsuppgifter
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/license_automating.md
canonical_url: https://help.tableau.com/current/server/sv-se/license_automating.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3375ef3b49bca5071c03a90503faf1c571e1983d55035826efa2b26709dabe43
description: Automate Tableau Server licensing tasks using command line tools and scripts.
---
[Hoppa till huvudinnehåll](#main-content)

# Automatisera licensieringsuppgifter

Det finns flera kommandoradsalternativ med vilka du kan utföra vanliga licensieringsuppgifter för Tableau Server med hjälp av automatiska skript.

Om du vill utföra de här licensieringsuppgifterna för Tableau Desktop med automatiserade skript läser du [Driftsätta Tableau Desktop](https://help.tableau.com/current/desktopdeploy/sv-se/desktop_deploy_automate.htm).

## Kommandoradsverktyg och bättre skriptautomatisering

Du kan använda ett verktyg som heter `tabinstallck.exe` när du ska skapa skript för aktivering, uppdatering och inaktivering av serverproduktnycklar.`tabinstallck.exe` installeras i katalogen Tableau Server\\bin på den initiala noden.Som standard är detta:

`C:\Program Files\Tableau\Tableau Server\packages\bin.<version_code>`

Du kan även använda `tsm licenses` för att utföra licensieringuppgifter som att aktivera eller inaktivera en Tableau Server\-produktnyckel on- eller offline och skaffa associerade filer för aktivering eller inaktivering offline.Tableau Server måste dock redan har distribuerats och konfigurerats.Du kan automatisera dessa licensieringsuppgifter med hjälp av [Tableau Services Manager-API:et](http://onlinehelp.tableau.com/v0.0/api/tsm_api/sv-se/index.htm).Dessutom tillhandahåller `tabinstallck.exe` en metod för att skapa skript för licensieringsstegen för en ny Tableau Server\-installation som inte är helt konfigurerad.

Om du vill använda `tabinstallck.exe` måste du köra kommandona eller skripten som administratör på den primära Tableau Server\-noden.

**Obs!**`tabinstallck.exe` stöder inte aktivering eller inaktivering offline.Du kan läsa mer i [Aktivera Tableau Server offline](https://help.tableau.com/current/server/sv-se/activate_off.htm).

## Produktnyckelåtgärder med proxyservrar för vidarebefordran

Om den dator där du kör Tableau Server har konfigurerats för att ansluta till Internet genom en proxy för vidarebefordran, så följ proceduren i avsnittet [Konfigurera produktnyckelåtgärder med proxy för vidarebefordran](https://help.tableau.com/current/server/sv-se/activate_proxy.htm) innan du försöker att aktivera, uppdatera eller inaktivera produktnycklarna.

## Aktivera

Aktivera en Tableau Server\-licens med alternativet `-activate`:

start/wait tabinstallck.exe -activate <product\_key>

## Uppdatera

Uppdatera en Tableau Server\-licens med alternativet `-refresh`:

start/wait tabinstallck.exe -refresh <product\_key>

## Inaktivera

Inaktivera en Tableau Server\-licens med alternativet `-return`:

start/wait tabinstallck.exe -return <product\_key>

## Exempel

Ett exempel på ett skript för att aktivera Tableau Server kan se ut så här:

@echo off
start/wait tabinstallck.exe -activate <product\_key>
if %errorlevel% EQU 0 (ECHO SUCCESS) ELSE (ECHO FAILED)

## Felhantering

När du använder `tabinstallck.exe` för att automatisera Tableau Server\-licensieringsuppgifter returneras statusinformationen som en slutkod i miljövariabeln ERRORLEVEL.Om aktiveringen lyckades blir slutkoden `0` (noll).I tabellen nedan ser du slutkoderna från aktiveringsprocessen och vad de betyder.Du kan också hitta felinformation i filen `tabinstallck.log`.Den här loggfilen finns normalt i mappen Tableau Server\\logs:

`C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\`

Mappen ProgramData döljs som standard.

Det här exempelskriptet visar hur du kan aktivera Tableau Server och söka efter specifika fel, som exempelvis en ogiltig produktnyckel (536871018) eller allmänna licensieringsproblem (536871012).

@echo off
start/wait tabinstallck.exe -activate  _<product\_key>_
if %errorlevel% EQU 536871018 (ECHO TABLEAU\_ERROR\_LICENSING\_INVALID\_KEY)
if %errorlevel% EQU 536871012 (ECHO TABLEAU\_ERROR\_LICENCING\_GENERAL)
if %errorlevel% EQU 0 (ECHO SUCCESS)

<table class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr><th>Slutkod</th><th>Meddelande</th><th>Värde</th></tr><tr><td><code>536871012</code></td><td><code>TABLEAU_ERROR_LICENSING_GENERAL</code></td><td>Det uppstod ett okänt fel i samband med licensieringen.</td></tr><tr><td><code>536871013</code></td><td><code>TABLEAU_ERROR_LICENSING_INTERNAL</code></td><td>Det går inte att starta produkten på grund av ett internt licensieringsfel.</td></tr><tr><td><code>536871014</code></td><td><code>TABLEAU_ERROR_LICENSING_SETUP</code></td><td>Det går inte att starta produkten på grund av ett internt licensieringsfel.</td></tr><tr><td><code>536871015</code></td><td><code>TABLEAU_ERROR_LICENSING_CONNECT</code></td><td>Det gick inte att kontakta Tableau-licensservern.</td></tr><tr><td><code>536871017</code></td><td><code>TABLEAU_ERROR_LICENSING_ACTIVATION_ASR</code></td><td>Det gick inte att aktivera ASR.</td></tr><tr><td><code>536871016</code></td><td><code>TABLEAU_ERROR_LICENSING_ACTIVATION_GENERAL</code></td><td>Aktiveringen misslyckades. Försök igen.</td></tr><tr><td><code>536871018</code></td><td><code>TABLEAU_ERROR_LICENSING_ACTIVATION_INVALID_KEY</code></td><td>Ogiltig produktnyckel.</td></tr><tr><td><code>536871019</code></td><td><code>TABLEAU_ERROR_LICENSING_ACTIVATION_OFFLINE</code></td><td>Det gick inte att slutföra offlineaktiveringen.</td></tr><tr><td><code>536871020</code></td><td><code>TABLEAU_ERROR_LICENSING_ACTIVATION_INVALID_MODEL</code></td><td>Licensservern returnerade ett fel.Mer information finns i Tableau-loggfilen.</td></tr><tr><td><code>536871021</code></td><td><code>TABLEAU_ERROR_LICENSING_ACTIVATION_MAX_REHOSTS</code></td><td>Det gick inte att inaktivera licensen eftersom den har inaktiverats maximalt antal tillåtna gånger.</td></tr><tr><td><code>536871033</code></td><td><code>TABLEAU_ERROR_LICENSING_ACTIVATION_MAX_EXTRA_ACTIVATIONS</code></td><td>Det gick inte att aktivera licensen eftersom du uppnått tidsgränsen för aktivering för den här licensen.</td></tr><tr><td><code>536871022</code></td><td><code>TABLEAU_ERROR_LICENSING_UNLICENSED_GENERAL</code></td><td>Det uppstod ett okänt fel i samband med avlicensieringen.Kontrollera produktnyckeln eller kontakta supporten.</td></tr><tr><td><code>536871023</code></td><td><code>TABLEAU_ERROR_LICENSING_UNLICENSED_NONE_FOUND</code></td><td>Inga licenser hittades.</td></tr><tr><td><code>536871024</code></td><td><code>TABLEAU_ERROR_LICENSING_UNLICENSED_EXPIRED</code></td><td>Endast förfallna produktnycklar hittades.</td></tr><tr><td><code>536871025</code></td><td><code>TABLEAU_ERROR_LICENSING_UNLICENSED_EXPIRED_TRIAL</code></td><td>Din provperiod för den här versionen har upphört att gälla.</td></tr><tr><td><code>536871026</code></td><td><code>TABLEAU_ERROR_LICENSING_UNLICENSED_EXPIRED_SUBSCRIPTION</code></td><td>Produktnyckeln har upphört att gälla.</td></tr><tr><td><code>536871027</code></td><td><code>TABLEAU_ERROR_LICENSING_UNLICENSED_EXPIRED_MAINTENANCE</code></td><td>Underhållsperioden har gått ut.</td></tr><tr><td><code>536871028</code></td><td><code>TABLEAU_ERROR_LICENSING_RESYNC_GENERAL</code></td><td>Det gick inte att synkronisera produktnycklarna.</td></tr><tr><td><code>536871029</code></td><td><code>TABLEAU_ERROR_LICENSING_REGISTRATION_GENERAL</code></td><td>Det gick inte att registrera produkten.</td></tr><tr><td><code>536871030</code></td><td><code>TABLEAU_ERROR_LICENSING_SERVICE_INSTALL</code></td><td>Det uppstod ett okänt fel i samband med licensieringsprocessen.</td></tr><tr><td><code>536871031</code></td><td><code>TABLEAU_ERROR_LICENSING_SERVICE_UNINSTALL</code></td><td>Det uppstod ett okänt fel i samband med licensieringsprocessen.</td></tr><tr><td><code>536871032</code></td><td><code>TABLEAU_ERROR_LICENSING_SERVICE_NOT_PRESENT</code></td><td>FLEXnet-licensieringstjänsten finns inte i systemet.</td></tr></tbody></table>