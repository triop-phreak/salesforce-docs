---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1947cc3f8c73b122e159fef82d6b0e80a031e918ce84f5693c432882f938d467
title: Ingest Data from Other Sources with the Server-to-Server API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_cdp_2026_summer_s2s_other_sources.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_summer_s2s_other_sources.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9899db594d22f17bacf08a4417748cd330a6ccddb3050b058c9f15bdd526f636
description: The new Data from Other Sources option uses three fields (eventId, eventType, and dateTime) to make data ingestion more flexible. Ingest data from non-web and non-mobile sources, such as Agentforce conversations, POS transactions, IoT device telemetry, and self-service kiosks, by using the Server-to-Server (S2S) API. Previously, the S2S API prevented data ingestion from sources that lack browser or app context.
products:
  - Cross Cloud
release: "262"
---
# Ingest Data from Other Sources with the Server-to-Server API

The new **Data from Other Sources** option uses three fields (`eventId`, `eventType`, and `dateTime`) to make data ingestion more flexible. Ingest data from non-web and non-mobile sources, such as Agentforce conversations, POS transactions, IoT device telemetry, and self-service kiosks, by using the Server-to-Server (S2S) API. Previously, the S2S API prevented data ingestion from sources that lack browser or app context.

**Where:** This change applies to Data 360 in Developer, Enterprise, Performance, and Unlimited editions. This feature is also available in Government Cloud.

**When:** This feature is available starting in May 2026.

**How:** From **Data Cloud Setup**, select **Web and Mobile SDK**, and then create a **Server-to-Server** connection. Select **Data from Other Sources**, and upload your JSON event type schema with the required `eventId`, `eventType`, and `dateTime` fields.

#### See Also

- [_Salesforce Developer_: Authenticated Server-to-Server](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-authenticated-server-to-server.html)