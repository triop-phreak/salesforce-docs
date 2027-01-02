---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d9870c81004e74dde4ac8fdbb1357a6f45a00ba77df4661cc748e85e1baff676
title: Hantera användare och autentisering i Tableau Resource Monitoring Tool (RMT)
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/rmt-server-roles.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/rmt-server-roles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6361244468094f51af5f57d2ede01f4263edd60a0e918dafe5db855b58a21265
description: Manage users, authentication, and server roles in the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Hoppa till huvudinnehåll](#main-content)

# Hantera användare och autentisering i Tableau Resource Monitoring Tool (RMT)

När RMT installeras skapas även en administratörsanvändare under konfigurationen. Den användaren har behörighet att utföra alla uppgifter på RMT Server. Du kan ett senare tillfälle lägga till andra användare och specificera vilka uppgifter de kan utföra relaterade till RMT.

## Lägga till en lokal användare

Lägg till användare i RMT genom att klicka på menyn Admin och välj Användare (det här alternativet kanske inte är tillgängligt om en miljö inte finns konfigurerad).

Lägga till en ny användare i Resource Monitoring Tool:

1. Öppna menyn **Admin** och välj Users.
2. Klicka på New User.
3. Ange ett användarnamn, lösenord och tillämpa serverrollerna.
4. Klicka på Save.

## Lägg till en delegerad användare

Från och med version 2023.1 kan användare autentiseras med sin domäns inloggningsuppgifter istället för att använda ett separat lösenord som sparas lokalt i RMT. När en användare som är konfigurerad för delegerad autentisering loggar in på RMT skickar RMT användaren och lösenordet som angavs till datorns operativsystem (OS) för verifiering.

**Obs!** Från och med version 2025.2 kan PAM-autentisering användas för delegerad autentisering. Mer information finns i [PAM-baserad autentisering i Tableau Resource Monitoring Tool (RMT)](https://help.tableau.com/current/server-linux/sv-se/rmt-admin-authentication-PAM.htm).

Lägga till en ny delegerad användare i Resource Monitoring Tool:

1. Öppna menyn **Admin** och välj Users.
2. Klicka på New User. Standard är en lokal användare.
3. Välj Operativsystem (delegerat).
4. Ange ett Användarnamn.
    
    Se till att _endast_ ange användarnamnet. Inkludera inte någon domän.
    
    När användaren loggar in på RMT anger denne sitt standardnätverkslösenord och operativsystemet verifierar sedan detta.
5. Välj de serverroller som användaren ska ha. Se nedan för mer information om serverroller.
6. Klicka på Save.

## Ändra användarautentisering

Från och med version 2023.1.0 kan en befintlig användare ändras från en autentiseringstyp till en annan. Så ändrar du en befintlig användares autentisering:

1. Klicka på ikonen Redigera.
2. Välj det Autentiseringsläge som ska användas:
    - Om läget Operativsystem (delegerat) används behöver du endast ange användarnamnet (utan domän). Användaren anger sitt eget lösenord vid inloggning. Befintligt lösenord som finns sparat i RMT raderas sedan och kan inte återställas.
    - Om läget RMT (lokalt) används måste du ange ett användarnamn och lösenord. Dessa sparas lokalt av RMT.
3. Bekräfta Serverrollerna som har valts för användaren.
4. Klicka på **Spara lösenord** för att spara ändringarna.

## Serverroller i Tableau Resource Monitoring Tool

Tableau Resource Monitoring Tool har flera serverroller som du kan tilldela användare för att ge dem behörighet att utföra vissa uppgifter.

I följande tabell anges de tillgängliga rollerna och vad de olika rollerna ger användaren för behörighet:

| Serverroller | Rollbeskrivning |
| --- | --- |
| Ladda ner loggpaket | Ladda ner loggfiler |
| Ladda ner TDS-filer | Ladda ner **.tds**\-filer |
| Generera återbetalningsrapporter | Generera återbetalningsrapporter |
| Hantering av server/miljö | Har behörighet att uppdatera alla konfigurationer |
| Användarhantering | Skapa och redigera användare |
| Webhook Management | Hantera meddelandeinställningar för Slack |

### Felsöka autentiseringsproblem

Se [Felsöka användarautentisering](https://help.tableau.com/current/server-linux/sv-se/rmt-troubleshoot-user-signin.htm) för mer information om hur användarinloggning och autentiseringsproblem felsöks.

## Andra artiklar i det här avsnittet