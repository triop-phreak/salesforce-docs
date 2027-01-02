---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2e366fedb8e4b34586e26ec6172a3aee6d107424f6421bde3d1a6901a25b18d7
title: Beheerweergaven voor monitoring
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/blueprint/bp_administrative_views.md
canonical_url: https://help.tableau.com/current/blueprint/nl-nl/bp_administrative_views.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7b145ad37759e146df7406b533d6bfaf992c7196190fd3eeadb2f2850cf8be66
description: Blueprint guidance on monitoring Tableau with default and custom administrative views and Accelerators.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Beheerweergaven voor monitoring

> [!TIP]
> 
> Deze inhoud is onderdeel van Tableau Blueprint, een volwassenheidsframework waarmee u kunt inzoomen op en verbeteren hoe uw organisatie data gebruikt om impact te bevorderen. Om het traject te beginnen, voert u onze [beoordeling](https://www.tableau.com/nl-nl/learn/webinars/tableaus-blueprint-self-assessment) uit.

Data van Tableau Server of Tableau Cloud kunnen worden geanalyseerd met behulp van standaardbeheerweergaven ([Tableau Server](https://help.tableau.com/current/server/nl-nl/adminview.htm)[| Tableau Cloud](https://help.tableau.com/current/online/nl-nl/adminview.htm)), aangepaste beheerweergaven en [Tableau-versnellers](https://help.tableau.com/current/pro/desktop/nl-nl/accelerators.htm).

Beheerweergaven zijn dashboards die bij Tableau Server of Tableau Cloud worden geleverd en die u helpen inzicht te krijgen in het systeemgebruik en de manier waarop gebruikers omgaan met inhoud, zodat u proactief de systeemactiviteit en andere geplande taken kunt monitoren.

Om toegang te krijgen tot beheerweergaven in Tableau Server of Tableau Cloud, moet uw [siterol](https://help.tableau.com/current/server/nl-nl/users_site_roles.htm) worden ingesteld op Serverbeheerder of Sitebeheerder.Tableau Server-beheerders kunnen beheerweergaven bekijken voor alle serveractiviteiten; Tableau-sitebeheerders hebben toegang tot de standaardbeheerweergaven van Tableau Server, beperkt tot hun respectieve site.Voor Tableau Cloud hebben sitebeheerders toegang tot standaardbeheerweergaven voor hun respectieve site, evenals tot Tableau Cloud, inclusief een startpakket-werkmap en beheerde databronnen.

Navigeer naar Beheerweergaven op de server- of sitestatuspagina, zoals hieronder weergegeven.

<table style="width: 100%;"><tbody><tr><td>Serverstatus</td><td>Sitestatus</td></tr><tr><td><img src="https://help.tableau.com/current/blueprint/nl-nl/Img/nav_status_multi_site_serveradmin.png" alt="Een menu met opties voor Start, Verkennen, Favorieten, Recente items, Gebruikers, Groepen, Planningen, Taken, Serverstatus en Instellingen."></td><td><img src="https://help.tableau.com/current/blueprint/nl-nl/Img/nav_status_multi_site_serveradmin01.png" alt="Een menu met opties voor Start, Verkennen, Favorieten, Recente items, Gebruikers, Groepen, Planningen, Taken, Serverstatus en Instellingen."></td></tr></tbody></table>

  

AANBEVELING VOOR BEST PRACTICE:

Besteed regelmatig tijd aan het begrijpen van de Tableau-gebruikspatronen en het systeemgebruik.

- Tableau Server: krijg inzicht in hoe de toepassing de hele dag door presteert.Houd achtergrondtaken, zoals extractvernieuwingen en abonnementen, nauwlettend in de gaten om ervoor te zorgen dat ze zoveel mogelijk op tijd en tijdens daluren/-perioden worden uitgevoerd.Het wordt aanbevolen om de Backgrounder-processen op hun eigen knooppunt te isoleren voor zware extractieworkloads.
- Tableau Cloud: krijg inzicht in het succes/mislukken van geplande taken en het gebruik van Bridge-resources.

## Standaardbeheerweergaven

Hieronder vindt u korte beschrijvingen van de standaardbeheerweergaven die het meest van toepassing zijn op Tableau Server-beheerders en Tableau Cloud-sitebeheerders:

- Achtergrondtaken voor extracten: details van voltooide, lopende en mislukte extractietaken met volledige details over waarom er een fout is opgetreden.([Tableau Server](https://help.tableau.com/current/server/nl-nl/adminview_backgrnd.htm) | [Tableau Cloud](https://help.tableau.com/current/online/nl-nl/adminview_backgrnd.htm))
- Verkeer naar met Bridge verbonden databronnen: ([Tableau Cloud](https://help.tableau.com/current/online/nl-nl/adminview_bridge_datasources.htm))
- Bridge-extracten: ([Tableau Cloud](https://help.tableau.com/current/online/nl-nl/adminview_bridge_extract.htm))
- Achtergrondtaken voor niet-extracten: details van voltooide, lopende en mislukte niet-extract-achtergrondtaken met volledige details over de reden dat er een fout is opgetreden.([Tableau Server](https://help.tableau.com/current/server/nl-nl/adminview_backgrnd_nonextract.htm) | [Tableau Cloud](https://help.tableau.com/current/online/nl-nl/adminview_backgrnd_nonextract.htm))
- Vertraging in achtergrondtaken: verschil tussen geplande en daadwerkelijke begintijd van achtergrondtaken.Gebruik de weergave om u te helpen plaatsen te identificeren waar u de serverprestaties kunt verbeteren door taakplanningen opnieuw te verdelen en taken te optimaliseren.Vertraging in achtergrondtaken zijn een belangrijke statistiek om te bepalen of u Backgrounder-processen zou moeten isoleren en uitschalen om extra capaciteit toe te voegen voor het vernieuwen van data.([Tableau Server](https://help.tableau.com/current/server/nl-nl/adminview_background_task_delay.htm))
- Statistieken voor laadtijden: bekijk laadtijden en prestatiegeschiedenis.([Tableau Server](https://help.tableau.com/current/server/nl-nl/adminview_stats_load_time.htm))
- Prestaties van weergaven: algemene verdeling van laadtijden voor weergave en langzaamste weergaven in een bepaalde tijdsperiode.Vergelijk pieken in het aantal sessies met pieken in langzame laadtijden om de tijden van de dag te identificeren waarop veel gebruikersverkeer de server vertraagt.([Tableau Server](https://help.tableau.com/current/server/nl-nl/adminview_performance_views.htm))
- Prestaties van stroomuitvoeringen: bekijk de prestatiegeschiedenis voor alle flows op een site.([Tableau Server](https://help.tableau.com/current/server/nl-nl/adminview_performance_flows.htm) | [Tableau Cloud](https://help.tableau.com/current/online/nl-nl/prep_conductor_admin_views.htm#performance-of-flow-runs))
- Statistieken voor ruimtegebruik: ruimte die wordt gebruikt door gepubliceerde werkmappen en databronnen, inclusief extracten en liveverbindingen.([Tableau Server](https://help.tableau.com/current/server/nl-nl/adminview_space.htm) | [Tableau Cloud](https://help.tableau.com/current/online/nl-nl/adminview_space.htm)).
- Schijfruimte op server: huidig en historisch gebruik van de schijfruimte, per serverknooppunt.Gebruik de weergave Schijfruimte op server om te zien hoeveel schijfruimte er in gebruik is op de server(s) waarop Tableau Server draait, waarbij schijfruimte alleen verwijst naar de partitie waarop Tableau Server is geïnstalleerd.U kunt deze weergave ook gebruiken om plotselinge veranderingen in het schijfruimtegebruik te identificeren.([Tableau Server](https://help.tableau.com/current/server/nl-nl/adminview_space_all_nodes.htm))
- Verouderde inhoud: ([Tableau Server](https://help.tableau.com/current/server/nl-nl/adminview-stale-content.htm) | [Tableau Cloud](https://help.tableau.com/current/online/nl-nl/adminview-stale-content.htm))
- [Tableau Desktop\-licentiegebruik](https://help.tableau.com/current/server/nl-nl/adminview_desktop_license_usage.htm): samenvatting van gebruik voor Tableau Desktop\-licenties.Beheer licenties efficiënt en bepaal of u meer of minder licenties nodig hebt.Deze weergave is alleen beschikbaar voor serverbeheerders.
- [Vervallen Tableau Desktop\-licenties](https://help.tableau.com/current/server/nl-nl/adminview_desktop_license_expiration.htm): informatie over het vervallen van Tableau Desktop\-licenties.Deze weergave is alleen beschikbaar voor serverbeheerders.

De volgende standaardbeheerweergaven worden voornamelijk bewaakt door sitebeheerders en projectleiders, en worden behandeld in [Meting van betrokkenheid van en implementatie door Tableau-gebruikers](https://help.tableau.com/current/blueprint/nl-nl/bp_measure_user_engagement.htm)

- [Verkeer naar weergaven](https://help.tableau.com/current/server/nl-nl/adminview_serveract.htm): gebruik en gebruikers voor gepubliceerde weergaven.Vergelijk het verkeer met de verwachte grootte van de doelgroep.
- [Verkeer naar databronnen](https://help.tableau.com/current/server/nl-nl/adminview_datasources.htm): gebruik en gebruikers voor gepubliceerde databronnen.Vergelijk het verkeer met de verwachte grootte van de doelgroep.
- [Acties door alle gebruikers](https://help.tableau.com/current/server/nl-nl/adminview_users_all.htm): acties voor alle gebruikers om siteactiviteiten te zien.
- [Acties door specifieke gebruiker](https://help.tableau.com/current/server/nl-nl/adminview_user.htm): acties voor een specifieke gebruiker, inclusief gebruikte items.
- [Acties door recente gebruikers](https://help.tableau.com/current/server/nl-nl/adminview_users_recent.htm): recente acties per gebruikers, inclusief tijdstip van laatste actie en duur van inactiviteit.

AANBEVELING VOOR BEST PRACTICE:

Publiceer de Tableau-beheerwerkmappen voor het maken van datagestuurde meldingen die zijn afgestemd op uw drempelwaarden.

- Tableau Server: u moet de werkmap voor standaardbeheerweergaven publiceren en extraheren en uw meldingen instellen.Nadat u de beheerweergaven in Tableau Server hebt geopend, kunt u de tijdelijke werkmap naar uw computer kopiëren, in Tableau Desktop openen en naar Tableau Server publiceren, zodat anderen deze kunnen bekijken.In Tableau Server 10.x tot 2018.1 is de locatie "Tableau Server\\data\\tabsvc\\temp".In 2018.2 en later kan dit onder elk VizQL Server-proces staan.Bijvoorbeeld: Tableau Server\\data\\tabsvc\\temp\\vizqlserver\_1.20182.18.0627.2230.  
      
    Stel in de gepubliceerde werkmap voor beheerweergaven [datagestuurde meldingen](https://help.tableau.com/current/pro/desktop/nl-nl/data_alerts.htm) in op de weergaven Statistieken voor ruimtegebruik en Statistieken voor laadtijden om te identificeren welke werkmappen en databronnen de verwachte groottelimiet of laadtijd overschrijden volgens uw geldende standaarden.Als u bijvoorbeeld een standaard voor de laadtijd van < 10 seconden hebt, zal de datagestuurde melding u op de hoogte stellen van laadtijden van > 10 seconden.Als u een standaard van 1 GB hebt voor de grootte van werkmappen of databronnen, wordt u door de datagestuurde melding op de hoogte gesteld van werkmappen of gegevensbronnen van > 1 GB.
- Tableau Cloud: kopieer de werkmap Beheerdersinzichten-startpakket naar een nieuw project en stel uw meldingen in.Enkele voorbeelden zijn onder meer inlogactiviteiten, om te zien of uw gebruikersbestand onder een bepaalde drempelwaarde valt, en publicatieactiviteiten.

## Aangepaste beheerweergaven

Aangepaste beheerweergaven zijn nuttig voor diepgaandere analyse van gebruikersgedrag en geïdentificeerde, organisatiespecifieke KPI's.Voor Tableau Server kunt u beginnen met de standaardbeheerweergaven, verbinding maken met de Tableau Server-opslagplaats om uw eigen verbindingen te maken en [Tableau Server-inzichten](https://github.com/tableau/community-tableau-server-insights) gebruiken, die bestaan uit samengestelde databronnen om diepgaandere analyses van uw implementatie uit te voeren.

AANBEVELING VOOR BEST PRACTICE:

Verleen machtigingen tot de databronnen van Tableau Server-inzichten of Tableau Cloud Beheerdersinzichten als uitgangspunt voor verdere analyse door anderen in aangepaste beheerweergaven.Zie [Tips voor het beheren van Beheerdersinzichten](https://help.tableau.com/current/online/nl-nl/adminview_insights_manage.htm#tips-for-managing-admin-insights) voor meer informatie over het beheren van Tableau Cloud Beheerdersinzichten.

Beschikbaar om te downloaden vanaf GitHub, databronnen van [Tableau Server-inzichten](https://github.com/tableau/community-tableau-server-insights) worden hieronder weergegeven:

- TS-achtergrondtaken: voornamelijk voor het analyseren van extractvernieuwings- en abonnementstaken die worden uitgevoerd op achtergrondprocessen.
- TS-inhoud: samengevatte data op hoog niveau voor elke weergave, werkmap en gepubliceerde databron op Tableau Server.
- TS-dataverbindingen: wijst zowel werkmappen als gepubliceerde databronnen toe aan de onderliggende dataverbindingen.Nuttig voor het beantwoorden van vragen over welke werkmappen verbinding maken met welke databron, die vervolgens verbinding maakt met welke database(s).
- TS-gebeurtenissen: databron voor hoofdaudits die gebeurtenissen toont die plaatsvinden op Tableau Server: gebruikers die zich aanmelden, toegang krijgen tot weergaven, inhoud publiceren, enz.
- TS-gebruikers: geaggregeerde informatie over gebruikersactiviteit.
- TS-webverzoeken: verzoeken die zijn ingediend via de Tableau Server-webservercomponent.Nuttig voor het begrijpen van gebruikersinteractie met visualisaties en het monitoren van prestaties.

Tableau Cloud-sitebeheerders maken het project en de databronnen voor Beheerdersinzichten.In eerste instantie zijn dit project en de inhoud alleen zichtbaar voor sitebeheerders.Tableau Cloud-sitebeheerders moeten overwegen wie van deze data profiteert en er op basis daarvan machtigingen voor verlenen.De databronnen van Tableau Cloud Beheerdersinzichten worden hieronder weergegeven:

- TS-gebeurtenissen: databron voor hoofdaudits die gebeurtenissen toont: gebruikers die zich aanmelden, toegang krijgen tot weergaven, inhoud publiceren, enz.
- TS-gebruikers: geaggregeerde informatie over gebruikersactiviteit.

## Tableau-versnellers

[Tableau-versnellers](https://help.tableau.com/current/pro/desktop/nl-nl/accelerators.htm) zijn kant-en-klare dashboards ontworpen om u te helpen een vliegende start te maken met de data-analyse.Onze verzameling versnellers bevat twee dashboards die beheerders kunnen gebruiken om de laadtijden van dashboards op schaal te verbeteren; lees [meer in de Tableau-blog](https://www.tableau.com/nl-nl/blog/how-improve-dashboard-load-times-people-and-processes) (in het Engels).  
  
Krijg toegang tot de volledige set versnellers op [Tableau Exchange](https://exchange.tableau.com/) en in Tableau Desktop.Daarnaast zijn er een aantal versnellers beschikbaar die u kunt gebruiken wanneer u een werkmap maakt in Tableau Cloud.

## Veilige servers op locatie

Om te voorkomen dat gebruikers met machtigingen voor publiceren/verkennen verbinding maken met Tableau Server-resources waartoe ze geen toegang horen te hebben, voert u de volgende stappen uit om uw lokale servers te configureren en te beveiligen.

1. Maak een PostgreSQL-gebruikersaccount.
2. Noem het tbladminviews
3. Selecteer de minste rechten voor beheerweergaven.
4. Wijzig de werkmapsjablonen van Beheerweergaven om tbladminviews te gebruiken in plaats van tblwgadmin.
5. Voeg het beleid voor IP-verbinding toe om privé (niet-routeerbare) IP-adressen te weigeren:
    
    1. Wijzig de standaardregel voor de verbindings-IP in Toestaan
        
        tsm-configuratieset -k ConnectionIPDefaultRule=ALLOW
    2. Weiger privé (niet-routeerbare) IP-adressen
        
        tsm-configuratieset -k ConnectionIPDenyRanges=127.0.0.1,192.168.0.0-192.168.255.255,172.16.0.0-172.31.255.255,10.0.0.0-10.255.255.255