---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 03d6e436d75081b68809ed0343e8fbfdbdf9bdc2f8dea1e16e0fea6278ffb325
title: Få autentisering från Tableau Server
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/trusted_auth_webrequ.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/trusted_auth_webrequ.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7a2ffe4db1b73c1a3d54c501c3e481c2c3294c4e9d6bf656afc0e613b176f1e2
description: Configure your web server to get tickets from Tableau Server via POST.
---
[Hoppa till huvudinnehåll](#main-content)

# Få autentisering från Tableau Server

När du har [lagt till betrodda IP-adresser](https://help.tableau.com/current/server-linux/sv-se/trusted_auth_trustIP.htm) till Tableau Server är du redo att konfigurera webbservern för att få autentisering från Tableau Server via POST-förfrågningar ([steg 2 i diagrammet](https://help.tableau.com/current/server-linux/sv-se/trusted_auth.htm)). POST-förfrågan måste skickas till `http://<server_name>/trusted`. Till exempel måste POST-begäran skickas till `http://tabserv/trusted` och inte `http://tabserv`.

**Obs!** Om SSL är aktiverat måste https användas istället för http. Till exempel:  `https://tabserv/trusted`.

Här är data du kan använda i en POST-förfrågan till Tableau Server:

- **`username=<username>`** (obligatoriskt): Användarnamnet för en licensierad Tableau Server-användare. Om du använder lokal autentisering kan användarnamnet vara en enkel sträng (till exempel `username=jsmith`). Om du använder Active Directory med flera domäner måste domännamnet inkluderas med användarnamnet (till exempel `username=MyCo\jsmith`).
- **`target_site=<site id>`** (obligatoriskt om vyn inte finns på standardplatsen): Anger den plats där vyn finns om Tableau Server kör [flera platser](https://help.tableau.com/current/server-linux/sv-se/sites.htm) och vyn finns på en annan plats än standardplatsen (till exempel `target_site=Sales`). Värdet du använder för `<site id>` bör vara det [webbplats-ID](https://help.tableau.com/current/server-linux/sv-se/sites_add.htm) som angavs när webbplatsen skapades. Det här värdet är skiftlägeskänsligt. Om webbplats-ID:et är `SAles`, måste `target_site=SAles`.
- **`client_ip=<IP address>`** (valfritt): Används för att ange IP-adressen för den dator vars webbläsare har tillgång till vyn (till exempel `client_ip=123.45.67.891`). Det är inte IP-adressen för webbservern som gör POST-begäran från Tableau Server. Se [Valfritt: Konfigurera matchning av klient-IP](https://help.tableau.com/current/server-linux/sv-se/trusted_auth_optional.htm) för mer information om du väljer att använda den här parametern.

Svaret från Tableau Servers gällande POST-begäran är en unik sträng (autentiseringen). Om Tableau Server inte kan bearbeta begäran kommer `-1` att returneras. Se [Biljettvärde -1 returneras från Tableau Server](https://help.tableau.com/current/server-linux/sv-se/trusted_auth_trouble_1return.htm) för tips om hur man korrigerar detta. För att användare ska kunna autentisera sig när de klickar på en inbäddad vy webbläsaren dessutom konfigureras för att [tillåta cookies från tredje part](https://help.tableau.com/current/server-linux/sv-se/trusted_auth_trouble_cookie.htm).

Autentiseringsformatet ändrades i Tableau Server 10.2. Autentiseringsformatet är nu en sträng som består av två delar. Varje del är en 128 bitars sträng som är kodad innan den returneras till klienten. Den första delen är ett universellt unikt ID (UUID v4) som är kodat enligt Base64. Den andra delen är en säker och slumpmässig sträng med 24 tecken. Sammanlänkningen av dessa delar kan uttryckas som Base64(UUIDv4):SecureRandomString. Ett exempel på en autentisering kan se ut så här: `9D1ObyqDQmSIOyQpKdy4Sw==:dg62gCsSE0QRArXNTOp6mlJ5`.

Därefter måste du lägga till kod som låter webbservern [konstruera en webbadress](https://help.tableau.com/current/server-linux/sv-se/trusted_auth_webURL.htm) för vyn som inkluderar vyns plats och autentisering.