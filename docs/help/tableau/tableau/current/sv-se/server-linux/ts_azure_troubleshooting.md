---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f71c5ded7939f93bf8f8e5ef3184133c89468b76bc6d3a3fcc7fe6d2bfed6a33
title: Felsöka Tableau Server på Microsoft Azure
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/ts_azure_troubleshooting.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/ts_azure_troubleshooting.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 18202e223f6121ea3a6af2111dcbefe501752edb737036b95e8e4fe1de860c15
description: Driftsättningar i offentliga moln stöds även i fortsättningen, men innehållet för andra leverantörers offentliga molninstallationer uppdateras inte längre
---
[Hoppa till huvudinnehåll](#main-content)

# Felsöka Tableau Server på Microsoft Azure

## Detta är arkiverat innehåll

Driftsättningar i offentliga moln stöds även i fortsättningen, men innehållet för andra leverantörers offentliga molninstallationer uppdateras inte längre.

Det senaste innehållet om Tableau Server-driftsättningar finns i avsnittet [Driftsätta](https://help.tableau.com/current/server-linux/sv-se/install.htm) i hjälpen för Tableau Server.

För de kunder som kommer åt det rekommenderar vi Tableau Cloud. Mer information finns i:

- [Guide till manuell migrering för Tableau Cloud](https://help.tableau.com/current/guides/migration/sv-se/emg_intro.htm)
- [Provversion av Tableau Cloud för administratörer](https://help.tableau.com/current/server-linux/sv-se/install.htm)
- [Tableau Cloud: Kom igång för administratörer](https://www.tableau.com/sv-se/learn/get-started/online-admin)

## Introduktion

Om du har problem med Tableau Server på din virtuella Microsoft Azure-dator (VM) eller med att få åtkomst till Tableau Server efter installationen kan du läsa igenom dessa felsökningstips.

- **Det går inte att komma åt servern från en fjärrwebbläsare**
    
    Ett eller flera av följande problem kan förhindra dig från att komma åt servern från en fjärrwebbläsare:
    
    - Logga in på instansen och se till att servern körs.
    - I Microsoft Azure-instrumentpanelen kontrollerar du att du konfigurerat en slutpunkt som tillåter HTTP-trafik till instansen.
- **Du får följande felmeddelande: Tableau Server är olicensierad**
    
    Det här felet kan inträffa om du stängt ner instanser utan att först inaktivera licensen. Mer information finns i [Fel ”Tableau Server är olicensierad” Efter att du startat om en virtuell dator med Tableau Server](https://kb.tableau.com/articles/issue/error-tableau-server-is-unlicensed-after-rebooting-virtual-aws-machine-hosting-tableau-server?lang=sv-se).

- **Tableau Server använder inte alla processorkärnor**
    
    En eller flera av följande symptom kan inträffa när du arbetar med kärnbaserad licensiering för Tableau Server.
    
    - När du installerar Tableau Server kan installationsprogrammet visa färre kärnor än du förväntar dig att se för den dator som kör Tableau Server.
    - På sidan Licenser på Tableau Server är antalet kärnor som listas under Licenser som används färre än du förväntar dig att se.
    - När du kör `tsm licenses list`, kan Tableau Server rapportera färre kärnor i användning än vad du förväntar dig att se.
    
    Mer information finns i [Alla kärnor känns inte igen av Tableau Server](http://kb.tableau.com/articles/issue/not-all-cores-recognized-by-tableau-server?lang=sv-se).