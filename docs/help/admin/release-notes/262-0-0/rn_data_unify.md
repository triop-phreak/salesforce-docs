---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a926a8b1c51c9727190496dd1bf64f4d27c0f53487ebe1be7943312b55fdd7d1
title: Unify Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_data_unify.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_data_unify.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 70375d321cdf2c05709fd56fde12517e26ecda8dd4d29ccde1f514a98d9519bb
description: Use identity resolution to consolidate data from different sources into comprehensive views of your customers and accounts in Data 360.
products:
  - Cross Cloud
release: "262"
---
# Unify Data

Use identity resolution to consolidate data from different sources into comprehensive views of your customers and accounts in Data 360.

- **[Simplify Real-Time Data Graph Configuration](https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_summer_dgbilling.htm&release=262.0.0&type=5)**  
    Streamline your setup process by removing the Record Caching and User Session Length settings in the Consumption Limits section for real-time data graphs. These settings don’t impact your credit consumption or billing. This update simplifies configuration and helps you focus on settings that directly impact Data 360 usage. When creating a real-time data graph, the Real-Time Consumption Limits section no longer includes the Record Caching or User Session Length fields.
- **[Speed Up Data 360 Setup with Simple Start](https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_summer_speedup_data360_setup_with_simple_start.htm&release=262.0.0&type=5)**  
    Remove manual configuration and sync your standard Salesforce CRM objects directly to Data 360. Instead of spending weeks installing standard app bundles, automatically sync your Salesforce CRM object metadata, including data streams, data lake objects (DLOs), and data model object (DMO) mappings. You consume usage-based credits only when you manually activate data streams and ingest data.
- **[Deploy Data Graphs Across Data Spaces with Deterministic Naming](https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_summer_dg_dsnaming.htm&release=262.0.0&type=5)**  
    Deploy data graphs with the same base name to multiple data spaces in the same org. When you deploy a data graph through a data kit workflow ( UI and POST API) specifically, Data 360 prefixes the API name with the target data space name, so your data graphs coexist across data spaces without naming collisions.
- **[Optimize Identity Resolution by Segregating B2B and B2C Data with Filters](https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_summer_ir_filters.htm&release=262.0.0&type=5)**  
    Segregate B2B and B2C records within the same data space to run identity resolution on different audience types by using preprocessing data filters. Process smaller sample datasets to safely test, audit, and refine your matching rules before deploying them to full production workloads. Preprocessing filters act as an upstream layer and use conditional logic applied directly to source data model objects to create broad, partition-like environment boundaries. Filtering out unneeded records optimizes credit consumption by ensuring that identity resolution processes only the records that you need.