---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 793af3787eef2ed1fb6a29e7af34d12318ea33c87eb69ee852f77bae01dd4543
title: Update Product Attributes in Bulk on Large Quotes by Using an Asynchronous API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_comms_update_product_attributes_in_bulk_on_large_quotes.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_comms_update_product_attributes_in_bulk_on_large_quotes.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c7d789bc50d2a1acbbce4a74546a6d1d0614675968dddd7ac02773abee5e17dd
description: Update product attributes across multiple quote line items in a single request, eliminating manual, line-by-line configuration. The Bulk Attribute Update API processes large-scale updates asynchronously in the background, for fast, accurate quote configuration, even for complex deals with hundreds of line items.
products:
  - Cross Cloud
release: "262"
---
# Update Product Attributes in Bulk on Large Quotes by Using an Asynchronous API

Update product attributes across multiple quote line items in a single request, eliminating manual, line-by-line configuration. The Bulk Attribute Update API processes large-scale updates asynchronously in the background, for fast, accurate quote configuration, even for complex deals with hundreds of line items.

You can trigger this API using the Update Attributes in Bulk Invocable Action from various automation contexts including Flows, agents, Integration Procedures, and more.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with Enterprise Sales Management.

**Who:** This feature is available to sales reps who use Enterprise Sales Management workflows.

**How:** In the CPQ Config Settings, set the value of ESMBulkAttributeUpdateEnabled to true.

#### See Also

- [Salesforce Help: _Update Attributes in Bulk Invocable Action_](https://help.salesforce.com/s/articleView?id=ind.comms_update_attributes_in_bulk_invocable_action.htm&language=en_US)