---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 82f6883f881516a3f1ce710f0054cb746502d36fe4f9cfa734faa21fca46a6de
title: Använda Tableau-appen för Slack
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/slack_tableau.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/slack_tableau.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b1f14305e4909e7090cd8868c3a6190118828cfd5ab9ee89f922064c3d395395
description: Use the Tableau App for Slack to search, share, and receive notifications.
products:
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Ta emot meddelanden, söka och dela med Tableau-appen för Slack

Med Tableau-appen för Slack kan du jobba och samarbeta direkt i Slack. I Tableau 2023.1 och senare kan du söka efter vyer och arbetsböcker och enkelt komma åt ditt favoritinnehåll och nyligen visat Tableau-innehåll i Tableau-appen för Slack. I Tableau-appen för Slack kan du också visa ögonblicksbilder av visualiseringar med länkar tillbaka till Tableau-platsen så att du kan utforska vidare. Vissa funktioner (som att dela och söka efter Tableau-innehåll från Slack) är inte tillgängliga i Tableau Server än. För närvarande kan Tableau Server\-användare få aviseringar.

I Tableau 2021.3 och senare kan du få Tableau-meddelanden i Slack för datadrivna aviseringar, delade aktiviteter omnämnanden i kommentarer. Om meddelandet innehåller en vy eller arbetsbok som du har tillgång till, innehåller meddelandet även en visuell ögonblicksbild.

