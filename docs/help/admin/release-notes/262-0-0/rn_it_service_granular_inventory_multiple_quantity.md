---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 42e2c57014f51f30efbeaffb5b5ebac40de3fdad335ce686cc0b5d9899e1aba5
title: Gain Granular Inventory Visibility with State-Based Quantity Tracking
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_it_service_granular_inventory_multiple_quantity.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_it_service_granular_inventory_multiple_quantity.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 336bc6055e07748bd14eea451452f1d898500fc6306b8363150b2748c7dab478
description: Accurately track the specific state and condition of your inventory across IT Asset Management, Field Service, and supply chain operations. Use multiple state-based quantity fields on the Product Item object, such as Quantity Available and Quantity Damaged, instead of relying on a single aggregate quantity. Categorize stock driven by automated asset status mapping to prevent fulfillment delays and avoid over-promising assets.
products:
  - Cross Cloud
release: "262"
---
# Gain Granular Inventory Visibility with State-Based Quantity Tracking

Accurately track the specific state and condition of your inventory across IT Asset Management, Field Service, and supply chain operations. Use multiple state-based quantity fields on the Product Item object, such as Quantity Available and Quantity Damaged, instead of relying on a single aggregate quantity. Categorize stock driven by automated asset status mapping to prevent fulfillment delays and avoid over-promising assets.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions with Agentforce IT Service.

**Why:** Granular visibility explicitly excludes assets that are reserved, pending transfer, or in transit, eliminating the risk of double-booking assets during the sourcing process. When an asset's status changes, the system automatically updates the corresponding quantity fields and generates a transaction record to guarantee data integrity and strict auditability. This tracking helps you configure smarter inventory replenishment policies based strictly on available quantities rather than total physical stock. Asset managers also gain immediate visibility into inventory breakdowns directly on the Product Item record.