---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2021695b2c916a1bec58f031f11ff7d5481cc349afb5b74ea7bb1d60dfca77c4
title: Extract Mode for a Marketing Cloud Engagement Data Extension in Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_extract_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_extract_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 20bfe25c29b010e1db63c5b1988cdcd2eac03dc48cdc216269a8b7000e18b3d0
description: Marketing Cloud Engagement Connector Extract mode dictates how Data 360 exports and imports data from Marketing Cloud Engagement.
products:
  - Data 360
release: "264"
---
# Extract Mode for a Marketing Cloud Engagement Data Extension in Data 360

Marketing Cloud Engagement Connector Extract mode dictates how Data 360 exports and imports data from Marketing Cloud Engagement.

Data 360 Engagement connector communicates with the source system on your behalf, but sometimes needs your help on source-specific concepts like extract settings. Engagement generates datasets based on the extract setting that you choose. If you choose data that reflects only new or updated records, there’s increased efficiency because there are fewer extracted records for the run.

Refresh Mode in Data 360 dictates how incoming data interacts with the data lake object (DLO). Use Refresh Mode to indicate if incoming data adds or updates previously sent data or replaces it with a new snapshot.

Extract settings correspond to how Engagement exports data. Refresh settings represent how that data is imported. If the Full Refresh extract is configured for Engagement, choose a Full Refresh import in Data 360. And a delta extract, reflecting new or updated records, is associated with an Upsert import in Data 360.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note If you can’t use Upsert, you can’t change the Refresh settings. When the data stream was provisioned, the Refresh mode was set. Even deleting the data stream and recreating it, still uses that Refresh mode.

To extract data from Engagement, use a Full Refresh for all data to be available all the time. To extract data incrementally, use Numeric CDC or Date Time CDC. You can anchor each extract to the high-water mark for a column in the raw data.

- **[Full Refresh](https://help.salesforce.com/s/articleView?id=data.c360_a_full_replace.htm&release=264.0.0&type=5)**  
    Learn more about the Full Refresh extract method in Data 360 and when to use it.
- **[Delta Extract](https://help.salesforce.com/s/articleView?id=data.c360_a_incremental_replace.htm&release=264.0.0&type=5)**  
    Marketing Cloud Engagement supports two delta extract modes, by date and by number. Delta extracts send only new and updated rows.
- **[Extract Mode Use Case](https://help.salesforce.com/s/articleView?id=data.c360_a_extract_mode_use_case.htm&release=264.0.0&type=5)**  
    Learn more about extract modes in Data 360 with a specific scenario.