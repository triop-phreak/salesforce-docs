---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 969ef86b61e5cb686f2d3972a3bba7a14c2ed75206c22e315d8bb81f74296316
title: "Stap 5: Slack en statistische inzichtsamenvattingen instellen en beheren"
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/tableau-next/tableau_next_setup_guide_slack_insights.md
canonical_url: https://help.tableau.com/v0.0/tableau-next/nl-nl/tableau_next_setup_guide_slack_insights.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7b56105dbeed13db60b4360e482f485199ce10e08c58790589ebf390b571c7a6
description: "Step 5 of Tableau Next setup: set up Slack and metric insight summaries."
products:
  - Tableau Next
---
[Doorgaan naar hoofdinhoud](#main-content)

# Stap 5: Slack en statistische inzichtsamenvattingen instellen en beheren

> [!WARNING]
> 
> Vanaf 14 oktober 2025 is de naam van Data Cloud gewijzigd naar Data 360. In deze overgangsperiode kunt u verwijzingen naar Data Cloud tegenkomen in onze applicatie en documentatie. De naam is nieuw, maar de functionaliteit en inhoud blijven ongewijzigd.

**Wie voert deze stap uit?** Tableau Next\-beheerder, Salesforce-beheerder, Slack-beheerder of Slack-organisatie-eigenaar

**Over deze stap:** dit is een optionele stap, maar door Slack en statistische inzichtsamenvattingen met elkaar te verbinden, kunnen gebruikers links met previews van statistieken uit Tableau Next delen in Slack.

## Slack-integraties inschakelen voor Tableau Next

**Waarom:** dashboards en statistieken delen via Slack.

**Opmerking:** voor het verbinden van Slack met Salesforce is coördinatie tussen de eigenaar of beheerder van de Slack-organisatie en de Salesforce-beheerder vereist.

Hoe u dit doet

1. [Slack verbinden met Salesforce](https://slack.com/help/articles/30754346665747-Connect-Salesforce-and-Slack#connect-slack-to-salesforce).
    
    1. In Slack: vraag een Salesforce-verbinding aan in Slack
    2. In Salesforce: keur de aanvraag goed in Salesforce
    3. In Slack: activeer de verbinding in Slack
2. Klik in Tableau Next op Beheer en vervolgens op Instellingen.
3. Controleer op de pagina Algemeen dat Samenwerken met Slack en Tableau Next is ingeschakeld.

Meer informatie: [Slack-integratie inschakelen voor Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_slack_collab.htm)

## Samenvattingen voor statistische inzichten inschakelen

**Waarom:** statistische inzichtsamenvattingen geven gebruikers inzicht in de Tableau Next\-statistieken die ze volgen.

Hoe u dit doet

1. Samenvattingen voor statistische inzichten inschakelen
    
    1. Klik in Tableau Next op Beheer en vervolgens op Instellingen.
    2. Schakel op de pagina Algemeen de optie Statistische inzichtsamenvattingen in.
2. Wijs de gebruikersmachtiging 'Tableau Next\-statistieken volgen' toe.
    
    1. Ga naar het vak Snel zoeken in Instellingen, voer gebruikers in en selecteer vervolgens Gebruikers.
    2. Selecteer een gebruiker.
    3. Klik op Bewerken.
    4. Schakel de gebruikersmachtiging Tableau Next\-statistieken volgen in.
    5. Klik op Opslaan.

Meer informatie: [Samenvattingen voor statistische inzichten inschakelen](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_metric_insight.htm)

## U bent klaar!

Gefeliciteerd! U hebt Tableau Next en Slack met elkaar verbonden, zodat gebruikers statistieken en samenvattingen van statistieken kunnen bekijken en delen binnen de workflow.

_Ga door naar_ [Stap 6: Verbinding maken, en data transformeren en harmoniseren in Data Cloud](https://help.tableau.com/v0.0/tableau-next/nl-nl/tableau_next_setup_guide_data_cloud.htm)

## Bronnen

- [Samenvattingen voor statistische inzichten inschakelen](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_metric_insight.htm)
- [Slack-integraties inschakelen voor Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_slack_collab.htm)
- [Slack verbinden met Salesforce](https://slack.com/help/articles/30754346665747-Connect-Salesforce-and-Slack#connect-slack-to-salesforce)