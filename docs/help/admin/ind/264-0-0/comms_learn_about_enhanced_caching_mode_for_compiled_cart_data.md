---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 306a51d331f2fa3c8a74f69a61f789c438745dc1d89bd5f5f872d1a11293bb71
title: Learn About Enhanced Caching Mode for Compiled Cart Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_learn_about_enhanced_caching_mode_for_compiled_cart_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_learn_about_enhanced_caching_mode_for_compiled_cart_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 196bd3e3b7a15f233778b67df1a4dc861fc6462fed094b2598ccb50236aae25f
description: As product portfolios expand, standard caching can hit system limits when processing massive datasets. A resilient, fail-safe mechanism that correctly compiles pricing and configuration updates and guarantees uninterrupted availability.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Learn About Enhanced Caching Mode for Compiled Cart Data

As product portfolios expand, standard caching can hit system limits when processing massive datasets. A resilient, fail-safe mechanism that correctly compiles pricing and configuration updates and guarantees uninterrupted availability.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, <strong>Performance</strong>, and <strong>Developer</strong> Edition.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note Enhanced Mode isn't applicable when the Versioning Feature is on and with Incremental Caching.

Compiled Cart Data, a critical component of Industries CPQ, precalculates and caches complex product and pricing information to ensure fast, efficient cart performance. Compiled Cart Data ensures immediate retrieval of product hierarchies and pricing configurations, bypassing the need for real-time calculations. This preprocessed foundation makes sure that promotions and adjustments apply immediately, maintaining high performance during complex transactions.

The Compiled Cart Data Job is a batch process that syncs the latest product, pricing, and promotion data into a high-performance cache. By precompiling complex rules and hierarchies, this periodic process makes sure that cart operations remain fast, accurate, and up-to-date.

Activate "Enhanced Caching Mode" in the CPQ settings to enable high-performance chunk-based caching data processing. The system intelligently segments large datasets into manageable portions to maximize throughput and ensure system stability.

Challenge with Large Dataset:

As organizations scale, traditional data compilation methods often struggle to handle massive product catalogs and extensive price-list entries. While effective for smaller catalogs, enterprise-scale volumes frequently trigger Salesforce governor limits. Constraints like SOQL queries, heap size, and CPU time can cause the compilation to fail. These technical issues delay data updates, resulting in stale information and degraded cart performance.

- **[How the Enhanced Compile Data Caching Mode Works](https://help.salesforce.com/s/articleView?id=ind.comms_how_the_enhanced_compile_data_caching_mode_works.htm&release=264.0.0&type=5)**  
    Enhanced mode uses modular, chunked steps to process complex data like pricing and hierarchies without resource constraints. By isolating tasks that use ID-based bookmarking, it efficiently manages high-volume catalogs while staying within system limits.
- **[Configuration Setup for Enhanced Compile Cart](https://help.salesforce.com/s/articleView?id=ind.comms_configuration_setup_for_enhanced_compile_cart.htm&release=264.0.0&type=5)**  
    Configurable chunk sizes help you tune performance for large datasets. This setting balances the number of records per transaction against memory consumption. By optimizing the balance, you reduce the total number of asynchronous jobs and shorten the overall execution time.
- **[Default Configuration Parameters for Enhanced Compile Cart](https://help.salesforce.com/s/articleView?id=ind.comms_default_configuration_parameters_for_enhanced_compiled_cart.htm&release=264.0.0&type=5)**  
    Find the details for the Configuration parameters with their default and recommended values.
- **[Intelligent Chunking Mechanism During ‌Backend Processing](https://help.salesforce.com/s/articleView?id=ind.comms_intelligent_chunking_mechanism_during_backend_processing.htm&release=264.0.0&type=5)**  
    Intelligent chunking replaces risky, monolithic transactions with a "divide and conquer" strategy. By shifting heavy operations to the processing phase, the system segments data to prevent memory bloat and timeouts. Real-time bookmarking facilitates parallel processing and to track and identify their assigned data chunks for each execute processes.
- **[Use Cases for Enhanced Compile Cart](https://help.salesforce.com/s/articleView?id=ind.comms_use_cases_for_enhanced_compile_cart.htm&release=264.0.0&type=5)**  
    Some scenarios that use variable chunking logic to optimize performance across different data volumes and complexities. By adjusting the configuration parameters, you can balance memory usage and throughput to prevent Governor Limit errors or heap pressure during compilation.