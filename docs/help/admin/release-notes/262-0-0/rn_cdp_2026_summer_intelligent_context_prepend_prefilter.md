---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 412bea53007466987b25ff48d14f69202ffa2872562b45cb6b06f41c699e5b62
title: Filter and Enhance Local File Uploads with Metadata
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_cdp_2026_summer_intelligent_context_prepend_prefilter.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2026_summer_intelligent_context_prepend_prefilter.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 643ad2c120cedb04b12886a3aa808862a14007d43826f8605c6a16df31fc12fb
description: You can now add, map, and use metadata fields such as subject and file type when uploading local files. Use these fields to apply prepend values directly to the generated document chunks, or set pre-filter conditions to refine query. Gain finer control over how your unstructured data is chunked and searched.
products:
  - Cross Cloud
release: "262"
---
# Filter and Enhance Local File Uploads with Metadata

You can now add, map, and use metadata fields such as subject and file type when uploading local files. Use these fields to apply prepend values directly to the generated document chunks, or set pre-filter conditions to refine query. Gain finer control over how your unstructured data is chunked and searched.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions.

**When:** This feature is available starting in August 2026.

**How:** From the Edit Configuration section of your target Intelligent Context configuration, expand SI Optimization to add your metadata fields and assign their values. Select the desired fields for prepend. Then add your filter conditions.

#### See Also

- [_Salesforce Help_: Create an Intelligent Context Configuration](https://help.salesforce.com/s/articleView?id=data.c360_a_intelligent_context_create_configuration.htm&type=5&language=en_US)