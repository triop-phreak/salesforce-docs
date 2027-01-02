---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 26a4013019481a00b384f9fa4ecd9a579d02cff2b8f6d1140e9b6b8e85069986
title: Övervaka platsaktivitet
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/online/to_adminview_section.md
canonical_url: https://help.tableau.com/v0.0/online/sv-se/to_adminview_section.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 28b340cb9b3567ebc1e5520a75701f25fa4c45046a88de366c1276ebe38dd9bc
description: Monitor site activity with administrative views and Admin Insights.
---
[Hoppa till huvudinnehåll](#main-content)

# Övervaka platsaktivitet

Övervaka användning och aktivitet inom en plats med dessa fördefinierade administratörsvyer och datakällor.

- **Administratörsvyer:** Den uppsättning av inbäddade instrumentpaneler som du kan visa från sidan Status. Här visas information, nästan i realtid, om det som händer på din plats. Du kan använda instrumentpanelerna för att visa platsaktivitet, men du kan inte ändra eller prenumerera på dem.

- **Admin Insights:** Datakällorna och startarbetsboken som publicerats i Admin Insights-projektet på din plats. Data här uppdateras dagligen och kan användas för att skapa anpassade administratörsinstrumentpaneler för din organisation.

Om du vill granska dina data i samband med en säkerhetsanalys eller en anpassad analys kan du hämta händelseloggar för klienten och platsen med hjälp av följande ytterligare funktioner.

- **Tableau Cloud Manager (TCM) REST API:** Plattformsdatametoderna hämtar händelseloggar för klienter och platser. Användare med rollen molnadministratör kan komma åt de här händelserna via valfri klient som kan göra API-anrop. Mer information finns i [Plattformsdata](https://help.tableau.com/current/api/cloud-manager/sv-se/docs/platform_data.html) (på engelska) i referensdokumentationen för TCM REST API.
- **Aktivitetslogg:** Aktivitetsloggen skickar platshändelseloggar till en Amazon S3-bucket (Simple Storage Service) för analys. Om du vill använda aktivitetsloggen måste du ha ett AWS-konto (Amazon Web Services), en Amazon S3-bucket för att ta emot data och en AWS KMS-nyckel (Key Management Service). Mer information finns i [Aktivitetslogg](https://help.tableau.com/v0.0/online/sv-se/activity_log_overview.htm).

## Andra artiklar i det här avsnittet