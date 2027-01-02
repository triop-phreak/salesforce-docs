---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 691d12196b5518a0650b32399e53163bc7549c8fccf8c519ec4e01ab798f13a0
title: Capaciteitsplanning
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/blueprint/bp_capacity_planning.md
canonical_url: https://help.tableau.com/current/blueprint/nl-nl/bp_capacity_planning.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4db95d7caef19d306cd9d28db20bc9cd8627820bf9bb997bc577c8b550b0b467
description: Blueprint guidance on capacity planning to sustain Tableau Server performance as workloads grow.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Capaciteitsplanning

> [!TIP]
> 
> Deze inhoud is onderdeel van Tableau Blueprint, een volwassenheidsframework waarmee u kunt inzoomen op en verbeteren hoe uw organisatie data gebruikt om impact te bevorderen. Om het traject te beginnen, voert u onze [beoordeling](https://www.tableau.com/nl-nl/learn/webinars/tableaus-blueprint-self-assessment) uit.

Opmerking: dit onderwerp is alleen van toepassing op Tableau Server.

Om optimale prestaties van Tableau Server en voldoende capaciteit te garanderen om de toegenomen werklast aan te kunnen, moet er groei worden gepland. Met capaciteitsplanning kunt u uw infrastructuur opschalen met het toegenomen gebruik van analyses en snelle implementatie binnen uw organisatie, door ervoor te zorgen dat er voldoende speelruimte behouden blijft en de kans op onvoldoende resources en conflicten over gedeelde middelen te verkleinen. Prestatiedata, onboardingschema's voor gebruikers en resultaten van belastingtests worden gebruikt om de toekomstige servergrootte en het capaciteitsplan te bepalen.

Factoren die de capaciteitsplanning kunnen beïnvloeden:

- Een nieuw uitgebrachte set databronnen gekoppeld aan een dashboard dat het hele bedrijf wil bekijken.
- Het vergroten van de vaardigheden en het gebruik van analyses die onderdeel worden van de dagelijkse activiteiten van het bedrijf.
- Nieuwe functies die op het platform zijn uitgebracht, die de algehele gebruikersinteractiviteit kunnen vergroten.
- Verandering van de onderliggende datastrategie die deze dashboards aandrijft, hetzij in termen van volume, complexiteit, verandering in databasetechnologie, gebruikersbeveiliging enz.

Om de onderstaande tabel compleet te maken, moet u het aantal gebruikers van het tabblad [Tableau-gebruikers](https://help.tableau.com/current/blueprint/nl-nl/bp_users.htm) in de [Tableau Blueprint-planner](https://mkt.tableau.com/TableauBlueprintPlanner_nl-NL.xlsx) aggregeren.

<table class="table--plain"><thead><tr><th><p>&nbsp;</p></th><th><p>Jaar 1*</p></th><th><p>Jaar 2</p></th><th><p>Jaar 3</p></th></tr></thead><tbody><tr><td><p>Totaal aantal gebruikers</p></td><td><p>&nbsp;</p></td><td><p>&nbsp;</p></td><td><p>&nbsp;</p></td></tr><tr><td><p>Knooppunten</p></td><td><p>&nbsp;</p></td><td><p>&nbsp;</p></td><td><p>&nbsp;</p></td></tr><tr><td><p>Totaal aantal kernen</p></td><td><p>&nbsp;</p></td><td><p>&nbsp;</p></td><td><p>&nbsp;</p></td></tr></tbody></table>

Opmerking: Afhankelijk van het aantal gebruikers en het onboardingspercentage kunt u intervallen van zes maanden, een kwartaal of een maand overwegen.