---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 04c5c80d3c08fe18297a958e837f30e4492561d38be566cfd882c8fa5f300ec4
title: Enhance Search Index Chunking in Data 360 by Using Code Extension
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_cdp_2026_summer_search_index_chunking_code_extension.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_summer_search_index_chunking_code_extension.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7abb36e204548eab7d8613fb69597018e0167fcd98935eb11636274431bf0c96
description: Improve how Data 360 search indexes handle unstructured data by using a custom Python chunking function. Write, test, package, and deploy your function by using code extension.
products:
  - Cross Cloud
release: "262"
---
# Enhance Search Index Chunking in Data 360 by Using Code Extension

Improve how Data 360 search indexes handle unstructured data by using a custom Python chunking function. Write, test, package, and deploy your function by using code extension.

**Where:** This change applies to Data 360 Enterprise, Performance, Unlimited, and Developer editions. Not available in Government Cloud.

**When:** This feature is available in June 2026.

**Why:** Data 360 includes built-in chunking strategies, but they don't always suit every content pattern or retrieval goal. For more control, for example, keeping related sections together in complex PDFs, author a custom Python chunking function by using code extension and use it as the chunking strategy in your search index.

**How:** To customize chunking behavior to your specific business requirements, select your function as the Chunking Strategy in search index Advanced Setup.

#### See Also

- [_Salesforce Developer Help_: Use Custom Functions in Data 360](https://developer.salesforce.com/docs/data/data-cloud-code-ext/guide/use-custom-function.html)
- [_Salesforce Help_: Billing Considerations for Code Extension](https://help.salesforce.com/s/articleView?language=en_US&id=data.c360_a_billing_considerations_code_extension.htm&type=5)