---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3804f1a932c0f8959382eb5272a9ae9a93e161bd0aa39827ff096cbc9ad2847b
title: Support More Product Category Share Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_tpm_trade_calendar_product_category_share_record_support.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_tpm_trade_calendar_product_category_share_record_support.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fb0aeb1d1f488f443bb65300d7a77f27e46f4758a2b4b73fcc65250b31d51bd9
description: The Trade Calendar now loads a larger number of Product Category Share (PCS) records for a single user. To support large category hierarchies and broad sharing, turn on the optimized category-loading setting. This setting loads data more efficiently, raises the supported limit to 13,000 assignments and shows a message if users exceed it. Previously, the page sometimes failed to load without indicating the cause.
products:
  - Cross Cloud
release: "264"
---
# Support More Product Category Share Records

The Trade Calendar now loads a larger number of Product Category Share (PCS) records for a single user. To support large category hierarchies and broad sharing, turn on the optimized category-loading setting. This setting loads data more efficiently, raises the supported limit to 13,000 assignments and shows a message if users exceed it. Previously, the page sometimes failed to load without indicating the cause.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, Einstein 1, and Agentforce 1 editions with Consumer Goods Cloud Trade Promotion Management.

**How:** To turn on the feature, ask your administrator to configure the `Enable_Optimized_PCS_Read` system setting. You can turn off the setting at any time without migrating data or changing the schema. This setting automatically applies to both Smart UI versions of the Trade Calendar. User access is unchanged. Only the way the data loads changes.

#### See Also

- [Soft Limits of Trade Calendar](https://help.salesforce.com/s/articleView?id=ind.tpm_reference_trade_calender_soft_limits.htm&type=5&language=en_US)