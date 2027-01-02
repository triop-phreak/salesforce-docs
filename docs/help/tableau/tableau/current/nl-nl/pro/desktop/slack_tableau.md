---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 09a0baff753106c4cf9736d4a149f9be10ee3410d7966c64eaa21d675a14fd14
title: De Tableau-app voor Slack gebruiken
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/slack_tableau.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/slack_tableau.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4bfc168a15065605027032c85b33bf7cbd1dd0c1e16bf9956ded42d138862f7d
description: Use the Tableau App for Slack to search, share, and receive notifications.
products:
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Meldingen ontvangen, en zoeken en delen met de Tableau-app voor Slack

Met de Tableau-app voor Slack kunt u overal in Slack werken en samenwerken. In Tableau 2023.1 of hoger kunt u zoeken naar weergaven en werkmappen en eenvoudig toegang krijgen tot uw favoriete en recent bekeken Tableau-inhoud via de Tableau-app voor Slack. Met de Tableau-app voor Slack kunt u ook momentopnamen van visualisaties bekijken, met koppelingen naar uw Tableau-site zodat u deze verder kunt verkennen. Sommige functies (zoals het delen en doorzoeken van Tableau-inhoud vanuit Slack) zijn nog niet beschikbaar in Tableau Server. Momenteel kunnen Tableau Server\-gebruikers meldingen ontvangen.

In Tableau 2021.3 en hoger kunt u voor datagestuurde meldingen, deelactiviteiten en vermeldingen in opmerkingen Tableau-meldingen in Slack ontvangen. Als de melding een weergave of werkmap bevat waartoe u toegang hebt, bevat de melding ook een visuele momentopname.

