---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9207c1a05cf54ebe36ea155e522909fd13de319897cf0e88748f2eaca2f96627
title: Rensa efter uppgradering
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server-linux/server-upgrade-baseline-post-ug-cleanup.md
canonical_url: https://help.tableau.com/v0.0/server-linux/sv-se/server-upgrade-baseline-post-ug-cleanup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4d0bb46fb6e9d2bf8295dbe0c09b4a270a9fbc482ca364f6b26f71aa037c9f1b
description: Uninstall the previous Tableau Server version after a successful upgrade.
---
[Hoppa till huvudinnehåll](#main-content)

# Rensa efter uppgradering

Som vi diskuterade i avsnittet om [Så här fungerar Tableau Server-uppgraderingar](https://help.tableau.com/v0.0/server-linux/sv-se/server-upgrade-how-upgrade-works.htm) installerar uppgraderingsprocessen för Tableau Server en ny version sida vid sida med din befintliga version. När uppgraderingen är slutförd och verifierad kan du ta bort den äldre versionen av Tableau Server för att frigöra diskutrymme. Detta steg är valfritt.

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