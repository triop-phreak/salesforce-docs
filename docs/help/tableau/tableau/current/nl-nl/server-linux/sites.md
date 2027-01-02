---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 899f257b722ea30cee3bfb53c3257fcf2c85c69dcb4cf9ff29c7bd8aa7a29e39
title: Wat is een site?
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/sites.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/sites.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0bc55fa6336e246bc30e2d388c747e59ea991d5757d91de88acbd6587f15e0cb
description: Understand what a site is and multi-tenancy in Tableau Server.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Wat is een site?

U bent misschien gewend om de term _site_ te gebruiken als 'een verzameling van verbonden computers' of misschien als de korte vorm van 'website'. In Tableau-taal gebruiken we site om een verzameling gebruikers, groepen en inhoud (werkmappen, databronnen) aan te duiden die is afgeschermd van alle andere groepen en inhoud op dezelfde instantie van Tableau Server. Een andere manier om dit te zeggen, is dat Tableau Server multitenants ondersteunt door serverbeheerders de mogelijkheid te bieden om sites op de server te maken voor meerdere sets gebruikers en inhoud.

Alle serverinhoud wordt per site gepubliceerd, geopend en beheerd. Elke site heeft een eigen URL en een eigen set gebruikers (hoewel elke servergebruiker aan meerdere sites kan worden toegevoegd). De inhoud van elke site (projecten, werkmappen en databronnen) is volledig gescheiden van de inhoud op andere sites.

