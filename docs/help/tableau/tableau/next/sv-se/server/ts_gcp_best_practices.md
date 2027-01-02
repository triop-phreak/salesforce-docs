---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1522a3fccb2198cb479b873a40a42bce1d373a835bfa37e4b244bc3464051498
title: Bästa praxis för att Installera Tableau Server på Google Cloud-plattformen
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server/ts_gcp_best_practices.md
canonical_url: https://help.tableau.com/v0.0/server/sv-se/ts_gcp_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 907b95ec41b0de464af1f6a1d9c51cb714c40fd8c77760674c48b07181c0ff61
description: Driftsättningar i offentliga moln stöds även i fortsättningen, men innehållet för andra leverantörers offentliga molninstallationer uppdateras inte längre
---
[Hoppa till huvudinnehåll](#main-content)

# Bästa praxis för att Installera Tableau Server på Google Cloud-plattformen

## Detta är arkiverat innehåll

Driftsättningar i offentliga moln stöds även i fortsättningen, men innehållet för andra leverantörers offentliga molninstallationer uppdateras inte längre.

Det senaste innehållet om Tableau Server-driftsättningar finns i avsnittet [Driftsätta](https://help.tableau.com/current/server/sv-se/install.htm) i hjälpen för Tableau Server.

För de kunder som kommer åt det rekommenderar vi Tableau Cloud. Mer information finns i:

- [Guide till manuell migrering för Tableau Cloud](https://help.tableau.com/current/guides/migration/sv-se/emg_intro.htm)
- [Provversion av Tableau Cloud för administratörer](https://help.tableau.com/current/server-linux/sv-se/install.htm)
- [Tableau Cloud: Kom igång för administratörer](https://www.tableau.com/sv-se/learn/get-started/online-admin)

## Introduktion

Följande metodtips ger en bättre upplevelse vid installation av Tableau Server i molnet.

- Läs igenom Tableau Server-avsnittet [Planera driftsättningen](https://help.tableau.com/v0.0/server/sv-se/plan.htm).
- Läs igenom förhandskraven för Tableau Server på [Google Cloud-plattformen](https://help.tableau.com/v0.0/server/sv-se/ts_gcp_prerequisites.htm)
- Läs Tableau Server [Checklista för säkerhetsförstärkning](https://help.tableau.com/v0.0/server/sv-se/security_harden.htm).
- Om molnet är nytt för dig kan du använda [Google Cloud-plattformens kostnadsfria nivå](https://cloud.google.com/free/) för att bekanta dig med att arbeta i molnet innan du distribuerar Tableau Server på Google Cloud-plattformen.
- Läs igenom [metodtips för företagsorganisationer](https://cloud.google.com/docs/enterprise/best-practices-for-enterprise-organizations) för Google Clouds-plattformen.
- Läs om och förstå [nätverkstopologi](https://cloud.google.com/vpc/docs/vpc) på Google Cloud-plattformen och hur du skapar den.

## Hålla nere kostnaderna

Med Google Cloud-plattformen får du molnbaserade tjänster där du betalar efter användning. Kostnaderna beror på vilka tjänster du kör och hur länge du använder dem. Olika kombinationer av instanstyper och -storlekar har olika kostnader. Mer information om prissättning för tjänster finns i [Prissättning för Google Cloud-plattformen](https://cloud.google.com/pricing/). Du kan uppskatta din totala månatliga kostnad med hjälp av [Priskalkylatorn för Google Cloud-plattformen](https://cloud.google.com/products/calculator/). Du kan även jämföra lokalt mot molnet med hjälp av [TCO-kalkylatorn för Google Cloud-plattformen](https://cloud.google.com/pricing?authuser=0&hl=fi#calculators).

För att hjälpa dig övervaka och styra användningskostnader löpande så kan du konfigurera faktureringsaviseringar för Google Cloud-plattformen så att du blir meddelad när dina månatliga kostnader för Google Cloud-plattformen uppnår ditt fördefinierade utgiftströskelvärde. Mer information finns i [Skapa och hantera projekt](https://support.google.com/cloud/answer/6293540?visit_id=0-636416330629139015-862362861&rd=1) på Google-webbplatsen.