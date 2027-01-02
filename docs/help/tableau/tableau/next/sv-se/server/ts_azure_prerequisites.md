---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 62b345bac311229a5e9a390f863ff97a9b3b65320f4921ea0a8a61b1b5ccaea9
title: Det här behöver du innan du börjar
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server/ts_azure_prerequisites.md
canonical_url: https://help.tableau.com/v0.0/server/sv-se/ts_azure_prerequisites.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1ac097c4e23be77b81b411a9c7941ea8537cfee7d38c18ca59443ccb80b1feef
description: Driftsättningar i offentliga moln stöds även i fortsättningen, men innehållet för andra leverantörers offentliga molninstallationer uppdateras inte längre
---
[Hoppa till huvudinnehåll](#main-content)

# Det här behöver du innan du börjar

## Detta är arkiverat innehåll

Driftsättningar i offentliga moln stöds även i fortsättningen, men innehållet för andra leverantörers offentliga molninstallationer uppdateras inte längre.

Det senaste innehållet om Tableau Server-driftsättningar finns i avsnittet [Driftsätta](https://help.tableau.com/current/server/sv-se/install.htm) i hjälpen för Tableau Server.

För de kunder som kommer åt det rekommenderar vi Tableau Cloud. Mer information finns i:

- [Guide till manuell migrering för Tableau Cloud](https://help.tableau.com/current/guides/migration/sv-se/emg_intro.htm)
- [Provversion av Tableau Cloud för administratörer](https://help.tableau.com/current/server-linux/sv-se/install.htm)
- [Tableau Cloud: Kom igång för administratörer](https://www.tableau.com/sv-se/learn/get-started/online-admin)

## Introduktion

Innan du driftsätter Tableau Server på Microsoft Azure måste du ha följande:

- Ett Microsoft Azure-abonnemang. Om du inte redan har ett abonnemang kan du registrera dig för en gratis testversion på webbplatsen [Microsoft Azure Free Trial](https://azure.microsoft.com/en-us/pricing/free-trial/).
- En Tableau Server\-licens.
    
    - För en fristående Tableau Server-driftsättning måste du [kontakta försäljningen](https://www.tableau.com/sv-se/about/contact#contact_sales) för att få en produktnyckel.
    - För en klusterbaserad driftsättning behöver du en användarbaserad licens (som täcker alla auktoriserade användare av Tableau Server), en kärnbaserad licens (med minst 16 kärnor) eller en Tableau Server\-prenumerationslicens. [Kontakta säljteamet](https://www.tableau.com/sv-se/about/contact#contact_sales) för att få en produktnyckel.
    
    Mer information om licensieringsalternativ för Tableau Server finns i [Licensieringsöversikt](https://help.tableau.com/v0.0/server/sv-se/license_server_overview.htm).
- Microsoft Remote Desktop installerat på din dator. Du använder fjärrskrivbord för att logga in på den virtuella dator som är värd för Tableau Server. Fjärrskrivbord finns förinstallerat i Windows-baserade operativsystem. Om du använder en Mac kan du installera fjärrskrivbord som en klient från [Microsoft Download Center](https://www.microsoft.com/en-us/p/microsoft-remote-desktop/9wzdncrfj3ps?activetab=pivot:overviewtab). Om du ansluter från en dator som kör Linux så kan du använda [rdesktop](http://www.rdesktop.org/) för att ansluta till Azure VM som kör Microsoft Windows. Mer information finns i [Så här ansluter du och loggar in på en virtuell Azure-dator som kör Windows](https://docs.microsoft.com/en-us/azure/virtual-machines/windows/connect-logon) på Microsoft Azure-webbplatsen.
- Tableau Server installationsprogram. Du kan ladda ner installationsprogrammet från nedladdningssidan för Tableau [Tableau Server Trial Download](http://www.tableau.com/sv-se/products/server/download).