Als u een serverbeheerder bent op uw Tableau Server\-implementatie, kunt u meer leren over sites, wanneer u ze moet gebruiken (in vergelijking met projecten) en meer in de sectie **Server beheren** van [Sitesoverzicht](https://help.tableau.com/current/server/nl-nl/sites_intro.htm "Opent een onderwerp in een nieuw browsertabblad").

**Opmerking:** Dit artikel heeft betrekking op het configureren van sites op Tableau Server\-implementaties. Zie [Sitebeheerderrol en -taken](https://help.tableau.com/current/online/nl-nl/to_site_startup.htm "Open de Help bij Tableau Cloud in een nieuw tabblad van de browser.") voor Tableau Cloud.

## Taken voor sitebeheerder

Waar de siterol Serverbeheerder een gebruiker onbeperkte toegang geeft tot de gehele Tableau Server\-implementatie, geven de siterollen Sitebeheerder een gebruiker onbeperkte of minimaal beperkte toegang op siteniveau. De verschillen tussen Sitebeheerder Creator en Sitebeheerder Explorer zitten in het niveau van de dataverbinding en de publicatietoegang. Met beide siterollen kunt u de site zelf en de gebruikers van de site beheren. Zie [Siterollen voor gebruikers instellen](https://help.tableau.com/current/server-linux/nl-nl/users_site_roles.htm) voor meer informatie.

Hoewel een serverbeheerder op zowel server- als siteniveau kan werken, maken we een onderscheid tussen beide taakniveaus. De sitebeheerder is doorgaans verantwoordelijk voor het maken en onderhouden van het framework waarmee Tableau-gebruikers in de organisatie databronnen en werkmappen kunnen publiceren, delen, beheren en er verbinding mee kunnen maken. In dit kader omvatten de taken van een sitebeheerder een van de volgende (en beide siterollen staan dit toegangsniveau toe):

- Projecthiërarchieën maken om de databronnen en werkmappen van de site te ordenen.
    
    Dit kan inhouden dat het projectbeheer wordt gedelegeerd aan projectleiders.
- Groepen maken en machtigingen toewijzen, zodat gebruikers alleen toegang hebben tot de inhoud die ze nodig hebben.
- Gebruikers toevoegen en verwijderen, hun siterollen toewijzen.
    
    Dit is standaard toegestaan op een site. Een serverbeheerder kan deze toegang echter beperken tot serverniveau.
- Extract- en abonnementsschema's van de site beheren.
- Siteactiviteit monitoren.

Zie [Toegang tot sites op beheerdersniveau](https://help.tableau.com/current/server-linux/nl-nl/sites_intro.htm#admin-access-sites) in de sectie **Server beheren** voor meer informatie over het onderscheid tussen serverbeheerder en sitebeheerder.

## Stappen voor het instellen van uw site

De onderstaande tabel toont een globaal overzicht van de stappen voor het instellen van een site, samen met links naar onderwerpen waar u meer informatie kunt vinden. U kunt de stappen in elke gewenste volgorde uitvoeren.

Voordat u de stappen uitvoert om de site te configureren, raden we u echter aan om de tijd te nemen om de artikelen in deze sectie te lezen en meer te weten te komen over siteverificatie, siterollen, projecten en machtigingen. Idealiter documenteert u een plan voor uw projecten, groepen en algemene strategie voor machtigingen. Zet vervolgens een paar projecten op en voeg een voorlopige set gebruikers toe om het plan te testen en problemen op te lossen voordat u de overige gebruikers toevoegt. U kunt veel site-instellingen wijzigen nadat uw gebruikers met de site hebben gewerkt, maar probeer hierbij zo min mogelijk wijzigingen na de productie aan te brengen.

<table class="simple-table" style="width: 90%; margin-left: 0; margin-right: auto;"><colgroup><col style="width: 33%;"><col style="width: 67%;"></colgroup><tbody><tr><td><p><strong>Plannen</strong></p></td><td><p>Om de aanbevelingen boven deze tabel aan te vullen, krijgt u een overzicht van hoe de sitecomponenten samenwerken in <a href="https://help.tableau.com/current/server-linux/nl-nl/site_admin_planning.htm" class="xref">Een site plannen</a>.</p></td></tr><tr><td><strong>Toegang configureren</strong></td><td><p>Werk samen met de serverbeheerder om te bepalen hoe gebruikers zich bij de site aanmelden en configureer de site dienovereenkomstig.</p><p>Als de server bijvoorbeeld is geconfigureerd voor eenmalige aanmelding met SAML, kunt u SAML-verificatie ook op siteniveau configureren.</p></td></tr><tr><td><strong>Projecten en de structuur voor machtigingen maken</strong></td><td><p>Met projecten kunt u inhoud organiseren, inhoudsbeheer op projectniveau delegeren en machtigingen effectief beheren. Zie <a href="https://help.tableau.com/current/server-linux/nl-nl/projects.htm" class="xref">Projecten gebruiken om toegang tot inhoud te beheren</a> om aan de slag te gaan.</p></td></tr><tr><td><strong>Gebruikers toevoegen</strong><p>&nbsp;</p></td><td><p>Bepaal welke gebruikers zich op de site kunnen aanmelden. Zie <a href="https://help.tableau.com/current/server-linux/nl-nl/sites_addusers.htm" class="xref">Gebruikers aan een site toevoegen</a>.</p></td></tr><tr><td><strong>Uw data importeren in <span class="mc-variable Variables.ProductName variable">Tableau Server</span></strong></td><td><p>Nadat u uw projecten en structuur voor machtigingen hebt gemaakt, wijst u goedgekeurde gebruikers aan voor het publiceren en beheren van gecontroleerde databronnen voor de juiste projecten op de site.</p><p>In sommige organisaties vervullen mensen meerdere Tableau-rollen. Sitebeheerders zijn vaak ook data-stewards. Daarmee bedoelen we dat ze de Tableau-dataverbindingen maken, publiceren en beheren. Als dit op u van toepassing is, zorg er dan voor dat u de siterol Sitebeheerder Creator toegewezen krijgt.</p><p>Nadat de inhoud op de site is gepubliceerd, kunt u de verbindingsgegevens (referenties, toegangstokens) en vernieuwingsschema's beheren. Zie <a href="https://help.tableau.com/current/server-linux/nl-nl/schedule_add.htm" class="xref">Data vernieuwen volgens een planning</a> voor meer informatie.</p></td></tr><tr><td><strong>Sitegebruik en prestaties analyseren</strong><p>&nbsp;</p></td><td><p>Monitor het gebruik, de prestaties en andere statistieken. Zie <a href="https://help.tableau.com/current/server-linux/nl-nl/adminview.htm" class="xref">Beheerweergaven </a>.</p></td></tr></tbody></table>