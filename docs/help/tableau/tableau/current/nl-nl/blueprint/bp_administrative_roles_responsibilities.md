---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1c7db32570c51010dae4186cb1e8f8c020dca2a6f70c62443fdf79ed8dd504ea
title: Monitoringrollen- en -verantwoordelijkheden
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/blueprint/bp_administrative_roles_responsibilities.md
canonical_url: https://help.tableau.com/current/blueprint/nl-nl/bp_administrative_roles_responsibilities.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 747a341b67b02762d140bcae7b0b67ff44cf42c45a0b320271db34aa1821ef50
description: Blueprint guidance on assigning monitoring roles and responsibilities across the Tableau project team.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Monitoringrollen- en -verantwoordelijkheden

> [!TIP]
> 
> Deze inhoud is onderdeel van Tableau Blueprint, een volwassenheidsframework waarmee u kunt inzoomen op en verbeteren hoe uw organisatie data gebruikt om impact te bevorderen. Om het traject te beginnen, voert u onze [beoordeling](https://www.tableau.com/nl-nl/learn/webinars/tableaus-blueprint-self-assessment) uit.

Tijdens de eerste planningsfase zijn [Rollen en verantwoordelijkheden in Tableau-projectteams](https://help.tableau.com/current/blueprint/nl-nl/bp_project_team_roles_responsibilities.htm) gedefinieerd en toegewezen. Deze zelfde rollen hebben specifieke monitoringverantwoordelijkheden voor hun respectieve technologiegebieden. U moet minimaal een Tableau Server-beheerder of een Tableau Cloud-sitebeheerder hebben.

<table class="table--plain"><thead><tr><th><p>Tableau-beheerdersrol</p></th><th><p>Monitoringverantwoordelijkheden</p></th></tr></thead><tbody><tr><td><p>Tableau Server-beheerder</p></td><td><p>De Tableau Server-beheerder bewaakt de algehele gezondheid van de server, inclusief servergebruikspatronen, processtatus (omhoog/omlaag/fail-over), taakstatus (succes/mislukt), schijfruimte en verouderde inhoud. <br></p></td></tr><tr><td><p>Tableau Cloud-sitebeheerder</p></td><td><p>Tableau Cloud Site-beheerders bewaken de inrichting van licenties, gebruikspatronen, Tableau Bridge-activiteit, taakstatus (succes/mislukt), ruimtegebruik en verouderde inhoud.</p></td></tr></tbody></table>

Afhankelijk van de omvang van de organisatie en de mate van specialisatie voor een bepaalde rol, kunnen de monitoringverantwoordelijkheden van buiten Tableau gecentraliseerd zijn of over verschillende teams worden verdeeld. Het kan zijn dat elk van de onderstaande organisatierollen overeenkomt met één persoon in een grote organisatie, terwijl in kleinere organisaties meer dan één persoon verschillende rollen kan vervullen. Het belangrijkste is dat elke rol het respectieve gebied bewaakt, en niet zozeer het aantal mensen.

<table class="table--plain"><colgroup><col style="width: 130px;"><col></colgroup><thead><tr><th><p>Rolnaam</p></th><th><p>Monitoringverantwoordelijkheden</p></th></tr></thead><tbody><tr><td><p>Systeembeheerder</p></td><td><p>De systeembeheerder bewaakt de infrastructuur van Tableau Server en het gebruik van resources (processor, geheugen, schijf) of de beschikbaarheid en activiteit van de Tableau Bridge-pool. <br></p></td></tr><tr><td><p>Databasebeheerder</p></td><td><p>De databasebeheerder bewaakt de infrastructuur van de database op het gebruik van resources en helpt bij het modelleren, structureren en optimaliseren van databronnen die verbinding maken met Tableau.<br></p></td></tr><tr><td><p>Beveiligings- en compliancebeheerder</p></td><td><p>De beveiligings- en compliancebeheerder bewaakt de naleving van het bedrijfsbeveiligings- en databeveiligingsbeleid en externe wettelijke vereisten, zoals accounts/wachtwoorden en PII.</p></td></tr><tr><td><p>Netwerkbeheerder</p></td><td><p>De netwerkbeheerder bewaakt de netwerkcommunicatie en verbindingen, waaronder SSL, VPN, Tableau Bridge en mobiele netwerken om toegang te krijgen tot Tableau.</p></td></tr><tr><td><p>Clientbeheerder</p></td><td><p>De clientbeheerder bewaakt de installatie van clientsoftware, inclusief versies en databasestuurprogramma's, waaronder <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, Tableau Prep Builder, Tableau Mobile en Tableau Bridge.</p></td></tr><tr><td><p>Mobiele beheerder</p></td><td><p>De mobiele beheerder bewaakt de installatie, het gebruik en de versies van de Tableau Mobile-app.</p></td></tr></tbody></table>

Ongeacht de omvang van de implementatie, zijn de prestaties een gedeelde verantwoordelijkheid van beheerders en gebruikers. Dit maakt zowel monitoring als meting even belangrijk voor het algehele succes.

- Voor Tableau Server kan een systeembeheerder verantwoordelijk zijn voor de hardware en het besturingssysteem, waarbij alleen gebruik wordt gemaakt van bedrijfsmonitoringplatforms, terwijl Tableau Server-beheerders de gezondheid van Tableau Server bewaken en de belangrijkste toepassingsstatistieken bijhouden. Tableau Server-sitebeheerders of projectleiders meten inhoudsstatistieken op hun respectievelijke site(s) of project(en), wat een aanzienlijke impact kan hebben op de systeemprestaties en stabiliteit. Totdat de verantwoordelijkheden voor het meten van inhoud en betrokkenheid zijn gedelegeerd aan sitebeheerders of projectleiders, moeten deze statistieken worden bewaakt en gemeten door de Tableau Server-beheerder.
- Voor Tableau Cloud bewaakt de Tableau Cloud-sitebeheerder de statistieken op toepassingsniveau. Sitebeheerders of projectleiders meten inhoudsstatistieken op hun respectieve site(s) of project(en) door Beheerdersinzichten in te schakelen en verantwoordelijkheden te delegeren. Totdat de verantwoordelijkheden voor het meten van inhoud en betrokkenheid zijn gedelegeerd aan projectleiders, moeten deze statistieken worden bewaakt en gemeten door de Tableau Cloud-sitebeheerder.

Zie [Meting van betrokkenheid van en implementatie door Tableau-gebruikers](https://help.tableau.com/current/blueprint/nl-nl/bp_measure_user_engagement.htm) voor meer informatie over inhoud- en betrokkenheidsstatistieken.