Administratörer kan ansluta en Tableau-plats till en Slack-arbetsyta för att aktivera Tableau-appen för Slack för hela organisationen. Mer information finns i ”Integrera Tableau med en Slack-arbetsyta” i hjälpen för [Tableau Cloud](https://help.tableau.com/current/online/sv-se/slack_admin.htm) eller [Tableau Server](https://help.tableau.com/current/server/sv-se/slack_admin.htm) .

När Tableau-administratören har anslutit Tableau-platsen till en Slack-arbetsyta gör du följande:

1. Lägg till Tableau-appen för Slack.
2. Välj **Anslut till Tableau**.
3. Logga in på Tableau-platsen.
4. Auktorisera appen genom att välja **Tillåt**.

**Obs!** Mer information om integritet finns i [integritetspolicyn](https://www.salesforce.com/company/privacy).

## Söka, dela och få tillgång till senaste och favoriter från Slack

På fliken **Hem** i Tableau-appen för Slack kan du söka efter vyer och arbetsböcker på din Tableau Cloud\-plats.

När du har hittat det Tableau-innehåll du letar efter kan du välja dess namn om du vill öppna det direkt i Tableau eller välja Dela om du vill skicka innehållet till en person eller en Slack-kanal. Du kan också skriva ett anpassat meddelande för att berätta om det Tableau-innehåll du delar.

![Sökrutan i Tableau-appen för Slack med resultatet för två Tableau-arbetsböcker.](/tableau/current/sv-se/pro/desktop/sv-se/Img/slack_search.png)

Välj **Dela med ögonblicksbild** för att inkludera en förhandsgranskning (kallas i Slack för ”link unfurling”) av Tableau-innehållet i meddelandet. Du kan dela en ögonblicksbild om Tableau-innehållet inte innehåller filter som begränsar dataåtkomsten (till exempel säkerhet på radnivå). Ögonblicksbilden är synlig för alla personer du delar den med, oavsett deras behörighetsnivå.

![En Tableau-länk som har delats i Slack, inklusive den förhandsvisade länken med en bild av arbetsboken och arbetsboksinformation.](/tableau/current/sv-se/pro/desktop/sv-se/Img/slack_unfurl.png)

Och utan att lämna Slack kan du komma åt nyligen visat Tableau-innehåll och dina Tableau-favoriter. På fliken **Hem** i Tableau-appen för Slack ser du de fem senast använda vyerna eller arbetsböckerna i Tableau. Du kan också komma åt fem av dina favoritvyer eller -arbetsböcker i Tableau.

Välj namnet på en Tableau-vy eller -arbetsbok för att öppna den direkt i Tableau eller välj menyn Fler åtgärder (...) om du vill dela favoritinnehåll eller nyligen visat Tableau-innehåll.

## Ta emot Tableau-meddelanden i Slack

#### Kommentarer

Få ett meddelande när du @nämns i en kommentar för att hålla konversationen igång. Mer information finns i [Kommentera på vyer](https://help.tableau.com/current/pro/desktop/sv-se/comment.htm).

![Ett Slack-meddelande som visar att en annan användare nämnt dig i en kommentar i Tableau.](/tableau/current/sv-se/pro/desktop/sv-se/Img/slack_mention.png)

#### Dela

Se när en teammedleam skickar en Tableau-resurs till dig, som en vy, en arbetsbok eller liknande. Mer information om delning finns i [Dela webbinnehåll](https://help.tableau.com/current/pro/desktop/sv-se/shareworkbooks.htm).

![En Slack-förhandsvisning av en Tableau-arbetsbok som har delats med dig](/tableau/current/sv-se/pro/desktop/sv-se/Img/slack_share.png)

#### Datadrivna aviseringar

Du kan ange ett tröskelvärde för dina data och meddelas när värdet uppnås. Mer information finns i [Skicka datadrivna aviseringar från Tableau Cloud eller Tableau Server](https://help.tableau.com/current/pro/desktop/sv-se/data_alerts.htm).

![Ett Slack-meddelande om en Tableau-instrumentpanel som har nått en definierad tröskel ](/tableau/current/sv-se/pro/desktop/sv-se/Img/slack_dda.png)

## Hantera Tableau-meddelanden i Slack

Platsadministratören för Tableau kan aktivera eller inaktivera alla meddelanden för platsen. Tableau-administratörer och administratörer av Slack-arbetsytor integrerar Tableau-platsen med Slack och bestämmer om platsanvändare kan ta emot meddelanden eller inte. Om detta har aktiverats och administratören för Tableau-platsen tillåter meddelanden kan alla platsanvändare få meddelanden i Slack via Tableau-appen för Slack. Ibland är meddelandeinställningarna inte tillgängliga på grund av att andra inställningar för platsen påverkar meddelandena.

Du kan styra vilka meddelanden som visas på Slack-arbetsytan eller inaktivera Slack-meddelanden genom att klicka på profilbilden eller dina initialer längst upp på sidan och sedan välja **Mina kontoinställningar**.

![Menyn Mina kontoinställningar i Tableau](/tableau/current/sv-se/pro/desktop/sv-se/Img/useracct_menus_acct.png)

Under Meddelanden markerar eller avmarkerar du kryssrutorna under **Slack** för omnämnanden i kommentarer, delning och dataaviseringar.

![Inställningar för Slack-meddelanden, inklusive kommentaromnämnanden, delning och dataaviseringar](/tableau/current/sv-se/pro/desktop/sv-se/Img/slack_notifysettings.png)

Välj Spara ändringar.

Mer information finns i **Ändra meddelandeinställningar** i [Hantera kontoinställningar](https://help.tableau.com/current/pro/desktop/sv-se/useracct.htm).

## Få tillförlitliga svar genom att ansluta Slackbot till Tableau Model Context Protocol (MCP)

När du har har anslutit Tableau Model Context Protocol (MCP) och Slackbot kan du fråga Slackbot om dina data på enkelt språk. Tableau MCP är förankrat i ditt sammanhang och dina data, så att du kan hantera Tableau-platsen och ställa följdfrågor till Slackbot avseende Slack-meddelanden, Slack-arbetsplatser eller andra verktyg som är anslutna till Slackbot via MCP. Mer information om Tableau MCP finns i [Tableau MCP-dokumentationen på GitHub](https://tableau.github.io/tableau-mcp/).

1. [Integrera Tableau med en Slack-arbetsyta](https://help.tableau.com/current/online/sv-se/slack_admin.htm). Om Tableau och Slack redan är integrerade kan din Tableau-administratör behöva [koppla bort Tableau-platsen från Slack](https://help.tableau.com/current/server/sv-se/slack_admin.htm#disconnect-a-tableau-site-from-slack) och återansluta för att få de senaste uppdateringarna.
2. [Lägg till Tableau-appen för Slack](https://slack.com/help/articles/202035138-Add-apps-to-your-Slack-workspace). Du kan behöva hjälp av en Slack-administratör för det här steget.
3. Öppna Slack och öppna därefter en konversation med Slackbot.
4. Klicka på appikonen (kontakt) för att bekräfta att Tableau MCP är anslutet.
5. Ställ en fråga till Slackbot om dina data med naturligt språk.

När Tableau MCP har konfigurerats kan du testa att ställa en fråga till Slackbot, till exempel ”Vilka datakällor har du tillgång till?” eller ”Vilka insikter kan du generera utifrån mina data från Tableau?”.

Du kan även skapa kunskaper som specificerar ditt företags specifika arbetsflöden eller bästa praxis för att använda Tableau. Du kan till exempel skapa en Slackbot-kompetens som genererar en veckorapport genom att aggregera insikter för vyer, datakällor och Tableau Pulse-mätvärden. Mer information finns i [How to work with Slackbot](https://slack.com/help/articles/202026038-How-to-use-Slackbot) (på engelska).

[Använda Tableau MCP med Slackbot på flera Tableau-platser](https://tableau.github.io/tableau-mcp/docs/configuration/mcp-config/authentication/oauth#hosted-tableau-mcp):

1. Koppla bort Slack från Tableau-platsen.
2. Logga in på en annan Tableau-plats i Slack.
3. Återanslut i Slackbot.