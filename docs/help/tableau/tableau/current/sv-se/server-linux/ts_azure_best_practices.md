---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 28b808a31ca7184b29185a28e710a7b87ba02004f86a12d494a602c143680fbc
title: Bästa praxis för att Installera Tableau Server på Microsoft Azure
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/ts_azure_best_practices.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/ts_azure_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6830221f78e930d0663fcfe07d375526623b431c864ee58b9298b7e0fc791a0f
description: Driftsättningar i offentliga moln stöds även i fortsättningen, men innehållet för andra leverantörers offentliga molninstallationer uppdateras inte längre
---
[Hoppa till huvudinnehåll](#main-content)

# Bästa praxis för att Installera Tableau Server på Microsoft Azure

## Detta är arkiverat innehåll

Driftsättningar i offentliga moln stöds även i fortsättningen, men innehållet för andra leverantörers offentliga molninstallationer uppdateras inte längre.

Det senaste innehållet om Tableau Server-driftsättningar finns i avsnittet [Driftsätta](https://help.tableau.com/current/server-linux/sv-se/install.htm) i hjälpen för Tableau Server.

För de kunder som kommer åt det rekommenderar vi Tableau Cloud. Mer information finns i:

- [Guide till manuell migrering för Tableau Cloud](https://help.tableau.com/current/guides/migration/sv-se/emg_intro.htm)
- [Provversion av Tableau Cloud för administratörer](https://help.tableau.com/current/server-linux/sv-se/install.htm)
- [Tableau Cloud: Kom igång för administratörer](https://www.tableau.com/sv-se/learn/get-started/online-admin)

## Introduktion

Följande metodtips ger en bättre upplevelse vid installation av Tableau Server i molnet.

- Läs igenom Tableau Server-avsnittet [Planera driftsättningen](https://help.tableau.com/current/server-linux/sv-se/plan.htm).
- Läs [Det här behöver du innan du börjar](https://help.tableau.com/current/server-linux/sv-se/ts_azure_prerequisites.htm).
- Läs Tableau Server [Checklista för säkerhetsförstärkning](https://help.tableau.com/current/server-linux/sv-se/security_harden.htm).
- Om molnet är nytt för dig kan du använda [Azures kostnadsfria nivå](https://azure.microsoft.com/sv-se/free/) för att bekanta dig med att arbeta i molnet innan du distribuerar Tableau Server på Microsoft Azure.
- Läs om och förstå [nätverkstopologi](https://docs.microsoft.com/sv-se/azure/architecture/reference-architectures/hybrid-networking/) på Microsoft Azure och hur du skapar den.

## Hålla nere kostnaderna

Med Microsoft Azure får du molnbaserade tjänster där du betalar efter användning. Kostnaderna beror på vilka tjänster du kör och hur länge du använder dem. Olika kombinationer av instanstyper och -storlekar har olika kostnader. Mer information om prissättning för tjänster finns i [Azure-prissättning](https://azure.microsoft.com/sv-se/pricing/calculator/). Du kan uppskatta din totala månatliga kostnad med hjälp av [Priskalkylatorn för Microsoft Azure](https://azure.microsoft.com/sv-se/pricing/calculator/). Du kan även jämföra lokalt mot molnet med hjälp av [TCO-kalkylatorn (total ägandekostnad) för Microsoft Azure](http://tco.microsoft.com/).

För att hjälpa dig övervaka och styra användningskostnader löpande så kan du konfigurera faktureringsaviseringar för Microsoft Azure så att du blir meddelad när dina månatliga kostnader för Microsoft Azure uppnår ditt fördefinierade utgiftströskelvärde. Mer information finns i [Konfigurera fakturerings- eller kreditaviseringar för dina Microsoft Azure-prenumerationer](https://docs.microsoft.com/sv-se/azure/billing/billing-set-up-alerts) på Microsoft Azure-webbplatsen.