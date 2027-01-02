---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 75925bb69c9889b6f427c33949d9c6c3ae0cfa300143c3c6366e5773e55a85cc
title: Felsöka betrodd autentisering
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/trusted_auth_trouble.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/trusted_auth_trouble.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b986f0f0baccac671baf066df82cfc6eb1ca2554cdbcf62d4e3070366b07ea59
description: Troubleshoot common trusted authentication issues.
---
[Hoppa till huvudinnehåll](#main-content)

# Felsöka betrodd autentisering

Det här avsnittet innehåller några vanliga problem och fel som du kan stöta på när du konfigurerar betrodd autentisering.

En vanlig källa för betrodda autentiseringsfel är felkonfiguration med en proxyserver eller lastbalanserare. Om din Tableau Server fungerar bakom en omvänd proxyserver eller en lastbalanserare, se [Konfigurera Tableau Server till att fungera med en omvänd proxyserver och/eller en belastningsutjämnare](https://help.tableau.com/current/server-linux/sv-se/proxy.htm#Configur) och [Lägga till en belastningsutjämnare](https://help.tableau.com/current/server-linux/sv-se/distrib_lb.htm).

Den betrodda autentiseringsinformationen skrivs till `/var/opt/tableau/tableau_server/data/tabsvc/logs/vizqlserver/vizql-*.log`.

För att öka loggningsnivån från `info` till `debug`, kör följande kommandon:

tsm configuration set -k vizqlserver.trustedticket.log\_level -v debug
tsm pending-changes apply

För att testa driftsättningen av din betrodda autentisering [Testa betrodd autentisering](https://help.tableau.com/current/server-linux/sv-se/trusted_auth_testing.htm).

### Se även

För mer information kring felsökning av specifika fel, se nedan följande ämnen som finns tillgängliga i **andra artiklar i sektionen**:

Biljettbegäran via webbserver

- Biljettvärde -1 returneras från Tableau Server
- HTTP 401 – Ej auktoriserad
- HTTP 404 – Filen hittades inte
- Ogiltig användare (SharePoint eller C#)

**Biljett som löses in av tittare**

- Försök att lösa in biljetten från fel IP-adress
- Cookie-begränsningsfel

Navigera mellan flera inbäddade vyer

- Ett fel inträffade vid kommunikation med servern (403)

## Andra artiklar i det här avsnittet