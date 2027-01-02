---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4eef576771861f34f4bc12871c56f8bdff3535ac6f5c04617f6e0043b9d876f1
title: Rollen en verantwoordelijkheden voor meting
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/blueprint/bp_tableau_admin_roles_responsibilities.md
canonical_url: https://help.tableau.com/current/blueprint/nl-nl/bp_tableau_admin_roles_responsibilities.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6c8c607cacf530103a5cddc1d0d937f34cb6d68e8af025b84c6f9c201a57338f
description: Blueprint guidance on assigning measurement and monitoring responsibilities to admin roles.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Rollen en verantwoordelijkheden voor meting

> [!TIP]
> 
> Deze inhoud is onderdeel van Tableau Blueprint, een volwassenheidsframework waarmee u kunt inzoomen op en verbeteren hoe uw organisatie data gebruikt om impact te bevorderen. Om het traject te beginnen, voert u onze [beoordeling](https://www.tableau.com/nl-nl/learn/webinars/tableaus-blueprint-self-assessment) uit.

Tijdens de eerste planningsfase zijn [Rollen en verantwoordelijkheden in Tableau-projectteams](https://help.tableau.com/current/blueprint/nl-nl/bp_project_team_roles_responsibilities.htm) gedefinieerd en toegewezen. Afhankelijk van de omvang van de organisatie en implementatie kunnen de verantwoordelijkheden voor meting en monitoring over verschillende teams worden verdeeld.

U moet minimaal een Tableau Server-beheerder of een Tableau Cloud-sitebeheerder hebben. Als uw organisatie net begint met Tableau of als de implementatie klein is, kan één persoon de verantwoordelijkheden op het gebied van monitoring en meting vervullen. Hetzelfde geldt voor het uitvoeren van de dagelijkse activiteiten op het gebied van inhoudorganisatie, machtigingen en gebruikers- en groepsbeheer. Bij grotere implementaties zijn deze rollen doorgaans alleen gericht op monitoring van technische platforms en Tableau Server- of Tableau Cloud-applicaties. Zie [Monitoringrollen- en -verantwoordelijkheden](https://help.tableau.com/current/blueprint/nl-nl/bp_administrative_roles_responsibilities.htm) voor meer informatie.

Wanneer u Tableau breder gaat schalen, zal het nodig zijn om de verantwoordelijkheid voor het meten van het gebruik van inhoud, gebruikersbetrokkenheid en adoptie te delegeren aan andere gebruikers die beter inzicht hebben in de bedrijfsdoelstellingen, de belangrijkste statistieken en het verwachte verkeer en gedrag voor hun respectievelijke gebieden. Voor de rollen Tableau-sitebeheerder en Projectleider gelden specifieke beheerverantwoordelijkheden. Sitebeheerders zijn gericht op het siteniveau van Tableau Server of Tableau Cloud, terwijl projectleiders verantwoordelijk zijn voor projecten.

<table class="table--plain"><thead><tr><th><p>Tableau-rol</p></th><th><p>Verantwoordelijkheden voor metingen</p></th></tr></thead><tbody><tr><td><p>Tableau-sitebeheerder</p></td><td><p>Wanneer sites nodig zijn om een subset van gebruikers, groepen en inhoud in Tableau Server te isoleren, gebruiken Tableau Server-sitebeheerders standaard en aangepaste beheerdersweergaven op siteniveau voor het meten van het verkeer van inhoud en databronnen, de prestaties en omvang van de inhoud, de jobstatus, directe en indirecte gebruikersbetrokkenheid en ander gedrag, zoals inlogfrequentie en aantal dagen sinds de laatste login.</p><p>In Tableau Cloud is de sitebeheerder de hoogste beheerdersrol. Tableau Cloud-sitebeheerders gebruiken standaard weergaven op beheerderssiteniveau en Tableau Cloud Beheerdersinzichten om het verkeer naar inhoud en databronnen, de prestaties en omvang van de inhoud, de jobstatus, directe en indirecte gebruikersbetrokkenheid en ander gedrag, zoals de inlogfrequentie en het aantal dagen sinds de laatste aanmelding te meten.</p></td></tr><tr><td>Projectleider</td><td>De instelling Projectleider biedt een manier om meerdere gebruikers toegang te geven tot een project, de onderliggende projecten en alle werkmappen en databronnen in die projecten. Een projectleider hoeft geen projecteigenaar of -beheerder te zijn. Projectleiders gebruiken inhoud die is gemaakt met Tableau Server Insights of Tableau Cloud Insights om het gebruik van inhoud en de gebruikersbetrokkenheid voor hun respectievelijke projecten te meten.</td></tr></tbody></table>