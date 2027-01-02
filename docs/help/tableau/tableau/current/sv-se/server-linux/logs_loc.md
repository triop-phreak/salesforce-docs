---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ebf27d620c1e9d540f029e73673a629868a6b07ae3d7de62d4a48099ee8b710a
title: Tableau-serverloggar och lagringsplatser för loggfiler
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/logs_loc.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/logs_loc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f7f73abf6a271d6add2b5d3d464df7eef1cdf0e62ea4654bf6eb1ec5f1077ddd
description: Understand Tableau Server log files and their locations.
---
[Hoppa till huvudinnehåll](#main-content)

# Tableau-serverloggar och lagringsplatser för loggfiler

Tableau Server genererar loggfiler som en normal del av dess funktion. Varje tjänst som körs som en del av Tableau Server genererar egna loggar. Dessa loggfiler innehåller information om vad som händer på servern, vad tjänsten eller processen gör, liksom vilka fel eller varningar som genererats (i förekommande fall). Omfattningen av informationen i loggarna beror på vilken tjänst som skriver loggarna, loggföringsnivåernas inställning och vad som händer på servern.

Letar du efter Tableau Server i Windows? Se [Sökväg för serverns loggfiler](http://onlinehelp.tableau.com/current/server/sv-se/logs_loc.htm "Öppnar avsnittet på en ny webbläsarflik").

Loggfiler kan vara användbara för att identifiera och åtgärda problem med Tableau Server. I vissa fall kan systemadministratörer titta på loggar och hitta ledtrådar till vad som händer, men i de flesta situationer är Tableau Server-loggarna mest användbara för Tableau Support. När du öppnar ett ärende med supporten kan du bli ombedd att skicka loggfiler från din server.

**Obs!** De specifika kataloger och loggar som genereras av Tableau Server beror på vilken version av servern du kör och vilka processer du har konfigurerat. Nya tjänster och processer läggs till med jämna mellanrum, för att stödja nya funktioner. Mer information om de processer och tjänster som du kan hitta loggar för finns i [Tableau Server-processer](https://help.tableau.com/current/server-linux/sv-se/processes.htm).

## Loggfiler för Tableau Server i ett aktivt kluster

Som bästa praxis bör du inte redigera eller ta bort loggfiler i en aktiv Tableau Server-installation. Att göra detta kan orsaka oväntade beteenden eller nedtid för servern. De flesta Tableau Server-loggar skrivs till en lagringsplats i datakatalogen. Vissa loggar skrivs till andra lagringsplatser.

Det enklaste och säkraste sättet att samla in och visa serverns loggfiler på är att skapa ett loggarkiv, som är en zippad samling av loggar från alla noder i klustret. Om du tror att du kan behöva gamla loggar av någon anledning, till exempel för att jämföra med nya loggar efter en uppgradering, eller för att skicka till Tableau Support när du felsöker ett serverproblem, bör du skapa ett zip-arkiv och flytta arkivet till en säker lagringsplats som inte är en del av din Tableau Server-infrastruktur. Mer information om loggfiler i loggarkiv finns i [Serverns loggfiler i ett zippat arkiv](#ServerLogsInArchve).

Loggar kan ta upp en hel del utrymme, särskilt på en hårt belastad server. Du kan använda kommandot [tsm maintenance cleanup](https://help.tableau.com/current/server-linux/sv-se/cli_maintenance_tsm.htm#cleanup) för att ta bort loggar som du inte längre vill ha eller behöver, men om du tror att du kan behöva dina befintliga loggar bör du överväga att arkivera dem innan rensningen.

### Primära lagringsplatser för loggar på en fungerande Tableau Server-installation

De flesta Tableau Server-loggarna skrivs till datakatalogen, `/var/opt/tableau/tableau_server/data/tabsvc/logs/`. Underkataloger skapas för varje tjänstinstans, med ett namn som innehåller tjänstens namn och versionskod. Till exempel:

/var/opt/tableau/tableau\_server/data/tabsvc/logs/backgrounder

### Lagringsplatser för konfigurationsfiler på en fungerande Tableau Server-installation

Förutom loggar för varje tjänst eller process innehåller `config` underkatalogens konfigurationsinformation om tjänsten.

/var/opt/tableau/tableau\_server/data/tabsvc/config/backgrounder

Tableau Support kan be dig samla några av dessa om du arbetar med dem p.g.a. ett serverproblem. Innehållet kan analyseras av supporten.

### Loggar som inte är skrivna på den primära lagringsplatsen

Några loggar är inte en del av huvuduppsättningen av loggar och skrivs till andra lagringsplatser än de vanliga loggkatalogerna:

- TSM-loggen. Filen `tsm.log` finns i `<home dir>/.tableau/tsm`.
- Installationsloggen. Filen `app-install.log` finns i `/var/opt/tableau/tableau_server/logs`.
- Uppgraderingsloggen. Filen `app-upgrade.log` finns i `/var/opt/tableau/tableau_server/logs`.
- Bash-skriptloggar. De flesta Tableau Server-bash-skript som finns i katalogen /scripts (`/opt/tableau/tableau_server/packages/scripts.<version>`) genererar egna loggar. Dessa skrivs till katalogen `/var/tmp` varje gång ett skript körs.

## Serverns loggfiler i ett zippat arkiv

Du kanske vill titta på Tableau Server-loggfiler eller måste skicka dem till Tableau Support, om du har ett problem med din server. Använd kommandot `[tsm maintenance ziplogs](https://help.tableau.com/current/server-linux/sv-se/cli_maintenance_tsm.htm#tsm4ziplogs)` för att skapa ett zippat arkiv med loggfiler från alla noder i din installation. Som standard samlas Tableau Server-loggfilsarkivet i en zip-fil som kallas `logs.zip`, men du kan ange ett annat filnamn när du skapar arkivet. Du kan kopiera arkivet från servern till en lokal dator och öppna det där, eller skicka det till Tableau Support.

När du packar upp arkivet skapas en katalog för varje nod i klustret, och i den katalogen finns underkataloger för varje tjänst eller process, tack vare följande konvention för namngivning:

<service\_name>\_<instance>.<version>.<build>

Om det finns flera tjänstinstanser på en nod finns det flera kataloger för den tjänsten, en katalog för varje instans. Om du till exempel har två bakgrundsprocessorer på en nod, ser katalogerna ut så här:

backgrounder\_0.<version>.<build>
backgrounder\_1.<version>.<build>

De specifika katalogerna och loggarna i zip-filen beror på vilken version av Tableau Server du har, och vilka processer du har konfigurerat. Mer information om de processer och tjänster som du kan hitta loggar för finns i [Tableau Server-processer](https://help.tableau.com/current/server-linux/sv-se/processes.htm).