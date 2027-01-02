---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a65d17e6b33bed61918738f8cfaa3c80dc324c18ad5f569cd53651048746ee59
title: Bästa praxis för att uppdatera din Tableau Server-dator
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server/upgrade_best_practices_server.md
canonical_url: https://help.tableau.com/v0.0/server/sv-se/upgrade_best_practices_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a11ec76141ddd4f97b6819218d84ab290e0bca66d7e846a2c670935c267a545a
description: Best practices for minor version upgrades and patches on Tableau Server.
---
[Hoppa till huvudinnehåll](#main-content)

# Bästa praxis för att uppdatera din Tableau Server-dator

Det här ämnet innehåller steg för att göra mindre versionsuppgraderingar eller korrigeringar på en dator som kör Tableau Server.

**Viktigt:** Alla större versionsuppgraderingar av operativsystem eller Linux-system (till exempel Windows 2019 till Windows 2022) måste göras enligt riktlinjerna för blå/gröna uppgraderingar. **Gör inte en större versionsuppgradering direkt på en dator som redan kör Tableau Server.** Även om du följer stegen nedan kommer Tableau Server att vara i ett instabilt tillstånd, om den startar över huvud taget.  
  
**Om du gör en större uppgradering av operativsystemet direkt på en dator som kör Tableau Server kommer installationen av Tableau Server att sluta stödjas.**  
  
Mer information om blå/gröna uppgraderingar finns i [Använder en blå/grön metodik för att uppgradera Tableau Server](https://help.tableau.com/v0.0/server/sv-se/server-upgrade-blue-green.htm).

Så här gör du en mindre versionsuppdatering eller korrigering av operativsystemet eller Linux-system på en dator som kör Tableau Server:

1. Använd TSM för att stoppa Tableau Server:
    
    Skriv `tsm stop` i en kommandotolk och vänta tills alla tjänster är helt stoppade.
2. Stoppa administrativa TSM-tjänster genom att köra skriptet `stop-administrative-services`, vilket som standard är:
    
    `C:\Program Files\Tableau\Tableau Server\packages\scripts.<Build number>\stop-administrative-services.cmd`
3. Korrigera operativsystemet enligt instruktionerna från ditt IT-team eller operativsystemsleverantören för alla noder i klustret.
4. Om korrigeringen kräver en omstart av operativsystemet ska du se till att alla värdar i Tableau Server-klustret slutför omstarten innan du startar om Tableau Server.
5. Starta Tableau Server med TSM:
    
    Skriv `tsm start` i en kommandotolk och vänta tills alla tjänster har startat helt.