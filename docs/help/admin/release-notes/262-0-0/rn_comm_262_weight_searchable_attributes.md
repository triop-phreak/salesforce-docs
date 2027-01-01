---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fd2c8fe8693681cf80f44aa5a43c0d76d0f41115a9c3a58d79aaff1056bac4d7
title: Control Which Products Appear First in Search Results
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_comm_262_weight_searchable_attributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_comm_262_weight_searchable_attributes.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1d23ee37b6c96833d06c58513d62754be54506e86f9318bae9916ddeacb8ce84
description: Influence which products appear first in search results by assigning weights to standard and custom searchable fields. Higher weights prioritize products that match those fields. For example, assigning the highest weight value of 10 to the product SKU field influences ranking behavior and can show SKU matches first. Previously, all non-semantic searchable fields were ranked equally.
products:
  - Cross Cloud
release: "262"
---
# Control Which Products Appear First in Search Results

Influence which products appear first in search results by assigning weights to standard and custom searchable fields. Higher weights prioritize products that match those fields. For example, assigning the highest weight value of 10 to the product SKU field influences ranking behavior and can show SKU matches first. Previously, all non-semantic searchable fields were ranked equally.

**Where:** This change applies to B2B Commerce in Enterprise, Unlimited, and Developer editions.

**How:** In your B2B store, go to **Settings** | **Search** | **Searchable Fields**, and assign a weight to the field.

![Assigning weights to fields on the Searchable Fields page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/comm_weight_searchable_fields.png)

#### See Also

- [_Salesforce Help_: Assign Weights to Searchable Fields](https://help.salesforce.com/s/articleView?id=commerce.comm_search_weight_fields.htm&language=en_US)