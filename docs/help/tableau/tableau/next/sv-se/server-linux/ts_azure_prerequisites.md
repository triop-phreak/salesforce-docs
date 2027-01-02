---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5f4578ecf5950013040fa2eb0c6d40fd7fd49a88224ff997639d40d931131609
title: Det här behöver du innan du börjar
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server-linux/ts_azure_prerequisites.md
canonical_url: https://help.tableau.com/v0.0/server-linux/sv-se/ts_azure_prerequisites.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8bf8691572f888c47060d21521615c79122783d981b690bdf1b52fed3ddb0dd5
description: Driftsättningar i offentliga moln stöds även i fortsättningen, men innehållet för andra leverantörers offentliga molninstallationer uppdateras inte längre
---
[Hoppa till huvudinnehåll](#main-content)

# Det här behöver du innan du börjar

## Detta är arkiverat innehåll

Driftsättningar i offentliga moln stöds även i fortsättningen, men innehållet för andra leverantörers offentliga molninstallationer uppdateras inte längre.

Det senaste innehållet om Tableau Server-driftsättningar finns i avsnittet [Driftsätta](https://help.tableau.com/current/server-linux/sv-se/install.htm) i hjälpen för Tableau Server.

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
    
    Mer information om licensieringsalternativ för Tableau Server finns i [Licensieringsöversikt](https://help.tableau.com/v0.0/server-linux/sv-se/license_server_overview.htm).
- En Secure Shell-klient (SSH) eller Remote Desktop Protocol (RDP)-klient installerad på din dator. Om du ansluter från en dator som kör Microsoft Windows behöver du installera en SSH-klient som exempelvis [PuTTY](http://www.putty.org/) eller en Remote Desktop Protocol-klient (RDP) som [xrdp](http://www.xrdp.org/) för att ansluta till din Azure VM som kör Linux. Mer information finns i [Installera och konfigurera fjärrskrivbordet att ansluta till en virtuell Linux-dator i Azure](https://docs.microsoft.com/en-us/azure/virtual-machines/linux/use-remote-desktop) på Microsoft Azure-webbplatsen.
- Tableau Server installationsprogram. Du kan ladda ner installationsprogrammet från nedladdningssidan för Tableau [Tableau Server Trial Download](http://www.tableau.com/sv-se/products/server/download).