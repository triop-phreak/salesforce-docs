---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 73cd0b6129c43de4592339c528489741ce07479beee612ae3afd02d137e96012
title: Add Asset to an Order in Enterprise Sales Management (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_add_asset_to_enterprise_order.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_add_asset_to_enterprise_order.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 87f24e0b7157f3156de8a71690d0fb3736b1e775b6185d55e27b34849ed6fcbb
description: Use Asset to Enterprise Order to convert existing assets into an enterprise order without leaving Enterprise Sales Management. Process your orders directly from the Asset Viewer.
products:
  - Communications
release: "264"
---
# Add Asset to an Order in Enterprise Sales Management (Managed Package)

Use Asset to Enterprise Order to convert existing assets into an enterprise order without leaving Enterprise Sales Management. Process your orders directly from the Asset Viewer.

### Required Editions

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Enterprise Sales Management</td></tr></tbody></table>

Enterprise Sales Management automatically decides how to process your requests based on how many assets you select:

- If you select a small number of assets, Enterprise Sales Management migrates the order immediately (synchronous processing).
- If you select a large number of assets, Enterprise Sales Management migrates the order in the background (asynchronous processing) and notifies you when it's done.

Your admin controls the exact number of assets that triggers background processing. For details, see [Configure the Asset-to-Order Migration Threshold](https://help.salesforce.com/s/articleView?id=ind.comms_configure_asset_to_order_migration_threshold.htm&release=264.0.0&type=5 "As an admin, configure the threshold that determines whether Enterprise Sales Management processes an asset-to-order migration immediately or in the background.").

- **[Convert Assets to an Enterprise Order (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_convert_assets_to_an_enterprise_order.htm&release=264.0.0&type=5)**  
    Convert one or more of your existing assets into a new or existing enterprise order directly from the Asset Viewer.
- **[Configure the Asset-to-Order Migration Threshold (Managed Package)](https://help.salesforce.com/s/articleView?id=ind.comms_configure_asset_to_order_migration_threshold.htm&release=264.0.0&type=5)**  
    As an admin, configure the threshold that determines whether Enterprise Sales Management processes an asset-to-order migration immediately or in the background.