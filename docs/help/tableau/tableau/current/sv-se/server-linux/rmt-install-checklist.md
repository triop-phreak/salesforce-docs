---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f7f39badf7a8c91cfc267a0d7362510000b6acb438f3b65e2b4a3abd49675cb8
title: Checklista för förinstallation
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/rmt-install-checklist.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/rmt-install-checklist.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d3a5fa3502e8265764c672c8b57b616f3d5149a8b7247edd8dcbb8094d46ab69
description: Preinstallation checklist of requirements for the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Hoppa till huvudinnehåll](#main-content)

# Checklista för förinstallation - Tableau Resource Monitoring Tool

Följande avsnitt ger förutsättningar för installation av Tableau Resource Monitoring Tool. Här beskrivs också de operativsystembehörigheter som krävs för de tjänstkonton som används.

## Dator-, nätverks- och kontokrav

**Obs!** RMT-servern och -agenten (Resource Monitoring Tool) är inte kompatibla med Federal Information Processing Standard (FIPS) 140-2 och fungerar inte korrekt på operativsystem som körs med FIPS-läge aktiverat.  

Fyll i följande förutsättningar innan du installerar Tableau Resource Monitoring Tool.

1. Se till att du har administrativa behörigheter för alla datorer som kommer att köra Resource Monitoring Tool. Detta inkluderar datorn som kör RMT-servern, och alla Tableau Server-noder i installationen som du kommer att övervaka med Resource Monitoring Tool.
2. Öppna port 5672 för inkommande TCP-trafik till datorn som kör RMT Server
    
    Agentprogrammet Resource Monitoring Tool skickar de data som det samlar in via port 5672, så datorn där RMT-servern är installerad måste tillåta inkommande TCP-trafik på den porten.
3. Öppna följande portar:
    
    - Öppna port 80 för inkommande TCP-trafik till datorn som kör RMT Server
        
        Detta är porten där RMT Server kommer att vara värd för webbgränssnittet. Observera att vi kan ändra portnumret under installationen om det redan finns en tredjepartstjänst som använder det. För att göra webbgränssnittet tillgängligt utanför RMT Server måste denna port öppnas.
    - Öppna port 443 för inkommande TCP-trafik till datorn som kör Resource Monitoring Tool RMT Server.
        
        Detta är porten där anslutningarna kommer från agenten vid test av anslutningen till RMT Server.
    - Öppna port 5672 och 5671 (TLS-anslutningar) för utgående TCP-trafik på alla agentnoder.
        
        Agentprogrammet skickar de data som det samlar in till RMT-servern med den här porten.
    - Öppna port 80 för utgående TCP-trafik på alla datorer med Agent.
        
        Med jämna mellanrum kommer agenten att göra förfrågningar till RMT Servers webbgränssnitt.
    - Öppna port 443 för utgående TCP-trafik på alla datorer med Agent.
        
        Detta är porten där agenten testar sin anslutning till RMT Server.
    
    För mer information om portar och kommunikation, se [Kommunikationsportar för Tableau Resource Monitoring Tool](https://help.tableau.com/current/server-linux/sv-se/rmt-ports-comms.htm).
4. Kontrollera att alla agentdatorer kan kontakta RMT Server.
    
    Webbgränssnittet där RMT Server är värd är bundet till ett specifikt värdnamn eller IP-adress under installationsprocessen. Den kommer endast att svara på förfrågningar som skickas till det specifika värdnamnet. Till exempel, om RMT Server är konfigurerad för att vara värd på http://RMTServer/ men agenterna endast kan kontakta RMT Server via http://myrmtserver.myserver.com/ så kommer förfrågningarna inte att gå igenom.
5. Samla inloggningsuppgifter för ett Tableau Server administratörskonto.
    
    Resource Monitoring Tool kommer att använda Tableau Server webb-API för att samla in information om innehållet, så det kommer att behöva inloggningsuppgifter för en användare som är en Tableau Server-administratör och kan komma åt alla platser, projekt, osv. Vi rekommenderar att du skapar en dedikerad till Resource Monitoring Tool, men det kan vara vilken användare som helst som är en Tableau Server-administratör.
    
    **Obs!** RMT har inte stöd för SAML men fungerar med en Server-installation som använder SAML SSO. För att göra detta behöver du ett lokalt identitetsregister konfigurerat för Tableau Server och lokalt ange ett lösenord för administratörskontot som ska användas av RMT.
6. Aktivera åtkomst till Tableau Server-lagringsplatsdatabasen : **Detta är ett krav från och med version 2022.3.**
    
    Resource Monitoring Tool kommer åt lagringsplatsdatabasen direkt av prestandaskäl. För att detta ska fungera måste åtkomst till lagringsplatsen vara aktiverad, med ett lösenord angivet för skrivskyddade databasanvändare. Mer information finns i [Aktivera åtkomst till Tableau Server-lagringsplatsen](https://help.tableau.com/current/server-linux/sv-se/perf_collect_server_repo.htm#Get).
7. Om du vill använda SSL-anslutningar mellan Resource Monitoring Tool och Tableau Server-lagringsplatsen, se till att Tableau Server är konfigurerad att använda SSL för interna Postgres-anslutningar. Mer information finns [Konfigurera SSL för intern Postgres-kommunikation](https://help.tableau.com/current/server-linux/sv-se/ssl_config_postgres.htm).
    
    Med Resource Monitoring Tool kan du antingen använda certifikatfilen (`server.crt`) eller tumavtrycket för SSL-anslutningarna. Certifikatfilen för Postgres-databasen installeras på:
    
    `/var/opt/tableau/tableau_server/data/tabsvc/config/pgsql_<version>/security`
    
    Om du planerar att använda certifikatfilen (`server.crt`) kopierar du certifikatfilen som genereras av Tableau Server för interna Postgres SSL-anslutningar till datorn där du planerar att installera RMT Server. Kontrollera att operativsystemet litar på certifikatet.
8. Bekräfta att REST API är aktiverat på Tableau Server (detta är standard). Använd kommandot `tsm configuration get -k api.server.enabled` för att göra detta. Ett returvärde på `true` betyder att REST API är aktiverat. Om du vill aktivera REST API använder du kommandot `tsm configuration set`. Du hittar mer information i avsnittet om [api.server.enabled](https://help.tableau.com/current/server-linux/sv-se/cli_configuration-set_tsm.htm#rest_api_enabled).
9. Granska storleken på Tableau Server-loggarna. När agentserver har installerats och konfigurerats, bearbetar Resource Monitoring Tool relevanta historiska data från Tableau Server-loggar innan data visas. Om det finns en stor mängd historiska loggdata kan det ta ett tag att bearbeta informationen. Detta kan leda till att bearbetningen av nyare händelser på servern fördröjs.
    
    Om du är orolig för fördröjning och inte har historisk information kan du göra följande för att rensa befintliga filer:
    
    - [Ta bort filer som inte behövs](https://help.tableau.com/current/server-linux/sv-se/maintenance_cleanup.htm) och överväg att använda [Ögonblicksbilder av loggfiler (arkivloggar)](https://help.tableau.com/current/server-linux/sv-se/logs_archive.htm) innan du tar bort loggfiler.
    
    **Obs!** Prestandadata som CPU-användning och minnesanvändning samlas inte in med hjälp av historiska loggdata. De samlas in efter att agenten har installerats och konfigurerats så att rensning av historiska data inte påverkar prestandadata.
10. (valfritt) Samla in anslutningsinformation för en SMTP-server som RMT Server kan komma åt.
    
    Om du vill ha e-postaviseringar måste du förse RMT-servern med, användarnamn och lösenord (om sådant finns) och portnummer för en SMTP-server som den kan använda för att skicka e-postmeddelandet, samt TLS-versionen. För närvarande krävs TLS-version 1.2, men TLS-version 1.3 stöds också. Om du vill använda TLS version-1.3 ska du kontrollera att du har Open SSL 1.1.1f eller senare på datorn där RMT Server ska installeras. Mer information finns i [E-postaviseringar](https://help.tableau.com/current/server-linux/sv-se/rmt-config-configGui.htm#smtp_config).[E-postaviseringar](https://help.tableau.com/current/server-linux/sv-se/rmt-config-configGui.htm#smtp_config)
11. (valfritt) Verifiera behörigheter för operativsystemtjänstkonton för icke-standardkonton.
    
    Du kan behöva göra detta eftersom din organisation har specifika säkerhetskrav som kräver att du använder redan definierade systemkonton eller användare.
    
    Du kan hitta information om standardbehörigheterna här: [Standardbehörigheter för installation – Tableau Resource Monitoring Tool](https://help.tableau.com/current/server-linux/sv-se/rmt-install-perms.htm)

### Vem kan göra detta?

För att göra alla de steg som beskrivs ovan måste du vara en administratör på den dator där du installerar Resource Monitoring Tool, och vara en Tableau Server-administratör.