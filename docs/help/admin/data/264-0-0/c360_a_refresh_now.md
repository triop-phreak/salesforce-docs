---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 145c2d596a9b18c4295e8edd772c4b0cc5137097b1d0885314b04ef2732cc09b
title: Refresh for Data Extension Data Streams
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_refresh_now.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_refresh_now.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 600bd8fd7aa9910747e8ec1180f4d06d199be4f2ed088345ecee431ed8703ff5
description: For a data extension data stream with the refresh mode of upsert, you can choose to perform either an incremental or a full data refresh.
products:
  - Data 360
release: "264"
---
# Refresh for Data Extension Data Streams

For a data extension data stream with the refresh mode of upsert, you can choose to perform either an incremental or a full data refresh.

To perform a data refresh, navigate to the **Data Streams** tab, select your data stream, and then click **Refresh Now**. You have two refresh modes.

**Incremental Refresh**: For each incremental refresh, new information is upserted and the old information is retained. You can use incremental refresh for scenarios where a new formula field is created and needs to be repopulated in your data stream.

**Full Refresh**: For each full refresh, all your data from Marketing Cloud Engagement is synced, including formulas and deletions. Any records that are currently present in the Data 360 DLOs, but are unavailable in Marketing Cloud, are permanently deleted from the DLO. You can use a full refresh when you want to ensure the data deleted from Marketing Cloud is reflected in the Data 360 DLO.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note

For a given Data Extension, you can perform a data refresh only once in 24 hours. Make sure that you are not modifying a datastream when a refresh is in progress. During the data refresh process, no new data will be ingested until the refresh completes.