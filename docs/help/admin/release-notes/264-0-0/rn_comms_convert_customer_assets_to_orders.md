---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6e643c93adc3e141d08ac550cd06154fefb9f6faf4162db6f782d7414e8c1feb
title: Convert Customer Assets to Enterprise Orders Directly in Enterprise Sales Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_comms_convert_customer_assets_to_orders.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_comms_convert_customer_assets_to_orders.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1f62977588d830c362fe1f7fc7ca3291b45adf41032933e2f318180fa5baf2a2
description: Convert customer assets to enterprise orders in Enterprise Sales Management to handle the complete MACD (move, add, change, disconnect) flow. From the Asset Viewer on the Account page, sales reps can select assets to create new orders or add them to existing ones. Small selections process instantly, while larger selections process asynchronously based on configurable thresholds.
products:
  - Cross Cloud
release: "264"
---
# Convert Customer Assets to Enterprise Orders Directly in Enterprise Sales Management

Convert customer assets to enterprise orders in Enterprise Sales Management to handle the complete MACD (move, add, change, disconnect) flow. From the Asset Viewer on the Account page, sales reps can select assets to create new orders or add them to existing ones. Small selections process instantly, while larger selections process asynchronously based on configurable thresholds.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with Enterprise Sales Management.

**How:** Go to **Setup** > **Custom Permissions** and enable the ESMAddAssetInEnterpriseOrder custom permission in the user’s assigned permission set or profile.

#### See Also

- [Salesforce Help: _Convert Assets to an Enterprise Order (Managed Package)_](https://help.salesforce.com/s/articleView?id=ind.comms_convert_assets_to_an_enterprise_order.htm&language=en_US)