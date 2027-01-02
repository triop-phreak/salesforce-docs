---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f2a02599327500d49aeeaf7bdcb6197ac6e486e66a9734277af4d26b315d22b4
title: Avinstallera oberoende gateway för Tableau Server
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/server_tsig_uninstall.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/server_tsig_uninstall.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 54dad939cbdffd0e4a748bda6aea068f7712e4d7e79ea282cbb22f79398b3f18
description: Uninstall Tableau Server Independent Gateway.
products:
  - Tableau Advanced Management
---
[Hoppa till huvudinnehåll](#main-content)

# Avinstallera oberoende gateway för Tableau Server

Det här avsnittet leder dig genom processen att avinstallera oberoende gateway för Tableau Server.

## Avinstallera oberoende gateway

Att avinstallera oberoende gateway är en tvåstegsprocess:

1. Inaktivera oberoende gateway-instansen i Tableau Server med TSM.
    
    Kör det här kommandot i kommandotolken som tillhör den initiala Tableau Server-noden för att inaktivera oberoende gateway i Tableau Server:
    
    tsm topology external-services gateway disable
2. Avinstallera oberoende gateway-instansen du uppgraderar från datorn den körs på.
    
    Kör skriptet `tableau-tsig-obliterate` i sökvägen `/opt/tableau/tableau_tsig/packaged/scripts.<version_code>` för att avinstallera oberoende gateway från en Linux-dator. Detta tar helt bort oberoende gateway från datorn.
    
    sudo /opt/tableau/tableau\_tsig/packages/scripts.<version\_code>/tableau-tsig-obliterate -y -y -y

För att avinstallera en instans av oberoende gateway ska du ta bort den från serverklustret med TSM och sedan, efter att Tableau Server är helt omkonfigurerat, kan du avinstallera oberoende gateway från datorn där den finns installerad. När du använder TSM för att ta bort instansen från Tableau Server skickar TSM inte längre någon kommunikation till oberoende gateway-instansen. Oberoende gateway känner därför inte av några konfigurationsändringar men fortsätter att svara baserat på den senast kända konfigurationen, och Tableau Server fortsätter att acceptera dessa svar. Du måste även ta bort oberoende gateway-instansen från datorn den körs på.