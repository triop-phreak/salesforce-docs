---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0e209c7c3f6af101446e74b1e97874af464e6e91bc9c7761366224d22a10c99c
title: Weergaven publiceren naar Salesforce
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/publish_to_salesforce.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/publish_to_salesforce.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9bcb1fc165ed7919449efa9f9a77546f04238ced0340e7df615366189d3e9f36
description: Publish Tableau views to a Salesforce CRM Analytics app or Lightning page.
products:
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Weergaven publiceren naar Salesforce

Breng uw weergaven van Tableau Cloud of Tableau Server rechtstreeks naar uw Salesforce-ecosysteem door weergaven te publiceren in een CRM Analytics-app of op een Salesforce Lightning-pagina.

Voor meer informatie raadpleegt u [Tableau-inhoud publiceren naar CRM Analytics](https://help.salesforce.com/s/articleView?id=sf.bi_publish_tableau_online.htm&language=en_US&type=5) in Salesforce Help.

## Vereisten

Bekijk een complete lijst van [vereisten](https://help.salesforce.com/s/articleView?id=sf.bi_tableauviews_setup_prereq.htm&type=5) in Salesforce Help, inclusief vereiste licenties, accountinstellingen en machtigingen.

## Een weergave publiceren naar Salesforce

Selecteer een of meer weergaven, waaronder dashboards, bladen en verhalen. Kies vervolgens een bestemming uit een lijst met CRM Analytics-apps die u kunt bewerken of beheren.

1. Selecteer de weergave die u naar Salesforce wilt publiceren.

**Opmerking**: u kunt maximaal 25 weergaven tegelijk selecteren om te publiceren naar Salesforce.

3. Selecteer voor Acties de optie Publiceren naar Salesforce.
4. Selecteer de Salesforce-referenties die u wilt gebruikt voor het publiceren.
5. Selecteer de bestemmings-app waarnaar u wilt publiceren. U ziet alleen apps die u kunt bewerken of beheren met de aangemelde Salesforce-gebruiker.
  
![Dialoogvenster Publiceren naar Salesforce met een lijst met apps waaruit u kunt kiezen.](/tableau/current/nl-nl/server-linux/nl-nl/Img/publish-to-salesforce-dialog.png)  
9. Klik op Publiceren.

## Wie kan de gepubliceerde weergave in Salesforce zien?

Wanneer u een weergave publiceert naar Salesforce, kan iedereen met toegang tot de geselecteerde CRM Analytics-app of Lightning-pagina zien dat de inhoud bestaat. Alleen personen die zijn aangemeld met bestaande Tableau-machtigingen, kunnen de weergave echter zien.