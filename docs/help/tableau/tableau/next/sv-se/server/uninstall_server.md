---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 19160b48e6ff2cae4a9df78ceb832a8634fe55bf78cec3095a98100c927f5b26
title: Avinstallera Tableau Server
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server/uninstall_server.md
canonical_url: https://help.tableau.com/v0.0/server/sv-se/uninstall_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ac08b3ef874407bc7e34d927c89429bb7d96bf657ae13f34f23ae4c4e713ae4a
description: Uninstall a version of Tableau Server.
---
[Hoppa till huvudinnehåll](#main-content)

# Avinstallera Tableau Server

Avinstallera inte Tableau innan du uppgraderar. Se [Uppgradera Tableau Server (Windows)](https://help.tableau.com/v0.0/server/sv-se/sug_plan.htm) för mer information om att uppgradera.

Från och med version 2018.2 kan du ha flera versioner av Tableau Server installerade samtidigt. Detta låter dig köra den mesta av en uppgradering medan en befintlig version körs. Detta reducerar driftstopp och inverkan på användare. När du har uppgraderat kan du avinstallera tidigare version. Gör detta för att frigöra diskutrymme. Du behöver inte avinstallera den tidigare versionen.

Den här artikeln förklarar hur du avinstallerar tidigare versioner efter att ha uppgraderat till en nyare version.

## Avinstallera och ta bort Tableau Server helt

Det finns två huvudsakliga scenarier med ”avinstallation” som Tableau Server för Windows stödjer:

- **Avinstallera Tableau Server:** _När du har uppgraderat_ till en ny version av Tableau Server kan du avinstallera den tidigare versionen för att frigöra diskutrymme. Fortsätt läsa för information om hur du avinstallerar Tableau.
- **Ta bort Tableau Server:** Du kan använda ett skript från Tableau för att ta bort Tableau Server och alla relaterade filer, för att slutföra borttagningen av Tableau Server från en dator. _Skriptet tar bort alla data såväl som serverkomponenter. Det bör endast köras om du vet att du vill återställa datorn till ett tillstånd innan Tableau._ Du kan behöva göra detta om teknisk support rekommenderar steget vid felsökning av ett installationsproblem. Vi rekommenderar att du skapar en säkerhetskopia av dina data innan du tar bort Tableau. Spara säkerhetskopian på en säker plats på en dator som inte är en del av Tableau-installationen. Ta bort Tableau Server helt och hållet utan att först avinstallera någon version. Skriptet avinstallerar alla befintliga versioner som finns på datorn. Om du redan har avinstallerat den befintliga versionen och nu vill ta bort Tableau helt kan du hitta skriptet för att göra det, på en tillfällig plats. Se [Ta bort Tableau Server från datorn](https://help.tableau.com/v0.0/server/sv-se/remove_tableau.htm) för mer information.

## Avinstallera en Tableau Server-version

När du uppgraderar från en TSM-version till en annan måste den tidigare versionen lämnas på plats till uppgraderingen är slutförd. _Sedan_ kan du avinstallera den.

Använd kontrollpanelen för att avinstallera en tidigare version av Tableau Server efter uppgradering. Från och med version 2018.2 kan du ha flera versioner av Tableau Server installerade samtidigt. Alla installerade versioner dyker upp i kontrollpanelen men endast en version körs (Versionen som körs är vanligtvis den version du har uppgraderat till. Om du inte har slutfört uppgraderingsprocessen kan det dock vara en tidigare version). När du har slutfört uppgraderingen kan du avinstallera den tidigare versionen.

**Viktigt:** Från och med version 2018.2 skapas inte en säkerhetskopia av dina data om du avinstallerar Tableau Server. Som bästa praxis bör du alltid skapa en säkerhetskopia av dina data innan du uppgraderar eller avinstallerar Tableau. Detta garanterar att du kan återinstallera och återställa data om du vill. Spara säkerhetskopian på en säker plats på en dator som inte är en del av Tableau-installationen.

Så här avinstallerar du en version av Tableau Server:

1. Öppna kontrollpanelen, klicka på Avinstallera ett program och hitta den version du vill avinstallera.
    
    Se till att du väljer rätt version att avinstallera:
    
    - Om du avinstallerar tidigare versioner av Tableau Server påverkar det inte den version som körs utan tar endast bort onödiga filer från de tidigare versionerna.
    - Avinstallera **inte** den aktuella versionen som körs. Om du avinstallerar den aktuella versionen av Tableau Server som körs stoppas servern och serverspecifika filer och mappar tas bort, men vissa element kan lämnas kvar: Om du avinstallerar skapas ingen säkerhetskopia av dina lagringsplatsdata.
2. Med Tableau Server-versionen markerad, klickar du på Avinstallera.

## Andra artiklar i det här avsnittet