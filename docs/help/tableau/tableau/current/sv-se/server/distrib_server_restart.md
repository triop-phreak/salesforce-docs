---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4737bcecd93a409553cc8d10fc104936868f0d69dfb8d9f203a08e72485cf012
title: Starta om Tableau Server-datorer med flera noder
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/distrib_server_restart.md
canonical_url: https://help.tableau.com/current/server/sv-se/distrib_server_restart.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 91111ed9f8db37d43926cb2682be29552fd7c20f03878db9d4b17a5144e58687
description: Restart the computers in a multi-node Tableau Server installation in the correct order.
---
[Hoppa till huvudinnehåll](#main-content)

# Starta om Tableau Server-datorer med flera noder

För att starta om datorer som kör en installation med flera noder på Tableau Server kräver att du följer några specifika steg.

Så här startar du om datorer som kör en installation med flera noder på Tableau Server:

1. Stoppa Tableau Server. Gör följande:
    
    1. Öppna en kommandotolk som administratör på den initiala noden.
    2. Kör det här tsm-kommandot:
        
        tsm stop
    3. Vänta tills Tableau Server har stoppats.
2. Starta om de tillkommande noddatorerna. Här avses alla andra datorer _utom_ den som kör TSM-styrenheten.
3. Vänta tills var och en av de ytterligare noddatorerna har startat om helt, inklusive Tableau Services Manager-processer som är installerade på dem.
4. Starta om datorn med den första noden (datorn som kör TSM-styrenheten). När den har startat om helt och Tableau Server körs, bör anslutningarna till alla de övriga noderna vara återställda.