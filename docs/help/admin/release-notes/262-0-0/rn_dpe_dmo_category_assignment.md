---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 19afbc91e08448ed37a18ff9b61a369c76692cc659339cbb35d707c8dbb3906f
title: Assign Data Model Object Categories for Data 360 Compatibility
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_dpe_dmo_category_assignment.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_dpe_dmo_category_assignment.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a701fb8e4c0c0d0b49a5da1fa107fccddd11459183a91948df680bcb3a0b20a2
description: Categorize data model objects (DMOs) during writeback to make sure they work seamlessly with downstream Data 360 features. Data Processing Engine (DPE) previously assigned the Other category to all DMOs it created. Now, select the category that matches the object's purpose, such as Profile for customer details or Engagement for interactions. Accurate categorizing is essential for Data 360 functionalities, such as identity resolution and segmentation.
products:
  - Cross Cloud
release: "262"
---
# Assign Data Model Object Categories for Data 360 Compatibility

Categorize data model objects (DMOs) during writeback to make sure they work seamlessly with downstream Data 360 features. Data Processing Engine (DPE) previously assigned the Other category to all DMOs it created. Now, select the category that matches the object's purpose, such as Profile for customer details or Engagement for interactions. Accurate categorizing is essential for Data 360 functionalities, such as identity resolution and segmentation.

**Where:** This change applies to Lightning Experience in Professional, Enterprise, Unlimited, and Developer editions where Data Processing Engine is available.

![Assigning category to a DMO.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/rn_data_processing_engine_writeback_category.png)