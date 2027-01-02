---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a36d5194031465db8a05b70a199e3ab7725a1565eae2ba48eb48216847d9b201
title: Tableau Cloud Manager gebruiken
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/online/cloud_manager_intro.md
canonical_url: https://help.tableau.com/v0.0/online/nl-nl/cloud_manager_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b45f6d520a7edb25fdd3ba7d83d572230bb32929e2a825d1054bada411122074
description: Use Tableau Cloud Manager as a centralized management interface for overseeing Tableau Cloud sites.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Cloud Manager gebruiken

Tableau Cloud Manager (TCM) biedt beheerders een gecentraliseerde beheerinterface waarmee ze toezicht kunnen houden op de Tableau Cloud-sites van hun organisatie. Met TCM kunnen Cloud-beheerders sites maken en bewerken, gebruikers beheren en het licentieverbruik op meerdere sites monitoren, allemaal vanaf één locatie. Alle wijzigingen die binnen TCM worden aangebracht, worden op het hoogste niveau (tenant) toegepast en vervolgens gedeeld met alle bijbehorende sites. Hiermee wordt gezorgd voor gestroomlijnde beheer en optimale governance.

Zie [Tableau Cloud Manager REST API](https://help.tableau.com/current/api/cloud-manager/nl-nl/index.html) voor informatie over de REST API-mogelijkheden van Tableau Cloud Manager.

Cloud-beheerders zijn de enige gebruikers met toegang tot Tableau Cloud Manager, een rol die expliciet wordt toegewezen binnen TCM. Hoewel de meeste Cloud-beheerders doorgaans toegang hebben tot één TCM-tenant, staat de structuur van uw organisatie mogelijk toegang tot meerdere tenants toe.

Nu we de mogelijkheden van TCM hebben besproken, gaan we nader in op de concepten die het beheert binnen Tableau Cloud.

## Inzicht in tenant- en sitebeheer in Tableau Cloud

Voordat u aan de slag gaat met Tableau Cloud Manager (TCM), is het belangrijk dat u zich vertrouwd maakt met de concepten 'tenant' en 'site' om de beheerstructuur van Tableau Cloud te begrijpen.

**Tenant:** een tenant in Tableau Cloud is de hoogste beheerlaag die de Tableau Cloud-implementatie van uw organisatie omvat. U kunt een tenant zien als de container die al uw sites, gebruikers en licenties bevat. Cloud-beheerders werken op dit niveau via TCM, wat zorgt voor gecentraliseerde controle over Tableau Cloud. Binnen deze structuur fungeert TCM als een centrale locatie voor het configureren van wijzigingen voor meerdere sites, zoals het toevoegen of verwijderen van gebruikers en licentiebeheer.

**Site:** een site valt daarentegen onder de tenant en kan worden beschouwd als een werkruimte of een speciale omgeving voor een specifiek team of project of een specifieke afdeling. Elke site beschikt over eigen inhoud, gebruikers en machtigingen, die door de sitebeheerders worden beheerd. Sitebeheerders hebben weliswaar controle over hun afzonderlijke sites, inclusief het beheer van werkmappen, databronnen en gebruikerstoegang, maar ze moeten wel binnen de beperkingen werken die op tenantniveau zijn ingesteld. Sites bieden een gerichte omgeving voor samenwerking en analyses zonder de beheerfuncties van de tenant te onthullen.

![](/tableau/next/nl-nl/online/nl-nl/Img/tcm_tenant_sites.png)

Samengevat: de tenant is de beheerlaag die alle sites bevat, en een site is een daarin opgenomen omgeving waarin teams onafhankelijk kunnen werken. Deze structuur maakt gecentraliseerde controle op tenantniveau en flexibel beheer op siteniveau mogelijk, waardoor organisaties hun gebruik van Tableau Cloud efficiënt en veilig kunnen schalen.

## Andere artikelen in deze sectie