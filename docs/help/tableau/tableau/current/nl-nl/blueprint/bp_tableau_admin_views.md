---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3967932d635729de70f7bff322084bda331192202988e510c75b798f849d7156
title: Beheerweergaven voor meting
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/blueprint/bp_tableau_admin_views.md
canonical_url: https://help.tableau.com/current/blueprint/nl-nl/bp_tableau_admin_views.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1084c94223c064561885b2d2a28743e74216b1eeed86a746eb586b40fd232f7f
description: Blueprint guidance on using default and custom administrative views to measure Tableau usage.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Beheerweergaven voor meting

> [!TIP]
> 
> Deze inhoud is onderdeel van Tableau Blueprint, een volwassenheidsframework waarmee u kunt inzoomen op en verbeteren hoe uw organisatie data gebruikt om impact te bevorderen. Om het traject te beginnen, voert u onze [beoordeling](https://www.tableau.com/nl-nl/learn/webinars/tableaus-blueprint-self-assessment) uit.

Data uit de Tableau Server-opslagplaats of Tableau Cloud Beheerdersinzichten worden geanalyseerd met standaard en aangepaste beheerweergaven. Beheerweergaven zijn dashboards die worden meegeleverd met Tableau Server of Tableau Cloud en die u helpen te begrijpen hoe gebruikers omgaan met inhoud. Sitebeheerders hebben toegang tot standaard[beheerweergaven](https://help.tableau.com/current/server/nl-nl/adminview.htm). U gaat naar Beheerweergaven op de statuspagina van de server of site, zoals hieronder weergegeven.

<table style="width: 100%;"><tbody><tr><td>Serverstatus</td><td>Sitestatus</td></tr><tr><td><img src="https://help.tableau.com/current/blueprint/nl-nl/Img/nav_status_multi_site_serveradmin.png" alt="Een menu met opties voor Start, Verkennen, Favorieten, Recente items, Gebruikers, Groepen, Planningen, Taken, Serverstatus en Instellingen."></td><td><img src="https://help.tableau.com/current/blueprint/nl-nl/Img/nav_status_multi_site_serveradmin01.png" alt="Een menu met opties voor Start, Verkennen, Favorieten, Recente items, Gebruikers, Groepen, Planningen, Taken, Serverstatus en Instellingen."></td></tr></tbody></table>

Hieronder vindt u korte beschrijvingen van de standaardbeheerweergaven van de site. Sitebeheerders moeten deze wekelijks bekijken om het gedrag van gebruikers te begrijpen.

- Verkeer naar weergaven: gebruik en gebruikers voor gepubliceerde weergaven. Vergelijk het verkeer met de verwachte grootte van de doelgroep. ([Tableau Server](https://help.tableau.com/current/server/nl-nl/adminview_serveract.htm))
- Verkeer naar databronnen: gebruik en gebruikers voor gepubliceerde databronnen. Vergelijk het verkeer met de verwachte grootte van de doelgroep. ([Tableau Server](https://help.tableau.com/current/server/nl-nl/adminview_datasources.htm))
- Verkeer naar met Bridge verbonden databronnen: ([Tableau Cloud](https://help.tableau.com/current/online/nl-nl/adminview_bridge_datasources.htm))
- Acties door alle gebruikers: acties voor alle gebruikers om siteactiviteiten te zien. ([Tableau Server](https://help.tableau.com/current/server/nl-nl/adminview_users_all.htm))
- Acties door specifieke gebruiker: acties voor een specifieke gebruiker, inclusief gebruikte items. ([Tableau Server](https://help.tableau.com/current/server/nl-nl/adminview_user.htm))
- Acties door recente gebruikers: recente acties per gebruikers, inclusief tijdstip van laatste actie en duur van inactiviteit. ([Tableau Server](https://help.tableau.com/current/server/nl-nl/adminview_users_recent.htm))
- Achtergrondtaken voor extracten: details van voltooide, lopende en mislukte extractietaken met volledige details over waarom er een fout is opgetreden. ([Tableau Server](https://help.tableau.com/current/server/nl-nl/adminview_backgrnd.htm) | [Tableau Cloud](https://help.tableau.com/current/online/nl-nl/adminview_backgrnd.htm))
- Bridge-extracten: ([Tableau Cloud](https://help.tableau.com/current/online/nl-nl/adminview_bridge_extract.htm))
- Achtergrondtaken voor niet-extracten: details van voltooide, lopende en mislukte niet-extract-achtergrondtaken met volledige details over de reden dat er een fout is opgetreden. ([Tableau Server](https://help.tableau.com/current/server/nl-nl/adminview_backgrnd_nonextract.htm) | [Tableau Cloud](https://help.tableau.com/current/online/nl-nl/adminview_backgrnd_nonextract.htm))
- Statistieken voor laadtijden: bekijk laadtijden en prestatiegeschiedenis. ([Tableau Server](https://help.tableau.com/current/server/nl-nl/adminview_stats_load_time.htm))
- Statistieken voor ruimtegebruik: ruimte die wordt gebruikt door gepubliceerde werkmappen en databronnen, inclusief extracten en liveverbindingen. ([Tableau Server](https://help.tableau.com/current/server/nl-nl/adminview_space.htm) | [Tableau Cloud](https://help.tableau.com/current/online/nl-nl/adminview_space.htm))
- Verouderde inhoud: ([Tableau Server](https://help.tableau.com/current/server/nl-nl/adminview-stale-content.htm) | [Tableau Cloud](https://help.tableau.com/current/online/nl-nl/adminview-stale-content.htm))

Aangepaste beheerweergaven zijn nuttig voor diepgaandere analyse van gebruikersgedrag en geïdentificeerde, organisatiespecifieke KPI's. De Tableau Server-beheerder extraheert en publiceert de standaardwerkmap voor beheerweergaven en de bijbehorende databronnen, zodat anderen de data, de inhoud en het gebruikersgedrag beter kunnen begrijpen.

Gebruikers en projectleiders die inhoud beheren (maar geen volledige beheerder zijn), moeten het verbruik kunnen bekijken en meten. Voor Tableau Server- en sitebeheerders waarvoor de standaardwerkmap voor beheerweergaven is gepubliceerd, kunnen [datagestuurde meldingen](https://help.tableau.com/current/pro/desktop/nl-nl/data_alerts.htm) worden ingesteld. Voorbeelden zijn lange laadtijden voor weergaven of om te identificeren welke werkmappen en databronnen de verwachte grootte overschrijden. Dit betekent dat als u als standaard instelt dat de extractgrootte kleiner moet zijn dan 1 GB, u in de weergave Statistieken alles van 1 GB of groter moet waarschuwen voor ruimtegebruik. Daarnaast zijn er door de community ondersteunde databronnen, bekend als [Tableau Server-inzichten](https://github.com/tableau/community-tableau-server-insights). Deze kunnen worden gedownload van GitHub.

De databronnen van Tableau Server Insights worden hieronder weergegeven:

- TS-achtergrondtaken: voornamelijk voor het analyseren van extractvernieuwings- en abonnementstaken die worden uitgevoerd op achtergrondprocessen.
- TS-inhoud: samengevatte data op hoog niveau voor elke weergave, werkmap en gepubliceerde databron op Tableau Server.
- TS-dataverbindingen: wijst zowel werkmappen als gepubliceerde databronnen toe aan de onderliggende dataverbindingen. Nuttig voor het beantwoorden van vragen over welke werkmappen verbinding maken met welke databron, die vervolgens verbinding maakt met welke database(s).
- TS-gebeurtenissen: databron voor hoofdaudits die gebeurtenissen toont die plaatsvinden op Tableau Server: gebruikers die zich aanmelden, toegang krijgen tot weergaven, inhoud publiceren, enz.
- TS-gebruikers: geaggregeerde informatie over gebruikersactiviteit.
- TS-webverzoeken: verzoeken die zijn ingediend via de Tableau Server-webservercomponent. Nuttig voor het begrijpen van gebruikersinteractie met visualisaties en het monitoren van prestaties.

Tableau Cloud-sitebeheerders maken het project en de databronnen voor Beheerdersinzichten. In eerste instantie zijn dit project en de inhoud alleen zichtbaar voor sitebeheerders. Tableau Cloud-sitebeheerders moeten overwegen wie van deze data profiteert en er op basis daarvan machtigingen voor verlenen. De databronnen van Tableau Cloud Beheerdersinzichten worden hieronder weergegeven:

- TS-gebeurtenissen: databron voor hoofdaudits die gebeurtenissen toont: gebruikers die zich aanmelden, toegang krijgen tot weergaven, inhoud publiceren, enz.
- TS-gebruikers: geaggregeerde informatie over gebruikersactiviteit.