---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 32cc15acb99b91b3565ad3d27d1fa8e7a2351e36489ba2404de9d1ba1e795293
title: Felsöka Tableau Server i AWS
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server-linux/ts_aws_troubleshooting.md
canonical_url: https://help.tableau.com/v0.0/server-linux/sv-se/ts_aws_troubleshooting.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 31826f7f0a65e24628791f7259d5797aaf4fcb80b5712273048744f2908caee1
description: Driftsättningar i offentliga moln stöds även i fortsättningen, men innehållet för andra leverantörers offentliga molninstallationer uppdateras inte längre
---
[Hoppa till huvudinnehåll](#main-content)

# Felsöka Tableau Server i AWS

## Detta är arkiverat innehåll

Driftsättningar i offentliga moln stöds även i fortsättningen, men innehållet för andra leverantörers offentliga molninstallationer uppdateras inte längre.

Det senaste innehållet om Tableau Server-driftsättningar finns i avsnittet [Driftsätta](https://help.tableau.com/current/server-linux/sv-se/install.htm) i hjälpen för Tableau Server.

För de kunder som kommer åt det rekommenderar vi Tableau Cloud. Mer information finns i:

- [Guide till manuell migrering för Tableau Cloud](https://help.tableau.com/current/guides/migration/sv-se/emg_intro.htm)
- [Provversion av Tableau Cloud för administratörer](https://help.tableau.com/current/server-linux/sv-se/install.htm)
- [Tableau Cloud: Kom igång för administratörer](https://www.tableau.com/sv-se/learn/get-started/online-admin)

## Introduktion

Följ förslagen i det här avsnittet för att lösa vanliga problem med Tableau Server installerat på en Amazon EC2-instans i AWS Cloud.

- **TSM CLI fungerar inte från ytterligare noder**
    
    TSM CLI är utformad för att låta dig köra tsm-kommandon från valfri nod i ett serverkluster genom att inkludera alternativet `-s` för att ange namnet eller IP-adressen för den initiala noden. Följande symptom kan uppstå när du kör TSM-kommandon från flera noder i AWS:
    
    - När ett tsm-kommando körs med alternativet `-s` kan ett meddelande visas:
        
        `Unable to verify the server's HTTPS certificate.`
        
        För att köra TSM vid kommandoraden från någon annan nod än den initiala noden måste du använda växeln `-s` och den privata IP-adressen för den initiala noden.
- **Tableau Server använder inte alla processorkärnor**
    
    En eller flera av följande symptom kan inträffa när du arbetar med kärnbaserad licensiering för Tableau Server.
    
    - När du installerar Tableau Server kan installationsprogrammet visa färre kärnor än du förväntar dig att se för den dator som kör Tableau Server.
    - På sidan Licenser på Tableau Server är antalet kärnor som listas under Licenser som används färre än du förväntar dig att se.
    - När du kör `tsm licenses list`, kan Tableau Server rapportera färre kärnor i användning än vad du förväntar dig att se.
    
    Mer information finns i [Alla kärnor känns inte igen av Tableau Server](http://kb.tableau.com/articles/issue/not-all-cores-recognized-by-tableau-server?lang=sv-se).
- **Hög I/O-latens**
    
    Det kan hjälpa att ändra inställningen för diskdrivrutinen till **Bättre prestanda**.