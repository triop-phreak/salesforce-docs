---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e1085e4da2177760d8604e0779a4f1ead46b4deb91293f5cc623d62c67d83894
title: Så här fungerar ömsesidig SSL
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/ssl_mutual_about.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/ssl_mutual_about.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 49177778033f9c2e5d6586defcb0a0bdaeba993857957eeec810cabc08cef942
description: Understand how mutual SSL authentication works with Tableau Server.
---
[Hoppa till huvudinnehåll](#main-content)

# Så här fungerar ömsesidig SSL

Ömsesidig (eller dubbelriktad) SSL-autentisering ger en kombination av en krypterad dataström, ömsesidig autentisering av både server och klient samt bekvämligheten med direktåtkomst. För att använda ömsesidig SSL med Tableau Server behöver du följande:

- Extern SSL konfigurerat på Tableau Server.
- Ett betrott CA-utfärdat SSL-certifikat för Tableau Server. Filen är en sammanfogning av certifikatutfärdarens certifikatfiler. En _certifikatutfärdare_ (CA) utfärdar certifikat till klientdatorer som ansluter till Tableau Server. Åtgärden när man laddar upp certifikatfilen till certifikatutfärdaren upprättar ett förtroende som gör det möjligt för Tableau Server att autentisera de enskilda certifikat som presenteras av klientdatorerna.
- Ett certifikat på varje klient som ansluter till Tableau Server.
- En Tableau Server som konfigurerats att använda ömsesidig SSL.

Tableau Server Och klienten verifierar att var och en av dem har ett giltigt certifikat och Tableau Server autentiserar användaren baserat på användarnamnet i klientcertifikatet.

Följande bild visar lite mer information om händelsesekvensen som inträffar med ömsesidig SSL.

![Ett diagram som visar kommunikationsprocessen mellan en Tableau Server-användare och Tableau Server.](/tableau/current/sv-se/server-linux/sv-se/Img/ssl_mutual02.png)

1. Användaren går till Tableau Server.
2. Tableau Server skickar sitt SSL-certifikat till klientdatorn.
3. Klientdatorn verifierar Tableau Server\-certifikatet.
4. Klientdatorn skickar certifikatet till Tableau Server.
5. Tableau Server verifierar klientcertifikatet.
6. Tableau Server refererar till användarnamnet i klientcertifikatet för att autentisera användaren.