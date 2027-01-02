---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ebaa6c597fbd56aaae6c4e8de7f9fee37bb4dcd10bdda9cb025d44b1a317dacc
title: Prestaties van weergaven
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server-linux/adminview_performance_views.md
canonical_url: https://help.tableau.com/v0.0/server-linux/nl-nl/adminview_performance_views.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f5e0d7badfaddde1c90f0613dcbdc4cd6d75c77ff0fdeb840352d74fe1bec962
description: Use the Performance of Views admin view to see view load times and concurrent session counts.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Prestaties van weergaven

**Opmerking:** deze weergave is alleen beschikbaar voor serverbeheerders. Om toegang te krijgen tot serverweergaven bij implementatie op meerdere sites, klikt u op het sitemenu en selecteert u **Alle sites beheren**. Zie [Beheerweergaven](https://help.tableau.com/v0.0/server-linux/nl-nl/adminview.htm) voor informatie over hoe u naar beheerweergaven navigeert.

In de beheerweergave Prestaties van weergaven wordt weergegeven hoelang het duurt voordat weergaven zijn geladen en hoeveel sessies er tegelijkertijd op de server worden uitgevoerd.

**Belangrijk:** als u een upgrade uitvoert van een oudere versie van Tableau Server naar versie 2025.1.x of later, houd er dan rekening mee dat het door de manier waarop de weergave wordt berekend kan lijken alsof de laadtijden aanzienlijk toenemen. Dit is geen signaal van een daadwerkelijke verandering in de weergaveprestaties. Het heeft te maken met een wijziging in de manier waarop de grafiek wordt weergegeven.

![Een tijdreeksdiagram geeft de laadtijd van weergaven in de afgelopen week weer, een staafdiagram illustreert het aantal sessies en een horizontaal staafdiagram geeft de afzonderlijke weergaven weer.](/tableau/next/nl-nl/server-linux/nl-nl/Img/adminview_performance_of_views.png)

U kunt pieken in het aantal sessies vergelijken met pieken in langzame laadtijden om de tijd van de dag te identificeren waarop veel gebruikersverkeer de server vertraagt. U kunt ook naar de afzonderlijke weergaven op basis van laadtijd kijken om te begrijpen welke weergaven het langst nodig hebben om te laden.

Het laden van sommige weergaven kan lang duren, ongeacht wanneer ze worden bekeken. U kunt identificeren welke werkmappen moeten worden geoptimaliseerd met de beheerweergave Statistieken voor laadtijden. Enkele eenvoudige manieren om werkmappen te optimaliseren zijn onder meer:

- Geef in elke weergave minder informatie weer.
- Splits weergaven op.
- Verminder het aantal filters.
- Gebruik data-extracts.