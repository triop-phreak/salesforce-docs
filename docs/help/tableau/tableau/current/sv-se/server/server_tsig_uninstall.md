---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 498eae3f53c9ff54a3e5f983ac1e3bc5dac507406d366e3917198fe6c63f843d
title: Avinstallera oberoende gateway för Tableau Server
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/server_tsig_uninstall.md
canonical_url: https://help.tableau.com/current/server/sv-se/server_tsig_uninstall.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 81840e998e15e633e9f116d466d9e10910c07563de58be4e278ed5a0f4a40466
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
    
    Kör installationsprogrammet och välj Avinstallera för att avinstallera oberoende gateway från en Windows-dator. När installationsprogrammet har avslutats har oberoende gateway avinstallerats.

För att avinstallera en instans av oberoende gateway ska du ta bort den från serverklustret med TSM och sedan, efter att Tableau Server är helt omkonfigurerat, kan du avinstallera oberoende gateway från datorn där den finns installerad. När du använder TSM för att ta bort instansen från Tableau Server skickar TSM inte längre någon kommunikation till oberoende gateway-instansen. Oberoende gateway känner därför inte av några konfigurationsändringar men fortsätter att svara baserat på den senast kända konfigurationen, och Tableau Server fortsätter att acceptera dessa svar. Du måste även ta bort oberoende gateway-instansen från datorn den körs på.