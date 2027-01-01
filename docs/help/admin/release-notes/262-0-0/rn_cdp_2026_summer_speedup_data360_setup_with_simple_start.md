---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 776d5559f138126ee7d44a8be53ad77a7edacdd8dff2d8d67fd0644651f39ae3
title: Speed Up Data 360 Setup with Simple Start
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_cdp_2026_summer_speedup_data360_setup_with_simple_start.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_summer_speedup_data360_setup_with_simple_start.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 09877cf3d175f2df1bebb45de5a31f5ec44b948a21482d8ca6f0b82c2c7b6309
description: Remove manual configuration and sync your standard Salesforce CRM objects directly to Data 360. Instead of spending weeks installing standard app bundles, automatically sync your Salesforce CRM object metadata, including data streams, data lake objects (DLOs), and data model object (DMO) mappings. You consume usage-based credits only when you manually activate data streams and ingest data.
products:
  - Cross Cloud
release: "262"
---
# Speed Up Data 360 Setup with Simple Start

Remove manual configuration and sync your standard Salesforce CRM objects directly to Data 360. Instead of spending weeks installing standard app bundles, automatically sync your Salesforce CRM object metadata, including data streams, data lake objects (DLOs), and data model object (DMO) mappings. You consume usage-based credits only when you manually activate data streams and ingest data.

**Where:** This feature is available in Data 360 in Enterprise, Performance, Unlimited, and Developer editions. This feature is available only for syncing `Account` and `Contact` objects for new Data 360 users.

**When:** This feature is available and automatically enabled for new org tenants provisioned starting in July 2026.

**Who:** To view the resulting data streams, turn on the View All Data permission in the Data Cloud Connector permission set.

**How:** Simple Start provisions data streams in an inactive status. To begin the flow of data, from the App Launcher, find and select **Data Streams**. Select the data streams, and click **Activate**.

#### See Also

- [_Salesforce Help_: Simple Start in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_simple_start.htm&language=en_US)
- [_Salesforce Developer Help_: Data 360 DMO and Mapping Guide](https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-model-data.html)
- [_Salesforce Help_: Data 360 Simple Start Guide](https://resources.docs.salesforce.com/rel1/doc/en-us/static/pdf/Data360_SimpleStart_Guide.pdf)