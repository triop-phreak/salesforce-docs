---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 04f4ee72f5b1363cb6f69d4e4a7a078a34995511c352d462f9a524e83ca114fc
title: Rensa efter uppgradering
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/server-upgrade-baseline-post-ug-cleanup.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/server-upgrade-baseline-post-ug-cleanup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c0baf04da8d0e57113c6586628f8cf9ccd00d8f2bde29ec62af437c7672c6a85
description: Uninstall the previous Tableau Server version after a successful upgrade.
---
[Hoppa till huvudinnehåll](#main-content)

# Rensa efter uppgradering

Som vi diskuterade i avsnittet om [Så här fungerar Tableau Server-uppgraderingar](https://help.tableau.com/current/server-linux/sv-se/server-upgrade-how-upgrade-works.htm) installerar uppgraderingsprocessen för Tableau Server en ny version sida vid sida med din befintliga version. När uppgraderingen är slutförd och verifierad kan du ta bort den äldre versionen av Tableau Server för att frigöra diskutrymme. Detta steg är valfritt.

## Avinstallera tidigare version

Använd den här proceduren för att frigöra diskutrymme genom att avinstallera paket för föregående Tableau Server-versioner efter att du har uppgraderat till en nyare version av Tableau Server.

1. Titta på environment.bash-filen för att bekräfta vilken version av Tableau Server som används. Skriv följande i en kommandotolk:
    
    grep TABLEAU\_SERVER\_DATA\_DIR\_VERSION /etc/opt/tableau/tableau\_server/environment.bash
2. Bestäm vilka versioner av Tableau Server\-paketet som finns installerade på din dator.
    
    - På RHEL-liknande distributioner, bland annat CentOS, kör du följande kommando:
        
        yum list installed tableau-server"\*"
    - Kör följande kommando på Ubuntu:
        
        apt list --installed tableau-server"\*"
3. Ta bort Tableau Server\-paketet med din pakethanterare.
    
    - På RHEL-liknande distributioner, bland annat CentOS, kör du följande kommando:
        
        sudo yum remove tableau-server-<version>.x86\_64
    - Kör följande kommandon på Ubuntu:
        
        ```
        sudo apt-get purge tableau-server-<version>
        ```