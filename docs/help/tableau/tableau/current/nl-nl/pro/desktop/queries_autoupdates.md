---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7ae090393d0d41522103258f3fc7d9b0df679f5291eadceb30041db6b6669a4c
title: Automatische updates uitschakelen om prestaties te verbeteren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/queries_autoupdates.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/queries_autoupdates.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f04fd9540276d27c1ab459676aa58611e49a4cb0d5336c1d5bed5b9686288a00
description: Turn off automatic updates to boost performance while building views.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Automatische updates uitschakelen om prestaties te verbeteren

Wanneer u een veld in een container plaatst, genereert Tableau de resulterende weergave door de databron te raadplegen. Wanneer u een complexe dataweergave maakt met veel velden, kunnen deze query's veel tijd kosten. Om de prestaties te verbeteren, kunt u automatische updates uitschakelen terwijl u een weergave samenstelt. Wanneer u klaar bent, kunt u een query uitvoeren op de databron.

## Automatische updates voor werkbladen

Om updates voor werkbladen uit te schakelen, klikt u op knop Automatische updates onderbreken ![Het pictogram Autoquery's geselecteerd.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/autoqueries_selected.png) op de werkbalk. U kunt automatische updates ook in- en uitschakelen door op F10 (Option+Command+0 op een Mac) op uw toetsenbord te drukken.

Terwijl automatische updates zijn uitgeschakeld, kunt u de weergave op elk gewenst moment bijwerken door op de knop Update uitvoeren ![Het pictogram Vernieuwen.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/runquery.png) op de werkbalk te klikken of door op F9 (Shift+Command+0 op een Mac) te drukken.

### Ongeldige statussen identificeren wanneer automatische updates zijn uitgeschakeld

Het is mogelijk dat er een ongeldige status ontstaat wanneer automatische updates zijn uitgeschakeld. Wanneer dit gebeurt, wordt de weergave onzichtbaar gemaakt en worden ongeldige opdrachten uitgeschakeld. De weergave en de opdrachten worden weer beschikbaar wanneer u klikt op Update uitvoeren op de werkbalk.

In de onderstaande weergave zijn automatische updates bijvoorbeeld uitgeschakeld. Toen we de aggregatie voor Profit wijzigden van een sommatie naar een gemiddelde, werd de weergave onzichtbaar gemaakt om aan te geven dat de huidige weergave ongeldig is.

![Vergelijking van een weergave waarbij automatische updates zijn uitgeschakeld met dezelfde weergave nadat de aggregatie voor Profit is gewijzigd van een sommatie naar een gemiddelde.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/manage_queries1.png)

## Automatische updates voor filters

Wanneer u een filter wijzigt, blijft Tableau de databron raadplegen om de weergave bij te werken, zelfs wanneer u automatische updates voor werkbladen uitschakelt. Wanneer u met een grote dataset werkt, kan deze continue query-actie de prestaties verslechteren. Daarom biedt Tableau u ook de mogelijkheid om automatische updates voor filters te onderbreken. Als u automatische updates voor filters onderbreekt, kunt u zoveel wijzigingen aanbrengen als u wilt, zonder dat u telkens hoeft te wachten tot Tableau het filter bijwerkt.

Om automatische updates voor filters te onderbreken, klikt u op de vervolgkeuzepijl op de knop Automatische updates onderbreken op de werkbalk en selecteert u Filters automatisch bijwerken om het vinkje te wissen.

Om automatische updates voor filters te hervatten, klikt u op de vervolgkeuzepijl op de knop Automatische updates onderbreken op de werkbalk en selecteert u Filters automatisch bijwerken opnieuw. U kunt ook op de knop Update uitvoeren ![Het pictogram Vernieuwen.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/runquery.png) op de werkbalk klikken om de weergave op elk gewenst moment handmatig bij te werken.

## Hoe automatische updates dashboards en verhalen beïnvloeden

U configureert automatische updates per weergave. Dit betekent dat u een dashboard kunt hebben waarop sommige weergaven automatisch worden bijgewerkt en andere niet. Op dezelfde manier kunt u een verhaal hebben waarbij sommige Story Points automatisch worden bijgewerkt en andere niet. Maar wanneer dashboards of verhalen worden gepubliceerd naar Tableau Server, hebben automatische updates geen invloed op de bijdragende weergaven in een verhaal of dashboard, of op alle weergaven.