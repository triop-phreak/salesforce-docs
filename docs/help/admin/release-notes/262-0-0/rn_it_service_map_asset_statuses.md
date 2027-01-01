---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 954cd37687ec0cd5ad4c45f7a54cf8c09e64b49a1eb79937a96eb64c4ffe1f8e
title: Synchronize Inventory Counts with Asset Status Mapping
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_it_service_map_asset_statuses.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_it_service_map_asset_statuses.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c5ff5a58ff9d11c44bd79b3a81bb37c9c22c5be351d5af70f27ab55ec77145ac
description: Keep your product item rollups perfectly synced with the real-world state of your hardware. When you map asset statuses to specific quantity categories, the system automatically updates fields such as Quantity Available or Quantity Damaged whenever an asset's state changes, preventing stock discrepancies.
products:
  - Cross Cloud
release: "262"
---
# Synchronize Inventory Counts with Asset Status Mapping

Keep your product item rollups perfectly synced with the real-world state of your hardware. When you map asset statuses to specific quantity categories, the system automatically updates fields such as Quantity Available or Quantity Damaged whenever an asset's state changes, preventing stock discrepancies.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, and Unlimited editions with Agentforce IT Service.

**Why:** Total physical inventory counts often hide the true operational state of your stock. You can map a single asset status to one or multiple quantity fields simultaneously. For example, marking an asset as Reserved can automatically update both Quantity on Hand and Quantity Allocated, providing the granular visibility needed for accurate sourcing.

**How:** From Setup, go to the **Asset Management Status Qualifier** page to define how asset statuses impact your inventory counts. Create mapping records that link statuses to specific product item quantity fields. Additionally, ensure you map your service request codes to the appropriate service request statuses during initial setup.