Beheerders kunnen hun Tableau-site verbinden met een Slack-werkruimte om de Tableau-app voor Slack voor hun hele organisatie in te schakelen. Zie 'Tableau integreren met een Slack-werkruimte' in de Help bij [Tableau Cloud](https://help.tableau.com/current/online/nl-nl/slack_admin.htm) of [Tableau Server](https://help.tableau.com/current/server/nl-nl/slack_admin.htm) voor meer informatie.

Nadat uw Tableau-beheerder uw Tableau-site heeft verbonden met een Slack-werkruimte doet u het volgende:

1. Voeg de Tableau-app voor Slack toe.
2. Selecteer **Verbinden met Tableau**.
3. Log in bij uw Tableau-site.
4. Autoriseer de app door **Toestaan** te kiezen.

**Opmerking:** zie het [privacybeleid](https://www.salesforce.com/company/privacy) voor informatie over privacy.

## Zoeken en delen en toegang krijgen tot recente en favoriete inhoud vanuit Slack

U kunt op het tabblad **Startpagina** van de Tableau-app voor Slack zoeken naar weergaven en werkmappen op uw Tableau Cloud\-site.

Nadat u de gewenste Tableau-inhoud hebt gevonden, selecteert u de naam van de Tableau-inhoud om deze rechtstreeks in Tableau te openen of selecteert u Delen om de inhoud naar een persoon of Slack-kanaal te sturen. U kunt ook een aangepast bericht maken om context te bieden voor de Tableau-inhoud die u deelt.

![De pop-over Zoeken in de Tableau-app voor Slack toont de resultaten voor twee Tableau-werkmappen.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/slack_search.png)

Kies **Delen met momentopname** om een voorbeeld (Slack-link wordt ontvouwd) van de Tableau-inhoud in uw bericht op te nemen. U kunt een momentopname delen als de Tableau-inhoud geen filters bevat die de toegang tot data beperken (zoals beveiliging op rijniveau). Iedereen met wie u de momentopname deelt, kan deze zien, ongeacht hun toegangsniveau.

![Een Tableau-link die is gedeeld in Slack, inclusief de uitgevouwen link met een voorbeeldafbeelding van de werkmap en werkmapdetails.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/slack_unfurl.png)

U hebt daarnaast toegang tot recent bekeken Tableau-inhoud en uw Tableau-favorieten zonder dat u Slack hoeft te verlaten. Op het tabblad **Startpagina** van de Tableau-app voor Slack ziet u de vijf Tableau-weergaven of -werkmappen die u het laatst hebt bezocht. U hebt ook toegang tot vijf van uw favoriete Tableau-weergaven of -werkmappen.

Selecteer de naam van de Tableau-weergave of -werkmap om deze rechtstreeks in Tableau te openen of selecteer het menu Meer acties (...) om favoriete of recent bekeken Tableau-inhoud te delen.

## Tableau-meldingen ontvangen in Slack

#### Opmerkingen

Ontvang een melding wanneer u in een opmerking wordt @vermeld, zodat u het gesprek gaande houdt. Zie [Opmerkingen maken over weergaven](https://help.tableau.com/current/pro/desktop/nl-nl/comment.htm) voor meer informatie.

![Een Slack-melding waarin staat dat een andere gebruiker u heeft vermeld in een opmerking in Tableau.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/slack_mention.png)

#### Delen

Bekijk wanneer een teamgenoot een Tableau-asset, zoals weergaven en werkmappen, uw kant opstuurt. Zie [Webinhoud delen](https://help.tableau.com/current/pro/desktop/nl-nl/shareworkbooks.htm) voor meer informatie over delen.

![Een Slack-voorbeeld van een Tableau-werkmap die met u is gedeeld](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/slack_share.png)

#### Datagestuurde meldingen

U kunt een drempelwaarde voor uw data opgeven en een melding ontvangen wanneer deze drempelwaarde wordt bereikt. Zie [Datagestuurde meldingen verzenden vanuit Tableau Cloud of Tableau Server](https://help.tableau.com/current/pro/desktop/nl-nl/data_alerts.htm) voor meer informatie.

![Een Slack-melding over een Tableau-dashboard dat een bepaalde drempelwaarde heeft bereikt ](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/slack_dda.png)

## Tableau-meldingen voor Slack beheren

Uw Tableau-sitebeheerder kan alle meldingen op de site in- of uitschakelen. Tableau-beheerders en Slack-werkruimtebeheerders integreren uw Tableau-site met Slack en bepalen of sitegebruikers meldingen kunnen ontvangen. Als deze optie is ingeschakeld en de Tableau-sitebeheerder meldingen toestaat, kunnen alle sitegebruikers meldingen in Slack ontvangen via de Tableau-app voor Slack. Soms zijn de meldingsvoorkeuren niet beschikbaar omdat er voor de site andere instellingen zijn geconfigureerd die van invloed zijn op meldingen.

Als u wilt bepalen welke meldingen in uw Slack-werkruimte moeten worden weergegeven of als u Slack-meldingen wilt uitschakelen, klikt u bovenaan een pagina op uw profielafbeelding of initialen en selecteert u vervolgens **Mijn accountinstellingen**.

![Het menu Mijn accountinstellingen in Tableau](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/useracct_menus_acct.png)

Schakel onder Meldingen de selectievakjes onder **Slack** in of uit voor vermeldingen in opmerkingen, delen en datameldingen.

![Slack-meldingsvoorkeuren, waaronder vermeldingen in opmerkingen, delen en datameldingen](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/slack_notifysettings.png)

Selecteer Wijzigingen opslaan.

Zie **Meldingsinstellingen wijzigen** in [Uw accountinstellingen beheren](https://help.tableau.com/current/pro/desktop/nl-nl/useracct.htm) voor meer informatie.

## Vertrouwde antwoorden krijgen door Slackbot te verbinden met het Tableau MCP (Model Context Protocol)

Nadat u het Tableau MCP (Model Context Protocol) en Slackbot met elkaar hebt verbonden, kunt u Slackbot in begrijpelijke taal vragen stellen over uw data. Tableau MCP is gebaseerd op uw context en data, zodat u uw Tableau-site kunt beheren en verdere vragen aan Slackbot kunt stellen over alle Slack-berichten, Slack-canvassen of andere tools die via MCP met Slackbot zijn verbonden. Zie de [Tableau MCP-documentatie op GitHub](https://tableau.github.io/tableau-mcp/) voor meer informatie over het Tableau MCP.

1. [Tableau integreren met een Slack-werkruimte](https://help.tableau.com/current/online/nl-nl/slack_admin.htm). Als Tableau en Slack al zijn geïntegreerd, moet uw Tableau-beheerder mogelijk [uw Tableau-site loskoppelen van Slack](https://help.tableau.com/current/server/nl-nl/slack_admin.htm#disconnect-a-tableau-site-from-slack) en opnieuw verbinding maken om de nieuwste updates te downloaden.
2. [Voeg de Tableau-app voor Slack toe](https://slack.com/help/articles/202035138-Add-apps-to-your-Slack-workspace). Voor deze stap hebt u mogelijk een Slack-beheerder nodig.
3. Open eerst Slack en vervolgens een gesprek met Slackbot.
4. Klik op het pictogram van de App (de stekker) om te bevestigen dat het Tableau MCP is verbonden.
5. Stel Slackbot een vraag in gespreksstijl over uw data.

Nadat het Tableau MCP is ingesteld, kunt u Slackbot vragen stellen, zoals: 'Tot welke databronnen heb je toegang?' of 'Welke inzichten kun je genereren op basis van mijn data uit Tableau?'

En u kunt vaardigheden creëren om specifieke workflows of best practices van uw bedrijf voor het gebruik van Tableau op te geven. Maak bijvoorbeeld een Slackbot-vaardigheid die elke week een rapport genereert door inzichten uit weergaven, databronnen en Tableau Pulse-statistieken te aggregeren. Zie [Slackbot gebruiken](https://slack.com/help/articles/202026038-How-to-use-Slackbot) (in het Engels) voor meer informatie.

[Het Tableau MCP met Slackbot op meerdere Tableau-sites gebruiken](https://tableau.github.io/tableau-mcp/docs/configuration/mcp-config/authentication/oauth#hosted-tableau-mcp) (in het Engels):

1. Verbreek de verbinding tussen Slack en uw Tableau-site.
2. Meld u aan bij een andere Tableau-site in Slack.
3. Maak opnieuw verbinding in Slackbot.