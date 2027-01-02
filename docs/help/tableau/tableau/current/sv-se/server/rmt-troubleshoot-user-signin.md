---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fbbaf906ce3a7f5505f132fcd605f88dae67395d8e22b45a9eb50dbcbbe3c100
title: Felsöka användarautentisering
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/rmt-troubleshoot-user-signin.md
canonical_url: https://help.tableau.com/current/server/sv-se/rmt-troubleshoot-user-signin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 93049eee566c7c6ce7223fdf45976817a5a6c5a2d577750671e5981f2e941567
description: Troubleshoot user authentication and sign-in issues in the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Hoppa till huvudinnehåll](#main-content)

# Felsöka användarautentisering

När en användare av Resource Management Tool inte kan logga in på RMT kan det finnas olika anledningar till detta. Felsökningsstegen beror på vilken version av RMT som används och vilken typ av autentisering användaren har konfigurerats med.

## Felsöka problem med användarautentisering i RMT

Felsök problemet när en användare inte kan logga in på Resource Management Tool genom att kontrollera följande:

- Har det användarnamn som de anger lagts till som en användare i RMT?
- Vilken typ av autentisering har användaren i RMT?
    - **Lokalt:** Om användaren har lokal autentisering ska lösenordet återställas och ett nytt utfärdas.
    - **Delegerat** (version 2023.1.0 och senare)**:**
        - Se till att användarnamnet är korrekt angett i RMT om användaren har delegerat autentisering. Det ska inte inkludera domänen, vare sig före eller efter användarnamnet:
            - Korrekt: `<username>`
            - Felaktig: `<subnet.network>\<username>` eller `<username@<subnet>.<network>`
        - Be användaren bekräfta sina autentiseringsuppgifter. Detta kan göras genom att logga in på ett annat system som använder dennes domänuppgifter.
        - Se till att användaren inte är spärrad på grund av ett för stort antal misslyckade inloggningsförsök (detta hanteras inte av RMT. Detta måste korrigeras IT-support).

**Obs!** Från och med version 2025.1.1 har vi lagt till en konfiguration för att förhindra domänutelåsning. Där kan du ange ett tröskelvärde för antal misslyckade inloggningsförsök i följd innan RMT ska avsluta inloggningsförsöken. Syftet är att ge dig flexibla alternativ för att avsluta inloggningsförsök från RMT, så att du ska kunna undvika att domänutelåsning sker på grund av för många misslyckade inloggningsförsök. Mer information finns i [Konfigurationsnycklar som stöds](https://help.tableau.com/current/server/sv-se/rmt-admin-cmdline.htm#SupportedConfigKeys_rmt).

## Använda loggar för att felsöka autentiseringsproblem

Loggar för autentiseringsproblem finns på: `\[Install Directory]\master\logs\web\tabrmt_YYYMMDD.log`.

Strängar med fel att leta efter:

- ”Ogiltigt lösenord för användare” – en användare angav det giltiga användarnamnet, mappat till en RMT-användare som har tilldelad lokal autentisering. Ett ogiltigt lösenord angavs dock.
- ”Användaren angav inte rätt lösenord” – en användare angav rätt användarnamn, mappat till en RMT-användare som har tilldelad delegerad autentisering. Ett ogiltigt lösenord angavs dock.
- ”Utför åtgärdsmetod \\”Tableau.PowerTools.Server.Master.Web.Controllers.AuthenticationController.Login” – ett inloggningsförsök utfördes.

## Vem kan göra detta?

Du måste vara en administratör på datorn och en Resource Monitoring Tool\-administratör för att kunna felsöka problem med användarautentisering.