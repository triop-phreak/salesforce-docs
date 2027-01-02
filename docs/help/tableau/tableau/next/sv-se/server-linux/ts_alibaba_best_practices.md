---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 959a74821885611a2c2096f29a5b73e8d1e45d36be2c655d44ecc2c3ab3b336b
title: Metodtips för att installera Tableau Server i Alibaba-molnet
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server-linux/ts_alibaba_best_practices.md
canonical_url: https://help.tableau.com/v0.0/server-linux/sv-se/ts_alibaba_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b32e01663f745db12fdc2e393ce9b408514030b484f48120155af1a11d97bf45
description: This feature is retired.
---
[Hoppa till huvudinnehåll](#main-content)

# Metodtips för att installera Tableau Server i Alibaba-molnet

## Detta är arkiverat innehåll

Driftsättningar i offentliga moln stöds även i fortsättningen, men innehållet för andra leverantörers offentliga molninstallationer uppdateras inte längre.

Det senaste innehållet om Tableau Server-driftsättningar finns i avsnittet [Driftsätta](https://help.tableau.com/current/server-linux/sv-se/install.htm) i hjälpen för Tableau Server.

För de kunder som kommer åt det rekommenderar vi Tableau Cloud. Mer information finns i:

- [Guide till manuell migrering för Tableau Cloud](https://help.tableau.com/current/guides/migration/sv-se/emg_intro.htm)
- [Provversion av Tableau Cloud för administratörer](https://help.tableau.com/current/server-linux/sv-se/install.htm)
- [Tableau Cloud: Kom igång för administratörer](https://www.tableau.com/sv-se/learn/get-started/online-admin)

## Introduktion

Följande metodtips ger en bättre upplevelse vid installation av Tableau Server i molnet.

- Läs igenom Tableau Server-avsnittet [Planera driftsättningen](https://help.tableau.com/v0.0/server-linux/sv-se/plan.htm).
- Läs om [förhandskraven för Alibaba-molnet](https://help.tableau.com/v0.0/server-linux/sv-se/ts_alibaba_prerequisites.htm) med Tableau Server.
- Läs Tableau Server [Checklista för säkerhetsförstärkning](https://help.tableau.com/v0.0/server-linux/sv-se/security_harden.htm).
- Om du är ny i molnet kan du använda [den kostnadsfria utvärderingsversionen av Alibaba Cloud](https://www.alibabacloud.com/campaign/free-trial) för att bekanta dig med att arbeta i molnet innan du distribuerar Tableau Server på Alibaba-molnet.
- Läs mer om [nätverkstopologin](https://www.alibabacloud.com/help/doc-detail/34217.htm) på Alibaba-molnet och hur du utformar den.

## Hålla nere kostnaderna

Alibaba-molnet erbjuder molnbaserade tjänster med användningsbaserad betalning. Kostnaderna beror på vilka tjänster du kör och hur länge du använder dem. Olika kombinationer av instanstyper och -storlekar har olika kostnader. Mer information om priser för tjänster finns i [priser för Alibaba-molnet](https://www.alibabacloud.com/pricing). Uppskatta dina totala månadskostnader med hjälp av [prisberäknaren för Alibaba-molnet](https://www.alibabacloud.com/pricing-calculator#/).

För att hjälpa till att kontinuerligt övervaka och kontrollera användningskostnaderna kan du ställa in en faktureringsavisering på Alibaba-molnet för att skicka e-post när dina månatliga Alibaba-molnkostnader når din fördefinierade kostnadsgräns:

1. Klicka på Hantera fakturor i Alibaba-molnet.
2. Klicka på Inställningar på sidan Kontoöversikt intill Avisering om månadskostnad.
3. I dialogrutan Avisering om månadskostnad aktiverar du aviseringar om månadskostnader, anger kostnadströskeln och anger den e-postmottagare som ska meddelas när kostnaderna når det tröskelvärde som du har angett.
4. Klicka på Spara.

Mer information om att spåra utgifter finns i [Visa instansutgifter](https://www.alibabacloud.com/help/doc-detail/106929.htm) på Alibabas webbplats.