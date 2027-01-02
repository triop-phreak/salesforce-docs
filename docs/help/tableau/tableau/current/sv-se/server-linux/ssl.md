---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 690911554d9b5d3743a2885bbf3cb7433bd172bed3cd4dbc3a7896e88a05cc96
title: SSL (Secure Sockets Layer)
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/ssl.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/ssl.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fe334522f69d86b5312a35c742c83865f6cb49fd69500bdddd4ac4d8f8fcde66
description: Overview of using SSL to encrypt communication with Tableau Server.
---
[Hoppa till huvudinnehåll](#main-content)

# SSL (Secure Sockets Layer)

På de här sidorna använder vi termen ”SSL” som en bred benämning på den säkerhetsteknik som upprättar en krypterad länk mellan webbservrar och klienter.Här ingår TLS (Transport Layer Security), efterföljaren till SSL och den teknik som används av Tableau Server.För att använda SSL måste du först installera ett SSL-certifikat på Tableau Server.

**Viktigt:** Från och med versionerna 2025.2 (Tableau Desktop), 2025.3 (Tableau Server) och juni 2025 (Tableau Cloud) använder Tableau OpenSSL 3.4.x och säkerhetsnivå 2.Säkerhetsnivå 2 kräver nycklar på 2 048 bitar eller längre.Alla befintliga säkerhetsnycklar på nivå 1 fungerar inte längre och du måste generera och driftsätta ett nytt nyckelpar.Om du har genererat nycklar med en längd på minst 2 048 bitar, som rekommenderat, behöver du inte vida någon åtgärd.Mer information finns i [Skapa en nyckel](https://help.tableau.com/current/server-linux/sv-se/ssl_cert_create.htm#generate-key).

Du kan konfigurera Tableau Server för att använda SSL på följande sätt:

- Använda SSL för extern HTTP-trafik från klienter (Tableau Desktop, webbläsare, API:er och tabcmd.exe) till Tableau Server.
- Använda ömsesidig (tvåvägs) SSL mellan klienter (Tableau Desktop, webbläsare, API:er och tabcmd.exe) och Tableau Server.Om du använder ömsesidig SSL behöver även varje klient ett certifikat.
- Använda SSL för HTTP-trafik mellan interna serverkomponenter och lagringsplatsen.Det här kan konfigureras som obligatoriskt för alla anslutningar, valfritt för användaranslutningar eller inaktiverat för alla anslutningar (rekommenderas inte).
- Använda SSL för kommunikation mellan interna serverkomponenter och tjänster.Den här funktionen lades till i version 2026.3.0.

**Obs!** Tableau Server använder SSL för användarautentisering.SSL används inte för att hantera behörigheter och auktorisering för innehåll (datakällor och arbetsböcker) som hanteras på Tableau Server.

## Andra artiklar i det här avsnittet