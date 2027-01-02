---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 80c535561649d937bd1b70d26315446a5ae0a17a13a7de4c5f8b4e061502c415
title: Implementatie Tableau Desktop en Tableau Prep Builder
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/blueprint/bp_client_software.md
canonical_url: https://help.tableau.com/current/blueprint/nl-nl/bp_client_software.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 02dab945c7b54df6fd5b9ace14c58194286d552a12eaa6813baf65eeba5613e1
description: Blueprint guidance on deploying Tableau Desktop and Prep Builder to Creator-licensed users.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Implementatie Tableau Desktop en Tableau Prep Builder

> [!TIP]
> 
> Deze inhoud is onderdeel van Tableau Blueprint, een volwassenheidsframework waarmee u kunt inzoomen op en verbeteren hoe uw organisatie data gebruikt om impact te bevorderen. Om het traject te beginnen, voert u onze [beoordeling](https://www.tableau.com/nl-nl/learn/webinars/tableaus-blueprint-self-assessment) uit.

Beheerders zullen [Tableau Desktop en Tableau Prep Builder](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_automate.htm) distribueren en installeren voor gebruikers met een Creator-licentie.Als u kiest voor een installatiebestand waarin alles is opgenomen, kan de installatie worden aangepast en krijgt de eindgebruiker tijdens het installatieproces geen prompts.Wanneer Tableau Desktop of Tableau Prep Builder op een Windows- of Mac-computer wordt geïnstalleerd, worden standaard Database Connectivity-stuurprogramma's geïnstalleerd.Voor een volledige lijst met standaardstuurprogramma's, zie [Voor de installatie](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_intro.htm).Als u sommige of al deze stuurprogramma's niet wil installeren, kunt u de lijst aanpassen in het venster Aanpassen in het installatieprogramma voor Tableau Desktop.Als er [extra stuurprogramma's](http://tableau.com/nl-nl/support/drivers) nodig zijn bovenop de standaard, moeten deze op elke computer worden geïnstalleerd.

Met virtuele ondersteuning voor desktops kunt u installaties van Tableau optimaliseren voor niet-permanente virtuele desktops of voor computers die regelmatig opnieuw worden geïnstalleerd.Als ondersteuning voor virtuele desktops is ingeschakeld, worden productcodes voor een Tableau-licentie of licentiebeheer op basis van inloggen na een vooraf bepaalde tijd automatisch gedeactiveerd als Tableau Desktop of Tableau Prep Builder geen verbinding kan maken met een door Tableau gehoste service die de geldigheid van de licentie bevestigt.Dit betekent dat u productcodes voor een Tableau-licentie of licentiebeheer op basis van inloggen niet hoeft te vernieuwen of deactiveren.Bij gebruik van productcodes voor een Tableau-licentie op een desktop is het vereist dat u periodiek verbinding maakt met het internet.Voor licentiebeheer op basis van inloggen voor virtuele desktops moet er gecommuniceerd worden met Tableau Server.Zie [Ondersteuning voor virtuele desktops configureren](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_license_deactivate.htm) voor meer informatie.

AANBEVELING VOOR BEST PRACTICE:

Het gebruik van licentiebeheer op basis van inloggen wordt ten zeerste aanbevolen om het maximale aantal activeringsfouten te verminderen, de virtuele desktopervaring te verbeteren en de noodzaak om productcodes te beheren weg te nemen.  

Bij gebruik van licentiebeheer op basis van inloggen is de mogelijkheid om het Tableau Desktop\-gebruik te bekijken beschikbaar in Tableau Server met een standaard beheerweergave.Als u productcodes gebruikt, is het mogelijk om Tableau Desktop\-licentierapportage in te stellen en te configureren met de instructies in [Tableau Desktop\-licentierapportage beheren](https://help.tableau.com/current/desktopdeploy/nl-nl/desktop_deploy_reporting_admin.htm). Daarna gaat u verder met de serverconfiguratie zoals beschreven in de sectie Licenties bijhouden.