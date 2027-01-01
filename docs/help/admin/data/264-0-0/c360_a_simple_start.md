---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 873b908c1f0ec8fca4a82729dead9e1a33c816ef41c18bbd9fc790c1a88aaf69
title: Simple Start in Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_simple_start.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_simple_start.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9b40d299c90d548cb2b60246536a41f210cd11fc5c28ae825e6bcf34a1eb98b4
description: Streamline your initial Data 360 setup with Simple Start. Bypass manual bundle configuration and field mapping by syncing metadata and creating standardized data structures for your Salesforce CRM data in minutes. Because the system initially syncs only metadata, you consume credits only after activating related data streams and downstream processes.
products:
  - Data 360
release: "264"
---
# Simple Start in Data 360

Streamline your initial Data 360 setup with Simple Start. Bypass manual bundle configuration and field mapping by syncing metadata and creating standardized data structures for your Salesforce CRM data in minutes. Because the system initially syncs only metadata, you consume credits only after activating related data streams and downstream processes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

## Key Benefits

- **Automated setup:** The platform automatically creates CRM data streams and data lake objects (DLOs) based on your connected home Salesforce org's metadata.
- **Review before ingestion:** Simple Start creates data streams in an inactive state, so you can review your schema before ingestion begins.

## Metadata Sync

Data 360 requires a home org connection to perform the metadata sync. This sync process automatically creates the necessary data streams, data lake objects (DLOs), and data model object (DMO) mappings. Data 360 adds the metadata directly to the schema, so you avoid installing standard bundles or packages.

Simple Start automatically performs these actions:

- Creates data streams in an inactive status to prevent immediate credit consumption.
- Generates standard mappings for Salesforce standard objects. See [Data 360 DMO Mapping Guide](https://int-simplestart-1777c691e568.herokuapp.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-model-data.html).

- **[Supported CRM Objects for Simple Start](https://help.salesforce.com/s/articleView?id=data.c360_a_simple_start_supported_objects.htm&release=264.0.0&type=5)**  
    Simple Start creates inactive data streams and data lake objects (DLOs) for the supported standard CRM objects in your home org. For source objects with Salesforce-provided standard mappings, Simple Start also creates the applicable data model object (DMO) mappings. Review the generated schema and mappings before you activate a data stream.
- **[Limitations and Key Considerations](https://help.salesforce.com/s/articleView?id=data.c360_a_limitations_considerations_for_simple_start.htm&release=264.0.0&type=5)**  
    Review these limitations before you use Simple Start:
- **[Activate Data Stream Sync for Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_activate_data_stream_sync_for_data360.htm&release=264.0.0&type=5)**  
    After Simple Start adds your Salesforce CRM metadata to Data 360, you can activate the data stream to ingest data. Simple Start ingests streams in an inactive state to prevent immediate credit consumption.
- **[Troubleshoot Simple Start Errors](https://help.salesforce.com/s/articleView?id=data.c360_a_troubleshoot_simple_start.htm&release=264.0.0&type=5)**  
    Get tips for solving the most common Simple Start errors.