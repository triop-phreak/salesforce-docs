---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e4e75079e123310f01767b49511d5584b6af8292fa71ab0c5507f55520cc1c44
title: New and Changed Invocable Actions in Product Discovery
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_product_discovery_new_changed_invocable_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_product_discovery_new_changed_invocable_actions.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a9fd0015a078c2272c6f341f8e245a30a78c9eefd532e98ef8349f9d8f4c375b
description: Make sure that every product choice in your automation is valid by running configuration rules against a specific transaction or context ID. You can identify issues during the discovery and search phases.
products:
  - Cross Cloud
release: "262"
---
# New and Changed Invocable Actions in Product Discovery

Make sure that every product choice in your automation is valid by running configuration rules against a specific transaction or context ID. You can identify issues during the discovery and search phases.

Get recommended products for a specified quote or an order context

Use the new getRecommendationProducts action.

Run configuration rules for a transaction or a transaction context ID, and get relevant products

Use the new transactionId, transactionContextId, and executeConfigurationRules parameters on the existing getProducts action.

Run configuration rules for a transaction or a transaction context ID, and use guided product selection to search for products

Use the new transactionId, transactionContextId, and executeConfigurationRules parameters on the existing searchPrdctWithGuidedSelection action.

Run configuration rules for a transaction or a transaction context ID, and search for products

Use the new transactionId, transactionContextId, and executeConfigurationRules parameters on the existing findProducts action.

#### See Also

- [_Revenue Cloud Developer Guide_: Product Discovery Standard Invocable Actions](https://developer.salesforce.com/docs/atlas.en-us.revenue_lifecycle_management_dev_guide.meta/revenue_lifecycle_management_dev_guide/product_discovery_invocable_actions_parent.htm)