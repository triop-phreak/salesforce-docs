---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c4971611308a211197029b5eaf3adc6defb9598c442654a69cf83cf1364a107e
title: Accelerate Large-Scale Price Overrides by Using Bulk Price Update API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_comms_accelerate_large_scale_price_overrides_by_using_bulk_price_update_api.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_comms_accelerate_large_scale_price_overrides_by_using_bulk_price_update_api.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d3afc1f759f4aa5820d061e29c3dea9bf37fe137bb3c326873a732eab313e83f
description: Streamline complex deal negotiations by applying distinct, per-line-item price overrides across thousands of products in a single request. Powered by an asynchronous Apex batch job, the Bulk Price Update API automates manual overrides and updates QuoteLineItem records directly without cloning carts. This cuts processing overhead, prevents UI blocking, and scales safely within Salesforce Platform limits.
products:
  - Cross Cloud
release: "262"
---
# Accelerate Large-Scale Price Overrides by Using Bulk Price Update API

Streamline complex deal negotiations by applying distinct, per-line-item price overrides across thousands of products in a single request. Powered by an asynchronous Apex batch job, the Bulk Price Update API automates manual overrides and updates `QuoteLineItem` records directly without cloning carts. This cuts processing overhead, prevents UI blocking, and scales safely within Salesforce Platform limits.

You can trigger this API using the Update Prices in Bulk Invocable Action from various automation contexts including Flows, agents, Integration Procedures, and more.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions with Enterprise Sales Management.

**Who:** This feature is available to sales reps who use Enterprise Sales Management workflows.

**How:** In the CPQ Config Settings, set the value of ESMBulkPriceUpdateEnabled to true.

#### See Also

- [Salesforce Help: _Update Prices in Bulk Invocable Action_](https://help.salesforce.com/s/articleView?id=ind.comms_update_prices_in_bulk_invocable_action.htm&language=en_US)