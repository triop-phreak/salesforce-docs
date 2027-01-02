---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a0c5d3c24c1309848849af84953b06e1e15e152e1285fd2ed9ba87a37adeba6b
title: Tömma en Bridge Linux-klient före avstängning
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/to_bridge_drain.md
canonical_url: https://help.tableau.com/current/online/sv-se/to_bridge_drain.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6be7451fd7547baa7894e50349dd7eb7e37570a37f52adec4f12c70c9e2d84fd
description: Understand the security design of Tableau Bridge.
products:
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Tömma en Bridge Linux-klient före avstängning

När du kör Tableau Bridge på Linux i containrar eller kluster ska du använda tömningsfunktionen för att slutföra pågående extraktuppdateringar innan du stoppar klienten.

Tömning är valfri.Aktivera alternativet i Bridge-klientkonfigurationen.När tömning är aktiverat innebär ett kontrollerat stopp av containern en uppmaning till klienten att slutföra pågående arbete med extrakt av publicerade datakällor och sedan stänga ned, inom en tidsgräns som du anger.Ett tvångsstopp (med till exempel `docker kill` eller `SIGKILL`) utlöser ingen dränering.Då stoppas processen omedelbart.

När tömning är aktiverad och du utfärdar ett kommando för kontrollerat stopp går klienten över till tömningstillståndet och slutar omedelbart att ta emot, köa eller schemalägga nya extraktuppdateringsuppgifter.Klienten fortsätter att bearbeta de extraktuppdateringar för publicerade datakällor som pågår eller redan står i kö.Om alla pågående och köade uppdateringar slutförs inom tidsgränsen avslutas Bridge-processen omedelbart.Om tidsgränsen går ut först slutar Bridge vänta och avslutas.De uppdateringar som fortfarande pågivk vid den tidpunkten slutförs inte, och Tableau Cloud visar dem som misslyckade så att de kan köras igen.Om du vill undvika ofullständiga uppdateringar vid avstängning kan du ställa in tidsgränsen så att den är längre än din längsta typiska uppdatering.

Allmän information om hur du hanterar Bridge-klienter och -pooler finns i [Hantera pooler](https://help.tableau.com/current/online/sv-se/to_bridge_manage.htm).Information om klientproblem finns i [Felsöka problem med Tableau Bridge-klienten](https://help.tableau.com/current/online/sv-se/to_bridge_troubleshoot.htm).

## Förutsättningar

Följande krav måste uppfyllas för att det ska gå att tömma en Bridge Linux-klient:

- Bridge Linux-klienten körs på datorn eller behållaravbildningen.
- Skrivbehörighet finns till klientens JSON-konfigurationsfil (`TabBridgeClientConfiguration.txt`, som finns i klientens konfigurationsmapp).
- Containern eller datacentret stoppas via din containerkörtid eller orkestrerare (till exempel `docker stop`, `podman stop` eller borttagning eller nedskalning av Kubernetes-datacenter).
- Tidsgränsen för containerstopp (respitperiod) har ställts in som längre än din konfigurerade tidsgräns för tömning.Vi rekommenderar att tidsgränsen för tömning överskrids med några minuter för att förhindra avbrutna uppdateringar.Om respitperioden är kortare än `drainingTimeOutInSeconds` kommer körtidsmiljön tvångsstoppa containern innan tömningen slutförs, och eventuella pågående uppdateringar avbryts.

## Töm klienten

### Steg 1: Aktivera tömning och ange en tidsgräns

1. Öppna din driftsättnings konfigurationsfil för Bridge Linux-klienten (`TabBridgeClientConfiguration.txt`).
2. Lägg till eller redigera ett `drainingSettings`\-objekt.
    
    - Ställ in `enableDraining` på `true`.
    - Ställ in `drainingTimeOutInSeconds` på den längsta tiden i sekunder som klienten kan fortsätta med tömning innan den avslutas.Tillåtna värden är 60 till 14 400 (1 minut till 4 timmar).Värden under 60 sekunder justeras automatiskt till 60 sekunder.Värden över 14 400 sekunder (4 timmar) justeras automatiskt till 14 400 sekunder.En varning loggas när justeringen sker.
3. Spara filen.
4. Starta om eller distribuera om Bridge-klienten.

Exempel

`{   "drainingSettings": {   "enableDraining": true,   "drainingTimeOutInSeconds": 1800   }   }`

Standardvärde när funktionen inte är konfigurerad:

<table class="table--plain"><colgroup><col style="width: 391px;"><col></colgroup><tbody><tr><th style="font-weight: bold;">Inställning</th><th style="font-weight: bold;">Standard</th></tr><tr><td><code>enableDraining</code></td><td>false (tömning inaktiverad)</td></tr><tr><td><code>drainingTimeOutInSeconds</code></td><td>1 800 (30 minuter)</td></tr></tbody></table>

### Steg 2: Stoppa klienten för att börja tömma

Tömningen påbörjas när Bridge-processen tar emot en `SIGTERM`\- eller `SIGINT`\-signal.Kommandon som `docker stop`, `podman stop` och borttagning av Kubernetes-poddar skickar `SIGTERM` åt dig.Om du kör Bridge direkt på en värd i stället för i en container kan du skicka `SIGTERM` direkt till Bridge-processen för att utlösa en tömning.

**Obs!** Tvångsavslutningar (som `docker kill`, `kill -9` eller att ställa in en respitperiod på `0`) skickar en `SIGKILL`\-signal.`SIGKILL` kan inte hanteras av programmet, vilket leder till att tömningen kringgås och att pågående extraktuppdateringar avbryts omedelbart.

Standardrespitperioderna för orkestreraren är korta, därför måste du uttryckligen utöka dem så att de överstiger din `drainingTimeOutInSeconds`.Rekommendationen är att öka dem med några minuter för att möjliggöra ett korrekt avslut efter att det sista jobbet har slutförts:

- **Docker** eller **Podman**: ange flaggan `--time <seconds>` (standard är 10 sekunder).
- **Kubernetes**: ställ in `terminationGracePeriodSeconds` i datacenterspecifikationen (standard är 30 sekunder).

### Steg 3: Verifiera tömningskörningen

Använd någon av följande metoder för att verifiera att tömningen lyckats:

- **Klientloggar**: kontrollera loggutdata i `TabBridgeClientConfiguration.txt` för dessa poster:
    
    - `enableDraining=true; beginning graceful drain`: bekräftar att tömningen har påbörjats.Om `enableDraining=false` visas betyder det att inställningen inte tillämpades och att Bridge stoppades omedelbart utan tömning.
    - `BridgeDrainMetrics: outcome=natural`: anger att alla jobb slutfördes innan tidsgränsen gick ut och att processen avslutades på ett korrekt sätt.
    - `BridgeDrainMetrics: outcome=wait_elapsed`: anger att tidsgränsen nåddes innan alla jobb slutfördes.Eventuella uppdateringar som fortfarande var under körning vid den tidpunkten slutfördes inte.
    
    Om ditt konfigurerade `drainingTimeOutInSeconds` låg utanför det tillåtna intervallet bör du också kontrollera om det finns några loggade varningar om automatiska tidsgränsjusteringar.
- **Bridge-status**: granska sidan Jobb eller Bridge-extrakt i Tableau Cloud för att kontrollera att pågående jobb slutfördes innan klienten stängdes av.Jobb som inte slutfördes före avslut visas som misslyckade och kan köras om manuellt.

Information om hur du felsöker tömning finns i [Felsöka tömningsproblem.](https://help.tableau.com/current/online/sv-se/to_bridge_troubleshoot.htm#Troubleshooting_Draining_Issues)