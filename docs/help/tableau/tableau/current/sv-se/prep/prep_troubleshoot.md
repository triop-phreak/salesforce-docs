---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7c671d336cf941a29be56b9906bb54a192692af827c17c484982f05bc4b51609
title: Felsöka Tableau Prep Builder
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/prep/prep_troubleshoot.md
canonical_url: https://help.tableau.com/current/prep/sv-se/prep_troubleshoot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c80becd554452315d051c4f35f6c2fcc1de70d8106f15d06c2d12c94f00118d2
description: Troubleshoot Tableau Prep Builder issues and collect logs and crash dumps.
---
[Hoppa till huvudinnehåll](#main-content)

# Felsöka Tableau Prep Builder

Denna artikel listar problem du kan komma att stöta på när du använder Tableau Prep Builder och förslag på hur man löser dem.

När du felsöker problem med ett flöde, oavsett om du felsöker själv eller kontaktar supporten, måste du i regel samla in loggfilerna och kraschdumpfilerna för analys, samt dokumentera de steg som krävs för att återskapa felet. Om du kan ge utvecklaren eller supportteamet flödesfilen och tala om exakt vilka steg du vidtog innan felet inträffade, så är det lättare för dem att diagnostisera felet.

## Samla in logg- och kraschdumpfiler

Tableau Prep-loggfilerna lagras i mappen Min Tableau Prep-lagringsplats. Standardplatser:

**Windows**: `C:\Users\<username>\Documents\My Tableau Prep Repository\Logs`.

**MacOS**: `/users/<username>/Documents/My Tableau Prep Repository/Logs`

Du måste samla in alla loggfiler för att problemet ska kunna diagnostiseras. Om du kör Tableau Prep Builder finns allt i mappen ”Min Tableau Prep-lagringsplats” > ”Loggar”. Om du kör Tableau Prep från kommandoraden ska du inkludera loggfilerna från ”Min Tableau Prep-lagringsplats” > ”Kommandoradslagringsplats” > ”Loggar”.

I den här tabellen beskrivs de olika loggfiler som genereras.

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr><th>Loggfilens namn</th><th>Processen som genererar loggfilen</th><th>Beskrivning</th></tr><tr><td>app.log</td><td>Tableau Prep.exe</td><td>Loggfil för användargränssnitt. Filen skapas av JavaScript-koden som körs i Electron-processen.</td></tr><tr><td>backendProcessManager.log</td><td>Tableau Prep.exe</td><td>Filen skapas av JavaScript-koden som startar och övervakar Java-processen.</td></tr><tr><td><p>preprestapi.log</p></td><td><p>Java.exe</p></td><td><p>Det här är loggfilen som produceras av Java-koden. Loggposter om REST API-användning, kompilering, cachehantering och start och avstängning av tabminerva-processen (tidigare prepservice) ska finnas här.</p></td></tr><tr><td>log.txt</td><td><p>prepservice.exe</p><p>tabminerva.exe</p></td><td><p>Den här loggen skapas av C++-koden.</p><p>Den här loggfilen inkluderar all interaktion med den Tableau-delade teknikstacken, inklusive anslutningar till databaser, frågor, körning, extern cachelagring, frågepipeline, protokoll och mycket mer.</p></td></tr><tr><td>tdeserver.txt</td><td>tdeserver64.exe</td><td><p>Det här är loggfilen som skapades av Tableaus gamla datamotor. Tableau Prep använder fortfarande Tableaus datamotor.</p></td></tr><tr><td>tabprotosrv.txt</td><td>tabprotosrv.exe</td><td><p>Protokollserverns logg. Allt där du använder en värdbaserad databasdrivrutin kommer att producera loggrader i den här filen.</p></td></tr><tr><td>hyperd.log</td><td>hyperd.exe</td><td><p>Hyper-loggen. Frågor och fel relaterade till frågor finns här.</p></td></tr></tbody></table>

### Aktivera frågeloggning

Från och med Tableau Prep Builder version 2026.2 kan du aktivera inställningen Aktivera frågeloggning i menyn Hjälp > Inställningar och prestanda utan att behöva starta om programmet. När den här inställningen är aktiverad genererar den en XML-frågefil för varje fråga som Tableau Prep Builder kör. Filen kan vara till hjälp när du diagnostiserar problem med flödet. Loggarna genereras och lagras i mappen Fråga.

![Hjälpmenyn i Tableau Prep som visar menyalternativet Inställningar och prestanda.](/tableau/current/sv-se/prep/sv-se/Img/prep_enable_query_logging.png)

Du hittar de här frågeloggarna i följande kataloger:

**Windows**: `C:\Users\<username>\Documents\My Tableau Prep Repository\Query`

**MacOS**: `/users/<username>/Documents/My Tableau Prep Repository/Query`

### Köra LogShark

LogShark är ett kostnadsfritt kommandoradsverktyg med öppen källkod som kan användas för att extrahera information från Prep-loggfiler för att felsöka och få insikt om fel och användning. LogShark-tillägget `Prep.twbx` låter dig skapa arbetsböcker med en fel- och flödesinstrumentpanel som hjälper till att analysera och visualisera Prep-problem.

Se [Konfigurera datorn för LogShark](https://tableau.github.io/Logshark/docs/logshark_prefunc) för information om att installera och köra LogShark.

### Skapa kraschdumpfiler

Utöver loggfilerna vill du även samla in kraschdump-filer. Allt som inte finns i loggfilerna kan beskrivas här och vara till hjälp vid felsökning av programstart, undantag eller problem med frågor till .hyper.

Det är användbart att skapa kraschdump-filer för följande processer.

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>Process</th><th>Beskrivning</th></tr><tr><td>tabminerva.exe (tidigare prepservice.exe)</td><td>Det här är den inbyggda processen som är värd för resten av Tableau Prep-logiken. Det är även den process som innehåller den delade inbyggda Tableau-tekniken, inklusive databaskopplingar.</td></tr><tr><td>hyperd.exe</td><td>Det här är Hyper-databasprocessen. Varje gång en fråga misslyckas. Kraschdump-filer för Hyper kan vara användbara när ett fel inträffar, eftersom mycket av det Tableau Prep gör involverar frågor till Hyper.</td></tr></tbody></table>

Gör följande för att skapa kraschdump-filer, beroende på operativsystem.

#### Windows

1. Öppna Aktivitetshanteraren.
2. Högerklicka på kolumnrubriken och välj Processnamn och Kommandorad. De olika processerna visas och du kan välja den process som du vill använda för att skapa en kraschdump-fil.
3. Högerklicka på tabminerva.exe-processen (tidigare prepservice.exe).
4. Välj Skapa dumpfil.
    
    Det öppnas en dialogruta som visar var i systemet kraschdumpfilen finns.

#### MacOS

På MacOS finns det två typer av diagnostikfiler som är användbara för felsökning av Tableau Prep:

- Kraschrapport – registrerar anropsstacken vid tidpunkten för kraschen, ungefär som en stackspårning.
- Kärnfil – en fullständig ögonblicksbild av processens minne vid tidpunkten för avslutandet.

Båda kräver att Tableau Prep-processen avslutas. Du måste starta om Tableau Prep när du har samlat in de här filerna.

**Förutsättning**: Administratörsåtkomst krävs för kärnfilinsamling.

**Steg 1**: Skapa en kraschrapport

1. Öppna Terminal.
2. Kör kommandot: `pgrep tabminerva | xargs kill -SEGV`
    
    Detta avslutar tabminerva.exe-processen genom att skicka en signal om segmenteringsfel, vilket gör att MacOS genererar en kraschrapport automatiskt.
3. Kraschrapporten sparas i: `~/Library/Logs/DiagnosticReports/`
    
    Filnamnet har formatet tabminerva\_ÅÅÅÅ-MM-DD-HHMMSS\_datornamn.crash eller tabminerva\_ÅÅÅÅ-MM-DD-HHMMSS\_datornamn.ips.

När du skickar den här filen till Tableaus support eller utvecklingsteamet måste du vara noga med att tala om att du avsiktligt skickade en signal om segmenteringsfel för att generera rapporten. Det skiljer den från en äkta krasch.

**Steg 2**: Skapa en kärnfil

Använd ett av följande alternativ för att skapa en kärnfil.

**Skapa en kärnfil och avsluta Tableau Prep-sessionen**

1. Öppna Terminal.
2. Kör kommandot `sudo chmod 1777 /cores` för att bevilja skrivbehörighet till kärnfilskatalogen.
3. Kör kommandot `ulimit -c unlimited` för att ta bort gränsen för kärnfilens storlek för den aktuella terminalsessionen.
4. Kör kommandot `pgrep tabminerva | xargs kill -SEGV` för att avsluta processen och generera kärnfilen.
5. Kärnfilen sparas i `/cores/`, med namnet `core.<process_id>`.

**Skapa en kärnfil och håll igång Tableau Prep**

Det här alternativet använder ett gcore-verktyg för att samla in en kärndump av en pågående process utan att avsluta den. Den här processen kräver att kommandoradsverktyget Xcode är installerat. Öppna Terminal och kör `Bash xcode-select --install` för att kontrollera om du har det här alternativet installerat.

1. Öppna Terminal.
2. Kör kommandot: `sudo gcore -o /tmp/tabminerva.core $(pgrep tabminerva)`
    
    Kärnfilen sparas i `/tmp/tabminerva.core`. Tableau Prep fortsätter att köras normalt.

## Vanliga fel när kommandoraden används för att köra flöden

Du kan köra flöden från kommandoraden för att uppdatera utdatafilerna i stället för att öppna Tableau Prep Builder för att köra varje flöde manuellt. Även om denna process hjälper till att bygga effektivitet i din flödesprocess kommer du att få fel när du kör denna process om din syntax är felaktig eller om du saknar inloggningsuppgifter för dina anslutningar eller utmatningsplatser.

En lista över alla kommandoradsalternativ som stöds i Tableau Prep finns i [Kommandoradsreferens för Tableau Prep](https://help.tableau.com/current/prep/sv-se/prep_command_line_reference.htm).

Följande tabell beskriver vanliga fel och hur man löser dem. Information om hur man kör flöden från kommandoraden finns i [Uppdatera flödesutdatafiler från kommandoraden](https://help.tableau.com/current/prep/sv-se/prep_run_commandline.htm).

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr><th>Fel</th><th>Orsak</th><th>Så här fixar du det</th></tr><tr><td>”Argument saknas”</td><td>Ett av de erforderliga kommandoradsargumenten saknas.</td><td>Använd ”tableau-prep-cli -help” för att se en lista över argumenten för kommandoraden.</td></tr><tr><td>”Det går inte att läsa anslutningsfilen.”</td><td>Det finns fel i syntaxen eller formatet i credentials.json-filen för indataanslutningarna.</td><td>Kontrollera syntaxen för indataanslutningarna i .json-filen. Mer information och exempel finns i <a href="https://help.tableau.com/current/prep/sv-se/prep_run_commandline.htm" target="_blank" class="xref">Uppdatera flödesutdatafiler från kommandoraden</a>.</td></tr><tr><td><p>”Det finns fel i flödet. Flödet kunde inte köras.</p><p>Kontrollera att .json-filen för inloggningsuppgifter innehåller alla erforderliga inloggningsuppgifter. Öppna flödet i Tableau Prep Builder för att visa felinformation.”</p></td><td><p>Inloggningsuppgifter saknas i filen credentials.json för indataanslutningarna eller så innehåller flödet fel.</p></td><td><p>Kontrollera att .json-filen har behörighet för alla anslutningar och öppna sedan flödesfilen i Tableau Prep Builder för att se om det finns några fel i flödet.</p><p>Om flödet har fel måste du åtgärda dem och publicera flödet på nytt i Tableau Server, och försök sedan köra processen igen.</p></td></tr><tr><td>”Kunde inte hitta matchning för&lt;hostname of inputConnections &gt;”</td><td>Filen credentials.json saknar en post för värdnamnet (servernamn).</td><td><p>Se till att filen credentials.json innehåller korrekta inloggningsuppgifter för värdnamnet (servernamn).</p><p>Mer information och exempel finns i <a href="https://help.tableau.com/current/prep/sv-se/prep_run_commandline.htm" target="_blank" class="xref">Uppdatera flödesutdatafiler från kommandoraden</a>.</p></td></tr><tr><td>”Vi har inte inloggningsuppgifter för alla anslutningar i tfl/tflx-filen. Följande anslutning(ar) hittades inte: &lt;hostname of inputConnections&gt;”</td><td>Filen credentials.json saknas eller har felaktiga inloggningsuppgifter för värdnamnet (servernamnet) som visas i felmeddelandet.</td><td><p>Se till att credentials.json-filen innehåller korrekta inloggningsuppgifter för värdnamnet (servernamnet) som anges i felmeddelandet.</p><p>Mer information och exempel finns i <a href="https://help.tableau.com/current/prep/sv-se/prep_run_commandline.htm" class="xref">Uppdatera flödesutdatafiler från kommandoraden</a>.</p></td></tr><tr><td>”Fel vid inloggning i server &lt;serverUrl&gt; som användare &lt;userName&gt;. Vänligen kontrollera inloggningsuppgifterna.”</td><td>Filen credentials.json har felaktiga inloggningsuppgifter för Tableau Server.</td><td><p>Kontrollera att filen credentials.json innehåller alla korrekta inloggningsuppgifter och element för utdataanslutningen.</p><p>Mer information och exempel finns i <a href="https://help.tableau.com/current/prep/sv-se/prep_run_commandline.htm" class="xref">Uppdatera flödesutdatafiler från kommandoraden</a>.</p></td></tr><tr><td>”Det gick inte att logga in &lt;userName&gt; på servern &lt;serverUrl&gt;(&lt;contentUrl&gt;)”</td><td>Filen credentials.json har felaktiga inloggningsuppgifter för Tableau Server.</td><td><p>Kontrollera att filen credentials.json innehåller alla korrekta inloggningsuppgifter och element för utdataanslutningen.</p><p>Mer information och exempel finns i <a href="https://help.tableau.com/current/prep/sv-se/prep_run_commandline.htm" class="xref">Uppdatera flödesutdatafiler från kommandoraden</a>.</p></td></tr><tr><td>”Vi har inga inloggningsuppgifter för Tableau Server för att publicera extrakt för en eller flera utmatningsnoder i tfl/tflx-filen.”</td><td>Filen credentials.json skickades inte in som ett kommandoradsargument, eller också saknar den inloggningsuppgifter för utmatningsanslutningen.</td><td><p>Se till att sökvägen till credentials.json-filen ingår i kommandoraden och kontrollera att credentials.json-filen innehåller alla korrekta inloggningsuppgifter och element för utdataanslutningen.</p><p>Mer information och exempel finns i <a href="https://help.tableau.com/current/prep/sv-se/prep_run_commandline.htm" class="xref">Uppdatera flödesutdatafiler från kommandoraden</a>.</p></td></tr><tr><td>”Loom rest API-server startades inte”</td><td>Installationen eller miljöinställningen är felaktig.</td><td><p>Se till att Tableau Prep Builder har installerats korrekt och att du kör kommandot som administratör.</p><p>För information om hur du installerar Tableau Prep Builder, se <a href="https://help.tableau.com/current/desktopdeploy/sv-se/desktop_deploy_download_and_install.htm" target="_blank">Installera Tableau Desktop eller Tableau Prep Builder från användargränssnittet</a>.</p></td></tr><tr><td>”Fel. Filen finns inte.”</td><td>Sökvägen till flödesfilen är felaktig.</td><td>Kontrollera att rätt sökväg till flödesfilen finns med på kommandoraden.</td></tr><tr><td>”Fel. Anslutningsfilen finns inte.”</td><td>Sökvägen till filen credentials.json är felaktig.</td><td>Se till att rätt sökväg till credentials.json-filen ingår i kommandoraden.</td></tr><tr><td>”Kunde inte hitta matchning för &lt;mapr01:5181&gt;,&lt;mapr02:5181&gt;,&lt;mapr03:5181&gt;”</td><td>Du måste ange ett specifikt port-ID när du ansluter till Apache Drill med ZooKeeper.</td><td>Inkludera en credentials.json-fil i kommandoraden som anger ”port”: 31010 för inmatningsuppgifterna.</td></tr></tbody></table>

## Vanliga Tableau Prep-fel

I följande tabell beskrivs några vanliga fel som du kan stöta på när du använder Tableau Prep och lösningar du kan prova.

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col><col></colgroup><tbody><tr><th>Fel</th><th>Orsak</th><th>Så här fixar du det</th><th>Kunskapsartikel</th></tr><tr><td>Det går inte att ansluta till Tableau Server. Kontrollera att servern är igång och att URL:en är korrekt. <code>tableauErrorCode=0xD5A9A6F9; tableauStatusCode=UNAUTHENTICATED; exceptionName=VizportalAuthenticationException</code></td><td>En proxy eller brandvägg blockerar den inbäddade webbläsaren i Tableau Prep Builder från att slutföra handskakningen för Tableau Cloud-inloggning.</td><td><p>Samarbeta med IT-avdelningen för att godkännandelista Tableau Cloud-URL:er via proxyn.</p><p>Logga ut och sedan in igen inifrån Tableau Prep Builder.</p><p>Om det finns ett automatiskt proxykonfigurationsskript kontrollerar du att det hanterar autentiseringen utan att fråga efter inloggningsuppgifter.</p></td><td><a href="https://kb.tableau.com/articles/issue/Unable-to-sign-in-to-Tableau-Online-from-Tableau-Prep-Builder-in-an-authentication-required-Proxy-environment?lang=sv-se" target="_blank">Det går inte att logga in i Tableau Online från Tableau Prep Builder i en proxymiljö som kräver autentisering</a></td></tr><tr><td><p>Det SSL-certifikat som krävs kanske saknas eller inte stämmer överens med Tableau Server-certifikatet för [servervärdnamn].</p><p>Visas även som ”Det går inte att hitta den begärda certifikatsökvägen för flödes-ID” när flöden körs på servern.</p></td><td>SSL-certifikatkedjefil saknas i Tableau Server eller så är kedjefilen inte installerad på datorn som kör Tableau Prep Builder. I vissa fall orsakas problemet av att en AWS-belastningsutjämnare använder en inkompatibel TLS-policy.</td><td><p>Kontrollera att SSL-certifikatkedjefilen är uppladdad i Tableau Server.</p><p>Installera certifikatet på datorn som kör Prep Builder (om ”Filen är ogiltig för användning som följande: säkerhetscertifikat” returneras när du dubbelklickar och väljer ”Installera certifikat”, kan själva certifikatfilen vara felaktig). Samarbeta med IT-avdelningen för att exportera en giltig kedjefil.</p><p>Om det är du som använder en AWS-belastningsutjämnare nedgraderar du policyn till ELBSecurityPolicy-TLS-1-2-2017-01.</p></td><td><a href="https://kb.tableau.com/articles/issue/error-the-required-ssl-certificate-might-be-missing-or-doesn-t-match-the-tableau-server-certificate-for-serverhostname-signing-in-from-tableau-prep?lang=sv-se" target="_blank">Fel – det SSL-certifikat som krävs kanske saknas eller stämmer inte överens med Tableau Server-certifikatet – inloggning från Tableau Prep</a></td></tr><tr><td><p>Tableau Prep Builder avslutades på grund av att en underliggande process oväntat avbröts. Om problemet kvarstår kan du testa att installera om produkten.</p></td><td><p>Det här felet kan utlösas av flera faktorer: VPN/nätverkskonfiguration (bekräftas med Cato Network VPN som blockerar localhost-kommunikation), antivirusstörningar eller en skadad portfil när en specifik .tfl-fil öppnas.</p><p><b>Obs!</b> Tableau Prep Builder ska aldrig installeras på en Tableau Server-nod. Det är en känd orsak till det här felet.</p></td><td><p>Installera om, kontrollera AV-undantag och verifiera localhost IPv4/IPv6-kommunikation.</p><p>Om felet är VPN-specifikt kan du testa med en alternativ VPN för att isolera. Ta hjälp av nätverksteamet för att söka efter localhost-blockeringar.</p><p>Om felet är knutet till en specifik .tfl-fil ska du samla in Prep-loggar och IPS-dumpar för att undersöka tabminerva-processkrascher.</p><p>Kontrollera att Tableau Prep Builder inte är installerat på någon Tableau Server-nod.</p></td><td><a href="https://kb.tableau.com/articles/issue/error-tableau-prep-stopped-running-because-an-underlying-process-stopped-unexpectedly-when-starting-tableau-prep?lang=sv-se" target="_blank">Fel: Tableau Prep avslutades på grund av att en underliggande process oväntat avbröts när Tableau Prep startades</a></td></tr><tr><td>AqlProcessor-utvärdering misslyckades: avbruten – flödet misslyckas efter ett pivotsteg</td><td>Ett känt problem uppstod när värdet i en pivoterad kolumn ändrades efter pivotsteget.</td><td><p>Obs!  Den här lösningen gäller för version 2022.2 och senare.</p><p>Uppgradera till en version som omfattas av lösningen.</p><p>Som en tillfällig lösning för äldre versioner kan du undvika att ändra pivoterade kolumnvärden i steg nedströms från pivoten.</p></td><td><a href="https://kb.tableau.com/articles/Issue/error-system-error-an-error-occurred-while-communicating-with-data-source-loomdatasource-occurs-when-changing-the-value-of-a-pivoted-column-after-the-pivot-step?lang=sv-se" target="_blank">Fel: systemfel – ett fel uppstod vid kommunikation med datakällan (LoomDataSource) eftersom värdet i en pivoterad kolumn ändrats efter pivotsteget</a></td></tr><tr><td>Det här flödet kräver mer minne än vad som för närvarande är allokerat för att utföra den här åtgärden. Överväg att filtrera data eller dela upp flödet i mindre delar.</td><td>Flödets storlek eller komplexitet kräver mer minne än vad som finns tillgängligt för att slutföra flödesjobbet i Tableau Cloud.</td><td><p>Förenkla flödet. Prova att ta bort oanvända fält, tillämpa filter eller flytta filter eller aggregeringar före en koppling för att krympa tabellen.</p><p>Försök att dela upp flödet i mindre flöden och använd flödesutdata som indata för ett slutligt flöde.</p><p>Fler idéer finns i <a href="https://www.tableau.com/sv-se/blog/best-practices-authoring-data-preparation-flow" target="_blank">Best Practices to Improve the Performance of Your Data Preparation Flows</a> (på engelska).</p></td><td><a href="https://help.salesforce.com/s/articleView?id=001474406&amp;type=1" target="_blank">Error ”Cannot allocate ###### bytes of memory: The `global memory limit` limit of ###### bytes was exceeded” When Attempting to Run a Flow</a></td></tr><tr><td>Det går inte att publicera datakällan – flödet körs lokalt eller vid utmatning till en .hyper-fil, men misslyckas vid publicering till Tableau Cloud.</td><td>Flödet misslyckas på grund av att temp-filens storlek överskrider Tableau Cloud-gränserna. Felet visas även när ett flöde misslyckas med minnesrelaterade SQL-fel (t.ex. stora JOIN-åtgärder) som bara dyker upp i Tableau Cloud, inte lokalt.</td><td><p>Växla utdata till en lokal .hyper-fil för att bekräfta att problemet är Cloud-specifikt.</p><p>Minska flödets komplexitet, dela upp det i mindre flöden, ta bort oanvända kolumner eller använd liveanslutningar.</p></td><td>Ej tillämpligt</td></tr><tr><td>Prep Builder kan inte öppnas i Windows. Felsökningsloggar visar ett fel som är relaterat till en relativ sökväg för temp-mappen.</td><td><p>Windows TEMP-miljövariabeln är inställd på en relativ sökväg (t.ex. <code>%USERPROFILE%\AppData\Local\Temp</code>) eller innehåller en duplicerad sökvägspost.</p><p>Tableau Prep Builder kräver en absolut sökväg.</p></td><td><p>Kontrollera att Windows TEMP-miljövariabeln är inställd på en absolut sökväg (t.ex. <code>C:\Users[username]\AppData\Local\Temp</code>).</p><p>Ta bort alla dubblettposter från TEMP-variabeln.</p></td><td>Ej tillämpligt</td></tr></tbody></table>

## Andra artiklar i det här avsnittet