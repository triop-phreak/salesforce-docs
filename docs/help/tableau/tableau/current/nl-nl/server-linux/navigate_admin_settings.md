---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d09ee026ac7538a2e0b13ade7ce46898fc69596f12ab79f55f52a409093d6a7a
title: Navigeren door de beheergebieden van de Tableau-webomgeving
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/navigate_admin_settings.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/navigate_admin_settings.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d009b98d2c6795fcd98a73d7e946c9cdb93f7ebe79ca42e0b3a6b1dc8876099e
description: Navigate the admin areas of the Tableau web environment based on your role.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Navigeren door de beheergebieden van de Tableau-webomgeving

Als beheerder van Tableau Server of Tableau Cloud hebt u toegang tot beheerdersinstellingen die niet beschikbaar zijn voor andere gebruikers. U kunt hiermee sites, gebruikers en projecten configureren en andere taken uitvoeren die verband houden met de inhoud.

De instellingen in dit artikel hebben betrekking op de Tableau-webomgeving. Tableau Server-beheerders met de juiste referenties kunnen ook serverinstellingen wijzigen, zoals processor, caching, verificatie, gedistribueerde implementatie en gerelateerde configuraties via de TSM-webomgeving. Zie [Aanmelden bij webgebruikersinterface van Tableau Services Manager](https://help.tableau.com/current/server-linux/nl-nl/sign_in_tsm.htm) voor informatie.

Zie [Navigeren in Tableau op het web](https://help.tableau.com/current/pro/desktop/nl-nl/navigating.htm) en [Webinhoud beheren](https://help.tableau.com/current/pro/desktop/nl-nl/qs_content_page.htm) in de gebruikershulp van Tableau als u op zoek bent naar instellingen voor het beheren van gepubliceerde inhoud.

## Toegang op basis van siterol en aantal sites

De menu's die u ziet wanneer u zich aanmeldt bij Tableau Server of Tableau Cloud, zijn afhankelijk van de volgende voorwaarden:

- Of u een site- of serverbeheerder bent.
    
    Toegang voor sitebeheerders is beschikbaar in Tableau Cloud en Tableau Server. Toegang voor serverbeheerders is alleen beschikbaar in Tableau Server.
- Ongeacht of u toegang hebt tot één of meerdere sites.

### Serverbeheerder

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td><p>Op een server met een <strong>enkele site</strong> wordt de siteselector niet getoond en zijn alle andere menu's hetzelfde.</p></td><td><p><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/gs_ms_serveradmin_default.png" alt=""></p></td></tr><tr><td><p>In een omgeving met <strong>meerdere sites</strong> kunt u met de menu's aan de linkerkant een specifieke site of alle sites wijzigen en gebruikers, groepen, schema's, taken en serverinstellingen configureren.</p><p>Voor toegang tot de instellingen van de serverbeheerder die van invloed zijn op alle sites, opent u het sitemenu door op het pijltje naast de huidige sitenaam te klikken en selecteert u vervolgens <span class="uicontrol">Alle sites beheren</span>.</p><p>De tabbladen <span class="uicontrol">Inhoud</span> en <span class="uicontrol">Groep</span> verdwijnen en de tekst van het sitemenu verandert in <span class="uicontrol">Alle sites</span> om u te informeren dat u serverbrede instellingen beheert. Opties zoals <span class="uicontrol">Serverstatus</span> weerspiegelen het serverbrede beeld.</p><p>Om terug te keren naar de menu's voor sitebeheer, selecteert u <span class="uicontrol">Alle sites</span> en daarna de site die u wilt beheren.</p></td><td><p><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/gs_ms_serveradmin_site.png" alt="Menu voor server met één enkele site zonder siteselector."> <img src="https://help.tableau.com/current/server-linux/nl-nl/Img/gs_ms_srvadmin_manage.png" alt="Sitemenu met de geselecteerde optie voor Alle sites beheren."> <img alt="" src="https://help.tableau.com/current/server-linux/nl-nl/Img/gs_ms_serveradmin_allsites.png"></p></td></tr></tbody></table>

### Sitebeheerder

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td><p>Als u een sitebeheerder bent voor Tableau Cloud of Tableau Server en u toegang hebt tot meerdere sites, ziet u menu's om te selecteren welke site u wilt beheren, en om de inhoud, gebruikers, groepen, schema's en taken van die site te beheren en om de status te bewaken.</p><p>De siteselector geeft de naam van de huidige site weer. Om naar een andere site te gaan, selecteert u het sitemenu en vervolgens de sitenaam.</p><p>Als u slechts toegang hebt tot één site, wordt de siteselector niet weergegeven, maar alle andere menu's zijn hetzelfde.</p></td><td><img src="https://help.tableau.com/current/server-linux/nl-nl/Img/gs_ms_siteadmin_contentpage.png" alt="Menu met meerdere sites en siteselector voor toegankelijke sites."></td></tr></tbody></table>

## Taken voor serverbeheerder

Serverbeheerders kunnen (alleen beschikbaar met Tableau Server Enterprise) het volgende doen:

- Serverstatus en -activiteit controleren.
- Logboekbestanden genereren
- Sites toevoegen en site-instellingen bewerken. Alleen serverbeheerders kunnen sites aan de server toevoegen.
- Gebruikers aan de server toevoegen en gebruikers aan sites toewijzen.
- Sitegroepen toevoegen en beheren.
- Gebruikers toevoegen aan of verwijderen uit [identiteitspools](https://help.tableau.com/current/server-linux/nl-nl/identity_pools.htm).

Als u alleen instellingen voor een specifieke site wilt beheren, moet u eerst naar de site navigeren. Binnen elke site kunt u het volgende doen:

- Inhoud beheren: projecten maken, inhoud van het ene project naar het andere verplaatsen, machtigingen toewijzen, het eigendom van een inhoudsbron wijzigen, enz.
- Schema's beheren voor extractvernieuwingen en abonnementen.
- De siteactiviteit controleren en prestatiedata van de werkmap registreren.
- Limieten voor opslagruimte beheren voor inhoud die door gebruikers is gepubliceerd.
- Webauthoring toestaan.
- Revisiegeschiedenis inschakelen.
- Sitebeheerders de mogelijkheid geven om gebruikers toe te voegen en te verwijderen.
- Het maximale aantal licenties instellen dat de site kan gebruiken voor elk licentietype (Creator, Explorer, Viewer).
- Gebruikers de mogelijkheid geven om zich te abonneren op werkmappen en weergaven, en inhoudseigenaren geven de mogelijkheid om anderen te abonneren op werkmappen en weergaven.
- Offline schermopnames voor favorieten inschakelen (alleen iOS).

## Taken voor sitebeheerder

Een sitebeheerder in Tableau Cloud of Tableau Server kan de volgende taken uitvoeren:

- Inhoud beheren: projecten maken, inhoud van het ene project naar het andere verplaatsen, machtigingen toewijzen, het eigendom van een inhoudsbron wijzigen, enz.
- Schema's voor extractvernieuwingen en abonnementen bekijken, beheren en handmatig uitvoeren.
- Sitegebruikers toevoegen en beheren (indien toegestaan door de serverbeheerder. Zie [Referentie site-instellingen](https://help.tableau.com/current/server-linux/nl-nl/sites_add.htm)).
- Sitegroepen toevoegen en beheren.
- Siteactiviteit monitoren.