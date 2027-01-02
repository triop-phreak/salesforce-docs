---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 24c6c63a6060afa3a803c125f2eae46818bf56ff41267a4309f8390a0f86b897
title: Metodtips för installation av Tableau Server på Amazon Web Services (AWS)
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/ts_aws_best_practices.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/ts_aws_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3e517c8aa3f133f24b350016e3cae754023fae51de4b9e2e6e4113eba9bf38c6
description: Driftsättningar i offentliga moln stöds även i fortsättningen, men innehållet för andra leverantörers offentliga molninstallationer uppdateras inte längre
---
[Hoppa till huvudinnehåll](#main-content)

# Metodtips för installation av Tableau Server på Amazon Web Services (AWS)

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
- Läs [Det här behöver du innan du börjar](https://help.tableau.com/current/server-linux/sv-se/ts_aws_prerequisites.htm).
- Läs Tableau Server [Checklista för säkerhetsförstärkning](https://help.tableau.com/current/server-linux/sv-se/security_harden.htm).
- Om molnet är nytt för dig kan du använda [AWS kostnadsfria nivå](https://aws.amazon.com/free/) för att bekanta dig med att arbeta i molnet innan du distribuerar Tableau Server på AWS.
- Läs om och förstå [nätverkstopologi på AWS](http://docs.aws.amazon.com/gettingstarted/latest/awsgsg-intro/gsg-aws-compute-network.html) och hur du skapar den.
- Använd ett [Amazon elastiskt nätverksgränssnitt](https://docs.aws.amazon.com/vpc/latest/userguide/VPC_ElasticNetworkInterfaces.html) för att få en statisk MAC-adress för din Amazon EC2-instans.

## Hålla nere kostnaderna

Med AWS får du molnbaserade tjänster där du betalar efter användning. Kostnaderna beror på vilka tjänster du kör och hur länge du använder dem. Olika kombinationer av instanstyper och -storlekar har olika kostnader. Mer information om prissättning för tjänster finns i [AWS-prissättning](https://aws.amazon.com/pricing/) på AWS-webbplatsen. Du kan uppskatta din totala månatliga kostnad med hjälp av [Enkel månatlig kalkylator för AWS](http://calculator.s3.amazonaws.com/index.html) på AWS-webbplatsen. Du kan även jämföra lokalt mot molnet med hjälp av [TCO-kalkylatorer (total ägandekostnad) för AWS](https://aws.amazon.com/tco-calculator/) på AWS-webbplatsen.

För att hjälpa dig övervaka och styra användningskostnader löpande så kan du använda Amazon CloudWatch för att bli aviserad när dina månatliga kostnader för AWS uppnår ditt fördefinierade utgiftströskelvärde. Mer information finns på [Övervaka dina uppskattade kostnader med Cloudwatch](http://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/gs_monitor_estimated_charges_with_cloudwatch.html) i _Användarguiden för Amazon CloudWatch_ på AWS-webbplatsen.